// Database schema for Tournaments, Sports, Teams, Matches, and Players

const Tournaments = {
    id: Number,  // Unique identifier for each tournament
    name: String, // Name of the tournament
    startDate: Date, // Start date of the tournament
    endDate: Date, // End date of the tournament
    location: String, // Location where the tournament is held
    teams: [Number] // Array of team IDs participating in the tournament
};

const Sports = {
    id: Number,  // Unique identifier for each sport
    name: String, // Name of the sport
    rules: String // Description of rules for the sport
};

const Teams = {
    id: Number, // Unique identifier for each team
    name: String, // Name of the team
    players: [Number], // Array of player IDs that belong to the team
    sportId: Number // ID of the sport the team is associated with
};

const Matches = {
    id: Number, // Unique identifier for each match
    tournamentId: Number, // ID of the tournament the match is part of
    teamAId: Number, // ID of team A
    teamBId: Number, // ID of team B
    matchDate: Date, // Date and time of the match
    score: { teamA: Number, teamB: Number } // Score for team A and team B
};

const Players = {
    id: Number, // Unique identifier for each player
    name: String, // Player's name
    age: Number, // Player's age
    teamId: Number // ID of the team the player belongs to
};