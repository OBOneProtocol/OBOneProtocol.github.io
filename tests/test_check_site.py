import json
import os
import sys
import tempfile
import time
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
import check_site  # noqa: E402


def make_root(created, updated):
    root = tempfile.mkdtemp()
    os.mkdir(os.path.join(root, "data"))
    with open(os.path.join(root, "resume.pdf"), "wb") as f:
        f.write(b"%PDF-1.4\n<< /CreationDate (D:" + created.encode() + b"000000+00'00') >>\n")
    with open(os.path.join(root, "data", "resume.json"), "w") as f:
        json.dump({"resume_updated": updated}, f)
    return root


class ResumeFreshness(unittest.TestCase):
    def run_check(self, root):
        check_site.ROOT = root
        check_site.problems.clear()
        check_site.check_resume_pdf()
        return list(check_site.problems)

    def test_fresh_pdf_passes(self):
        self.assertEqual(self.run_check(make_root("20261208", "2026-12-07")), [])

    def test_same_day_passes(self):
        self.assertEqual(self.run_check(make_root("20261207", "2026-12-07")), [])

    def test_stale_pdf_fails(self):
        out = self.run_check(make_root("20261201", "2026-12-07"))
        self.assertEqual(len(out), 1)
        self.assertIn("print it again", out[0])

    def test_file_time_does_not_matter(self):
        for created, updated, expect in (("20261201", "2026-12-07", 1), ("20261208", "2026-12-07", 0)):
            root = make_root(created, updated)
            before = len(self.run_check(root))
            future = time.time() + 10 * 86400
            for name in ("resume.pdf", os.path.join("data", "resume.json")):
                os.utime(os.path.join(root, name), (future, future))
            self.assertEqual(before, expect)
            self.assertEqual(len(self.run_check(root)), expect)

    def test_bad_date_fails(self):
        self.assertEqual(len(self.run_check(make_root("20261208", "yesterday"))), 1)


if __name__ == "__main__":
    unittest.main()
