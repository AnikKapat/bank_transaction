# 💳 Bank Transaction Backend

A secure banking backend built using **Node.js, Express.js, MongoDB, JWT Authentication, and Ledger-Based Accounting**.

This project simulates core banking operations such as account creation, balance management, fund transfers, transaction tracking, and idempotent transaction processing while maintaining transaction integrity through a ledger system.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

## Account Management

- Create Account
- View User Accounts
- Account Ownership Verification
- Balance Retrieval

## Transaction Processing

- Initial Account Funding
- Money Transfer Between Accounts
- Insufficient Balance Validation
- Idempotent Transaction Handling

## Ledger Accounting

- Credit Entries
- Debit Entries
- Balance Calculation from Ledger Records
- Transaction Traceability

## Security

- JWT-based Authorization
- Account-Level Access Control
- Duplicate Transaction Prevention
- Validation & Error Handling

---

# 🏗️ System Architecture

```text
User
 │
 ▼
Authentication (JWT)
 │
 ▼
Account
 │
 ▼
Transaction
 │
 ├── Debit Ledger
 │
 └── Credit Ledger
 │
 ▼
Balance Calculation
```

---

# 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| Node.js | Runtime |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| Nodemailer | Email Service |
| Thunder Client / Postman | API Testing |

---

# 📁 Project Structure

