
# TradeLog - QA Test Cases

## Project Information

- Project: TradeLog
- Version: 1.0
- QA Engineer: Eduardo Botero
- Test Type: Manual Testing
- Environment: Production
- Date: December 9, 2026
- URL: https://tradelog-delta-lake.vercel.app/

## Test Execution Status

- PASS: Actual result matches the expected result.
- FAIL: Actual result differs from the expected result.
- BLOCKED: Test cannot be executed.
- NOT RUN: Test has not been executed.

## General Preconditions

- Application is accessible.
- Browser is Google Chrome unless otherwise specified.
- Use an isolated browser session with no existing trades.
- Initial demo account balance is $1,000 USD.
- Use fictional trading data only.
- Reset test data between independent test cases.

---

## TC-001 - Application Loading

- Priority: Critical
- Type: Smoke Testing

### Steps
1. Open the production URL.
2. Wait for the application to load.

### Expected Result
The application loads successfully and displays the
dashboard, charts, trade form, and trading journal.

- Actual Result: The application loaded successfully. The dashboard, charts, trade form, and trading journal were displayed correctly. All initial performance indicators matched the expected values.
- Status: PASSED
- Execution Date: 2026-12-09
- Environment: Production - Vercel
- Browser: Google Chrome (Incognito)

### Evidence

- [Dashboard](evidence/TC-001_01_Dashboard.png)
- [Trading Journal](evidence/TC-001_02_Trading_Journal.png)

---

## TC-002 - Register a Profitable Trade

- Priority: High
- Type: Functional Testing

### Steps
1. Select XAUUSD.
2. Select BUY.
3. Enter 0.05 lots.
4. Enter a net profit of 200 USD.
5. Click Save Trade.

### Expected Result
The trade appears in the journal.
The account balance increases to $1,200.
Net profit equals $200.

- Actual Result: The profitable trade was successfully
  registered in the trading journal. The account balance
  increased to $1,200, and net profit equals $200.
  All dashboard metrics updated correctly.
- Status: PASSED
- Execution Date: 2026-12-09

### Evidence
- [Dashboard](evidence/TC-002_01_Dashboard.png)
- [Trading Journal](evidence/TC-002_02_Trading_Journal.png)

---

## TC-003 - Register a Losing Trade

- Priority: High
- Type: Functional Testing

### Steps
1. Select XAUUSD.
2. Select SELL.
3. Enter 0.05 lots.
4. Enter a net profit of -25 USD.
5. Click Save Trade.

### Expected Result
The trade appears in the journal.
The account balance decreases to $975.
Net profit equals -$25.

- Actual Result: The losing SELL trade was successfully
  registered in the trading journal. The account balance
  decreased to $975, and net profit equals -$25.
- Status: PASSED
- Execution Date: 2026-12-09

### Evidence
- [Dashboard](evidence/TC-003_01_Dashboard.png)
- [Trading Journal](evidence/TC-003_02_Trading_Journal.png)

---

## TC-004 - Empty Profit Field

- Priority: High
- Type: Negative Testing

### Steps
1. Complete the asset, direction, and lot size fields.
2. Leave the profit field empty.
3. Click Save Trade.

### Expected Result
The application rejects the submission.
No trade is created.

- Actual Result: The application prevents trade submission when the Net Profit / Loss field is empty and displays the validation message "Please fill in this field". No trade is registered, and the account balance remains unchanged at $1,000.
- Status: PASSED
- Execution Date: 2026-12-09

### Evidence
- [Empty Profit Validation](evidence/TC-004_01_Empty_Profit_Validation.png)
---

## TC-005 - Zero Lot Size

- Priority: High
- Type: Boundary Value Testing

### Steps
1. Enter 0 as the lot size.
2. Enter 50 USD as net profit.
3. Click Save Trade.

### Expected Result
The application rejects the invalid lot size.
No trade is created.

- Actual Result: The application rejects a lot size of zero and displays the validation message "Value must be greater than or equal to 0.01." No trade is created.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Zero Lot Size Validation](evidence/TC-005_01_Zero_Lot_Size_Validation.png)

