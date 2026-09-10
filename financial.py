"""WHO 2025 financial-protection workbook: national totals only."""
import io
import math
import posixpath
import re
import zipfile
from xml.etree import ElementTree as ET

SOURCE = 'https://www.who.int/data/gho/gho-redirect-pages/imr-links/financial-hardship'
CODE = 'FINANCIALHARDSHIP_PROPORTIONOFPOP'
NS = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}

def parse_workbook(content):
    with zipfile.ZipFile(io.BytesIO(content)) as z:
        if sum(x.file_size for x in z.infolist()) > 100_000_000:
            raise ValueError('Workbook exceeds size limit')
        strings = []
        if 'xl/sharedStrings.xml' in z.namelist():
            strings = [''.join(x.itertext()) for x in ET.fromstring(z.read('xl/sharedStrings.xml'))]
        wb = ET.fromstring(z.read('xl/workbook.xml'))
        sheet = next(x for x in wb.find('s:sheets', NS) if x.get('name') == 'FINPROTECTION_COUNTRY_COMPONENT')
        rid = sheet.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
        rels = ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
        target = next(x.get('Target') for x in rels if x.get('Id') == rid)
        path = target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/' + target)
        rows = []
        for row in ET.fromstring(z.read(path)).findall('s:sheetData/s:row', NS):
            values = {}
            for cell in row:
                col = re.sub('[0-9]', '', cell.get('r', ''))
                value = cell.find('s:v', NS)
                value = value.text if value is not None else None
                if cell.get('t') == 's' and value is not None: value = strings[int(value)]
                elif cell.get('t') == 'inlineStr': value = ''.join(cell.find('s:is', NS).itertext())
                values[col] = value
            rows.append(values)
    headers = rows[0]
    required = {'IndicatorCode','IndicatorLevel','SpatialDimension','SpatialDimensionValueCode','TimeDim','Numeric','DATASOURCE','Comments'}
    if not required.issubset(headers.values()): raise ValueError('WHO workbook schema changed')
    series = {}
    for cells in rows[1:]:
        r = {name: cells.get(col) for col, name in headers.items()}
        if r['IndicatorCode'] != CODE or r['IndicatorLevel'] != 'Total' or r['SpatialDimension'] != 'COUNTRY': continue
        if '2025 definition' not in (r['Comments'] or ''): raise ValueError('Unrecognised WHO definition')
        if r['Numeric'] is None: continue
        iso, year, value = r['SpatialDimensionValueCode'], int(float(r['TimeDim'])), float(r['Numeric'])
        if not re.fullmatch('[A-Z]{3}', iso or '') or not math.isfinite(value) or not 0 <= value <= 100: raise ValueError('Invalid national value')
        item = series.setdefault(iso, {})
        if year in item and item[year]['value'] != value: raise ValueError('Conflicting national survey values')
        item[year] = {'value': value, 'survey': r['DATASOURCE']}
    if len(series) < 100: raise ValueError('Insufficient WHO country coverage')
    result = {}
    for iso, years in series.items():
        latest = max(years)
        result[iso] = {'value': round(years[latest]['value'], 2), 'year': latest,
                       'timeline': {str(y): round(v['value'], 2) for y,v in sorted(years.items())},
                       'survey': years[latest]['survey'], 'definition': 'SDG 3.8.2, 2025 definition', 'source_url': SOURCE}
    return result

def fetch_financial():
    import requests
    response = requests.get(SOURCE, timeout=65)
    response.raise_for_status()
    if len(response.content) > 20_000_000: raise ValueError('WHO download exceeds size limit')
    return parse_workbook(response.content)
