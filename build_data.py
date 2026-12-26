#!/usr/bin/env python3
"""Combine data/chapter1..6.json into data.js (window.ICT_DATA) and validate counts."""
import json, pathlib, sys

root = pathlib.Path(__file__).parent
chapters = []
problems = []
for n in range(1, 7):
    p = root / "data" / f"chapter{n}.json"
    if not p.exists():
        problems.append(f"missing {p}")
        continue
    ch = json.loads(p.read_text(encoding="utf-8"))
    chapters.append(ch)
    for tp in ch.get("topics", []):
        if len(tp.get("mcqs", [])) != 10:
            problems.append(f"{tp.get('id')}: {len(tp.get('mcqs', []))} MCQs (expected 10)")
        if len(tp.get("cqs", [])) != 5:
            problems.append(f"{tp.get('id')}: {len(tp.get('cqs', []))} CQs (expected 5)")
        for i, q in enumerate(tp.get("mcqs", [])):
            if not (0 <= q.get("answer", -1) <= 3):
                problems.append(f"{tp.get('id')} MCQ {i}: bad answer index")
            if len(q.get("options_bn", [])) != 4 or len(q.get("options_en", [])) != 4:
                problems.append(f"{tp.get('id')} MCQ {i}: options != 4")

topics = sum(len(c.get("topics", [])) for c in chapters)
mcqs = sum(len(t.get("mcqs", [])) for c in chapters for t in c.get("topics", []))
cqs = sum(len(t.get("cqs", [])) for c in chapters for t in c.get("topics", []))
print(f"chapters={len(chapters)} topics={topics} mcqs={mcqs} cqs={cqs}")
if problems:
    print("PROBLEMS:")
    for p in problems:
        print(" -", p)
    sys.exit(1)

out = "window.ICT_DATA = " + json.dumps({"chapters": chapters}, ensure_ascii=False) + ";\n"
(root / "data.js").write_text(out, encoding="utf-8")
print("wrote data.js", len(out), "bytes")