---

## TC-006 - Negative Lot Size

- Priority: High
- Type: Negative Testing

### Steps
1. Enter -0.05 as the lot size.
2. Enter 50 USD as net profit.
3. Click Save Trade.

### Expected Result
The application rejects the negative lot size.
No trade is created.

- Actual Result: The application rejects a negative lot size of -0.05 and displays the validation message "Value must be greater than or equal to 0.01." No trade is created.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Negative Lot Size Validation](evidence/TC-006_01_Negative_Lot_Size_Validation.png)

---

## TC-007 - Non-Numeric Input

- Priority: High
- Type: Negative Testing

### Steps
1. Attempt to enter alphabetic characters
   into the lot size and profit fields.
2. Attempt to save the trade.

### Expected Result
Invalid numeric input is prevented or rejected.
No invalid trade is created.

- Actual Result: The numeric fields prevent alphabetic input in both Lot Size and Net Profit / Loss. The application displays the validation message "Please fill in this field" and prevents trade submission. No invalid trade is created.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Non-Numeric Lot Size Validation](evidence/TC-007_01_Non_Numeric_Input_Validation.png)
- [Non-Numeric Profit Validation](evidence/TC-007_02_Non_Numeric_Profit_Validation.png)

---

## TC-008 - Edit an Existing Trade

- Priority: High
- Type: Functional Testing

### Steps
1. Register a trade with a profit of $50.
2. Click Edit.
3. Change the profit to $100.
4. Save the changes.

### Expected Result
The existing trade is updated without duplication.
The account balance equals $1,100.
Net profit equals $100.

- Actual Result: The existing trade is successfully updated from a net profit of $50 to $100 without duplication. The account balance is recalculated to $1,100, net profit equals $100, and the total number of trades remains at 1.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Original Trade](evidence/TC-008_01_Original_Trade.png)
- [Edited Trade](evidence/TC-008_02_Edited_Trade.png)
- [Updated Dashboard](evidence/TC-008_03_Dashboard.png)

---

## TC-009 - Delete an Existing Trade

- Priority: High
- Type: Functional Testing

### Steps
1. Register a trade with a profit of $50.
2. Click Delete.
3. Confirm the deletion.

### Expected Result
The trade is removed from the journal.
The account balance returns to $1,000.
Total trades equals 0.

- Actual Result: The application displays a deletion confirmation prompt. After confirmation, the existing trade is successfully removed from the Trading Journal. The account balance returns to $1,000, net profit equals $0, and the total number of trades equals 0.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Original Trade](evidence/TC-009_01_Original_Trade.png)
- [Delete Confirmation](evidence/TC-009_02_Delete_Confirmation.png)
- [Empty Trading Journal](evidence/TC-009_03_Empty_Journal.png)
- [Updated Dashboard](evidence/TC-009_04_Dashboard.png)
---
### Evidence Audit Note
- Re-execution Date: 2026-12-10
- Delete confirmation evidence was captured again
  during the evidence audit.
- Evidence link validation: PASSED.
---

## TC-010 - Cancel Trade Deletion

- Priority: Medium
- Type: Functional Testing

### Steps
1. Register a trade with a profit of $50.
2. Click Delete.
3. Cancel the confirmation dialog.

### Expected Result
The trade remains in the journal.
The account balance remains $1,050.

- Actual Result: The application displays a deletion confirmation dialog. After selecting Cancel, the trade remains in the Trading Journal without any modifications. The account balance remains at $1,050, net profit remains at $50, and the total number of trades remains at 1.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Original Trade](evidence/TC-010_01_Original_Trade.png)
- [Delete Confirmation](evidence/TC-010_02_Delete_Confirmation.png)
- [Trade Retained](evidence/TC-010_03_Trade_Retained.png)
- [Unchanged Dashboard](evidence/TC-010_04_Unchanged_Dashboard.png)

---

## TC-011 - Account Balance Calculation

- Priority: Critical
- Type: Data Validation Testing

### Steps
1. Register a trade with a profit of $200.
2. Register a trade with a loss of $25.

