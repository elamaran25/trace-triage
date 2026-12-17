"""Fit a class-balanced logistic model. Run from the repository root."""
import json
import math
import subprocess
from pathlib import Path


def fit(pairs):
    positives = sum(y for _, y in pairs)
    counts = [len(pairs) - positives, positives]
    w = [0.] * len(pairs[0][0])
    for _ in range(600):
        gradient = [0.] + [0.004 * v for v in w[1:]]
        for x, y in pairs:
            logit = sum(v * f for v, f in zip(w, x))
            residual = (1 / (1 + math.exp(-logit)) - y) / (2 * counts[y])
            for j, f in enumerate(x):
                gradient[j] += residual * f
        w = [v - 1.5 * g for v, g in zip(w, gradient)]
    return [round(v, 7) for v in w]


if __name__ == "__main__":
    data = json.loads(subprocess.check_output(["node", "training.mjs"]))
    Path("docs/weights.mjs").write_text("export default " + json.dumps(fit(data)) + "\n")
