# Problem Faced

### Problem : `Transaction numbers are only allowed on a replica set member or mongos`
### Solution : 
1. Ensure You Are Using a Replica Set
Transactions in MongoDB are only supported in replica sets or sharded clusters.
2. If you're running a standalone MongoDB instance, you need to convert it into a replica set.

### Explanation : 
- At first I was using `mongodb://localhost:27017` but I realized that I have to change it into `mongodb+srv://explorer:explorer@backendproject.kqut3hv.mongodb.net/` because transactions only support in sharded clusters or replica sets not in standalone MongoDB instance.