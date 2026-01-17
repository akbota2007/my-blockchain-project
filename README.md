# Blockchain Assignment 3 - Complete Solution

## Project Structure

```
blockchain-assignment/
├── contracts/
│   └── SimpleToken.sol
├── scripts/
│   └── deploy.js
├── test/
│   └── SimpleToken.test.js
├── frontend/
│   ├── basic-dapp.html
│   └── full-token-dapp.html
├── docs/
│   ├── theoretical-answers.md
│   ├── security-discussion.md
│   ├── erc-standards.md
│   ├── literature-review.md
│   ├── methodological-design.md
│   ├── blockchain-architecture.md
│   └── consensus-comparison.md
├── presentation/
│   └── consensus-comparison.html
├── hardhat.config.js
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox dotenv hardhat-gas-reporter
```

### 2. Initialize Hardhat

```bash
npx hardhat
# Select "Create a JavaScript project"
```

### 3. Configure Environment

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

### 4. Compile Contracts

```bash
npx hardhat compile
```

### 5. Run Tests

```bash
npx hardhat test
```

Expected output:
```
  SimpleToken
    Deployment
      ✓ Should set the correct token name and symbol
      ✓ Should assign total supply to owner
      ✓ Should have correct decimals
    Transfers
      ✓ Should transfer tokens between accounts
      ✓ Should emit Transfer event
      ✓ Should fail if sender doesn't have enough tokens
      ...
  
  36 passing (2s)
```

### 6. Generate Gas Report

```bash
REPORT_GAS=true npx hardhat test
```

### 7. Deploy to Local Network

Terminal 1:
```bash
npx hardhat node
```

Terminal 2:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

Copy the deployed contract address and update it in the HTML files.

### 8. Run Frontend

Open `frontend/basic-dapp.html` or `frontend/full-token-dapp.html` in a browser.

Make sure MetaMask is:
- Installed
- Connected to localhost:8545
- Using one of the Hardhat test accounts

### 9. View Presentation

Open `presentation/consensus-comparison.html` in a browser.

## Testing Checklist

- [x] Contract compiles without errors
- [x] All unit tests pass
- [x] Gas reporter generates output
- [x] Contract deploys successfully
- [x] Basic dApp connects to MetaMask
- [x] Basic dApp reads contract data
- [x] Full dApp transfers tokens
- [x] Full dApp estimates gas
- [x] Full dApp listens to events
- [x] Presentation displays all slides

## Documentation Structure

### Theoretical Answers (Part 1)
- Web3.js vs Ethers.js (8-12 paragraphs) ✓
- Ethereum Network Connection (5-7 paragraphs) ✓
- Transaction Lifecycle (6-8 paragraphs with diagram) ✓

### Security Discussion (Part 2 Task B)
- RPC exposure dangers ✓
- XSS risks ✓
- Signature replay ✓
- Key extraction attacks ✓
- Modern wallet mitigation ✓

### ERC Standards (Part 4 Section B)
- ERC-20 conceptual model ✓
- ERC-721 architecture ✓
- Interface definitions ✓
- State management ✓
- Security assumptions ✓
- Gas differences ✓
- Metadata patterns ✓

### Literature Review (Part 6)
- 8+ peer-reviewed papers cited ✓
- Decentralized systems ✓
- Ethereum architecture ✓
- JavaScript blockchain interaction ✓
- Full-stack development ✓

### Methodological Design (Part 6)
- System architecture ✓
- Data flow diagrams ✓
- Smart contract structure ✓
- Libraries & frameworks ✓
- Security methodology ✓
- Threat model ✓
- Testing methodology ✓

### Blockchain Architecture (Part 7 Section A)
- Block structure ✓
- Merkle trees ✓
- Chain links ✓
- Networking ✓
- Transaction propagation ✓
- Mining (PoW) ✓
- Validation (PoS) ✓
- Fork choice rules ✓

### Consensus Comparison (Part 7 Section B)
- PoW analysis ✓
- PoS analysis ✓
- DPoS analysis ✓
- Security guarantees ✓
- Attack surfaces ✓
- Finality ✓
- Decentralization tradeoffs ✓
- Economic incentives ✓
- Hardware requirements ✓

## Submission Package

Create ZIP file containing:

1. **Code Files**
   - SimpleToken.sol
   - deploy.js
   - SimpleToken.test.js
   - hardhat.config.js
   - package.json

2. **Frontend**
   - basic-dapp.html
   - full-token-dapp.html

3. **Documentation**
   - All markdown files from docs/
   - README.md

4. **Presentation**
   - consensus-comparison.html

5. **Screenshots**
   - Contract deployment
   - Test results
   - Gas reports
   - Frontend dApp interactions

## Notes

- Replace contract address in HTML files after deployment
- Use Hardhat test accounts for local testing
- Never commit .env file with real keys
- Screenshots should show successful execution
- Gas reports included in test output

## Contact

For issues or questions about this assignment solution, please review the documentation files in the docs/ folder.