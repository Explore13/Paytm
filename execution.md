# Paytm

### Backend

`User : `

- Making user schema
- user controllers
- user routes
- tokenization using jwt
- adding signup and login routes
- middleware to verify the jwt
- route to get users from backend via firstname

`Account : `

- Make account schema
- account controllers
  - initialize balances on signup
  - create transaction function (transactions on DB)
  - view balances function
- create account routes
- learn about txns on db, solve problems faced during txns.

`DB : `

- Connect DB

#### Note : test all the endpoints in postman and solve if you faced any problem.

## Endpoints

### Signup :

  - Endpoint : ` http://localhost:3000/api/v1/user/signup`
  - Body :
    ```json
    {
      "username": "suryaghos169@gmail.com",
      "firstName": "Surya",
      "lastName": "Ghosh",
      "password": "password"
    }
    ```
  - Response :

### Signin :

  - Endpoint : ` http://localhost:3000/api/v1/user/signin`
  - Body :
    ```json
    {
      "username": "suryaghos169@gmail.com",
      "password": "password"
    }
    ```
  - Response :
    ```json
    {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NmRjYjEwMDBhZTMxMThjNWMxNmY0MzIiLCJpYXQiOjE3MjU4OTExNjh9.vr80Kkc6T-Xp9zEoPt4a1uUwh0aLLJYioP6sUZGA-0s"
    }
    ```

### Check Balance : 
  - Endpoint : ` http://localhost:3000/api/v1/account/balance`
  - Headers : 
    ```json
    Key : Authorization
    Value : Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NmRjYjEwMDBhZTMxMThjNWMxNmY0MzIiLCJpYXQiOjE3MjU3MzkyNjR9.3zg6oX7bhgxJ4h6qRTSDhRAU0H_86xm-xDYj9NdiVuQ
    ```

  - Response : 
    ```json
    {
    "balance": 2552.694410740898,
    "message": "Balance found successfully"
    }
    ```


### Money Transfer : 
  - Endpoint : ` http://localhost:3000/api/v1/account/transfer`
  - Body : 
    ```json
    {
    "to": "66dcb0cb0ae3118c5c16f42c",
    "amount": 2000
    }
    ```
  - Response : 
    ```json
    {
    "message": "Transaction Successful"
    }
    ```
    **or**
    ```json
    {
    "message": "Insufficient balance"
    }
    ```