# TradeLog — Retest Results

## 1. Test Information

| Field | Details |
|---|---|
| Project | TradeLog |
| Version | 1.0 |
| Defect ID | BUG-001 |
| QA Engineer | Eduardo Botero |
| Execution Date | December 10, 2026 |
| Environment | Local Development |
| Browser | Google Chrome |
| Testing Type | Confirmation Testing and Related Validation |
| Execution Method | Manual Testing |

## 2. Objective

Verify that the fix implemented for BUG-001 prevents invalid
Profit/Loss values from being registered and that related
input validation rules work correctly during trade creation
and editing.

## 3. Validation Rules

- Profit/Loss range: -10,000,000 to 10,000,000 USD, inclusive.
- Lot Size range: 0.01 to 1,000, inclusive.
- Maximum of two decimal places.
- Scientific notation is not allowed.
- Invalid submissions must not modify stored trades or
  dashboard metrics.

These limits represent the validation rules implemented
for TradeLog and are not universal brokerage restrictions.

## 4. Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 17 |
| Executed | 17 |
| Passed | 17 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |
| Pass Rate | 100% |

## 5. Detailed Retest Results

| Test ID | Test Scenario | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| RT-001 | Excessive Profit | 5e+26 | Rejected | Rejected | PASSED |
| RT-002 | Upper Profit Boundary | 10000000 | Accepted | Accepted | PASSED |
| RT-003 | Above Upper Profit Boundary | 10000000.01 | Rejected | Rejected | PASSED |
| RT-004 | Lower Profit Boundary | -10000000 | Accepted | Accepted | PASSED |
| RT-005 | Below Lower Profit Boundary | -10000000.01 | Rejected | Rejected | PASSED |
| RT-006 | Zero Profit | 0 | Accepted | Accepted | PASSED |
| RT-007 | Positive Decimal | 200.50 | Accepted | Accepted | PASSED |
| RT-008 | Negative Decimal | -25.50 | Accepted | Accepted | PASSED |
| RT-009 | Excessive Profit Decimal Places | 50.123 | Rejected | Rejected | PASSED |
| RT-010 | Profit Scientific Notation | 2e2 | Rejected | Rejected | PASSED |
| RT-011 | Invalid Profit During Editing | 5e+26 | Rejected; original trade preserved | Rejected; original trade preserved | PASSED |
| RT-012 | Minimum Lot Size | 0.01 | Accepted | Accepted | PASSED |
| RT-013 | Below Minimum Lot Size | 0.00 | Rejected | Rejected | PASSED |
| RT-014 | Maximum Lot Size | 1000 | Accepted | Accepted | PASSED |
| RT-015 | Above Maximum Lot Size | 1000.01 | Rejected | Rejected | PASSED |
| RT-016 | Excessive Lot Size Decimal Places | 0.015 | Rejected | Rejected | PASSED |
| RT-017 | Lot Size Scientific Notation | 1e2 | Rejected | Rejected | PASSED |

## 6. Test Evidence

| Test ID | Evidence |
|---|---|
| RT-001 | [Screenshot](evidence/RT-001_01_Excessive_Profit_Rejected.png) |
| RT-002 | [Screenshot](evidence/RT-002_01_Upper_Boundary_Accepted.png) |
| RT-003 | [Screenshot](evidence/RT-003_01_Above_Upper_Boundary_Rejected.png) |
| RT-004 | [Screenshot](evidence/RT-004_01_Lower_Boundary_Accepted.png) |
| RT-005 | [Screenshot](evidence/RT-005_01_Below_Lower_Boundary_Rejected.png) |
| RT-006 | [Screenshot](evidence/RT-006_01_Zero_Profit_Accepted.png) |
| RT-007 | [Screenshot](evidence/RT-007_01_Positive_Decimal_Accepted.png) |
| RT-008 | [Screenshot](evidence/RT-008_01_Negative_Decimal_Accepted.png) |
| RT-009 | [Screenshot](evidence/RT-009_01_Excessive_Decimal_Places_Rejected.png) |
| RT-010 | [Screenshot](evidence/RT-010_01_Scientific_Notation_Rejected.png) |
| RT-011 | [Screenshot](evidence/RT-011_01_Invalid_Profit_Edit_Rejected.png) |
| RT-012 | [Screenshot](evidence/RT-012_01_Minimum_Lot_Size_Accepted.png) |
| RT-013 | [Screenshot](evidence/RT-013_01_Below_Minimum_Lot_Size_Rejected.png) |
| RT-014 | [Screenshot](evidence/RT-014_01_Maximum_Lot_Size_Accepted.png) |
| RT-015 | [Screenshot](evidence/RT-015_01_Above_Maximum_Lot_Size_Rejected.png) |
| RT-016 | [Screenshot](evidence/RT-016_01_Excessive_Lot_Size_Decimal_Places_Rejected.png) |
| RT-017 | [Screenshot](evidence/RT-017_01_Lot_Size_Scientific_Notation_Rejected.png) |

## 7. Testing Techniques

- Confirmation Testing
- Boundary Value Analysis
- Equivalence Partitioning
- Positive Testing
- Negative Testing
- Input Validation Testing

## 8. Conclusion

All 17 manual retest cases passed in the local development
environment.

The original defect reported as BUG-001 could not be
reproduced after the fix was implemented.

The tested validation rules successfully rejected invalid
inputs while preserving valid boundary values, decimal
values, and break-even trades.

No failures were reported during this retest execution.


## 9. Release Readiness

- Local Retesting: PASSED (17/17)
- Evidence Collection: COMPLETED
- Retesting Evidence Audit: PASSED (74/74 links)
- Regression Testing: PASSED (8/8)
- Build Validation: PASSED (1 non-blocking warning)
- Lint Validation: PASSED
- Production Deployment: PASSED
- Production Verification: PASSED (3/3)
- Final Evidence Audit: PASSED (107/107 links)
- BUG-001 Status: CLOSED
- Final Release Approval: APPROVED WITHIN TESTED SCOPE


The defect has been successfully retested, verified in
production, and officially closed. All defined release
acceptance criteria have been satisfied.

---

Prepared by Eduardo Botero  
TradeLog — QA Portfolio Project
