// ==========================================
// MongoDB Updates and Deletes
// Full-Stack Ticketing System
// ==========================================

db = db.getSiblingDB("ticketing_db");

// Update 1: Modify an event description

print("\nUpdate 1: Update event description");

printjson(
    db.event_content.updateOne(
        { eventId: 1 },
        {
            $set: {
                description: "A live concert featuring Olivia Rodrigo performing her latest music and popular hits."
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 1 },
        { _id: 0, title: 1, description: 1 }
    )
);



// Update 2: Add a customer review

print("\nUpdate 2: Add customer review");

printjson(
    db.event_content.updateOne(
        { eventId: 5 },
        {
            $push: {
                reviews: {
                    userId: 3,
                    rating: 5,
                    comment: "Great atmosphere and amazing music!"
                }
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 5 },
        { _id: 0, title: 1, reviews: 1 }
    )
);



// Update 3: Add a unique event tag

print("\nUpdate 3: Add event tag");

printjson(
    db.event_content.updateOne(
        { eventId: 4 },
        {
            $addToSet: {
                tags: "Internships"
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 4 },
        { _id: 0, title: 1, tags: 1 }
    )
);



// Update 4: Modify a nested document

print("\nUpdate 4: Update festival amenities");

printjson(
    db.event_content.updateOne(
        { eventId: 8 },
        {
            $set: {
                "amenities.petFriendly": false
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 8 },
        { _id: 0, title: 1, amenities: 1 }
    )
);


// Update 5: Modify an existing customer review

print("\nUpdate 5: Update customer review");

printjson(
    db.event_content.updateOne(
        {
            eventId: 3,
            "reviews.userId": 7
        },
        {
            $set: {
                "reviews.$.rating": 4,
                "reviews.$.comment": "Good game and an enjoyable experience."
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 3 },
        { _id: 0, title: 1, reviews: 1 }
    )
);


// Update 6: Remove a customer review

print("\nUpdate 6: Remove customer review");

printjson(
    db.event_content.updateOne(
        { eventId: 5 },
        {
            $pull: {
                reviews: {
                    userId: 3
                }
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 5 },
        { _id: 0, title: 1, reviews: 1 }
    )
);



// Update 7: Remove an optional field

print("\nUpdate 7: Remove special effects field");

printjson(
    db.event_content.updateOne(
        { eventId: 10 },
        {
            $unset: {
                specialEffects: ""
            }
        }
    )
);

// Verify update
printjson(
    db.event_content.findOne(
        { eventId: 10 },
        { _id: 0, title: 1, specialEffects: 1 }
    )
);



// Delete 1: Create temporary event

print("\nDelete 1: Insert temporary event");

printjson(
    db.event_content.insertOne({
        eventId: 999,
        title: "Temporary Test Event",
        description: "Created to demonstrate document deletion.",
        tags: ["Test"],
        isTest: true,
        reviews: []
    })
);

// Verify insertion
printjson(
    db.event_content.findOne({ eventId: 999 })
);


// Delete temporary event

print("\nDelete 1: Delete temporary event");

printjson(
    db.event_content.deleteOne({
        eventId: 999,
        isTest: true
    })
);

// Verify deletion
printjson(
    db.event_content.findOne({ eventId: 999 })
);



// Delete 2: Insert multiple temporary documents

print("\nDelete 2: Insert temporary documents");

printjson(
    db.event_content.insertMany([
        {
            eventId: 1000,
            title: "Temporary Test Concert",
            tags: ["Test", "Music"],
            isTest: true,
            reviews: []
        },
        {
            eventId: 1001,
            title: "Temporary Test Conference",
            tags: ["Test", "Technology"],
            isTest: true,
            reviews: []
        },
        {
            eventId: 1002,
            title: "Temporary Test Workshop",
            tags: ["Test", "Education"],
            isTest: true,
            reviews: []
        }
    ])
);

// Verify insertion
printjson(
    db.event_content.find({
        isTest: true
    }).toArray()
);


// Delete multiple temporary documents

print("\nDelete 2: Delete temporary documents");

printjson(
    db.event_content.deleteMany({
        eventId: { $in: [1000, 1001, 1002] },
        isTest: true
    })
);

// Verify deletion
printjson(
    db.event_content.find({
        isTest: true
    }).toArray()
);




// ==========================================
// Final Verification
// ==========================================

print("\nFinal event document count:");

printjson(
    db.event_content.countDocuments()
);

print("\nRemaining event documents:");

printjson(
    db.event_content.find(
        {},
        {
            _id: 0,
            eventId: 1,
            title: 1
        }
    ).sort({ eventId: 1 }).toArray()
);

print("\nUpdates and deletes completed successfully.");