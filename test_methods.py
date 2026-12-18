"""Check the public methods template, no indicator downloads required."""
import unittest
from app import app, median


class MethodsTests(unittest.TestCase):
    def test_missing_is_not_zero(self):
        self.assertIsNone(median([]))
        self.assertEqual(median([0, 0, 1]), 0)

    def test_classification_table(self):
        response = app.test_client().get("/methods/")
        self.assertEqual(response.status_code, 200)
        page = response.get_data(as_text=True)
        self.assertEqual(page.count('role="columnheader"'), 3)
        self.assertEqual(page.count('role="cell"'), 12)
        for field in ("Class", "Content", "Interpretation boundary"):
            self.assertEqual(page.count(f'<span aria-hidden="true">{field}</span>'), 4)


if __name__ == "__main__":
    unittest.main()