### Expected Result
Account balance = $1,175.

- Actual Result: The application correctly calculates the account balance after registering a profitable trade of $200 and a losing trade of $25. The final account balance equals $1,175, net profit equals $175, total trades equals 2, win rate equals 50%, and profit factor equals 8.00.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Profitable Trade](evidence/TC-011_01_Profitable_Trade.png)
- [Trading Journal](evidence/TC-011_02_Trading_Journal.png)
- [Updated Dashboard](evidence/TC-011_03_Dashboard.png)
---

## TC-012 - Net Profit Calculation

- Priority: Critical
- Type: Data Validation Testing

### Steps
1. Register a trade with a profit of $200.
2. Register a trade with a loss of $25.

### Expected Result
Net profit = $175.

- Actual Result: The application correctly calculates the net profit after registering a profitable trade of $200 and a losing trade of $25. The resulting net profit equals $175, matching the expected result.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-012_01_Trading_Journal.png)
- [Net Profit Calculation](evidence/TC-012_02_Net_Profit_Calculation.png)

---

## TC-013 - Win Rate Calculation

- Priority: Critical
- Type: Data Validation Testing

### Steps
1. Register two profitable trades.
2. Register two losing trades.

### Expected Result
Win rate = 50%.
Total trades = 4.

- Actual Result: The application correctly calculates the win rate after registering two profitable trades and two losing trades. The win rate equals 50%, and the total number of trades equals 4, matching the expected results.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-013_01_Trading_Journal.png)
- [Win Rate Calculation](evidence/TC-013_02_Win_Rate_Calculation.png)
---

## TC-014 - Maximum Drawdown Calculation

- Priority: Critical
- Type: Data Validation Testing

### Steps
1. Start with a balance of $1,000.
2. Register a profit of $200.
3. Register a loss of $25.

### Expected Result
Peak balance = $1,200.
Current balance = $1,175.
Maximum drawdown = 2.08%.

- Actual Result: The application correctly calculates the maximum drawdown after registering a profitable trade of $200 followed by a losing trade of $25. The peak balance equals $1,200, the current balance equals $1,175, and the maximum drawdown equals 2.08%, matching the expected results.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Peak Balance](evidence/TC-014_01_Peak_Balance.png)
- [Trading Journal](evidence/TC-014_02_Trading_Journal.png)
- [Maximum Drawdown Calculation](evidence/TC-014_03_Maximum_Drawdown_Calculation.png)

---
### Evidence Audit Note
- Re-execution Date: 2026-12-10
- Peak balance and maximum drawdown screenshots
  were captured again during the evidence audit.
- Evidence link validation: PASSED.

---

## TC-015 - Profit Factor Calculation

- Priority: Critical
- Type: Data Validation Testing

### Steps
1. Register a profit of $200.
2. Register a loss of $25.

### Expected Result
Profit factor = 200 / 25 = 8.00.

- Actual Result: The application correctly calculates the profit factor after registering a profitable trade of $200 and a losing trade of $25. The resulting profit factor equals 8.00, matching the expected result.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-015_01_Trading_Journal.png)
- [Profit Factor Calculation](evidence/TC-015_02_Profit_Factor_Calculation.png)

---

## TC-016 - Equity Curve Accuracy

- Priority: High
- Type: Data Visualization Testing

### Steps
1. Register a profit of $200.
2. Register a loss of $25.
3. Inspect the equity curve.

### Expected Result
The chart displays the following balance sequence:
$1,000 -> $1,200 -> $1,175.

- Actual Result: The equity curve correctly displays the account balance progression from $1,000 to $1,200 after registering a profitable trade of $200, and subsequently to $1,175 after registering a losing trade of $25. The chart accurately represents the expected balance sequence.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-016_01_Trading_Journal.png)
- [Equity Curve Accuracy](evidence/TC-016_02_Equity_Curve_Accuracy.png)
- [Equity Curve Tooltip](evidence/TC-016_03_Equity_Curve_Tooltip.png)
---

## TC-017 - Daily Profit and Loss Aggregation

