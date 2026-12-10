# TradeLog - QA Bug Reports

## BUG-001 - Application Accepts Excessively Large Profit Values

### General Information

- Bug ID: BUG-001
- Module: New Trade
- Severity: Medium (Provisional)
- Priority: High (Provisional)
- Status: OPEN
- Testing Type: Exploratory Testing
- Environment: Production
- Browser: Google Chrome
- Reported By: Eduardo Botero
- Report Date: 2026-12-09

### Description

The application accepts excessively large financial
values entered using scientific notation in the
Net Profit / Loss field.

### Steps to Reproduce

1. Open the TradeLog application.
2. Navigate to the New Trade section.
3. Select XAUUSD.
4. Select BUY.
5. Enter 0.05 lots.
6. Enter 5e+26 in the Net Profit / Loss field.
7. Click Save Trade.
8. Observe the Trading Journal and Dashboard.

### Expected Result

The application should validate financial input
against defined business limits and reject values
outside the supported range.

### Actual Result

The application accepts and saves the excessively
large profit value without rejecting the input.

### Potential Impact

- Unrealistic account balances.
- Distorted performance metrics.
- Misleading financial charts.
- Reduced data integrity.

### Evidence

- [Dashboard](evidence/BUG-001_01_Dashboard.png)
- [Trading Journal](evidence/BUG-001_02_Trading_Journal.png)

### Recommended Fix

- Define supported financial input limits.
- Implement numeric range validation.
- Display clear validation error messages.
- Verify financial calculations after validation.

### Notes

Business limits and defect severity require
confirmation. Reproduction steps must be verified
against the captured evidence.

### Retest Status

Pending.

---

## Bug Summary

| Metric | Total |
|---|---|
| Reported Bugs | 1 |
| Open | 1 |
| Fixed | 0 |
| Closed | 0 |
