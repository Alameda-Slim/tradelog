
# TradeLog V1.0 — Regression Testing Results

## 1. Test Information

| Field | Details |
|---|---|
| Project | TradeLog |
| Version | V1.0 |
| Test Type | Regression Testing |
| Related Defect | BUG-001 |
| Tester | Eduardo Botero |
| Execution Date | December 10, 2026 |
| Environment | Local Development |
| Operating System | Windows |
| Browsers | Google Chrome, Microsoft Edge |
| Execution Method | Manual Testing |
| Overall Result | PASSED |

## 2. Objective

Verify that the validation changes implemented to address
BUG-001 did not introduce unintended defects or negatively
affect existing TradeLog functionality.

The regression scope covers trade management, financial
calculations, data visualization, local storage persistence,
CSV export, responsive design, and browser compatibility.

## 3. Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 8 |
| Executed | 8 |
| Passed | 8 |
| Failed | 0 |
| Blocked | 0 |
| Pass Rate | 100% |
| New Defects Identified | 0 |

## 4. Regression Test Results

| Test ID | Test Scenario | Status |
|---|---|---|
| REG-001 | Trade Creation | PASSED |
| REG-002 | Trade Editing | PASSED |
| REG-003 | Trade Deletion | PASSED |
| REG-004 | Dashboard Calculations | PASSED |
| REG-005 | Equity Curve & Daily P&L | PASSED |
| REG-006 | Local Storage Persistence | PASSED |
| REG-007 | CSV Export | PASSED |
| REG-008 | Responsive Design | PASSED |

## 5. Detailed Test Results

### REG-001 — Trade Creation

**Objective:** Verify that valid profitable and losing
trades can still be created successfully.

**Test Data:**

- Initial Balance: $1,000
- XAUUSD BUY, 0.05 lots, Profit: $150
- XAUUSD SELL, 0.05 lots, Loss: $50

**Actual Result:**

Both trades were successfully created. The Trading Journal
and Dashboard reflected the correct information.

- Account Balance: $1,100
- Net Profit: $100
- Win Rate: 50%
- Maximum Drawdown: 4.35%
- Total Trades: 2
- Profit Factor: 3.00

**Status:** PASSED

**Evidence:**

- [Dashboard](evidence/REG-001_01_Dashboard.png)
- [Trading Journal](evidence/REG-001_02_Trading_Journal.png)

---

### REG-002 — Trade Editing

**Objective:** Verify that existing valid trades can be
edited without affecting unrelated records.

**Test Data:**

- Original Profit: $150
- Updated Profit: $250

**Actual Result:**

The selected trade was successfully updated. The losing
trade remained unchanged, and all financial metrics were
recalculated correctly.

- Account Balance: $1,200
- Net Profit: $200
- Win Rate: 50%
- Maximum Drawdown: 4.00%
- Total Trades: 2
- Profit Factor: 5.00

**Status:** PASSED

**Evidence:**

- [Dashboard After Edit](evidence/REG-002_01_Dashboard_After_Edit.png)
- [Trading Journal After Edit](evidence/REG-002_02_Trading_Journal_After_Edit.png)

---

### REG-003 — Trade Deletion

**Objective:** Verify that an existing trade can be
deleted after user confirmation.

**Test Data:**

- Deleted Trade: XAUUSD SELL, Loss: $50
- Remaining Trade: XAUUSD BUY, Profit: $250

**Actual Result:**

The confirmation dialog appeared, the selected trade
was deleted, and the remaining trade was preserved.

- Account Balance: $1,250
- Net Profit: $250
- Win Rate: 100%
- Maximum Drawdown: 0%
- Total Trades: 1
- Profit Factor: Infinity

**Status:** PASSED

**Evidence:**

- [Delete Confirmation](evidence/REG-003_01_Delete_Confirmation.png)
- [Dashboard After Delete](evidence/REG-003_02_Dashboard_After_Delete.png)
- [Trading Journal After Delete](evidence/REG-003_03_Trading_Journal_After_Delete.png)

