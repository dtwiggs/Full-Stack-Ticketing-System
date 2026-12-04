// ==========================================
// MongoDB Queries
// Full-Stack Ticketing System
// ==========================================


db = db.getSiblingDB("ticketing_db");

printjson(db.event_content.find(
    {
        tags: "Live Entertainment"
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        tags: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        "speakers.name": "Alex Morgan"
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        speakers: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        "reviews.rating": { $gte: 4 }
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        reviews: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        speakers: {
            $elemMatch: {
                organization: "SecureTech",
                topics: "Network Security"
            }
        }
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        speakers: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        genres: "Alternative"
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        performers: 1,
        genres: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        $or: [
            { familyFriendly: true },
            { ageRestriction: 0 }
        ]
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        familyFriendly: 1,
        ageRestriction: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        $and: [
            { tags: "Technology" },
            { tags: "Education" }
        ]
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        tags: 1
    }
).toArray());



printjson(db.event_content.find(
    {
        reviews: {
            $elemMatch: {
                rating: { $lte: 3 },
                comment: {
                    $exists: true,
                    $nin: ["", null]
                }
            }
        }
    },
    {
        _id: 0,
        eventId: 1,
        title: 1,
        reviews: 1
    }
).toArray());