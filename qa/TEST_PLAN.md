
# TradeLog - Software Quality Assurance Test Plan

## 1. Project Information

- Project Name: TradeLog
- Version: 1.0
- Document Version: 1.0
- Author: Eduardo Botero
- Date: December 9, 2026
- Application Type: Web Application
- Technology: React, JavaScript, Vite
- Repository: https://github.com/Alameda-Slim/tradelog
- Production URL: https://tradelog-delta-lake.vercel.app/

## 2. Project Overview

TradeLog is a trading journal and financial analytics
dashboard designed to collect, organize, and transform
trading data into actionable insights.

The application helps traders evaluate capital management,
monitor financial performance, identify trading patterns,
and improve data-driven decision-making.

## 3. Testing Objectives

- Verify the functionality of the application.
- Validate the accuracy of financial calculations.
- Ensure trading records are managed correctly.
- Identify software defects and usability issues.
- Verify data persistence.
- Evaluate the stability of the production environment.

## 4. Scope of Testing

### In Scope

- Trade registration.
- Input validation.
- Trade editing.
- Trade deletion.
- Account balance calculations.
- Net profit and loss calculations.
- Win rate calculations.
- Maximum drawdown calculations.
- Profit factor calculations.
- Equity curve visualization.
- Daily profit and loss aggregation.
- Local data persistence.
- CSV export functionality.
- Responsive design.

### Out of Scope

- Broker integrations.
- Automated trade execution.
- User authentication.
- Cloud database synchronization.
- Advanced security and load testing.

## 5. Testing Types

- Functional Testing
- Smoke Testing
- Regression Testing
- Exploratory Testing
- Usability Testing
- Boundary Value Testing
- Data Validation Testing
- Compatibility Testing

## 6. Test Environment

- Operating System: Windows
- Primary Browser: Google Chrome
- Additional Browser: Microsoft Edge
- Development Environment: Visual Studio Code
- Version Control: Git and GitHub
- Hosting Platform: Vercel
- Testing Approach: Manual Testing
- Initial Demo Account Balance: $1,000 USD

## 7. Entry Criteria

- Application successfully deployed.
- Production URL accessible.
- Core application features implemented.
- Test cases documented.
- Test data prepared.

## 8. Exit Criteria

- All planned test cases executed.
- All critical and high-severity defects resolved.
- Financial calculations validated.
- Test evidence documented.
- Final QA report completed.
- Remaining known issues documented.

## 9. Test Deliverables

- TEST_PLAN.md
- TEST_CASES.md
- TEST_REPORT.md
- Defect reports, if applicable.
- Test execution evidence.

## 10. Risks and Limitations

- Manual testing may not cover every possible scenario.
- Browser storage may be cleared by the user.
- Financial calculations depend on accurate input data.
- Cross-browser behavior may vary.
- Automated regression testing is not yet implemented.

## 11. Test Status

Status: Planned

Formal test execution is pending.
Results will be documented in the QA Test Report.
