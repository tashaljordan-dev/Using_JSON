const travelItinerary = {
  "tripName": "European Summer Getaway",
  "traveler": {
    "name": "Tasha Jordan",
    "contact": {
      "email": "tasha.jordan@email.com",
      "phone": "314-555-7890"
    }
  },
  "destinations": [
    {
      "location": "Paris",
      "arrivalDate": "2026-06-10",
      "departureDate": "2026-06-15",
      "transportation": {
        "mode": "flight",
        "cost": 750
      },
      "activities": [
        {
          "title": "Visit the Eiffel Tower",
          "time": "10:00 AM"
        },
        {
          "title": "Louvre Museum Tour",
          "time": "2:00 PM"
        }
      ]
    },
    {
      "location": "Rome",
      "arrivalDate": "2026-06-16",
      "departureDate": "2026-06-21",
      "transportation": {
        "mode": "train",
        "cost": 120
      },
      "activities": [
        {
          "title": "Colosseum Tour",
          "time": "9:00 AM"
        },
        {
          "title": "Vatican City Visit",
          "time": "1:00 PM"
        }
      ]
    },
    {
      "location": "London",
      "arrivalDate": "2026-06-21",
      "departureDate": "2026-06-26",
      "transportation" : {
        "mode": "ferry",
        "cost": 50
      },
      "activities": [
        {
          "title": "Ride the London Eye",
          "time": "11:00 AM"
        },
        {
          "title": "Double Decker Bus Tour",
          "time": "2:30 PM"
        }
      ]
    }
  ]
}

console.log(travelItinerary);
