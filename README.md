
# TradeLog — Trading Performance Dashboard

**Track. Analyze. Improve.**

TradeLog is a web-based trading journal and performance analytics dashboard designed to help traders track their operations, evaluate performance, and improve decision-making through data visualization.

## Features

- Interactive performance dashboard
- Account balance tracking
- Net profit and loss calculation
- Win rate calculation
- Maximum drawdown calculation
- Profit factor calculation
- Interactive equity curve
- Daily profit and loss visualization
- Trade registration, editing, and deletion
- CSV export for Excel and further data analysis
- Responsive dark-themed user interface

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Recharts
- Git

## Performance Metrics

| Metric | Description |
|---|---|
| Account Balance | Initial balance plus accumulated net profit |
| Net Profit | Total profit and loss across all trades |
| Win Rate | Percentage of profitable trades |
| Max Drawdown | Largest percentage decline from a historical balance peak |
| Total Trades | Number of registered trades |
| Profit Factor | Gross profit divided by gross loss |

## Installation

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Quality Assurance

The following scenarios are part of the manual testing checklist:

- [ ] Register a valid trade
- [ ] Reject empty or invalid input values
- [ ] Edit an existing trade
- [ ] Delete an existing trade
- [ ] Verify automatic performance metric updates
- [ ] Validate equity curve calculations
- [ ] Validate maximum drawdown calculations
- [ ] Verify daily profit and loss aggregation
- [ ] Verify CSV export compatibility with Excel
- [ ] Verify responsive layout

## Future Improvements

- Custom account balance settings
- Advanced trading statistics
- Date and asset filters
- Trading psychology and discipline tracking
- Multiple trading accounts
- Database integration
- Automated testing
- MetaTrader integration

## Project Status

Version 1.0 — Minimum Viable Product (MVP)

This project is intended for educational, portfolio, and trading performance analysis purposes. It does not execute live trades.

## Author

**Eduardo Botero**

International Business | Data Analytics & Software QA Student

Developed as a personal portfolio project combining financial markets, software development, data visualization, and quality assurance.
