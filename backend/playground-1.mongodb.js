
use("elzora");

// Create the five collections required for ELZORA
db.createCollection("users");
db.createCollection("products");
db.createCollection("categories");
db.createCollection("carts");
db.createCollection("orders");

// Display the created collections
db.getCollectionNames();
