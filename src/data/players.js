// src/data/players.js
// IPL 2026 - 52 Player Deck
// Role: BAT | BOWL | AR (All-Rounder)
// null values = stat not applicable for that role

const PLAYERS = [
  // ── BATTERS ──────────────────────────────────────────────────────────────
  { id:1,  name:"Heinrich Klaasen",          team:"SRH",  role:"BAT", photo:null,
    batting:{ runs:494, matches:11, innings:11, hs:69,  avg:54.89, sr:157.32, hundreds:0, fifties:5, fours:36, sixes:23 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:2,  name:"Abhishek Sharma",           team:"SRH",  role:"AR",  photo:null,
    batting:{ runs:475, matches:11, innings:11, hs:135, avg:47.50, sr:210.18, hundreds:1, fifties:3, fours:43, sixes:36 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:3,  name:"KL Rahul",                  team:"DC",   role:"BAT", photo:null,
    batting:{ runs:468, matches:11, innings:11, hs:152, avg:46.80, sr:180.00, hundreds:1, fifties:4, fours:48, sixes:24 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:4,  name:"Shubman Gill",              team:"GT",   role:"BAT", photo:null,
    batting:{ runs:462, matches:10, innings:10, hs:86,  avg:46.20, sr:160.42, hundreds:0, fifties:4, fours:44, sixes:20 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:5,  name:"Vaibhav Sooryavanshi",      team:"RR",   role:"BAT", photo:null,
    batting:{ runs:440, matches:11, innings:11, hs:103, avg:40.00, sr:236.56, hundreds:1, fifties:2, fours:38, sixes:40 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:6,  name:"B Sai Sudharsan",           team:"GT",   role:"BAT", photo:null,
    batting:{ runs:440, matches:11, innings:11, hs:100, avg:40.00, sr:157.71, hundreds:1, fifties:4, fours:44, sixes:20 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:7,  name:"Ishan Kishan",              team:"SRH",  role:"BAT", photo:null,
    batting:{ runs:409, matches:11, innings:11, hs:91,  avg:37.18, sr:186.76, hundreds:0, fifties:4, fours:41, sixes:22 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:8,  name:"Sanju Samson",              team:"CSK",  role:"BAT", photo:null,
    batting:{ runs:402, matches:10, innings:10, hs:115, avg:57.43, sr:167.50, hundreds:2, fifties:1, fours:42, sixes:21 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:9,  name:"Ryan Rickelton",            team:"MI",   role:"BAT", photo:null,
    batting:{ runs:380, matches:8,  innings:8,  hs:123, avg:54.29, sr:190.95, hundreds:1, fifties:2, fours:25, sixes:33 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:10, name:"Virat Kohli",               team:"RCB",  role:"BAT", photo:null,
    batting:{ runs:379, matches:10, innings:10, hs:81,  avg:47.38, sr:164.07, hundreds:0, fifties:3, fours:42, sixes:15 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:11, name:"Cooper Connolly",           team:"PBKS", role:"AR",  photo:null,
    batting:{ runs:377, matches:10, innings:9,  hs:107, avg:53.86, sr:171.36, hundreds:1, fifties:2, fours:31, sixes:26 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:12, name:"Mitchell Marsh",            team:"LSG",  role:"AR",  photo:null,
    batting:{ runs:366, matches:10, innings:10, hs:111, avg:36.60, sr:152.50, hundreds:1, fifties:1, fours:31, sixes:23 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:13, name:"Prabhsimran Singh",         team:"PBKS", role:"BAT", photo:null,
    batting:{ runs:364, matches:10, innings:9,  hs:80,  avg:45.50, sr:172.51, hundreds:0, fifties:4, fours:39, sixes:17 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:14, name:"Travis Head",               team:"SRH",  role:"BAT", photo:null,
    batting:{ runs:361, matches:11, innings:11, hs:76,  avg:32.82, sr:174.40, hundreds:0, fifties:2, fours:38, sixes:22 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:15, name:"Jos Buttler",               team:"GT",   role:"BAT", photo:null,
    batting:{ runs:348, matches:11, innings:11, hs:60,  avg:34.80, sr:151.97, hundreds:0, fifties:2, fours:35, sixes:18 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:16, name:"Shreyas Iyer",              team:"PBKS", role:"BAT", photo:null,
    batting:{ runs:333, matches:10, innings:9,  hs:71,  avg:47.57, sr:164.04, hundreds:0, fifties:4, fours:22, sixes:22 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:17, name:"Rajat Patidar",             team:"RCB",  role:"BAT", photo:null,
    batting:{ runs:318, matches:10, innings:9,  hs:63,  avg:39.75, sr:200.00, hundreds:0, fifties:3, fours:17, sixes:30 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:18, name:"Devdutt Padikkal",          team:"RCB",  role:"BAT", photo:null,
    batting:{ runs:316, matches:10, innings:9,  hs:61,  avg:39.50, sr:180.57, hundreds:0, fifties:3, fours:30, sixes:19 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:19, name:"Yashasvi Jaiswal",          team:"RR",   role:"BAT", photo:null,
    batting:{ runs:315, matches:11, innings:11, hs:77,  avg:35.00, sr:157.50, hundreds:0, fifties:3, fours:36, sixes:14 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:20, name:"Dhruv Jurel",               team:"RR",   role:"BAT", photo:null,
    batting:{ runs:314, matches:11, innings:11, hs:81,  avg:31.40, sr:155.45, hundreds:0, fifties:3, fours:30, sixes:14 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:21, name:"Priyansh Arya",             team:"PBKS", role:"BAT", photo:null,
    batting:{ runs:286, matches:9,  innings:9,  hs:93,  avg:31.78, sr:242.37, hundreds:0, fifties:2, fours:21, sixes:26 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:22, name:"Pathum Nissanka",           team:"DC",   role:"BAT", photo:null,
    batting:{ runs:278, matches:10, innings:10, hs:62,  avg:27.80, sr:158.86, hundreds:0, fifties:2, fours:33, sixes:12 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:23, name:"Tristan Stubbs",            team:"DC",   role:"BAT", photo:null,
    batting:{ runs:259, matches:11, innings:10, hs:60,  avg:43.17, sr:134.90, hundreds:0, fifties:2, fours:17, sixes:9 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:24, name:"Naman Dhir",                team:"MI",   role:"AR",  photo:null,
    batting:{ runs:256, matches:10, innings:10, hs:57,  avg:32.00, sr:150.59, hundreds:0, fifties:2, fours:25, sixes:10 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:25, name:"Washington Sundar",         team:"GT",   role:"AR",  photo:null,
    batting:{ runs:246, matches:11, innings:11, hs:55,  avg:41.00, sr:152.79, hundreds:0, fifties:1, fours:25, sixes:9 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:26, name:"Rinku Singh",               team:"KKR",  role:"BAT", photo:null,
    batting:{ runs:237, matches:10, innings:8,  hs:83,  avg:59.25, sr:145.40, hundreds:0, fifties:2, fours:22, sixes:9 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:27, name:"Tim David",                 team:"RCB",  role:"BAT", photo:null,
    batting:{ runs:232, matches:10, innings:9,  hs:70,  avg:58.00, sr:198.29, hundreds:0, fifties:1, fours:16, sixes:19 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:28, name:"Donovan Ferreira",          team:"RR",   role:"BAT", photo:null,
    batting:{ runs:233, matches:10, innings:8,  hs:69,  avg:38.83, sr:177.86, hundreds:0, fifties:2, fours:21, sixes:16 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:29, name:"Rohit Sharma",              team:"MI",   role:"BAT", photo:null,
    batting:{ runs:221, matches:5,  innings:5,  hs:84,  avg:44.20, sr:174.02, hundreds:0, fifties:2, fours:19, sixes:15 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:30, name:"Nitish Kumar Reddy",        team:"SRH",  role:"AR",  photo:null,
    batting:{ runs:222, matches:10, innings:9,  hs:56,  avg:31.71, sr:166.92, hundreds:0, fifties:1, fours:14, sixes:16 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:31, name:"Finn Allen",                team:"KKR",  role:"BAT", photo:null,
    batting:{ runs:210, matches:7,  innings:7,  hs:100, avg:35.00, sr:205.88, hundreds:1, fifties:0, fours:21, sixes:16 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:32, name:"Rishabh Pant",              team:"LSG",  role:"BAT", photo:null,
    batting:{ runs:236, matches:10, innings:10, hs:68,  avg:29.50, sr:139.65, hundreds:0, fifties:1, fours:23, sixes:9 },
    bowling:null, fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  // ── ALL-ROUNDERS (bowling stats filled) ──────────────────────────────────
  { id:38, name:"Rashid Khan",               team:"GT",   role:"AR",  photo:null,
    batting:null,
    bowling:{ wickets:15, economy:8.27, bowling_avg:22.60, bowling_sr:16.40, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:44, name:"Sunil Narine",              team:"KKR",  role:"AR",  photo:null,
    batting:null,
    bowling:{ wickets:10, economy:6.51, bowling_avg:22.80, bowling_sr:21.00, matches:9 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:45, name:"Axar Patel",                team:"DC",   role:"AR",  photo:null,
    batting:null,
    bowling:{ wickets:10, economy:8.08, bowling_avg:29.10, bowling_sr:21.60, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:46, name:"Krunal Pandya",             team:"RCB",  role:"AR",  photo:null,
    batting:null,
    bowling:{ wickets:10, economy:8.71, bowling_avg:27.00, bowling_sr:18.60, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:50, name:"Jason Holder",              team:"GT",   role:"AR",  photo:null,
    batting:null,
    bowling:{ wickets:10, economy:6.65, bowling_avg:12.20, bowling_sr:11.00, matches:5 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  // ── BOWLERS ───────────────────────────────────────────────────────────────
  { id:33, name:"Kagiso Rabada",             team:"GT",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:18, economy:9.36, bowling_avg:21.83, bowling_sr:14.00, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:34, name:"Bhuvneshwar Kumar",         team:"RCB",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:17, economy:7.64, bowling_avg:17.53, bowling_sr:13.76, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:35, name:"Anshul Kamboj",             team:"CSK",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:17, economy:8.92, bowling_avg:18.71, bowling_sr:12.59, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:36, name:"Prince Yadav",              team:"LSG",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:16, economy:8.08, bowling_avg:18.69, bowling_sr:13.88, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:37, name:"Eshan Malinga",             team:"SRH",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:16, economy:9.44, bowling_avg:22.63, bowling_sr:14.38, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:39, name:"Jofra Archer",              team:"RR",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:15, economy:9.13, bowling_avg:24.33, bowling_sr:16.00, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:40, name:"Kartik Tyagi",              team:"KKR",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:13, economy:9.00, bowling_avg:24.23, bowling_sr:16.15, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:41, name:"Prasidh Krishna",           team:"GT",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:12, economy:10.35, bowling_avg:22.42, bowling_sr:13.00, matches:7 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:42, name:"Allah Mohammad Ghazanfar",  team:"MI",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:12, economy:9.92, bowling_avg:23.83, bowling_sr:14.42, matches:8 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:43, name:"Mohammed Siraj",            team:"GT",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:12, economy:8.56, bowling_avg:29.25, bowling_sr:20.50, matches:11 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:47, name:"Varun Chakaravarthy",       team:"KKR",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:10, economy:8.62, bowling_avg:25.00, bowling_sr:17.40, matches:8 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:48, name:"Ravi Bishnoi",              team:"RR",   role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:11, economy:9.88, bowling_avg:23.36, bowling_sr:14.18, matches:9 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:49, name:"Arshdeep Singh",            team:"PBKS", role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:11, economy:10.42, bowling_avg:36.00, bowling_sr:20.73, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:51, name:"Mohammed Shami",            team:"LSG",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:9,  economy:8.62, bowling_avg:37.33, bowling_sr:26.00, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },

  { id:52, name:"Noor Ahmad",                team:"CSK",  role:"BOWL", photo:null,
    batting:null,
    bowling:{ wickets:11, economy:8.39, bowling_avg:27.45, bowling_sr:19.64, matches:10 },
    fielding:{ catches:0, stumpings:0, runouts:0 }, motm:0 },
];

export default PLAYERS;
