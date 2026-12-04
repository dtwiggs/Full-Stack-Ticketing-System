// ==========================================
// MongoDB Sample Event Data
// ==========================================

db = db.getSiblingDB("ticketing_db");

db.event_content.insertOne({
    eventId: 1,
    title: "Olivia Rodrigo Unraveled Tour",

    description: "Olivia Rodrigo's 3rd album tour",

    tags: [
        "Music",
        "Live Entertainment",
        "Pop",
        "Concert"
    ],

    performers: [
        "Olivia Rodrigo",
        "Chappell Roan",
        "Sabrina Carpenter"
    ],

    genres: [
        "Rock",
        "Alternative",
        "Pop"
    ],

    ageRestriction: 18,

    schedule: [
        {
            time: "19:00",
            session: "Chappel Roan",
            stage: "Main Stage"
        },
        {
            time: "20:00",
            session: "Sabrina Carpenter",
            stage: "Main Stage"
        },
        {
            time: "21:30",
            session: "Olivia Rodrigo",
            stage: "Main Stage"
        }
    ],

    reviews: []
});

db.event_content.insertOne({
    eventId: 2,
    title: "NASA JPL ARCS Event",

    description: "A conference exploring artificial intelligence, machine learning, and modern data science techniques.",

    tags: [
        "AI",
        "Data Science",
        "Machine Learning",
        "Technology"
    ],

    speakers: [
        {
            name: "Maria Chen",
            organization: "NASA",
            topics: [
                "Generative AI",
                "Large Language Models"
            ]
        },
        {
            name: "David Patel",
            organization: "JPL",
            topics: [
                "Machine Learning",
                "Predictive Analytics"
            ]
        },
        {
            name: "Nhut Ho",
            organization: "ARCS",
            topics: [
                "Cloud Computing",
                "Data Engineering"
            ]
        }
    ],

    schedule: [
        {
            time: "09:00",
            session: "Opening Keynote",
            room: "Grand Ballroom"
        },
        {
            time: "10:30",
            session: "Generative AI",
            room: "Room A"
        },
        {
            time: "13:00",
            session: "Machine Learning Applications",
            room: "Room B"
        }
    ],

    reviews: []
});