```text
bank_transaction
│
├── scripts/
│   └── list_accounts.js
│
├── src
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── account.controller.js
│   │   ├── auth.controller.js
│   │   └── transactions.controller.js
│   │
│   ├── middleware
│   │   └── auth.middleware.js
│   │
│   ├── models
│   │   ├── account.model.js
│   │   ├── blacklist.model.js
│   │   ├── ledger.model.js
│   │   ├── transaction.model.js
│   │   └── user.model.js
│   │
│   ├── routes
│   │   ├── accounts.routes.js
│   │   ├── auth.routes.js
│   │   └── transactions.routes.js
│   │
│   ├── services
│   │   └── email.service.js
│   │
│   └── app.js
│
├── server.js
├── package.json
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file using `.env.example`.

```env
PORT=5000
HOST=0.0.0.0

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASSWORD=your_app_password
```

---

# 📦 Installation

Clone the repository:

```bash
git clone <repository_url>
```

Move into project directory:

```bash
cd bank_transaction
```

Install dependencies:

```bash
npm install
```

Start MongoDB.

Run the server:

```bash
npm start
```

or

```bash
npm run dev
```

Expected Output:

```bash
Connected to MongoDB
Server running on port 5000
```

---

# 🔐 Authentication APIs

## Register User

### Endpoint

```http
POST /api/auth/register
```

### Request

```json
{
  "fullname": "Alice Doe",
  "email": "alice@example.com",
  "password": "Alice@123"
}
```

---

## Login User

### Endpoint

```http
POST /api/auth/login
```

### Request

```json
{
  "email": "alice@example.com",
  "password": "Alice@123"
}
```

### Response

```json
{
  "token": "JWT_TOKEN"
}
```

Use the token for all protected routes:

```http
Authorization: Bearer JWT_TOKEN
```

---

# 🏦 Account APIs

## Create Account

### Endpoint

```http
POST /api/accounts
```

---

## Get User Accounts

### Endpoint

```http
GET /api/accounts
```

### Example Response

```json
{
  "accounts": [
    {
      "_id": "ACCOUNT_ID"
    }
  ]
}
```

---

## Get Account Balance

### Endpoint

```http
GET /api/accounts/balance/:accountId
```

### Example

```http
GET /api/accounts/balance/ACCOUNT_ID
```

### Response

```json
{
  "balance": 500
}
```

---

# 💸 Transaction APIs

## Initial Funding

Adds money into an account.

### Endpoint

```http
POST /api/transactions/system/initial-funds
```

### Request

```json
{
  "toAccount": "ACCOUNT_ID",
  "amount": 500,
  "idempotencyKey": "alice-init-001"
}
```

### Response

```json
{
  "message": "Initial funds transaction completed successfully"
}
```

---

## Transfer Money

### Endpoint

```http
POST /api/transactions
```

### Request

```json
{
  "fromAccount": "ALICE_ACCOUNT_ID",
  "toAccount": "JOHN_ACCOUNT_ID",
  "amount": 100,
  "idempotencyKey": "alice-john-001"
}
```

### Response

```json
{
  "message": "Transaction completed successfully"
}
```

---

# 📖 Ledger Accounting

Every transaction creates ledger entries.

Example:

Alice sends ₹100 to John.

### Debit Ledger

```json
{
  "account": "Alice",
  "amount": 100,
  "type": "debit"
}
```

### Credit Ledger

```json
{
  "account": "John",
  "amount": 100,
  "type": "credit"
}
```

Balance is calculated using:

```text
Balance = Total Credits - Total Debits
```

---

# 🔄 Idempotency

Every transaction requires a unique idempotency key.

Example:

```json
{
  "idempotencyKey": "alice-john-001"
}
```

Submitting the same request twice will not create duplicate transactions.

This prevents accidental double payments.

---

# 🧪 Testing Guide

The following scenarios were successfully verified.

---

## Test 1 — User Registration

Create:

- Alice
- John
- Lucy

Verify users are stored in MongoDB.

---

## Test 2 — Account Creation

Create accounts for:

- Alice
- John
- Lucy

Verify account documents are created.

---

## Test 3 — Initial Funding

Fund each account:

```json
{
  "amount": 500
}
```

Expected balances:

```text
Alice = 500
John = 500
Lucy = 500
```

---

## Test 4 — Money Transfer

Alice transfers ₹100 to John.

Request:

```json
{
  "fromAccount": "ALICE_ACCOUNT_ID",
  "toAccount": "JOHN_ACCOUNT_ID",
  "amount": 100,
  "idempotencyKey": "alice-john-001"
}
```

Expected Result:

```text
Alice = 400
John = 600
```

Verify:

- Transaction document created
- Debit ledger created
- Credit ledger created

---

## Test 5 — Insufficient Funds

Attempt:

```json
{
  "amount": 10000
}
```

Expected:

```json
{
  "message": "Insufficient balance"
}
```

Verify:

- No transaction created
- No ledger entries created

---

## Test 6 — Idempotency

Send the same transaction request twice.

Expected:

```text
Only one transaction executes.
```

No duplicate ledger records should be created.

---

## Test 7 — Authorization

Login as Alice.

Attempt to access John's account balance.

Expected:

```json
{
  "message": "Account not found"
}
```

Users can only access their own accounts.

---

# 🌐 Deployment Verification

After deployment, replace:

```text
http://localhost:5000
```

with:

```text
https://your-domain.com
```

Repeat the following tests:

1. Register User
2. Login User
3. Create Account
4. Initial Funding
5. Balance Check
6. Transfer Money
7. Insufficient Balance Test
8. Idempotency Test
9. Account Ownership Verification

Expected behavior should remain identical.

---

# 🐞 Bugs Fixed During Testing

The following issues were identified and fixed during testing:

### Transaction Route Typo

```text
/system/inital-funds
```

Fixed to:

```text
/system/initial-funds
```

### Ledger Enum Mismatch

```text
DEBIT / CREDIT
```

Fixed to:

```text
debit / credit
```

### Balance Calculation Issue

Balance aggregation logic updated to correctly process ledger entry types.

### Initial Funding Logic

Initial funding was updated to correctly create a credit entry without creating an invalid debit entry from the same account.

---

# 🔮 Future Improvements

- Transaction History API
- Account Statements
- Admin Dashboard
- Audit Logs
- Docker Support
- Unit Testing
- Integration Testing
- CI/CD Pipeline
- Multi-Currency Support
- Real-Time Notifications

---

# 👨‍💻 Author

**Anik Kapat**

Electronics & Communication Engineering  
Haldia Institute of Technology

Tech Stack:

- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Ledger-Based Accounting

---

## 📄 License

This project is intended for educational and learning purposes.