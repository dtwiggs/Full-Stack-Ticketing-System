// ==========================================
// MongoDB Database Setup
// ==========================================

db = db.getSiblingDB("ticketing_db");

// Create collection if it does not exist
if (!db.getCollectionNames().includes("event_content")) {
    db.createCollection("event_content");
}

// Create indexes
db.event_content.createIndex(
    { eventId: 1 },
    { unique: true }
);

db.event_content.createIndex({ tags: 1 });

db.event_content.createIndex({ "speakers.name": 1 });

db.event_content.createIndex({ genres: 1 });

db.event_content.createIndex({ "reviews.rating": 1 });

print("MongoDB setup completed successfully.");