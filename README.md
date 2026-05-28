# k6 Hands-on Demo: End User Guide
This project is a step-by-step k6 learning/demo pack.  
It starts with a minimal script and gradually adds load, checks, and thresholds.

## What is included
- `scripts/01_basic_smoke.js` - minimal k6 test (1 VU, short duration)
- `scripts/02_vus_and_duration.js` - higher load (more VUs, longer run)
- `scripts/03_checks.js` - correctness checks during load
- `scripts/04_thresholds.js` - pass/fail thresholds (p95, p99, error rate)
- `scripts/05_measurable_requirement.js` - configurable measurable requirement example

## Prerequisites
- k6 installed and available in your PATH
- Network access to `https://quickpizza.grafana.com` (default target)

## Quick start
From this project folder, run:

```powershell
k6 run .\scripts\01_basic_smoke.js
```

If that works, continue with the next scripts in order.

## Recommended run order
### 1) Basic smoke test
```powershell
k6 run .\scripts\01_basic_smoke.js
```
What to notice:
- Basic metrics appear (`http_req_duration`, `http_reqs`, etc.)

### 2) Increase VUs and duration
```powershell
k6 run .\scripts\02_vus_and_duration.js
```
What to notice:
- Higher request volume
- Different latency distribution under more concurrent users

### 3) Add checks
```powershell
k6 run .\scripts\03_checks.js
```
What to notice:
- `checks` metric appears
- You can validate correctness while load is running

### 4) Add thresholds
```powershell
k6 run .\scripts\04_thresholds.js
```
What to notice:
- Thresholds produce explicit pass/fail outcomes
- Useful for quality gates in CI/CD

### 5) Measurable requirement example
```powershell
k6 run .\scripts\05_measurable_requirement.js
```
What to notice:
- Requirement is explicit and testable (p95 + error rate targets)

## Interpreting results quickly
- `http_req_duration`: response time distribution (`avg`, `p(95)`, `p(99)`)
- `http_req_failed`: request failure rate
- `checks`: percentage of check conditions that passed
- `thresholds`: overall pass/fail against defined SLO-like limits

## Troubleshooting
- **`k6` command not found**  
  Install k6 and reopen your terminal.
- **Connection errors / DNS / timeout**  
  Verify internet access or set `BASE_URL` to a reachable endpoint.
- **Thresholds failing**  
  This means your current target/performance is outside configured limits; inspect p95/p99 and failure rate first.