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

// ==========================================
// Insert Remaining Event Documents
// ==========================================

db.event_content.insertMany([

    // Event 3: LA Lakers vs LA Clippers
    {
        eventId: 3,
        title: "LA Lakers vs LA Clippers",

        description: "A professional basketball game featuring two rival Los Angeles teams.",

        tags: [
            "Sports",
            "Basketball",
            "NBA",
            "Live Entertainment"
        ],

        sport: "Basketball",
        league: "NBA",

        teams: {
            home: "Los Angeles Lakers",
            away: "Los Angeles Clippers"
        },

        schedule: [
            {
                time: "17:30",
                session: "Doors Open"
            },
            {
                time: "18:30",
                session: "Tipoff"
            }
        ],

        familyFriendly: true,

        reviews: []
    },


    // Event 4: CSUN Job Fair
    {
        eventId: 4,
        title: "CSUN Job Fair",

        description: "A career fair connecting university students and recent graduates with potential employers and internship opportunities.",

        tags: [
            "Career",
            "Networking",
            "Education",
            "Employment"
        ],

        departments: [
            "Computer Science",
            "Engineering",
            "Business",
            "Mathematics"
        ],

        exhibitors: [
            {
                name: "NASA JPL",
                industry: "Aerospace",
                opportunities: [
                    "Internship",
                    "Full-Time"
                ]
            },
            {
                name: "Microsoft",
                industry: "Technology",
                opportunities: [
                    "Internship",
                    "Full-Time"
                ]
            },
            {
                name: "Northrop Grumman",
                industry: "Engineering",
                opportunities: [
                    "Internship"
                ]
            }
        ],

        schedule: [
            {
                time: "10:00",
                session: "Employer Networking",
                room: "Main Hall"
            },
            {
                time: "12:00",
                session: "Resume Workshop",
                room: "Room A"
            },
            {
                time: "14:00",
                session: "Interview Preparation",
                room: "Room B"
            }
        ],

        reviews: []
    },


    // Event 5: Noah Kahan End of August Tour
    {
        eventId: 5,
        title: "Noah Kahan End of August Tour",

        description: "A live concert featuring Noah Kahan and his folk-inspired alternative music.",

        tags: [
            "Music",
            "Concert",
            "Folk",
            "Live Entertainment"
        ],

        performers: [
            "Noah Kahan"
        ],

        genres: [
            "Folk",
            "Indie Folk",
            "Alternative"
        ],

        ageRestriction: 0,

        schedule: [
            {
                time: "19:00",
                session: "Doors Open",
                stage: "Main Stage"
            },
            {
                time: "20:00",
                session: "Noah Kahan",
                stage: "Main Stage"
            }
        ],

        reviews: []
    },


    // Event 6: Save the World
    {
        eventId: 6,
        title: "Save the World",

        description: "An interactive workshop focused on environmental sustainability, climate change, and practical ways to reduce environmental impact.",

        tags: [
            "Environment",
            "Sustainability",
            "Education",
            "Climate Change"
        ],

        instructors: [
            {
                name: "Rachel Green",
                specialization: "Environmental Science"
            },
            {
                name: "Daniel Brooks",
                specialization: "Renewable Energy"
            }
        ],

        skillLevel: "Beginner",

        prerequisites: [],

        materials: [
            "Notebook",
            "Reusable Water Bottle"
        ],

        learningObjectives: [
            "Understand environmental sustainability",
            "Learn ways to reduce carbon emissions",
            "Develop sustainable everyday habits"
        ],

        schedule: [
            {
                time: "10:00",
                session: "Introduction to Sustainability",
                room: "Main Room"
            },
            {
                time: "11:00",
                session: "Climate Change Discussion",
                room: "Main Room"
            },
            {
                time: "13:00",
                session: "Sustainability Group Activity",
                room: "Workshop Room"
            }
        ],

        reviews: []
    },


    // Event 7: Cybersecurity Summit
    {
        eventId: 7,
        title: "Cybersecurity Summit",

        description: "A technology conference exploring cybersecurity threats, data protection, and modern security practices.",

        tags: [
            "Technology",
            "Cybersecurity",
            "Networking",
            "Data Privacy"
        ],

        speakers: [
            {
                name: "Alex Morgan",
                organization: "SecureTech",
                topics: [
                    "Network Security",
                    "Threat Detection"
                ]
            },
            {
                name: "Maria Chen",
                organization: "TechAI",
                topics: [
                    "Artificial Intelligence",
                    "AI Security"
                ]
            },
            {
                name: "Kevin Williams",
                organization: "CyberDefense",
                topics: [
                    "Ethical Hacking",
                    "Penetration Testing"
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
                session: "Modern Cybersecurity Threats",
                room: "Room A"
            },
            {
                time: "13:00",
                session: "Ethical Hacking Demonstration",
                room: "Room B"
            },
            {
                time: "15:00",
                session: "Artificial Intelligence in Cybersecurity",
                room: "Grand Ballroom"
            }
        ],

        reviews: []
    },


    // Event 8: Spring Community Festival
    {
        eventId: 8,
        title: "Spring Community Festival",

        description: "A family-friendly community festival featuring local businesses, food vendors, live entertainment, and outdoor activities.",

        tags: [
            "Community",
            "Family",
            "Food",
            "Live Entertainment"
        ],

        familyFriendly: true,

        activities: [
            "Live Music",
            "Arts and Crafts",
            "Face Painting",
            "Outdoor Games"
        ],

        vendors: [
            {
                name: "Sunny Side Tacos",
                type: "Food"
            },
            {
                name: "Sweet Treats Bakery",
                type: "Desserts"
            },
            {
                name: "Local Art Collective",
                type: "Arts and Crafts"
            }
        ],

        amenities: {
            parking: true,
            restrooms: true,
            wheelchairAccessible: true,
            petFriendly: true
        },

        schedule: [
            {
                time: "11:00",
                session: "Festival Opening"
            },
            {
                time: "12:00",
                session: "Live Music"
            },
            {
                time: "14:00",
                session: "Community Games"
            }
        ],

        reviews: []
    },


    // Event 9: University Research Symposium
    {
        eventId: 9,
        title: "University Research Symposium",

        description: "A university event showcasing student and faculty research across multiple academic disciplines.",

        tags: [
            "Research",
            "Education",
            "Science",
            "Technology"
        ],

        departments: [
            "Computer Science",
            "Biology",
            "Engineering",
            "Psychology"
        ],

        researchers: [
            {
                name: "Sarah Mitchell",
                department: "Computer Science",
                researchTopic: "Machine Learning for Fake News Detection"
            },
            {
                name: "Michael Lee",
                department: "Biology",
                researchTopic: "Environmental Conservation"
            },
            {
                name: "Jessica Adams",
                department: "Engineering",
                researchTopic: "Renewable Energy Systems"
            }
        ],

        schedule: [
            {
                time: "09:00",
                session: "Opening Remarks",
                room: "Main Auditorium"
            },
            {
                time: "10:00",
                session: "Student Research Presentations",
                room: "Room A"
            },
            {
                time: "13:00",
                session: "Research Poster Exhibition",
                room: "Exhibition Hall"
            },
            {
                time: "15:00",
                session: "Research Awards",
                room: "Main Auditorium"
            }
        ],

        reviews: []
    },


    // Event 10: Electronic Dance Music Night
    {
        eventId: 10,
        title: "Electronic Dance Music Night",

        description: "A live electronic music event featuring DJs, immersive lighting, and dance music performances.",

        tags: [
            "Music",
            "Concert",
            "Nightlife",
            "Live Entertainment"
        ],

        performers: [
            "DJ Nova",
            "Electric Pulse",
            "Midnight Frequency"
        ],

        genres: [
            "EDM",
            "House",
            "Techno",
            "Electronic"
        ],

        ageRestriction: 21,

        specialEffects: [
            "Laser Show",
            "LED Displays",
            "Fog Machines"
        ],

        schedule: [
            {
                time: "21:00",
                session: "DJ Nova",
                stage: "Main Stage"
            },
            {
                time: "22:00",
                session: "Electric Pulse",
                stage: "Main Stage"
            },
            {
                time: "23:30",
                session: "Midnight Frequency",
                stage: "Main Stage"
            }
        ],

        reviews: []
    }

]);


// ==========================================
// Populate Sample Reviews
// ==========================================

db.event_content.updateOne(
    { eventId: 1 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 1,
                        rating: 5,
                        comment: "Amazing performance!"
                    },
                    {
                        userId: 2,
                        rating: 4,
                        comment: "Great music and atmosphere."
                    },
                    {
                        userId: 3,
                        rating: 3,
                        comment: "Enjoyable but very crowded."
                    }
                ]
            }
        }
    }
);