- Priority: High
- Type: Data Validation Testing

### Steps
1. Register a profit of $200.
2. Register a loss of $25 on the same day.
3. Inspect the daily profit and loss chart.

### Expected Result
The daily aggregated result equals $175.

- Actual Result: The application correctly aggregates the profit of $200 and the loss of $25 registered on the same day. The daily profit and loss chart displays a single aggregated result of $175, matching the expected result.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-017_01_Trading_Journal.png)
- [Daily P&L Aggregation](evidence/TC-017_02_Daily_PnL_Aggregation.png)
- [Daily P&L Tooltip](evidence/TC-017_03_Daily_PnL_Tooltip.png)

---

## TC-018 - Data Persistence

- Priority: High
- Type: Functional Testing

### Steps
1. Register a trade with a profit of $50.
2. Refresh the browser.
3. Inspect the journal and dashboard.

### Expected Result
The trade remains available after refreshing.
The account balance remains $1,050.

- Actual Result: The application successfully retains the registered trade after refreshing the browser. The trading journal preserves the original trade data, and the account balance remains at $1,050. The application correctly maintains data persistence, matching the expected results.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Journal Before Refresh](evidence/TC-018_01_Journal_Before_Refresh.png)
- [Dashboard Before Refresh](evidence/TC-018_02_Dashboard_Before_Refresh.png)
- [Journal After Refresh](evidence/TC-018_03_Journal_After_Refresh.png)
- [Dashboard After Refresh](evidence/TC-018_04_Dashboard_After_Refresh.png)

---

## TC-019 - CSV Export

- Priority: High
- Type: Functional Testing

### Steps
1. Register two trades.
2. Click Export CSV.
3. Open the downloaded file in Microsoft Excel.

### Expected Result
A CSV file is downloaded successfully.
The exported records match the trading journal.
Columns and numeric values are readable.

- Actual Result: The application successfully exports the registered trades to a CSV file. The downloaded file opens correctly in Microsoft Excel, and the exported records match the trading journal. All columns and numeric values are readable, matching the expected results.
- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Trading Journal](evidence/TC-019_01_Trading_Journal.png)
- [CSV Download](evidence/TC-019_02_CSV_Download.png)
- [CSV Excel Validation](evidence/TC-019_03_CSV_Excel_Validation.png)
- [Exported CSV File](evidence/TC-019_04_Exported_Trades.csv)

---

## TC-020 - Responsive Design

- Priority: Medium
- Type: Usability and Compatibility Testing

### Steps
1. Open the application in Google Chrome.
2. Open Developer Tools.
3. Enable the device toolbar.
4. Test desktop, tablet, and mobile screen sizes.
5. Repeat the core navigation checks in Microsoft Edge.

### Expected Result
The interface remains readable and usable.
Essential controls remain accessible.
No unintended page overflow or overlapping elements occur.

### Actual Result
The application remained readable and usable across
all five tested viewport resolutions in Google Chrome.

Essential controls remained accessible, and no
unintended page overflow or overlapping elements
were observed.

Core navigation and trade registration were
successfully validated in Microsoft Edge.

- Status: PASSED
- Execution Date: 2026-12-10

### Evidence
- [Desktop 1920x1080](evidence/TC-020_01_Desktop_1920x1080.png)
- [Laptop 1366x768](evidence/TC-020_02_Laptop_1366x768.png)
- [Tablet 768x1024](evidence/TC-020_03_Tablet_768x1024.png)
- [Mobile 390x844](evidence/TC-020_04_Mobile_390x844.png)
- [Small Mobile 320x568](evidence/TC-020_05_Small_Mobile_320x568.png)
- [Edge Dashboard](evidence/TC-020_06_Edge_Dashboard.png)
- [Edge Trading Journal](evidence/TC-020_07_Edge_Trading_Journal.png)
---


## Execution Summary

| Metric | Total |
|---|---|
| Total Test Cases | 20 |
| Passed | 19 |
| Failed | 0 |
| Blocked | 0 |
| Not Run | 1 |
| Execution Progress | 95% |