---

### REG-004 — Dashboard Calculations

**Objective:** Verify the accuracy of all six primary
Dashboard metrics using a controlled dataset.

**Test Data:**

| Trade | Direction | Lots | Profit/Loss |
|---|---|---:|---:|
| 1 | BUY | 0.05 | $250 |
| 2 | SELL | 0.05 | -$100 |
| 3 | BUY | 0.05 | $200 |
| 4 | SELL | 0.05 | -$50 |

**Actual Result:**

| Metric | Expected | Actual | Status |
|---|---:|---:|---|
| Account Balance | $1,300 | $1,300 | PASSED |
| Net Profit | $300 | $300 | PASSED |
| Win Rate | 50% | 50% | PASSED |
| Maximum Drawdown | 8.00% | 8.00% | PASSED |
| Total Trades | 4 | 4 | PASSED |
| Profit Factor | 3.00 | 3.00 | PASSED |

All financial calculations matched the expected results.

**Status:** PASSED

**Evidence:**

- [Dashboard Calculations](evidence/REG-004_01_Dashboard_Calculations.png)
- [Trading Journal](evidence/REG-004_02_Trading_Journal.png)

---

### REG-005 — Equity Curve & Daily P&L

**Objective:** Verify that financial charts accurately
represent the registered trading activity.

**Expected Equity Progression:**

$1,000 → $1,250 → $1,150 → $1,350 → $1,300

**Actual Result:**

- Equity progression matched the expected balances.
- Maximum equity reached $1,350.
- Final equity was $1,300.
- Daily P&L reflected the expected $300 net profit.
- No visual inconsistencies were reported.

**Status:** PASSED

**Evidence:**

- [Equity Curve](evidence/REG-005_01_Equity_Curve.png)
- [Daily P&L](evidence/REG-005_02_Daily_PnL.png)

---

### REG-006 — Local Storage Persistence

**Objective:** Verify that trading data persists after
page refresh and browser closure.

**Actual Result:**

- All four trades remained available after page refresh.
- All four trades remained available after reopening Chrome.
- Individual trade information remained unchanged.
- Dashboard metrics and charts retained their values.
- No duplicate records or loading errors were reported.

**Status:** PASSED

**Evidence:**

- [Dashboard After Refresh](evidence/REG-006_01_Dashboard_After_Refresh.png)
- [Dashboard After Browser Reopen](evidence/REG-006_02_Dashboard_After_Browser_Reopen.png)
- [Trading Journal After Browser Reopen](evidence/REG-006_03_Trading_Journal_After_Browser_Reopen.png)

---

### REG-007 — CSV Export

**Objective:** Verify that trading records can be
exported accurately to a CSV file.

**Actual Result:**

- The CSV file was successfully downloaded.
- The exported file was opened in Microsoft Excel.
- All four trading records were present.
- Positive and negative financial values were preserved.
- Total exported Profit/Loss equaled $300.
- The export did not modify application data.

**Status:** PASSED

**Evidence:**

- [Trading Journal](evidence/REG-007_01_Trading_Journal.png)
- [CSV Download](evidence/REG-007_02_CSV_Download.png)
- [Excel Validation](evidence/REG-007_03_CSV_Excel_Validation.png)
- [Original Exported CSV](evidence/REG-007_04_Exported_Trades.csv)

---

### REG-008 — Responsive Design

**Objective:** Verify that existing functionality and
interface accessibility remain intact across different
screen resolutions and supported test browsers.

**Actual Result:**

| Environment | Resolution | Status |
|---|---|---|
| Desktop | 1920 x 1080 | PASSED |
| Laptop | 1366 x 768 | PASSED |
| Tablet | 768 x 1024 | PASSED |
| Mobile | 390 x 844 | PASSED |
| Small Mobile | 320 x 568 | PASSED |
| Microsoft Edge | Core Navigation | PASSED |

