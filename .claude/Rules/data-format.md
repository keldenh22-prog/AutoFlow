---
paths:
  - "backend/**/*.py"
  - "frontend/**/*.ts"
  - "frontend/**/*.tsx"
---

# Data Format — Normalize Everything

All results from any source MUST be normalized into this schema:

```json
{
  "part_name": "",
  "vehicle": "",
  "price": 0,
  "currency": "CAD",
  "shipping_days": 0,
  "seller": "",
  "title": "",
  "url": ""
}
```
