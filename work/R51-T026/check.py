import json
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EVIDENCE = Path(__file__).resolve().parent
COMMAND = ["npm", "test", "--", "--runInBand"]


def version(command):
    result = subprocess.run(
        command,
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )
    return (result.stdout + result.stderr).strip()


print("Precondition: lineNumber is a nonnegative integer (zero-based).")
print("Fixtures: 0 -> [1]; 5 -> [1, 5, 10, 10, 5, 1]")

versions = {
    "node": version(["node", "--version"]),
    "npm": version(["npm", "--version"]),
    "python": version(["python3", "--version"]),
}

print("Running:", " ".join(COMMAND))
result = subprocess.run(
    COMMAND,
    cwd=ROOT,
    capture_output=True,
    text=True,
    check=False,
)

output = result.stdout + result.stderr
print(output)

match = re.search(r"Tests:\s+(\d+)\s+passed", output)
passed_tests = int(match.group(1)) if match else None

evidence = {
    "timestamp_utc": datetime.now(timezone.utc).isoformat(),
    "command": " ".join(COMMAND),
    "versions": versions,
    "exit_code": result.returncode,
    "passed_tests": passed_tests,
    "output": output,
}

EVIDENCE.mkdir(parents=True, exist_ok=True)
(EVIDENCE / "results.json").write_text(
    json.dumps(evidence, indent=2) + "\n",
    encoding="utf-8",
)

print("Evidence saved to work/R51-T026/results.json")
raise SystemExit(result.returncode)