db.event_content.updateOne(
    { eventId: 2 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 4,
                        rating: 5,
                        comment: "Very informative presentations."
                    },
                    {
                        userId: 5,
                        rating: 4,
                        comment: "Great networking opportunities."
                    }
                ]
            }
        }
    }
);

db.event_content.updateOne(
    { eventId: 3 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 6,
                        rating: 5,
                        comment: "An exciting basketball game!"
                    },
                    {
                        userId: 7,
                        rating: 2,
                        comment: "The seating experience could be improved."
                    }
                ]
            }
        }
    }
);

db.event_content.updateOne(
    { eventId: 5 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 8,
                        rating: 5,
                        comment: "Incredible live performance."
                    },
                    {
                        userId: 9,
                        rating: 5,
                        comment: "One of my favorite concerts."
                    }
                ]
            }
        }
    }
);

db.event_content.updateOne(
    { eventId: 7 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 10,
                        rating: 4,
                        comment: "Interesting cybersecurity topics."
                    },
                    {
                        userId: 11,
                        rating: 3,
                        comment: "Some presentations were too technical."
                    }
                ]
            }
        }
    }
);

db.event_content.updateOne(
    { eventId: 8 },
    {
        $push: {
            reviews: {
                $each: [
                    {
                        userId: 12,
                        rating: 5,
                        comment: "A great experience for the whole family."
                    },
                    {
                        userId: 13,
                        rating: 4,
                        comment: "Excellent food and activities."
                    }
                ]
            }
        }
    }
);

print("MongoDB sample data populated successfully.");