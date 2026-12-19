"""Regression checks for the ForgeLink RepoPact pin admission boundary."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import validate_system as validator


class RepoPactPinTests(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "scripts").mkdir()
        (self.root / "scripts/REPOPACT_VERSION").write_text("4.0.0\n")
        self.requirements = self.root / "requirements-repopact.txt"
        self.requirements.write_text("repopact==4.0.0\n")
        root = patch.object(validator, "ROOT", self.root)
        root.start()
        self.addCleanup(root.stop)

    def test_disagreeing_pins_rejected_before_engine(self):
        self.requirements.write_text("repopact==3.1.3\n")
        with patch.object(validator.subprocess, "run") as engine:
            errors = []
            validator.run_repopact(errors)
            self.assertIn("pin drift", errors[0])
            engine.assert_not_called()

    def test_old_or_missing_package_rejected_before_engine(self):
        for installed in ("3.1.3", "not-installed"):
            with self.subTest(installed=installed):
                with (
                    patch.object(validator, "repopact_version", return_value=installed),
                    patch.object(validator.subprocess, "run") as engine,
                ):
                    errors = []
                    validator.run_repopact(errors)
                    self.assertIn("version mismatch", errors[0])
                    engine.assert_not_called()

    def test_admitted_package_invokes_authoritative_validator(self):
        with (
            patch.object(validator, "repopact_version", return_value="4.0.0"),
            patch.object(validator.subprocess, "run") as engine,
        ):
            engine.return_value.returncode = 0
            errors = []
            validator.run_repopact(errors)
            self.assertEqual([], errors)
            self.assertEqual(
                ["-m", "repopact.cli", "validate", "--root", str(self.root)],
                engine.call_args.args[0][1:],
            )


if __name__ == "__main__":
    unittest.main()