Dashboard components, charts, Trading Journal navigation,
and New Trade form accessibility were verified.

No unintended horizontal overflow, overlapping elements,
or inaccessible controls were reported.

**Status:** PASSED

**Evidence:**

- [Desktop](evidence/REG-008_01_Desktop_1920x1080.png)
- [Laptop](evidence/REG-008_02_Laptop_1366x768.png)
- [Tablet](evidence/REG-008_03_Tablet_768x1024.png)
- [Mobile](evidence/REG-008_04_Mobile_390x844.png)
- [Small Mobile](evidence/REG-008_05_Small_Mobile_320x568.png)
- [Microsoft Edge](evidence/REG-008_06_Microsoft_Edge.png)

## 6. Testing Techniques

- Functional Regression Testing
- Black-Box Testing
- Data Integrity Validation
- Financial Calculation Verification
- Data Persistence Testing
- File Export Validation
- Responsive Design Testing
- Cross-Browser Testing

## 7. Evidence Summary

| Test ID | Evidence Files |
|---|---:|
| REG-001 | 2 |
| REG-002 | 2 |
| REG-003 | 3 |
| REG-004 | 2 |
| REG-005 | 2 |
| REG-006 | 3 |
| REG-007 | 4 |
| REG-008 | 6 |
| Total | 24 |


Evidence collection has been completed.

The final evidence audit was successfully executed on
December 10, 2026.

- Total Evidence Links: 98
- Valid Evidence Links: 98
- Broken Evidence Links: 0
- Total Evidence Files: 98
- Evidence Link Validation Rate: 100%
- Audit Result: PASSED

The audit verified file existence and link integrity,
not the individual content of each evidence file.


## 8. Scope and Limitations

- Testing was performed in the local development environment.
- Test execution was manual.
- All trading records used fictitious test data.
- Responsive testing used browser device emulation.
- Physical mobile devices were not included in the test scope.
- Persistence testing covered local browser storage only.
- Production deployment and verification remain pending.

## 9. Conclusion

All eight regression test cases passed successfully.

No new defects were identified within the executed
regression scope following the implementation of the
BUG-001 validation fix.

The tested functionality remained operational, including
trade creation, editing, deletion, financial calculations,
chart visualization, local storage persistence, CSV
export, and responsive design.

The application is eligible to proceed to final evidence
verification, build validation, and deployment preparation.


## 10. Release Readiness

- Functional Testing: PASSED (20/20)
- Bug Fix Retesting: PASSED (17/17)
- Regression Testing: PASSED (8/8)
- Production Testing: PASSED (3/3)
- Total Test Execution: PASSED (48/48)
- Evidence Collection: COMPLETED
- Regression Evidence Audit: PASSED (98/98 links)
- Final Evidence Audit: PASSED (107/107 links)
- Build Validation: PASSED (1 non-blocking warning)
- Lint Validation: PASSED (0 errors, 0 warnings)
- Production Deployment: PASSED
- Production Verification: PASSED
- BUG-001 Status: CLOSED
- Final Release Approval: APPROVED WITHIN TESTED SCOPE


## 11. Technical Validation

| Validation | Result |
|---|---|
| Production Build | PASSED |
| Build Errors | 0 |
| Build Warnings | 1 |
| ESLint Errors | 0 |
| ESLint Warnings | 0 |
| JavaScript Bundle Size | 672.80 kB |
| Gzip Bundle Size | 196.28 kB |
| Build Duration | 370 ms |
| Modules Transformed | 617 |

### Known Performance Limitation

The production build completed successfully. However,
Vite reported a JavaScript chunk size exceeding 500 kB.

This warning is considered non-blocking for the current
release. Bundle optimization and code splitting are
recommended for a future version.

### Evidence

- [Build and Lint Validation](evidence/BUILD_LINT_01_Validation_Results.png)

---

Prepared by Eduardo Botero  
QA Portfolio Project — TradeLog V1.0  
December 10, 2026
