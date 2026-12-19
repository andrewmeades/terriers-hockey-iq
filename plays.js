// =========================================================
// ORILLIA TERRIERS U11 — FULL-ICE PLAYBOOK (65 SCENARIOS)
// =========================================================
// COACHES: Add new custom team set plays right inside
// window.TEAM_SET_PLAYS below! Each play automatically
// shows up under the "📋 Set Plays" tab & Full Ice Mix.
// =========================================================

window.TEAM_SET_PLAYS = [
  {
    "id": "SP1",
    "zone": "setplay",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "Set Play: D-Zone Draw Win-Back!",
    "desc": "Left-circle faceoff in our end. On the whistle, where do you win the draw to trigger our Rim-Around breakout?",
    "voice": "Team set play! You're Center on the left dot. Where do you win this faceoff?",
    "tip": "Win it clean back to your Left D behind the dot so they can fire the hard rim around the boards!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 22,
        "y": 78
      },
      {
        "r": "RD",
        "x": 45,
        "y": 75
      },
      {
        "r": "C",
        "x": 26,
        "y": 68,
        "you": true
      },
      {
        "r": "LW",
        "x": 13,
        "y": 64
      },
      {
        "r": "RW",
        "x": 62,
        "y": 64
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 60
      },
      {
        "x": 15,
        "y": 58
      },
      {
        "x": 39,
        "y": 58
      },
      {
        "x": 24,
        "y": 28
      },
      {
        "x": 72,
        "y": 28
      }
    ],
    "puckStart": [
      26,
      64
    ],
    "puckEnd": [
      26,
      68
    ],
    "zones": [
      {
        "l": "Back to LD",
        "x": 22,
        "y": 78
      },
      {
        "l": "Push Forward",
        "x": 26,
        "y": 52
      },
      {
        "l": "Across Slot",
        "x": 50,
        "y": 68
      },
      {
        "l": "To Goalie",
        "x": 50,
        "y": 81
      }
    ],
    "correct": 0
  },
  {
    "id": "SP2",
    "zone": "setplay",
    "track": "defense",
    "pos": "LD",
    "rink": "dzone",
    "title": "Set Play: Hard Rim Around the Boards!",
    "desc": "Center won the left-dot draw straight back to you! Forechecker is charging\u2014where do you send the puck?",
    "voice": "Team set play! You're Left D. Center just won it back to you. Where does the puck go?",
    "tip": "Fire a hard rim right around the back boards to the far right wing boards where your RW is waiting!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 22,
        "y": 78,
        "you": true
      },
      {
        "r": "RD",
        "x": 45,
        "y": 75
      },
      {
        "r": "C",
        "x": 26,
        "y": 68
      },
      {
        "r": "LW",
        "x": 13,
        "y": 64
      },
      {
        "r": "RW",
        "x": 86,
        "y": 56
      }
    ],
    "opps": [
      {
        "x": 25,
        "y": 66
      },
      {
        "x": 15,
        "y": 60
      },
      {
        "x": 42,
        "y": 60
      },
      {
        "x": 24,
        "y": 28
      },
      {
        "x": 72,
        "y": 28
      }
    ],
    "puckStart": [
      26,
      68
    ],
    "puckEnd": [
      22,
      78
    ],
    "zones": [
      {
        "l": "Up Middle Slot",
        "x": 48,
        "y": 56
      },
      {
        "l": "Hard Rim to Far Boards",
        "x": 86,
        "y": 64
      },
      {
        "l": "Hold in Corner",
        "x": 12,
        "y": 82
      },
      {
        "l": "Back to Net",
        "x": 50,
        "y": 82
      }
    ],
    "correct": 1
  },
  {
    "id": "SP3",
    "zone": "setplay",
    "track": "wingers",
    "pos": "RW",
    "rink": "dzone",
    "title": "Set Play: Pick Up the Far-Side Rim!",
    "desc": "Left-dot faceoff won back to LD\u2014they're ringing it hard around the boards! Where must you skate to catch it?",
    "voice": "Team set play! You're Right Wing. Left D is ringing it around the boards. Where do you pick it up?",
    "tip": "Sprint straight to the right-side half-wall! Seal the boards, corral the rim cleanly, and skate it out!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 22,
        "y": 78
      },
      {
        "r": "RD",
        "x": 45,
        "y": 75
      },
      {
        "r": "C",
        "x": 28,
        "y": 67
      },
      {
        "r": "LW",
        "x": 14,
        "y": 62
      },
      {
        "r": "RW",
        "x": 62,
        "y": 62,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 62
      },
      {
        "x": 16,
        "y": 58
      },
      {
        "x": 44,
        "y": 58
      },
      {
        "x": 24,
        "y": 28
      },
      {
        "x": 74,
        "y": 28
      }
    ],
    "puckStart": [
      22,
      78
    ],
    "puckEnd": [
      78,
      86
    ],
    "zones": [
      {
        "l": "High Blue Line",
        "x": 62,
        "y": 22
      },
      {
        "l": "Left Corner",
        "x": 14,
        "y": 80
      },
      {
        "l": "Right Half-Wall Pickup",
        "x": 88,
        "y": 52
      },
      {
        "l": "Front of Net",
        "x": 50,
        "y": 74
      }
    ],
    "correct": 2
  },
  {
    "id": "SP4",
    "zone": "setplay",
    "track": "wingers",
    "pos": "LW",
    "rink": "dzone",
    "title": "Set Play: Weak-Side Rim (Right-Dot Draw)!",
    "desc": "Right-dot faceoff! Center wins it to RD who rims it around to the left side. Where do you catch the rim?",
    "voice": "Team set play! You're Left Wing on a right-side draw. Right D is ringing it around. Where do you go?",
    "tip": "Get to the left half-wall! Same Terriers Rim-Around play mirrored\u2014be ready on the boards to break out!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 55,
        "y": 75
      },
      {
        "r": "RD",
        "x": 78,
        "y": 78
      },
      {
        "r": "C",
        "x": 74,
        "y": 68
      },
      {
        "r": "LW",
        "x": 38,
        "y": 62,
        "you": true
      },
      {
        "r": "RW",
        "x": 86,
        "y": 64
      }
    ],
    "opps": [
      {
        "x": 74,
        "y": 60
      },
      {
        "x": 85,
        "y": 58
      },
      {
        "x": 58,
        "y": 58
      },
      {
        "x": 76,
        "y": 28
      },
      {
        "x": 28,
        "y": 28
      }
    ],
    "puckStart": [
      78,
      78
    ],
    "puckEnd": [
      22,
      86
    ],
    "zones": [
      {
        "l": "Left Half-Wall Pickup",
        "x": 12,
        "y": 52
      },
      {
        "l": "Right Corner",
        "x": 86,
        "y": 80
      },
      {
        "l": "Center Ice",
        "x": 50,
        "y": 22
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 0
  },
  {
    "id": "SP5",
    "zone": "setplay",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "Set Play: Goalie Read on D-Zone Draw!",
    "desc": "Left-circle faceoff in our end. Before the puck drops for our Rim-Around, where should you set up?",
    "voice": "Team set play! You're Goalie on a left-circle defensive draw. Where do you square up?",
    "tip": "Square up to the left dot at the top of the paint! Be ready for a quick shot off the draw, and stay alert as LD rims behind you!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 84,
        "you": true
      },
      {
        "r": "LD",
        "x": 22,
        "y": 78
      },
      {
        "r": "RD",
        "x": 45,
        "y": 75
      },
      {
        "r": "C",
        "x": 26,
        "y": 68
      },
      {
        "r": "LW",
        "x": 13,
        "y": 64
      },
      {
        "r": "RW",
        "x": 62,
        "y": 64
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 60
      },
      {
        "x": 15,
        "y": 58
      },
      {
        "x": 42,
        "y": 58
      },
      {
        "x": 24,
        "y": 28
      },
      {
        "x": 72,
        "y": 28
      }
    ],
    "puckStart": [
      26,
      64
    ],
    "puckEnd": [
      26,
      68
    ],
    "zones": [
      {
        "l": "Deep on Goal Line",
        "x": 50,
        "y": 86
      },
      {
        "l": "Right Post",
        "x": 58,
        "y": 83
      },
      {
        "l": "Top-Left Paint Square to Dot",
        "x": 46,
        "y": 77
      },
      {
        "l": "Behind the Net",
        "x": 50,
        "y": 92
      }
    ],
    "correct": 2
  }
];

window.FULL_ICE_PLAYS = [
  {
    "id": "D1",
    "zone": "dzone",
    "track": "defense",
    "pos": "RD",
    "rink": "dzone",
    "title": "D-Partner Switch! LD Chased to the Right Corner!",
    "desc": "Your LD followed the puck carrier into YOUR right corner. Don't both chase! Where must you (RD) cover?",
    "voice": "Defensive zone! You're Right D. Your Left D partner went into the right corner. Where do you go?",
    "tip": "Golden Rule of D-Partners: Never leave two D in the same corner! Slide straight to the front of the net and clear sticks!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 84,
        "y": 80
      },
      {
        "r": "RD",
        "x": 68,
        "y": 66,
        "you": true
      },
      {
        "r": "C",
        "x": 70,
        "y": 74
      },
      {
        "r": "LW",
        "x": 36,
        "y": 44
      },
      {
        "r": "RW",
        "x": 80,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 88,
        "y": 82
      },
      {
        "x": 52,
        "y": 71
      },
      {
        "x": 32,
        "y": 56
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      72,
      62
    ],
    "puckEnd": [
      88,
      82
    ],
    "zones": [
      {
        "l": "Front of Net (The House)",
        "x": 50,
        "y": 73
      },
      {
        "l": "Join Right Corner",
        "x": 84,
        "y": 75
      },
      {
        "l": "Left Point",
        "x": 26,
        "y": 28
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 0
  },
  {
    "id": "D2",
    "zone": "dzone",
    "track": "defense",
    "pos": "LD",
    "rink": "dzone",
    "title": "Puck in Left Corner \u2014 Your Battle!",
    "desc": "Opponent dumps the puck into the left corner and goes after it. RD is guarding the net. Where do you go?",
    "voice": "Defensive zone! You're Left D. Puck is in the left corner. Where should you be?",
    "tip": "Go win that left-corner battle! Angle the skater to the boards, keep your stick on the puck, and trust RD at the net front.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 36,
        "y": 70,
        "you": true
      },
      {
        "r": "RD",
        "x": 52,
        "y": 74
      },
      {
        "r": "C",
        "x": 42,
        "y": 62
      },
      {
        "r": "LW",
        "x": 22,
        "y": 44
      },
      {
        "r": "RW",
        "x": 62,
        "y": 48
      }
    ],
    "opps": [
      {
        "x": 13,
        "y": 81
      },
      {
        "x": 48,
        "y": 69
      },
      {
        "x": 64,
        "y": 55
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      24,
      42
    ],
    "puckEnd": [
      13,
      81
    ],
    "zones": [
      {
        "l": "High Slot",
        "x": 50,
        "y": 48
      },
      {
        "l": "Left Corner Battle",
        "x": 17,
        "y": 79
      },
      {
        "l": "Right Boards",
        "x": 86,
        "y": 62
      },
      {
        "l": "Blue Line",
        "x": 28,
        "y": 22
      }
    ],
    "correct": 1
  },
  {
    "id": "D3",
    "zone": "dzone",
    "track": "defense",
    "pos": "RD",
    "rink": "dzone",
    "title": "Breakout! LD Has the Puck Behind the Net!",
    "desc": "LD retrieves the puck behind our net while a forechecker chases from the left. Where do you go for a D-to-D pass?",
    "voice": "Breakout! You're Right D. Left D has the puck behind the net. Where do you get open?",
    "tip": "Open up in the right corner outlet! Give LD an easy tape-to-tape D-to-D pass away from pressure.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 44,
        "y": 91
      },
      {
        "r": "RD",
        "x": 56,
        "y": 72,
        "you": true
      },
      {
        "r": "C",
        "x": 54,
        "y": 60
      },
      {
        "r": "LW",
        "x": 16,
        "y": 52
      },
      {
        "r": "RW",
        "x": 86,
        "y": 50
      }
    ],
    "opps": [
      {
        "x": 30,
        "y": 86
      },
      {
        "x": 60,
        "y": 56
      },
      {
        "x": 30,
        "y": 48
      },
      {
        "x": 28,
        "y": 22
      },
      {
        "x": 74,
        "y": 22
      }
    ],
    "puckStart": [
      20,
      82
    ],
    "puckEnd": [
      44,
      91
    ],
    "zones": [
      {
        "l": "Screen Goalie",
        "x": 50,
        "y": 78
      },
      {
        "l": "Right Corner Outlet",
        "x": 82,
        "y": 80
      },
      {
        "l": "Left Corner",
        "x": 16,
        "y": 82
      },
      {
        "l": "Far Blue Line",
        "x": 72,
        "y": 20
      }
    ],
    "correct": 1
  },
  {
    "id": "D4",
    "zone": "dzone",
    "track": "defense",
    "pos": "LD",
    "rink": "dzone",
    "title": "Point Shot Coming \u2014 Protect the Front!",
    "desc": "Opponent D loads up a shot from the right point while an opponent stands in our crease. Where must you be?",
    "voice": "Defensive zone! You're Left D. Point shot coming from the blue line. Where do you go?",
    "tip": "Box out the opponent in front of the net! Tie up their stick so Finn can see the shot and clear any rebound.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 30,
        "y": 72,
        "you": true
      },
      {
        "r": "RD",
        "x": 62,
        "y": 68
      },
      {
        "r": "C",
        "x": 52,
        "y": 54
      },
      {
        "r": "LW",
        "x": 26,
        "y": 38
      },
      {
        "r": "RW",
        "x": 74,
        "y": 36
      }
    ],
    "opps": [
      {
        "x": 74,
        "y": 24
      },
      {
        "x": 48,
        "y": 73
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 24,
        "y": 56
      },
      {
        "x": 78,
        "y": 58
      }
    ],
    "puckStart": [
      78,
      56
    ],
    "puckEnd": [
      74,
      24
    ],
    "zones": [
      {
        "l": "Box Out Net Front",
        "x": 48,
        "y": 74
      },
      {
        "l": "Chase Blue Line",
        "x": 74,
        "y": 26
      },
      {
        "l": "Left Corner",
        "x": 14,
        "y": 80
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 0
  },
  {
    "id": "D5",
    "zone": "dzone",
    "track": "defense",
    "pos": "RD",
    "rink": "dzone",
    "title": "Puck Behind the Net \u2014 Stop the Wrap-Around!",
    "desc": "Opponent carries the puck behind our net toward the right side. LD stayed on the left post. Where do you go?",
    "voice": "Defensive zone! You're Right D. Puck carrier is coming around the back of the net. Where do you meet them?",
    "tip": "Meet them at the right post/goal line! Never chase behind the net if you're beat\u2014cut off the wrap-around at the post.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 40,
        "y": 78
      },
      {
        "r": "RD",
        "x": 66,
        "y": 64,
        "you": true
      },
      {
        "r": "C",
        "x": 52,
        "y": 62
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 76,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 58,
        "y": 91
      },
      {
        "x": 48,
        "y": 70
      },
      {
        "x": 26,
        "y": 54
      },
      {
        "x": 28,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      40,
      91
    ],
    "puckEnd": [
      58,
      91
    ],
    "zones": [
      {
        "l": "Blue Line",
        "x": 72,
        "y": 24
      },
      {
        "l": "Left Corner",
        "x": 16,
        "y": 80
      },
      {
        "l": "Cut Off Right Post",
        "x": 62,
        "y": 82
      },
      {
        "l": "High Slot",
        "x": 50,
        "y": 44
      }
    ],
    "correct": 2
  },
  {
    "id": "G1",
    "zone": "dzone",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "Shooter Walking Down the Slot!",
    "desc": "Opponent breaks free right down the middle slot with the puck! Where do you challenge them?",
    "voice": "Defensive zone! You're Goalie. Shooter coming straight down the slot. Where do you position?",
    "tip": "Step out to the top of the blue paint! Challenging cuts down the angle and makes the net look tiny!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 85,
        "you": true
      },
      {
        "r": "LD",
        "x": 30,
        "y": 70
      },
      {
        "r": "RD",
        "x": 68,
        "y": 70
      },
      {
        "r": "C",
        "x": 44,
        "y": 56
      },
      {
        "r": "LW",
        "x": 22,
        "y": 42
      },
      {
        "r": "RW",
        "x": 78,
        "y": 42
      }
    ],
    "opps": [
      {
        "x": 50,
        "y": 54
      },
      {
        "x": 24,
        "y": 64
      },
      {
        "x": 76,
        "y": 64
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      50,
      36
    ],
    "puckEnd": [
      50,
      54
    ],
    "zones": [
      {
        "l": "Top of the Paint",
        "x": 50,
        "y": 75
      },
      {
        "l": "Deep on Goal Line",
        "x": 50,
        "y": 86
      },
      {
        "l": "Left Post",
        "x": 42,
        "y": 83
      },
      {
        "l": "Right Post",
        "x": 58,
        "y": 83
      }
    ],
    "correct": 0
  },
  {
    "id": "G2",
    "zone": "dzone",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "Puck Carrier Jamming the Left Post!",
    "desc": "Opponent skates out from the left corner right along the goal line toward the net. Where do you seal?",
    "voice": "Defensive zone! You're Goalie. Opponent coming out from the left corner along the goal line!",
    "tip": "Seal the left post tight (RVH / hug the post)! Take away the short-side jam and watch the slot pass.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 82,
        "you": true
      },
      {
        "r": "LD",
        "x": 26,
        "y": 82
      },
      {
        "r": "RD",
        "x": 54,
        "y": 74
      },
      {
        "r": "C",
        "x": 46,
        "y": 64
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 70,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 31,
        "y": 82
      },
      {
        "x": 52,
        "y": 70
      },
      {
        "x": 68,
        "y": 58
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      14,
      84
    ],
    "puckEnd": [
      31,
      82
    ],
    "zones": [
      {
        "l": "Right Post",
        "x": 58,
        "y": 83
      },
      {
        "l": "Way Out in Slot",
        "x": 50,
        "y": 66
      },
      {
        "l": "Seal the Left Post",
        "x": 42,
        "y": 82
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 2
  },
  {
    "id": "G3",
    "zone": "dzone",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "2-on-1 Rush! Shooter on the Right Wing!",
    "desc": "Your RD is sliding to take away the pass across. Opponent carries down the right wing ready to shoot!",
    "voice": "Defensive zone! You're Goalie on a 2-on-1. Defenseman has the pass\u2014where do you set up?",
    "tip": "Trust your D on the pass and square up to the shooter at the top-right edge of the crease! You always take the shooter!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 84,
        "you": true
      },
      {
        "r": "LD",
        "x": 38,
        "y": 42
      },
      {
        "r": "RD",
        "x": 52,
        "y": 68
      },
      {
        "r": "C",
        "x": 46,
        "y": 48
      },
      {
        "r": "LW",
        "x": 22,
        "y": 36
      },
      {
        "r": "RW",
        "x": 76,
        "y": 38
      }
    ],
    "opps": [
      {
        "x": 72,
        "y": 58
      },
      {
        "x": 32,
        "y": 60
      },
      {
        "x": 52,
        "y": 36
      },
      {
        "x": 24,
        "y": 20
      },
      {
        "x": 76,
        "y": 20
      }
    ],
    "puckStart": [
      76,
      34
    ],
    "puckEnd": [
      72,
      58
    ],
    "zones": [
      {
        "l": "Cheat to Left Post",
        "x": 42,
        "y": 83
      },
      {
        "l": "Square Up Right Crease",
        "x": 55,
        "y": 76
      },
      {
        "l": "Deep Back of Net",
        "x": 50,
        "y": 87
      },
      {
        "l": "Charge to Faceoff Dot",
        "x": 70,
        "y": 66
      }
    ],
    "correct": 1
  },
  {
    "id": "G4",
    "zone": "dzone",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "Screen in Front on a Point Shot!",
    "desc": "Opponent shoots from the left blue line while a forward stands right in front of your eyes. What do you do?",
    "voice": "Defensive zone! You're Goalie. Big screen in front on a point shot! Where do you look?",
    "tip": "Shift to look around the screen toward the puck side so you can track the release from the shooter's blade!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83,
        "you": true
      },
      {
        "r": "LD",
        "x": 48,
        "y": 75
      },
      {
        "r": "RD",
        "x": 64,
        "y": 70
      },
      {
        "r": "C",
        "x": 42,
        "y": 52
      },
      {
        "r": "LW",
        "x": 28,
        "y": 36
      },
      {
        "r": "RW",
        "x": 74,
        "y": 42
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 50,
        "y": 72
      },
      {
        "x": 74,
        "y": 24
      },
      {
        "x": 72,
        "y": 56
      },
      {
        "x": 24,
        "y": 58
      }
    ],
    "puckStart": [
      52,
      24
    ],
    "puckEnd": [
      26,
      24
    ],
    "zones": [
      {
        "l": "Look Around Left Side",
        "x": 45,
        "y": 78
      },
      {
        "l": "Stay Blind Behind Screen",
        "x": 50,
        "y": 85
      },
      {
        "l": "Skate to Corner",
        "x": 18,
        "y": 80
      },
      {
        "l": "Right Post",
        "x": 59,
        "y": 83
      }
    ],
    "correct": 0
  },
  {
    "id": "G5",
    "zone": "dzone",
    "track": "goalie",
    "pos": "G",
    "rink": "dzone",
    "title": "Cross-Ice One-Timer Pass!",
    "desc": "Puck zips from the left dot straight across the slot to a wide-open shooter on the right dot!",
    "voice": "Defensive zone! You're Goalie. Cross-ice pass from left dot to right dot! Where do you slide?",
    "tip": "Hard T-push / butterfly slide straight across to the top-right edge of the crease, staying square to the new shooter!",
    "team": [
      {
        "r": "G",
        "x": 44,
        "y": 79,
        "you": true
      },
      {
        "r": "LD",
        "x": 30,
        "y": 72
      },
      {
        "r": "RD",
        "x": 56,
        "y": 72
      },
      {
        "r": "C",
        "x": 46,
        "y": 56
      },
      {
        "r": "LW",
        "x": 24,
        "y": 40
      },
      {
        "r": "RW",
        "x": 74,
        "y": 40
      }
    ],
    "opps": [
      {
        "x": 74,
        "y": 66
      },
      {
        "x": 26,
        "y": 66
      },
      {
        "x": 50,
        "y": 71
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      26,
      66
    ],
    "puckEnd": [
      74,
      66
    ],
    "zones": [
      {
        "l": "Stay on Left Side",
        "x": 42,
        "y": 80
      },
      {
        "l": "Push to Right Crease",
        "x": 56,
        "y": 78
      },
      {
        "l": "Drop Deep Center",
        "x": 50,
        "y": 86
      },
      {
        "l": "Slide Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 1
  },
  {
    "id": "C1",
    "zone": "dzone",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "Box + 1: LD Is Battling in the Left Corner!",
    "desc": "LD is in the left corner, RD is guarding the net front. As the '+1' Center, where do you support?",
    "voice": "Defensive zone! You're Center. Left D is battling in the left corner. Where do you support?",
    "tip": "Drop into the low slot support pocket! Ready to jump on a loose puck in the corner OR take away the slot pass!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 20,
        "y": 79
      },
      {
        "r": "RD",
        "x": 52,
        "y": 74
      },
      {
        "r": "C",
        "x": 48,
        "y": 52,
        "you": true
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 60,
        "y": 48
      }
    ],
    "opps": [
      {
        "x": 14,
        "y": 82
      },
      {
        "x": 34,
        "y": 70
      },
      {
        "x": 50,
        "y": 70
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      24,
      44
    ],
    "puckEnd": [
      14,
      82
    ],
    "zones": [
      {
        "l": "Far Right Boards",
        "x": 86,
        "y": 54
      },
      {
        "l": "Blue Line",
        "x": 50,
        "y": 22
      },
      {
        "l": "Low Slot Support",
        "x": 34,
        "y": 72
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 2
  },
  {
    "id": "C2",
    "zone": "dzone",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "Box + 1: RD Is Battling in the Right Corner!",
    "desc": "RD battles in the right corner and LD protects the crease. Where do you support as the '+1' Center?",
    "voice": "Defensive zone! You're Center. Right D is in the right corner. Where do you go?",
    "tip": "Support the right low slot! Help outnumber the puck if it pops free while protecting the dangerous middle ice.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 48,
        "y": 74
      },
      {
        "r": "RD",
        "x": 80,
        "y": 79
      },
      {
        "r": "C",
        "x": 50,
        "y": 50,
        "you": true
      },
      {
        "r": "LW",
        "x": 40,
        "y": 48
      },
      {
        "r": "RW",
        "x": 76,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 86,
        "y": 82
      },
      {
        "x": 66,
        "y": 70
      },
      {
        "x": 50,
        "y": 70
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      76,
      44
    ],
    "puckEnd": [
      86,
      82
    ],
    "zones": [
      {
        "l": "Right Low Slot Support",
        "x": 66,
        "y": 72
      },
      {
        "l": "Left Corner",
        "x": 16,
        "y": 80
      },
      {
        "l": "High Blue Line",
        "x": 50,
        "y": 22
      },
      {
        "l": "Left Half-Wall",
        "x": 16,
        "y": 48
      }
    ],
    "correct": 0
  },
  {
    "id": "C3",
    "zone": "dzone",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "Breakout! RW Has the Puck on the Right Boards!",
    "desc": "Our RW just got the puck on the right half-wall to start the breakout. Where do you curl to be their best pass?",
    "voice": "Breakout! You're Center. Right Wing has the puck on the boards. Where do you support?",
    "tip": "Curl low and slow through the middle lane! Give RW a clean short pass up the middle with speed!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 34,
        "y": 76
      },
      {
        "r": "RD",
        "x": 68,
        "y": 78
      },
      {
        "r": "C",
        "x": 44,
        "y": 68,
        "you": true
      },
      {
        "r": "LW",
        "x": 22,
        "y": 38
      },
      {
        "r": "RW",
        "x": 86,
        "y": 54
      }
    ],
    "opps": [
      {
        "x": 78,
        "y": 46
      },
      {
        "x": 60,
        "y": 62
      },
      {
        "x": 38,
        "y": 50
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 76,
        "y": 24
      }
    ],
    "puckStart": [
      68,
      78
    ],
    "puckEnd": [
      86,
      54
    ],
    "zones": [
      {
        "l": "Hide Behind Net",
        "x": 50,
        "y": 91
      },
      {
        "l": "Middle Lane Support",
        "x": 62,
        "y": 48
      },
      {
        "l": "Left Corner",
        "x": 16,
        "y": 80
      },
      {
        "l": "Pinch Right Boards",
        "x": 88,
        "y": 68
      }
    ],
    "correct": 1
  },
  {
    "id": "C4",
    "zone": "dzone",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "High Slot Threat! Opponent Walking Down the Middle!",
    "desc": "Opponent passes up to their trailing forward in the high slot. Both D are busy low. Where must you step?",
    "voice": "Defensive zone! You're Center. Opponent forward is open in the high slot. Where do you go?",
    "tip": "Step up into the high slot! Keep your stick in the shooting lane and force them to the outside.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 36,
        "y": 76
      },
      {
        "r": "RD",
        "x": 60,
        "y": 74
      },
      {
        "r": "C",
        "x": 42,
        "y": 68,
        "you": true
      },
      {
        "r": "LW",
        "x": 24,
        "y": 40
      },
      {
        "r": "RW",
        "x": 76,
        "y": 40
      }
    ],
    "opps": [
      {
        "x": 50,
        "y": 46
      },
      {
        "x": 24,
        "y": 74
      },
      {
        "x": 62,
        "y": 72
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      24,
      74
    ],
    "puckEnd": [
      50,
      46
    ],
    "zones": [
      {
        "l": "Left Corner",
        "x": 14,
        "y": 80
      },
      {
        "l": "Right Boards",
        "x": 86,
        "y": 58
      },
      {
        "l": "Cover High Slot",
        "x": 50,
        "y": 50
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      }
    ],
    "correct": 2
  },
  {
    "id": "C5",
    "zone": "dzone",
    "track": "center",
    "pos": "C",
    "rink": "dzone",
    "title": "Both D Tied Up! Protect the House!",
    "desc": "Wild scramble! LD is in the left corner and RD got bumped behind the net. An opponent sneaks to the crease!",
    "voice": "Defensive zone! You're Center. Both D are pulled out of position. Where do you cover?",
    "tip": "Read and react! When both D get pulled away, the Center immediately becomes a D-man and locks down the front of the net!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 16,
        "y": 80
      },
      {
        "r": "RD",
        "x": 56,
        "y": 91
      },
      {
        "r": "C",
        "x": 46,
        "y": 56,
        "you": true
      },
      {
        "r": "LW",
        "x": 24,
        "y": 42
      },
      {
        "r": "RW",
        "x": 72,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 14,
        "y": 83
      },
      {
        "x": 52,
        "y": 72
      },
      {
        "x": 64,
        "y": 88
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      64,
      88
    ],
    "puckEnd": [
      14,
      83
    ],
    "zones": [
      {
        "l": "Lock Down Net Front",
        "x": 50,
        "y": 73
      },
      {
        "l": "Blue Line Cherry-Pick",
        "x": 50,
        "y": 20
      },
      {
        "l": "Right Corner",
        "x": 86,
        "y": 80
      },
      {
        "l": "Join Left Corner",
        "x": 18,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "W1",
    "zone": "dzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "dzone",
    "title": "Box + 1: Strong-Side Winger Responsibility!",
    "desc": "Puck is deep in our left corner. LD and C are battling low. What is your #1 job as Left Wing?",
    "voice": "Defensive zone! You're Left Wing. Puck is in the left corner. Where should you be?",
    "tip": "Cover the left point lane near the top of the circle! Stop the rim pass to their defenseman and be ready to break out!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 18,
        "y": 80
      },
      {
        "r": "RD",
        "x": 52,
        "y": 74
      },
      {
        "r": "C",
        "x": 34,
        "y": 72
      },
      {
        "r": "LW",
        "x": 34,
        "y": 58,
        "you": true
      },
      {
        "r": "RW",
        "x": 60,
        "y": 48
      }
    ],
    "opps": [
      {
        "x": 13,
        "y": 82
      },
      {
        "x": 50,
        "y": 70
      },
      {
        "x": 64,
        "y": 58
      },
      {
        "x": 24,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      24,
      24
    ],
    "puckEnd": [
      13,
      82
    ],
    "zones": [
      {
        "l": "Dive into Left Corner",
        "x": 16,
        "y": 76
      },
      {
        "l": "Cover Left Point Lane",
        "x": 24,
        "y": 38
      },
      {
        "l": "Far Right Boards",
        "x": 86,
        "y": 48
      },
      {
        "l": "Front of Net",
        "x": 50,
        "y": 74
      }
    ],
    "correct": 1
  },
  {
    "id": "W2",
    "zone": "dzone",
    "track": "wingers",
    "pos": "RW",
    "rink": "dzone",
    "title": "Box + 1: Weak-Side Winger Slides to the High Slot!",
    "desc": "Puck is all the way over in our left corner. As the weak-side Right Wing, don't float on the boards\u2014where do you collapse?",
    "voice": "Defensive zone! You're Right Wing. Puck is in the far left corner. Where do you collapse?",
    "tip": "Collapse to the top of the house (high slot)! Protect the middle ice and watch for the cross-ice pass to their right point.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 18,
        "y": 80
      },
      {
        "r": "RD",
        "x": 52,
        "y": 74
      },
      {
        "r": "C",
        "x": 34,
        "y": 72
      },
      {
        "r": "LW",
        "x": 24,
        "y": 40
      },
      {
        "r": "RW",
        "x": 84,
        "y": 44,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 13,
        "y": 82
      },
      {
        "x": 50,
        "y": 70
      },
      {
        "x": 62,
        "y": 52
      },
      {
        "x": 24,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      24,
      42
    ],
    "puckEnd": [
      13,
      82
    ],
    "zones": [
      {
        "l": "Collapse to High Slot",
        "x": 58,
        "y": 48
      },
      {
        "l": "Stay Glued to Right Boards",
        "x": 88,
        "y": 46
      },
      {
        "l": "Chase Left Corner",
        "x": 20,
        "y": 78
      },
      {
        "l": "Cherry-Pick Blue Line",
        "x": 80,
        "y": 18
      }
    ],
    "correct": 0
  },
  {
    "id": "W3",
    "zone": "dzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "dzone",
    "title": "Breakout! LD Won the Puck in the Left Corner!",
    "desc": "LD wins the battle in our left corner and looks up ice to pass! Where do you go to get open?",
    "voice": "Breakout! You're Left Wing. Left D just won the puck in the left corner. Where do you get open?",
    "tip": "Get right to the left half-wall (hash marks)! Face the puck with your stick on the ice so LD has a safe board pass!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 18,
        "y": 82
      },
      {
        "r": "RD",
        "x": 52,
        "y": 74
      },
      {
        "r": "C",
        "x": 44,
        "y": 64
      },
      {
        "r": "LW",
        "x": 36,
        "y": 36,
        "you": true
      },
      {
        "r": "RW",
        "x": 64,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 76
      },
      {
        "x": 48,
        "y": 66
      },
      {
        "x": 62,
        "y": 54
      },
      {
        "x": 24,
        "y": 24
      },
      {
        "x": 74,
        "y": 24
      }
    ],
    "puckStart": [
      14,
      82
    ],
    "puckEnd": [
      18,
      82
    ],
    "zones": [
      {
        "l": "Right Boards",
        "x": 84,
        "y": 50
      },
      {
        "l": "Left Half-Wall Outlet",
        "x": 13,
        "y": 54
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 91
      },
      {
        "l": "Far Blue Line",
        "x": 24,
        "y": 18
      }
    ],
    "correct": 1
  },
  {
    "id": "W4",
    "zone": "dzone",
    "track": "wingers",
    "pos": "RW",
    "rink": "dzone",
    "title": "Point Shot Alert! Block the Shooting Lane!",
    "desc": "Opponent passes up to their left defenseman at our right blue line. Who closes out on that point shooter?",
    "voice": "Defensive zone! You're Right Wing. Puck goes up to the defenseman on your side! Where do you skate?",
    "tip": "Sprint out in the shooting lane! Stick on the ice, stay square, and force the D to rush or dump the shot.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 46,
        "y": 74
      },
      {
        "r": "RD",
        "x": 68,
        "y": 72
      },
      {
        "r": "C",
        "x": 50,
        "y": 58
      },
      {
        "r": "LW",
        "x": 36,
        "y": 44
      },
      {
        "r": "RW",
        "x": 68,
        "y": 50,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 76,
        "y": 24
      },
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 52,
        "y": 70
      },
      {
        "x": 80,
        "y": 68
      },
      {
        "x": 30,
        "y": 58
      }
    ],
    "puckStart": [
      80,
      68
    ],
    "puckEnd": [
      76,
      24
    ],
    "zones": [
      {
        "l": "Close Out Right Point",
        "x": 74,
        "y": 32
      },
      {
        "l": "Drop to Goal Line",
        "x": 64,
        "y": 82
      },
      {
        "l": "Left Corner",
        "x": 16,
        "y": 80
      },
      {
        "l": "Center Slot",
        "x": 48,
        "y": 62
      }
    ],
    "correct": 0
  },
  {
    "id": "W5",
    "zone": "dzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "dzone",
    "title": "Breakout! Puck Moving Up the Right Side!",
    "desc": "Our RW and Center are breaking out cleanly up the right wing! Where should you (weak-side LW) skate?",
    "voice": "Breakout! You're Left Wing. Teammates are breaking out up the right side. Where do you go?",
    "tip": "Drive up your left lane toward the blue line! Stretch the defense and be ready for a cross-ice pass with speed!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 83
      },
      {
        "r": "LD",
        "x": 42,
        "y": 74
      },
      {
        "r": "RD",
        "x": 70,
        "y": 72
      },
      {
        "r": "C",
        "x": 62,
        "y": 52
      },
      {
        "r": "LW",
        "x": 36,
        "y": 58,
        "you": true
      },
      {
        "r": "RW",
        "x": 84,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 76,
        "y": 40
      },
      {
        "x": 56,
        "y": 54
      },
      {
        "x": 36,
        "y": 46
      },
      {
        "x": 28,
        "y": 24
      },
      {
        "x": 72,
        "y": 24
      }
    ],
    "puckStart": [
      70,
      72
    ],
    "puckEnd": [
      84,
      46
    ],
    "zones": [
      {
        "l": "Crowd Right Boards",
        "x": 82,
        "y": 58
      },
      {
        "l": "Stay Behind Net",
        "x": 50,
        "y": 91
      },
      {
        "l": "Drive Left Lane Up Ice",
        "x": 22,
        "y": 24
      },
      {
        "l": "Drop to Left Corner",
        "x": 16,
        "y": 80
      }
    ],
    "correct": 2
  },
  {
    "id": "N1",
    "zone": "nzone",
    "track": "defense",
    "pos": "LD",
    "rink": "nzone",
    "title": "Neutral Zone Gap Control!",
    "desc": "Opponent winger grabs a pass at center ice and rushes down your left side. Where should you hold your gap?",
    "voice": "Neutral zone! You're Left D. Opponent rushing down your side. Where do you hold your gap?",
    "tip": "Keep a tight 1.5-stick-length gap near the dots! Don't back all the way into your goalie\u2014force them outside at the blue line!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 36,
        "y": 58,
        "you": true
      },
      {
        "r": "RD",
        "x": 62,
        "y": 66
      },
      {
        "r": "C",
        "x": 46,
        "y": 42
      },
      {
        "r": "LW",
        "x": 24,
        "y": 36
      },
      {
        "r": "RW",
        "x": 74,
        "y": 40
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 46
      },
      {
        "x": 54,
        "y": 44
      },
      {
        "x": 78,
        "y": 48
      },
      {
        "x": 30,
        "y": 22
      },
      {
        "x": 70,
        "y": 22
      }
    ],
    "puckStart": [
      46,
      34
    ],
    "puckEnd": [
      24,
      46
    ],
    "zones": [
      {
        "l": "Tight Gap Left Lane",
        "x": 28,
        "y": 68
      },
      {
        "l": "Back Into Goalie",
        "x": 44,
        "y": 90
      },
      {
        "l": "Step to Far Right",
        "x": 78,
        "y": 66
      },
      {
        "l": "Chase Past Center",
        "x": 26,
        "y": 28
      }
    ],
    "correct": 0
  },
  {
    "id": "N2",
    "zone": "nzone",
    "track": "defense",
    "pos": "RD",
    "rink": "nzone",
    "title": "D-to-D Neutral Zone Regroup!",
    "desc": "Forecheckers blocked our forward rush\u2014your LD curls back with the puck near our blue line. Where do you open up?",
    "voice": "Neutral zone regroup! You're Right D. Left D has the puck at the blue line. Where do you get open?",
    "tip": "Hinge wide to the right side of our blue line! A crisp D-to-D pass flips the ice and catches their forecheckers flat-footed!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 28,
        "y": 76
      },
      {
        "r": "RD",
        "x": 54,
        "y": 72,
        "you": true
      },
      {
        "r": "C",
        "x": 50,
        "y": 52
      },
      {
        "r": "LW",
        "x": 20,
        "y": 44
      },
      {
        "r": "RW",
        "x": 82,
        "y": 38
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 64
      },
      {
        "x": 48,
        "y": 58
      },
      {
        "x": 68,
        "y": 48
      },
      {
        "x": 30,
        "y": 22
      },
      {
        "x": 70,
        "y": 22
      }
    ],
    "puckStart": [
      20,
      48
    ],
    "puckEnd": [
      28,
      76
    ],
    "zones": [
      {
        "l": "Crowd Left Side",
        "x": 32,
        "y": 72
      },
      {
        "l": "Open Wide Right Hinge",
        "x": 76,
        "y": 74
      },
      {
        "l": "Stand Offside",
        "x": 76,
        "y": 12
      },
      {
        "l": "Screen Your Own Goalie",
        "x": 50,
        "y": 90
      }
    ],
    "correct": 1
  },
  {
    "id": "N3",
    "zone": "nzone",
    "track": "defense",
    "pos": "LD",
    "rink": "nzone",
    "title": "Support the Rush \u2014 Follow Up Ice!",
    "desc": "Our forwards just entered the offensive zone on the right wing! Don't stay stuck in our end\u2014where do you skate?",
    "voice": "Neutral zone transition! You're Left D. Our forwards just crossed the top blue line. Where do you follow?",
    "tip": "Join the rush up to the offensive blue line! Keep our team tight in 5-man waves so you're ready to hold the zone!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 32,
        "y": 76,
        "you": true
      },
      {
        "r": "RD",
        "x": 66,
        "y": 52
      },
      {
        "r": "C",
        "x": 50,
        "y": 20
      },
      {
        "r": "LW",
        "x": 22,
        "y": 18
      },
      {
        "r": "RW",
        "x": 82,
        "y": 16
      }
    ],
    "opps": [
      {
        "x": 76,
        "y": 24
      },
      {
        "x": 46,
        "y": 26
      },
      {
        "x": 64,
        "y": 36
      },
      {
        "x": 34,
        "y": 42
      },
      {
        "x": 24,
        "y": 52
      }
    ],
    "puckStart": [
      78,
      42
    ],
    "puckEnd": [
      82,
      16
    ],
    "zones": [
      {
        "l": "Stay in Own Zone",
        "x": 32,
        "y": 86
      },
      {
        "l": "Follow Up to O-Blue Line",
        "x": 30,
        "y": 28
      },
      {
        "l": "Skate to Right Corner",
        "x": 86,
        "y": 12
      },
      {
        "l": "Wait at Own Blue Line",
        "x": 32,
        "y": 78
      }
    ],
    "correct": 1
  },
  {
    "id": "N4",
    "zone": "nzone",
    "track": "defense",
    "pos": "RD",
    "rink": "nzone",
    "title": "2-on-1 Against! Take Away the Pass!",
    "desc": "Turnover at center ice! Two opponents race down against just you (RD). Where do you skate?",
    "voice": "Neutral zone! You're Right D on a 2-on-1 back to your net. Where do you position?",
    "tip": "Stay in the middle lane between the two attackers! Take away the cross-ice pass and let your goalie square up to the shooter!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 24,
        "y": 36
      },
      {
        "r": "RD",
        "x": 62,
        "y": 58,
        "you": true
      },
      {
        "r": "C",
        "x": 48,
        "y": 34
      },
      {
        "r": "LW",
        "x": 20,
        "y": 26
      },
      {
        "r": "RW",
        "x": 78,
        "y": 28
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 58
      },
      {
        "x": 74,
        "y": 58
      },
      {
        "x": 50,
        "y": 38
      },
      {
        "x": 28,
        "y": 20
      },
      {
        "x": 72,
        "y": 20
      }
    ],
    "puckStart": [
      36,
      42
    ],
    "puckEnd": [
      24,
      58
    ],
    "zones": [
      {
        "l": "Charge Left Shooter",
        "x": 24,
        "y": 62
      },
      {
        "l": "Middle Lane (Block Pass)",
        "x": 50,
        "y": 72
      },
      {
        "l": "Cover Right Wing Tight",
        "x": 76,
        "y": 64
      },
      {
        "l": "Stop at Red Line",
        "x": 50,
        "y": 50
      }
    ],
    "correct": 1
  },
  {
    "id": "N5",
    "zone": "nzone",
    "track": "defense",
    "pos": "LD",
    "rink": "nzone",
    "title": "Dump-In Alert! Beat the Forechecker!",
    "desc": "Opponent winds up at center red line to dump the puck deep into our left corner. What's your move?",
    "voice": "Neutral zone! You're Left D. Opponent is dumping the puck into our left corner!",
    "tip": "Pivot early and win the race to our left corner! Shoulder-check before you touch the puck so you know your outlet!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 68,
        "you": true
      },
      {
        "r": "RD",
        "x": 64,
        "y": 70
      },
      {
        "r": "C",
        "x": 50,
        "y": 52
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 74,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 48,
        "y": 48
      },
      {
        "x": 20,
        "y": 46
      },
      {
        "x": 78,
        "y": 46
      },
      {
        "x": 30,
        "y": 24
      },
      {
        "x": 70,
        "y": 24
      }
    ],
    "puckStart": [
      48,
      48
    ],
    "puckEnd": [
      18,
      90
    ],
    "zones": [
      {
        "l": "Pivot & Win Left Corner",
        "x": 22,
        "y": 86
      },
      {
        "l": "Step Up to Red Line",
        "x": 34,
        "y": 48
      },
      {
        "l": "Skate to Right Side",
        "x": 76,
        "y": 82
      },
      {
        "l": "Freeze at Blue Line",
        "x": 34,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "NG1",
    "zone": "nzone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Hard Dump-In Behind Your Net!",
    "desc": "Opponent fires a hard dump-in around our boards while your LD skates back. Should you stop it behind the net?",
    "voice": "Neutral zone dump-in! You're Goalie. Hard dump coming around the back boards. What do you do?",
    "tip": "Pop out behind the net, stop the puck cleanly on the back boards, and leave it dead for your Left D to skate into!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 87,
        "you": true
      },
      {
        "r": "LD",
        "x": 34,
        "y": 72
      },
      {
        "r": "RD",
        "x": 64,
        "y": 70
      },
      {
        "r": "C",
        "x": 48,
        "y": 56
      },
      {
        "r": "LW",
        "x": 24,
        "y": 48
      },
      {
        "r": "RW",
        "x": 76,
        "y": 48
      }
    ],
    "opps": [
      {
        "x": 48,
        "y": 50
      },
      {
        "x": 24,
        "y": 54
      },
      {
        "x": 76,
        "y": 54
      },
      {
        "x": 30,
        "y": 36
      },
      {
        "x": 70,
        "y": 36
      }
    ],
    "puckStart": [
      48,
      50
    ],
    "puckEnd": [
      42,
      95
    ],
    "zones": [
      {
        "l": "Stop Puck Behind Net",
        "x": 46,
        "y": 94
      },
      {
        "l": "Stay Deep in Crease",
        "x": 50,
        "y": 88
      },
      {
        "l": "Skate to Blue Line",
        "x": 50,
        "y": 68
      },
      {
        "l": "Hug Right Post",
        "x": 58,
        "y": 87
      }
    ],
    "correct": 0
  },
  {
    "id": "NG2",
    "zone": "nzone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Breakaway Crossing the Red Line!",
    "desc": "Uh-oh! An opponent catches a stretch pass at center ice for a pure breakaway! Where do you set your depth?",
    "voice": "Breakaway alert! You're Goalie. Shooter crossing center ice alone. Where do you set up?",
    "tip": "Come out above the top of the crease to match their speed as they cross the blue line, then skate backwards with them!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 88,
        "you": true
      },
      {
        "r": "LD",
        "x": 34,
        "y": 54
      },
      {
        "r": "RD",
        "x": 66,
        "y": 52
      },
      {
        "r": "C",
        "x": 48,
        "y": 42
      },
      {
        "r": "LW",
        "x": 24,
        "y": 36
      },
      {
        "r": "RW",
        "x": 76,
        "y": 36
      }
    ],
    "opps": [
      {
        "x": 50,
        "y": 58
      },
      {
        "x": 28,
        "y": 34
      },
      {
        "x": 72,
        "y": 34
      },
      {
        "x": 30,
        "y": 20
      },
      {
        "x": 70,
        "y": 20
      }
    ],
    "puckStart": [
      30,
      36
    ],
    "puckEnd": [
      50,
      58
    ],
    "zones": [
      {
        "l": "Sit Deep on Goal Line",
        "x": 50,
        "y": 89
      },
      {
        "l": "Challenge Top of Crease",
        "x": 50,
        "y": 80
      },
      {
        "l": "Charge to Blue Line",
        "x": 50,
        "y": 66
      },
      {
        "l": "Right Post",
        "x": 58,
        "y": 87
      }
    ],
    "correct": 1
  },
  {
    "id": "NG3",
    "zone": "nzone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Neutral Zone Battle \u2014 Stay Active & Tracking!",
    "desc": "Play is battling around center red line. Where should your feet and eyes be right now?",
    "voice": "Neutral zone! You're Goalie. Puck is battling at center ice. Where should you stand?",
    "tip": "Relaxed ready stance near the middle/top of the paint! Stay lined up with the puck so a sudden bounce never surprises you.",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 88,
        "you": true
      },
      {
        "r": "LD",
        "x": 34,
        "y": 62
      },
      {
        "r": "RD",
        "x": 66,
        "y": 62
      },
      {
        "r": "C",
        "x": 52,
        "y": 50
      },
      {
        "r": "LW",
        "x": 26,
        "y": 46
      },
      {
        "r": "RW",
        "x": 76,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 54,
        "y": 48
      },
      {
        "x": 28,
        "y": 44
      },
      {
        "x": 74,
        "y": 44
      },
      {
        "x": 32,
        "y": 30
      },
      {
        "x": 68,
        "y": 30
      }
    ],
    "puckStart": [
      28,
      44
    ],
    "puckEnd": [
      54,
      48
    ],
    "zones": [
      {
        "l": "Ready Stance Mid-Paint",
        "x": 50,
        "y": 84
      },
      {
        "l": "Lean on Left Post",
        "x": 42,
        "y": 88
      },
      {
        "l": "Skate to Own Blue Line",
        "x": 50,
        "y": 66
      },
      {
        "l": "Behind Net",
        "x": 50,
        "y": 94
      }
    ],
    "correct": 0
  },
  {
    "id": "NG4",
    "zone": "nzone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Soft Dump-In \u2014 Forechecker Charging Fast!",
    "desc": "Opponent chips a slow puck into the slot, and a speedy forechecker is already past our D! Do you come way out?",
    "voice": "Neutral zone! You're Goalie. Slow dump with a fast forechecker right on it! What do you do?",
    "tip": "Stay home at the top of your crease! Only leave your crease to play a puck when you are 100% sure you beat the forechecker!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 87,
        "you": true
      },
      {
        "r": "LD",
        "x": 30,
        "y": 62
      },
      {
        "r": "RD",
        "x": 70,
        "y": 62
      },
      {
        "r": "C",
        "x": 48,
        "y": 52
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 76,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 50,
        "y": 68
      },
      {
        "x": 26,
        "y": 48
      },
      {
        "x": 74,
        "y": 48
      },
      {
        "x": 30,
        "y": 32
      },
      {
        "x": 70,
        "y": 32
      }
    ],
    "puckStart": [
      48,
      54
    ],
    "puckEnd": [
      50,
      72
    ],
    "zones": [
      {
        "l": "Race Out to Slot",
        "x": 50,
        "y": 72
      },
      {
        "l": "Stay Home Top of Paint",
        "x": 50,
        "y": 82
      },
      {
        "l": "Dive Behind Net",
        "x": 50,
        "y": 94
      },
      {
        "l": "Go to Left Corner",
        "x": 20,
        "y": 88
      }
    ],
    "correct": 1
  },
  {
    "id": "NG5",
    "zone": "nzone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Shot from Center Red Line!",
    "desc": "Opponent rips a sneaky floating shot from center ice right toward the net! Where do you meet it?",
    "voice": "Neutral zone! You're Goalie. Long shot coming straight from center ice!",
    "tip": "Step to the top of the paint, square your chest, and track it right into your gloves or deflect safely to the corner!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 88,
        "you": true
      },
      {
        "r": "LD",
        "x": 36,
        "y": 64
      },
      {
        "r": "RD",
        "x": 64,
        "y": 64
      },
      {
        "r": "C",
        "x": 46,
        "y": 50
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44
      },
      {
        "r": "RW",
        "x": 76,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 52,
        "y": 50
      },
      {
        "x": 26,
        "y": 48
      },
      {
        "x": 74,
        "y": 48
      },
      {
        "x": 32,
        "y": 30
      },
      {
        "x": 68,
        "y": 30
      }
    ],
    "puckStart": [
      52,
      50
    ],
    "puckEnd": [
      50,
      74
    ],
    "zones": [
      {
        "l": "Square Up Top of Paint",
        "x": 50,
        "y": 82
      },
      {
        "l": "Catch Way Out at Blue Line",
        "x": 50,
        "y": 66
      },
      {
        "l": "Duck Behind Goal Line",
        "x": 50,
        "y": 90
      },
      {
        "l": "Shift to Right Post",
        "x": 58,
        "y": 88
      }
    ],
    "correct": 0
  },
  {
    "id": "NC1",
    "zone": "nzone",
    "track": "center",
    "pos": "C",
    "rink": "nzone",
    "title": "Drive the Middle Lane on the Rush!",
    "desc": "Our RW carries the puck across center ice with speed! As Center, where should you skate?",
    "voice": "Neutral zone rush! You're Center. Right Wing is flying up the boards. Where do you skate?",
    "tip": "Drive hard straight up the middle lane! You push their defensemen back and create an open passing lane or rebound!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 74
      },
      {
        "r": "RD",
        "x": 66,
        "y": 72
      },
      {
        "r": "C",
        "x": 48,
        "y": 58,
        "you": true
      },
      {
        "r": "LW",
        "x": 22,
        "y": 46
      },
      {
        "r": "RW",
        "x": 82,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 72,
        "y": 36
      },
      {
        "x": 38,
        "y": 36
      },
      {
        "x": 64,
        "y": 52
      },
      {
        "x": 44,
        "y": 60
      },
      {
        "x": 26,
        "y": 56
      }
    ],
    "puckStart": [
      66,
      72
    ],
    "puckEnd": [
      82,
      44
    ],
    "zones": [
      {
        "l": "Drive Middle Lane",
        "x": 50,
        "y": 28
      },
      {
        "l": "Crowd Right Boards",
        "x": 84,
        "y": 38
      },
      {
        "l": "Stop at Own Blue Line",
        "x": 50,
        "y": 78
      },
      {
        "l": "Cross to Left Boards",
        "x": 14,
        "y": 44
      }
    ],
    "correct": 0
  },
  {
    "id": "NC2",
    "zone": "nzone",
    "track": "center",
    "pos": "C",
    "rink": "nzone",
    "title": "Hard Backcheck \u2014 Pick Up the High Trailer!",
    "desc": "Turnover! Opponents are rushing 3-on-2 toward our net. Our two D have the wingers. Who do you backcheck?",
    "voice": "Neutral zone backcheck! You're Center. Opponents rushing 3-on-2. Where do you sprint?",
    "tip": "Sprint hard straight down the middle to tie up the trailing opponent in the high slot\u2014never coast on the backcheck!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 74
      },
      {
        "r": "RD",
        "x": 66,
        "y": 74
      },
      {
        "r": "C",
        "x": 52,
        "y": 34,
        "you": true
      },
      {
        "r": "LW",
        "x": 22,
        "y": 36
      },
      {
        "r": "RW",
        "x": 80,
        "y": 38
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 64
      },
      {
        "x": 74,
        "y": 64
      },
      {
        "x": 50,
        "y": 56
      },
      {
        "x": 30,
        "y": 22
      },
      {
        "x": 70,
        "y": 22
      }
    ],
    "puckStart": [
      50,
      48
    ],
    "puckEnd": [
      26,
      64
    ],
    "zones": [
      {
        "l": "Coast at Center Ice",
        "x": 52,
        "y": 42
      },
      {
        "l": "Backcheck Middle Trailer",
        "x": 50,
        "y": 62
      },
      {
        "l": "Chase Left Corner",
        "x": 16,
        "y": 84
      },
      {
        "l": "Wait at O-Blue Line",
        "x": 50,
        "y": 20
      }
    ],
    "correct": 1
  },
  {
    "id": "NC3",
    "zone": "nzone",
    "track": "center",
    "pos": "C",
    "rink": "nzone",
    "title": "Stay Onside at the Offensive Blue Line!",
    "desc": "Our LW is stickhandling just before the offensive blue line. Where must you hold up so we don't go offside?",
    "voice": "Neutral zone! You're Center. Left Wing hasn't crossed the top blue line yet. Where do you stay?",
    "tip": "Drag your skate right along the top blue line! Wait for the puck to cross first, then explode straight to the net!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 32,
        "y": 64
      },
      {
        "r": "RD",
        "x": 66,
        "y": 64
      },
      {
        "r": "C",
        "x": 50,
        "y": 34,
        "you": true
      },
      {
        "r": "LW",
        "x": 18,
        "y": 28
      },
      {
        "r": "RW",
        "x": 82,
        "y": 26
      }
    ],
    "opps": [
      {
        "x": 28,
        "y": 20
      },
      {
        "x": 64,
        "y": 20
      },
      {
        "x": 46,
        "y": 30
      },
      {
        "x": 24,
        "y": 44
      },
      {
        "x": 76,
        "y": 44
      }
    ],
    "puckStart": [
      32,
      64
    ],
    "puckEnd": [
      18,
      28
    ],
    "zones": [
      {
        "l": "Skate Past Blue Line Early",
        "x": 50,
        "y": 10
      },
      {
        "l": "Hold Onside at Blue Line",
        "x": 50,
        "y": 23
      },
      {
        "l": "Drop Back to Red Line",
        "x": 50,
        "y": 52
      },
      {
        "l": "Skate Into Left Boards",
        "x": 14,
        "y": 28
      }
    ],
    "correct": 1
  },
  {
    "id": "NC4",
    "zone": "nzone",
    "track": "center",
    "pos": "C",
    "rink": "nzone",
    "title": "Regroup Support \u2014 Curl Through the Middle!",
    "desc": "Our RD is regrouping with the puck near our own blue line. Give them a crisp passing option!",
    "voice": "Neutral zone regroup! You're Center. Right D has the puck at our blue line. Where do you swing?",
    "tip": "Swing across the middle of the neutral zone facing the puck! Catch the pass in stride with speed up ice!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 28,
        "y": 76
      },
      {
        "r": "RD",
        "x": 74,
        "y": 74
      },
      {
        "r": "C",
        "x": 42,
        "y": 42,
        "you": true
      },
      {
        "r": "LW",
        "x": 18,
        "y": 34
      },
      {
        "r": "RW",
        "x": 82,
        "y": 34
      }
    ],
    "opps": [
      {
        "x": 68,
        "y": 60
      },
      {
        "x": 44,
        "y": 54
      },
      {
        "x": 26,
        "y": 46
      },
      {
        "x": 30,
        "y": 20
      },
      {
        "x": 70,
        "y": 20
      }
    ],
    "puckStart": [
      28,
      76
    ],
    "puckEnd": [
      74,
      74
    ],
    "zones": [
      {
        "l": "Swing Open Center Ice",
        "x": 52,
        "y": 52
      },
      {
        "l": "Stand Still at O-Blue",
        "x": 50,
        "y": 18
      },
      {
        "l": "Hide Behind RD",
        "x": 76,
        "y": 86
      },
      {
        "l": "Crowd Left Boards",
        "x": 14,
        "y": 46
      }
    ],
    "correct": 0
  },
  {
    "id": "NC5",
    "zone": "nzone",
    "track": "center",
    "pos": "C",
    "rink": "nzone",
    "title": "Neutral Zone Faceoff \u2014 Win It Forward or Back?",
    "desc": "Center-ice faceoff! Both teams lined up evenly. Where is the safest clean win to start a breakout?",
    "voice": "Center ice faceoff! You're Center. Where do you win the draw cleanly?",
    "tip": "Win it clean back to your defensemen! Starting with D possession lets all three forwards build speed together!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 36,
        "y": 66
      },
      {
        "r": "RD",
        "x": 64,
        "y": 66
      },
      {
        "r": "C",
        "x": 50,
        "y": 52,
        "you": true
      },
      {
        "r": "LW",
        "x": 22,
        "y": 54
      },
      {
        "r": "RW",
        "x": 78,
        "y": 54
      }
    ],
    "opps": [
      {
        "x": 50,
        "y": 46
      },
      {
        "x": 24,
        "y": 44
      },
      {
        "x": 76,
        "y": 44
      },
      {
        "x": 36,
        "y": 32
      },
      {
        "x": 64,
        "y": 32
      }
    ],
    "puckStart": [
      50,
      49
    ],
    "puckEnd": [
      50,
      51
    ],
    "zones": [
      {
        "l": "Win Back to Our D",
        "x": 50,
        "y": 65
      },
      {
        "l": "Poke Straight to Their D",
        "x": 50,
        "y": 34
      },
      {
        "l": "Ice It Down Rink",
        "x": 50,
        "y": 10
      },
      {
        "l": "Kick to Left Boards",
        "x": 14,
        "y": 50
      }
    ],
    "correct": 0
  },
  {
    "id": "NW1",
    "zone": "nzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "nzone",
    "title": "Stay Wide in Your Lane!",
    "desc": "Center carries the puck up the middle of the neutral zone. Where should you (LW) skate to stretch the ice?",
    "voice": "Neutral zone rush! You're Left Wing. Center has the puck in the middle. Where do you skate?",
    "tip": "Stay wide along the left wing lane! Staying wide pulls their D apart and opens a huge passing lane!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 72
      },
      {
        "r": "RD",
        "x": 66,
        "y": 72
      },
      {
        "r": "C",
        "x": 50,
        "y": 50
      },
      {
        "r": "LW",
        "x": 36,
        "y": 56,
        "you": true
      },
      {
        "r": "RW",
        "x": 82,
        "y": 42
      }
    ],
    "opps": [
      {
        "x": 48,
        "y": 34
      },
      {
        "x": 72,
        "y": 34
      },
      {
        "x": 32,
        "y": 36
      },
      {
        "x": 60,
        "y": 52
      },
      {
        "x": 36,
        "y": 58
      }
    ],
    "puckStart": [
      34,
      72
    ],
    "puckEnd": [
      50,
      50
    ],
    "zones": [
      {
        "l": "Skate Wide Left Lane",
        "x": 16,
        "y": 32
      },
      {
        "l": "Crash Into Center",
        "x": 48,
        "y": 44
      },
      {
        "l": "Cross to Right Side",
        "x": 82,
        "y": 32
      },
      {
        "l": "Stop at Own Blue Line",
        "x": 24,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "NW2",
    "zone": "nzone",
    "track": "wingers",
    "pos": "RW",
    "rink": "nzone",
    "title": "Don't Go Offside on the Zone Entry!",
    "desc": "Our Center is battling a defender just outside the top blue line. Where should you hold your skates?",
    "voice": "Neutral zone! You're Right Wing. Center hasn't crossed the top blue line yet. Where do you hold?",
    "tip": "Hold right along the top blue line so you stay onside\u2014keep your feet moving sideways so you're ready to burst in!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 64
      },
      {
        "r": "RD",
        "x": 66,
        "y": 64
      },
      {
        "r": "C",
        "x": 48,
        "y": 28
      },
      {
        "r": "LW",
        "x": 18,
        "y": 26
      },
      {
        "r": "RW",
        "x": 78,
        "y": 32,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 46,
        "y": 22
      },
      {
        "x": 72,
        "y": 20
      },
      {
        "x": 28,
        "y": 22
      },
      {
        "x": 60,
        "y": 38
      },
      {
        "x": 34,
        "y": 40
      }
    ],
    "puckStart": [
      50,
      48
    ],
    "puckEnd": [
      48,
      28
    ],
    "zones": [
      {
        "l": "Fly Across Early",
        "x": 78,
        "y": 10
      },
      {
        "l": "Hold Onside Blue Line",
        "x": 80,
        "y": 23
      },
      {
        "l": "Go Back to Center Ice",
        "x": 78,
        "y": 52
      },
      {
        "l": "Cut Into Center",
        "x": 48,
        "y": 26
      }
    ],
    "correct": 1
  },
  {
    "id": "NW3",
    "zone": "nzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "nzone",
    "title": "Opponent Regrouping \u2014 Forecheck Trap!",
    "desc": "Opponent defenseman has the puck behind their blue line looking up the left boards. Where do you steer them?",
    "voice": "Neutral zone defense! You're Left Wing. Opponent D is breaking out up your side. Where do you skate?",
    "tip": "Angle them from the middle toward the boards at the top blue line! Cut off the easy pass up the wall!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 72
      },
      {
        "r": "RD",
        "x": 66,
        "y": 72
      },
      {
        "r": "C",
        "x": 50,
        "y": 46
      },
      {
        "r": "LW",
        "x": 32,
        "y": 46,
        "you": true
      },
      {
        "r": "RW",
        "x": 72,
        "y": 44
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 18
      },
      {
        "x": 68,
        "y": 18
      },
      {
        "x": 16,
        "y": 36
      },
      {
        "x": 50,
        "y": 32
      },
      {
        "x": 82,
        "y": 34
      }
    ],
    "puckStart": [
      68,
      18
    ],
    "puckEnd": [
      24,
      18
    ],
    "zones": [
      {
        "l": "Angle Left Boards Lane",
        "x": 20,
        "y": 28
      },
      {
        "l": "Drop Back Behind Own D",
        "x": 24,
        "y": 84
      },
      {
        "l": "Chase Far Right D",
        "x": 72,
        "y": 18
      },
      {
        "l": "Stand at Center Dot",
        "x": 50,
        "y": 50
      }
    ],
    "correct": 0
  },
  {
    "id": "NW4",
    "zone": "nzone",
    "track": "wingers",
    "pos": "RW",
    "rink": "nzone",
    "title": "Stretch Option on D-to-D Regroup!",
    "desc": "Our RD just received a D-to-D pass at our blue line and looks up the right side. Where do you get open?",
    "voice": "Neutral zone! You're Right Wing. Right D has the puck looking up your side. Where do you show your stick?",
    "tip": "Open up along the right boards near center red line! Face the puck so RD can hit your tape cleanly!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 28,
        "y": 76
      },
      {
        "r": "RD",
        "x": 74,
        "y": 74
      },
      {
        "r": "C",
        "x": 50,
        "y": 54
      },
      {
        "r": "LW",
        "x": 20,
        "y": 36
      },
      {
        "r": "RW",
        "x": 64,
        "y": 34,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 68,
        "y": 60
      },
      {
        "x": 46,
        "y": 52
      },
      {
        "x": 28,
        "y": 44
      },
      {
        "x": 30,
        "y": 20
      },
      {
        "x": 70,
        "y": 20
      }
    ],
    "puckStart": [
      28,
      76
    ],
    "puckEnd": [
      74,
      74
    ],
    "zones": [
      {
        "l": "Open Right Boards Red Line",
        "x": 86,
        "y": 50
      },
      {
        "l": "Hide Behind Opponent D",
        "x": 70,
        "y": 16
      },
      {
        "l": "Skate to Own Net",
        "x": 64,
        "y": 86
      },
      {
        "l": "Crowd Left Side",
        "x": 22,
        "y": 44
      }
    ],
    "correct": 0
  },
  {
    "id": "NW5",
    "zone": "nzone",
    "track": "wingers",
    "pos": "LW",
    "rink": "nzone",
    "title": "Backcheck Hard to Your Side!",
    "desc": "Opponents flip the puck out of their zone and rush up our left side. Don't stop skating\u2014where do you hustle?",
    "voice": "Neutral zone backcheck! You're Left Wing. Opponents are coming back fast. Where do you hustle?",
    "tip": "Backcheck hard all the way down the left lane past your own blue line! Take away the trailing pass and help your LD!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 94
      },
      {
        "r": "LD",
        "x": 34,
        "y": 72
      },
      {
        "r": "RD",
        "x": 66,
        "y": 72
      },
      {
        "r": "C",
        "x": 52,
        "y": 58
      },
      {
        "r": "LW",
        "x": 24,
        "y": 30,
        "you": true
      },
      {
        "r": "RW",
        "x": 76,
        "y": 48
      }
    ],
    "opps": [
      {
        "x": 76,
        "y": 58
      },
      {
        "x": 52,
        "y": 56
      },
      {
        "x": 24,
        "y": 56
      },
      {
        "x": 30,
        "y": 24
      },
      {
        "x": 70,
        "y": 24
      }
    ],
    "puckStart": [
      30,
      24
    ],
    "puckEnd": [
      76,
      58
    ],
    "zones": [
      {
        "l": "Wait for Breakaway",
        "x": 24,
        "y": 20
      },
      {
        "l": "Backcheck Hard Left Lane",
        "x": 28,
        "y": 64
      },
      {
        "l": "Skate to Bench",
        "x": 10,
        "y": 50
      },
      {
        "l": "Chase Far Right Boards",
        "x": 84,
        "y": 62
      }
    ],
    "correct": 1
  },
  {
    "id": "O1",
    "zone": "ozone",
    "track": "defense",
    "pos": "LD",
    "rink": "ozone",
    "title": "Hold the Blue Line!",
    "desc": "Our forwards are battling in the left offensive corner. Where must you stand to keep the puck inside the zone?",
    "voice": "Offensive zone! You're Left D. Forwards are battling in the left corner. Where do you hold?",
    "tip": "Hold right inside the left blue line! Keep your body facing the boards so you can knock down any clearing attempt!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 34,
        "y": 68,
        "you": true
      },
      {
        "r": "RD",
        "x": 72,
        "y": 78
      },
      {
        "r": "C",
        "x": 38,
        "y": 34
      },
      {
        "r": "LW",
        "x": 16,
        "y": 22
      },
      {
        "r": "RW",
        "x": 54,
        "y": 28
      }
    ],
    "opps": [
      {
        "x": 14,
        "y": 20
      },
      {
        "x": 48,
        "y": 26
      },
      {
        "x": 30,
        "y": 34
      },
      {
        "x": 58,
        "y": 42
      },
      {
        "x": 24,
        "y": 56
      }
    ],
    "puckStart": [
      38,
      34
    ],
    "puckEnd": [
      16,
      22
    ],
    "zones": [
      {
        "l": "Hold Left Blue Line",
        "x": 20,
        "y": 78
      },
      {
        "l": "Dive Into Corner",
        "x": 18,
        "y": 28
      },
      {
        "l": "Drop Way Back",
        "x": 34,
        "y": 92
      },
      {
        "l": "Crowd Right Point",
        "x": 76,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "O2",
    "zone": "ozone",
    "track": "defense",
    "pos": "RD",
    "rink": "ozone",
    "title": "D-to-D Point Pass for a One-Timer!",
    "desc": "Your LD gets the puck at the left blue line and a winger sprints out to block them. Where do you get open?",
    "voice": "Offensive zone! You're Right D. Left D has the puck at the point under pressure. Where do you open up?",
    "tip": "Slide into the high-middle / right point shooting lane! Catch the D-to-D pass and get a low shot on net for rebounds!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 22,
        "y": 78
      },
      {
        "r": "RD",
        "x": 84,
        "y": 76,
        "you": true
      },
      {
        "r": "C",
        "x": 50,
        "y": 26
      },
      {
        "r": "LW",
        "x": 26,
        "y": 34
      },
      {
        "r": "RW",
        "x": 74,
        "y": 34
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 64
      },
      {
        "x": 48,
        "y": 30
      },
      {
        "x": 26,
        "y": 38
      },
      {
        "x": 70,
        "y": 36
      },
      {
        "x": 62,
        "y": 56
      }
    ],
    "puckStart": [
      18,
      32
    ],
    "puckEnd": [
      22,
      78
    ],
    "zones": [
      {
        "l": "Open Right-Middle Point",
        "x": 64,
        "y": 76
      },
      {
        "l": "Skate Behind Their Net",
        "x": 50,
        "y": 8
      },
      {
        "l": "Back Into Neutral Zone",
        "x": 80,
        "y": 92
      },
      {
        "l": "Stand Beside LD",
        "x": 32,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "O3",
    "zone": "ozone",
    "track": "defense",
    "pos": "LD",
    "rink": "ozone",
    "title": "Partner Pinched! Play Safety High!",
    "desc": "RD pinched down the right boards to keep the puck alive! Don't pinch too\u2014where must you slide?",
    "voice": "Offensive zone! You're Left D. Your Right D partner just pinched down the boards! Where do you go?",
    "tip": "Slide straight to the middle of the blue line as the safety valve! Never let both defensemen get caught deep!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 20,
        "y": 78,
        "you": true
      },
      {
        "r": "RD",
        "x": 86,
        "y": 44
      },
      {
        "r": "C",
        "x": 68,
        "y": 34
      },
      {
        "r": "LW",
        "x": 34,
        "y": 30
      },
      {
        "r": "RW",
        "x": 84,
        "y": 26
      }
    ],
    "opps": [
      {
        "x": 82,
        "y": 38
      },
      {
        "x": 52,
        "y": 28
      },
      {
        "x": 38,
        "y": 34
      },
      {
        "x": 66,
        "y": 54
      },
      {
        "x": 36,
        "y": 56
      }
    ],
    "puckStart": [
      84,
      26
    ],
    "puckEnd": [
      86,
      44
    ],
    "zones": [
      {
        "l": "Middle Blue Line Safety",
        "x": 50,
        "y": 80
      },
      {
        "l": "Pinch Left Boards Too",
        "x": 14,
        "y": 42
      },
      {
        "l": "Rush to Their Crease",
        "x": 50,
        "y": 24
      },
      {
        "l": "Stay Hugged to Left Wall",
        "x": 14,
        "y": 78
      }
    ],
    "correct": 0
  },
  {
    "id": "O4",
    "zone": "ozone",
    "track": "defense",
    "pos": "RD",
    "rink": "ozone",
    "title": "Smart Pinch \u2014 Forward Covered High!",
    "desc": "Puck pops loose up the right half-wall and our Center is already covering high for you! What's your play?",
    "voice": "Offensive zone! You're Right D. Loose puck on the right boards and Center has your back!",
    "tip": "Step down the right boards and pinch! Keep the puck trapped in their zone and keep the Terriers attack rolling!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 44,
        "y": 80
      },
      {
        "r": "RD",
        "x": 82,
        "y": 76,
        "you": true
      },
      {
        "r": "C",
        "x": 68,
        "y": 74
      },
      {
        "r": "LW",
        "x": 36,
        "y": 28
      },
      {
        "r": "RW",
        "x": 76,
        "y": 26
      }
    ],
    "opps": [
      {
        "x": 84,
        "y": 56
      },
      {
        "x": 50,
        "y": 28
      },
      {
        "x": 36,
        "y": 34
      },
      {
        "x": 70,
        "y": 36
      },
      {
        "x": 28,
        "y": 54
      }
    ],
    "puckStart": [
      76,
      26
    ],
    "puckEnd": [
      86,
      52
    ],
    "zones": [
      {
        "l": "Pinch Right Boards!",
        "x": 86,
        "y": 52
      },
      {
        "l": "Retreat to Own End",
        "x": 78,
        "y": 92
      },
      {
        "l": "Skate to Left Point",
        "x": 20,
        "y": 78
      },
      {
        "l": "Stand Still at Blue Line",
        "x": 82,
        "y": 82
      }
    ],
    "correct": 0
  },
  {
    "id": "O5",
    "zone": "ozone",
    "track": "defense",
    "pos": "LD",
    "rink": "ozone",
    "title": "Walk the Line for a Clear Shot!",
    "desc": "You catch a pass at the left point, but an opponent winger stands right in your shooting lane. What do you do?",
    "voice": "Offensive zone! You're Left D. Defender is blocking your shot at the point. Where do you move?",
    "tip": "Walk sideways toward the middle of the blue line! Change the shooting angle so your low shot gets through to the net!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 18,
        "y": 78,
        "you": true
      },
      {
        "r": "RD",
        "x": 76,
        "y": 78
      },
      {
        "r": "C",
        "x": 50,
        "y": 24
      },
      {
        "r": "LW",
        "x": 28,
        "y": 30
      },
      {
        "r": "RW",
        "x": 70,
        "y": 32
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 66
      },
      {
        "x": 50,
        "y": 28
      },
      {
        "x": 32,
        "y": 36
      },
      {
        "x": 68,
        "y": 36
      },
      {
        "x": 66,
        "y": 58
      }
    ],
    "puckStart": [
      28,
      30
    ],
    "puckEnd": [
      18,
      78
    ],
    "zones": [
      {
        "l": "Blast Into Shin Pads",
        "x": 24,
        "y": 66
      },
      {
        "l": "Walk Middle Blue Line",
        "x": 42,
        "y": 76
      },
      {
        "l": "Back Out of Zone",
        "x": 18,
        "y": 90
      },
      {
        "l": "Dump to Right Corner",
        "x": 86,
        "y": 18
      }
    ],
    "correct": 1
  },
  {
    "id": "OG1",
    "zone": "ozone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "DELAYED PENALTY! Sprint to the Bench!",
    "desc": "The ref's arm is UP for a penalty on the other team and the Terriers have the puck in the O-Zone! Where do you skate?",
    "voice": "Delayed penalty! You're Goalie! Ref's arm is up and Terriers have the puck! Where do you go?",
    "tip": "Sprint straight to the Terriers Bench Door! Get off the ice fast so our 6th attacker can jump on for a free power play!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 86,
        "you": true
      },
      {
        "r": "LD",
        "x": 28,
        "y": 34
      },
      {
        "r": "RD",
        "x": 72,
        "y": 34
      },
      {
        "r": "C",
        "x": 50,
        "y": 22
      },
      {
        "r": "LW",
        "x": 20,
        "y": 18
      },
      {
        "r": "RW",
        "x": 78,
        "y": 20
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 22
      },
      {
        "x": 48,
        "y": 26
      },
      {
        "x": 72,
        "y": 24
      },
      {
        "x": 36,
        "y": 30
      },
      {
        "x": 62,
        "y": 30
      }
    ],
    "puckStart": [
      28,
      34
    ],
    "puckEnd": [
      78,
      20
    ],
    "zones": [
      {
        "l": "Sprint to Bench Door!",
        "x": 10,
        "y": 44
      },
      {
        "l": "Stay in Your Crease",
        "x": 50,
        "y": 88
      },
      {
        "l": "Skate to O-Zone Net",
        "x": 50,
        "y": 16
      },
      {
        "l": "Go Behind Own Net",
        "x": 50,
        "y": 94
      }
    ],
    "correct": 0
  },
  {
    "id": "OG2",
    "zone": "ozone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Watch the Sneaky Cherry-Picker!",
    "desc": "Terriers are buzzing in the O-Zone, but one opponent winger just floated out to center red line behind our D! What do you do?",
    "voice": "Offensive zone! You're Goalie. Watch out\u2014an opponent forward is sneaking out to center ice!",
    "tip": "Stay alert at the top of your crease AND yell to your defensemen! Communication saves breakaways before they even happen!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 86,
        "you": true
      },
      {
        "r": "LD",
        "x": 30,
        "y": 34
      },
      {
        "r": "RD",
        "x": 70,
        "y": 34
      },
      {
        "r": "C",
        "x": 50,
        "y": 22
      },
      {
        "r": "LW",
        "x": 20,
        "y": 18
      },
      {
        "r": "RW",
        "x": 78,
        "y": 20
      }
    ],
    "opps": [
      {
        "x": 54,
        "y": 50
      },
      {
        "x": 24,
        "y": 20
      },
      {
        "x": 48,
        "y": 24
      },
      {
        "x": 72,
        "y": 22
      },
      {
        "x": 36,
        "y": 30
      }
    ],
    "puckStart": [
      20,
      18
    ],
    "puckEnd": [
      50,
      22
    ],
    "zones": [
      {
        "l": "Top of Crease + Yell Warning!",
        "x": 50,
        "y": 80
      },
      {
        "l": "Take a Water Break",
        "x": 42,
        "y": 88
      },
      {
        "l": "Skate to Center Ice",
        "x": 54,
        "y": 54
      },
      {
        "l": "Sit on Goal Line",
        "x": 50,
        "y": 89
      }
    ],
    "correct": 0
  },
  {
    "id": "OG3",
    "zone": "ozone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Opponent Icing Alert! Don't Touch If It's Icing!",
    "desc": "Opponent panics in their zone and blasts a hard clear all the way down the ice toward our end!",
    "voice": "Offensive zone clear! You're Goalie. Hard puck coming all the way down the ice for icing!",
    "tip": "Stay in your crease and let it cross the goal line for ICING! That brings the faceoff right back to their end!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 87,
        "you": true
      },
      {
        "r": "LD",
        "x": 32,
        "y": 36
      },
      {
        "r": "RD",
        "x": 68,
        "y": 36
      },
      {
        "r": "C",
        "x": 50,
        "y": 24
      },
      {
        "r": "LW",
        "x": 22,
        "y": 20
      },
      {
        "r": "RW",
        "x": 78,
        "y": 20
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 18
      },
      {
        "x": 48,
        "y": 24
      },
      {
        "x": 70,
        "y": 24
      },
      {
        "x": 34,
        "y": 30
      },
      {
        "x": 64,
        "y": 30
      }
    ],
    "puckStart": [
      24,
      18
    ],
    "puckEnd": [
      22,
      90
    ],
    "zones": [
      {
        "l": "Chase to Corner & Stop It",
        "x": 22,
        "y": 88
      },
      {
        "l": "Stay in Crease (Let It Ice!)",
        "x": 50,
        "y": 85
      },
      {
        "l": "Skate to Blue Line",
        "x": 30,
        "y": 66
      },
      {
        "l": "Dive on Puck",
        "x": 26,
        "y": 84
      }
    ],
    "correct": 1
  },
  {
    "id": "OG4",
    "zone": "ozone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Final Minute Trailing \u2014 Coach Signals Pull!",
    "desc": "Down by 1 with 45 seconds left! Terriers gain full O-Zone control and Coach waves you off the ice!",
    "voice": "Final minute! You're Goalie. Terriers have full control in the O-Zone and Coach waves you off!",
    "tip": "Check that we have clean possession, then hustle straight to the bench door for the extra attacker!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 86,
        "you": true
      },
      {
        "r": "LD",
        "x": 28,
        "y": 34
      },
      {
        "r": "RD",
        "x": 72,
        "y": 34
      },
      {
        "r": "C",
        "x": 50,
        "y": 22
      },
      {
        "r": "LW",
        "x": 22,
        "y": 20
      },
      {
        "r": "RW",
        "x": 80,
        "y": 22
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 22
      },
      {
        "x": 50,
        "y": 26
      },
      {
        "x": 74,
        "y": 24
      },
      {
        "x": 36,
        "y": 30
      },
      {
        "x": 64,
        "y": 30
      }
    ],
    "puckStart": [
      72,
      34
    ],
    "puckEnd": [
      80,
      22
    ],
    "zones": [
      {
        "l": "Hustle to Bench Door!",
        "x": 10,
        "y": 44
      },
      {
        "l": "Stay in Crease",
        "x": 50,
        "y": 87
      },
      {
        "l": "Skate Behind Net",
        "x": 50,
        "y": 94
      },
      {
        "l": "Join Left Point",
        "x": 28,
        "y": 38
      }
    ],
    "correct": 0
  },
  {
    "id": "OG5",
    "zone": "ozone",
    "track": "goalie",
    "pos": "G",
    "rink": "goalie_full",
    "title": "Opponent Penalty Kill Clear \u2014 Quick Breakout!",
    "desc": "Terriers are on the power play! Opponent clears it gently down to our goal line (no icing on a PK). What do you do?",
    "voice": "Power play! You're Goalie. Opponent cleared it softly down the ice. What's your move?",
    "tip": "Come out cleanly behind the net, stop the puck, and snap a quick pass to your D-man to restart the power play fast!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 87,
        "you": true
      },
      {
        "r": "LD",
        "x": 36,
        "y": 58
      },
      {
        "r": "RD",
        "x": 66,
        "y": 56
      },
      {
        "r": "C",
        "x": 50,
        "y": 38
      },
      {
        "r": "LW",
        "x": 24,
        "y": 34
      },
      {
        "r": "RW",
        "x": 76,
        "y": 34
      }
    ],
    "opps": [
      {
        "x": 26,
        "y": 24
      },
      {
        "x": 48,
        "y": 28
      },
      {
        "x": 70,
        "y": 28
      },
      {
        "x": 50,
        "y": 36
      },
      {
        "x": 32,
        "y": 20
      }
    ],
    "puckStart": [
      26,
      24
    ],
    "puckEnd": [
      46,
      94
    ],
    "zones": [
      {
        "l": "Stop Behind Net for Quick Pass",
        "x": 48,
        "y": 93
      },
      {
        "l": "Wait in Crease",
        "x": 50,
        "y": 87
      },
      {
        "l": "Skate to Bench",
        "x": 10,
        "y": 44
      },
      {
        "l": "Leave It Alone",
        "x": 58,
        "y": 86
      }
    ],
    "correct": 0
  },
  {
    "id": "OC1",
    "zone": "ozone",
    "track": "center",
    "pos": "C",
    "rink": "ozone",
    "title": "O-Zone Triangle \u2014 Get Open in the Slot!",
    "desc": "LW has the puck in the left corner and RW is crashing the back door. Where do you find quiet ice?",
    "voice": "Offensive zone! You're Center. Left Wing has the puck in the left corner. Where do you get open?",
    "tip": "Find quiet ice right in the high/mid scoring slot! Stick on the ice, facing the corner, ready for a one-timer!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 26,
        "y": 78
      },
      {
        "r": "RD",
        "x": 74,
        "y": 78
      },
      {
        "r": "C",
        "x": 38,
        "y": 52,
        "you": true
      },
      {
        "r": "LW",
        "x": 14,
        "y": 20
      },
      {
        "r": "RW",
        "x": 66,
        "y": 24
      }
    ],
    "opps": [
      {
        "x": 18,
        "y": 22
      },
      {
        "x": 56,
        "y": 24
      },
      {
        "x": 38,
        "y": 30
      },
      {
        "x": 28,
        "y": 58
      },
      {
        "x": 68,
        "y": 56
      }
    ],
    "puckStart": [
      26,
      78
    ],
    "puckEnd": [
      14,
      20
    ],
    "zones": [
      {
        "l": "Open Scoring Slot!",
        "x": 48,
        "y": 36
      },
      {
        "l": "Crowd Left Corner",
        "x": 16,
        "y": 26
      },
      {
        "l": "Stand at Blue Line",
        "x": 50,
        "y": 78
      },
      {
        "l": "Right Boards",
        "x": 86,
        "y": 44
      }
    ],
    "correct": 0
  },
  {
    "id": "OC2",
    "zone": "ozone",
    "track": "center",
    "pos": "C",
    "rink": "ozone",
    "title": "Be the F3 High Guy \u2014 Protect Against Odd-Man Rush!",
    "desc": "Both LW and RW are battling hard below the goal line. Where must you position as the F3 forward?",
    "voice": "Offensive zone! You're Center. Both wingers are down low battling. Where should you be as F3?",
    "tip": "Hold the high slot (F3)! You're ready for a quick shot if they win it, AND first back if the other team breaks out!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 26,
        "y": 78
      },
      {
        "r": "RD",
        "x": 74,
        "y": 78
      },
      {
        "r": "C",
        "x": 48,
        "y": 34,
        "you": true
      },
      {
        "r": "LW",
        "x": 20,
        "y": 14
      },
      {
        "r": "RW",
        "x": 72,
        "y": 14
      }
    ],
    "opps": [
      {
        "x": 24,
        "y": 16
      },
      {
        "x": 68,
        "y": 16
      },
      {
        "x": 48,
        "y": 24
      },
      {
        "x": 30,
        "y": 52
      },
      {
        "x": 70,
        "y": 52
      }
    ],
    "puckStart": [
      20,
      14
    ],
    "puckEnd": [
      72,
      14
    ],
    "zones": [
      {
        "l": "Dive Behind Net Too",
        "x": 50,
        "y": 9
      },
      {
        "l": "Hold High Slot (F3)",
        "x": 50,
        "y": 48
      },
      {
        "l": "Stand Beside LD",
        "x": 26,
        "y": 74
      },
      {
        "l": "Right Corner",
        "x": 86,
        "y": 22
      }
    ],
    "correct": 1
  },
  {
    "id": "OC3",
    "zone": "ozone",
    "track": "center",
    "pos": "C",
    "rink": "ozone",
    "title": "Point Shot Coming \u2014 Net-Front Screen & Tip!",
    "desc": "Our RD winds up for a low point shot from the right blue line! Where can you help score a goal?",
    "voice": "Offensive zone! You're Center. Right D is winding up for a point shot! Where do you go?",
    "tip": "Park right in front of the goalie's eyes! Take away their vision, put your stick down for a tip, and bang in rebounds!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 28,
        "y": 78
      },
      {
        "r": "RD",
        "x": 72,
        "y": 78
      },
      {
        "r": "C",
        "x": 54,
        "y": 46,
        "you": true
      },
      {
        "r": "LW",
        "x": 26,
        "y": 28
      },
      {
        "r": "RW",
        "x": 76,
        "y": 36
      }
    ],
    "opps": [
      {
        "x": 68,
        "y": 62
      },
      {
        "x": 48,
        "y": 26
      },
      {
        "x": 30,
        "y": 34
      },
      {
        "x": 70,
        "y": 40
      },
      {
        "x": 30,
        "y": 56
      }
    ],
    "puckStart": [
      28,
      78
    ],
    "puckEnd": [
      72,
      78
    ],
    "zones": [
      {
        "l": "Screen & Tip Front of Net!",
        "x": 50,
        "y": 23
      },
      {
        "l": "Stand Behind Their Net",
        "x": 50,
        "y": 9
      },
      {
        "l": "Skate to Left Blue Line",
        "x": 22,
        "y": 74
      },
      {
        "l": "Hide on Right Boards",
        "x": 88,
        "y": 48
      }
    ],
    "correct": 0
  },
  {
    "id": "OC4",
    "zone": "ozone",
    "track": "center",
    "pos": "C",
    "rink": "ozone",
    "title": "Cover for a Pinching Defenseman!",
    "desc": "Our LD just pinched down the left boards to keep the puck in! As the highest forward, what's your instant read?",
    "voice": "Offensive zone! You're Center. Left D just pinched down the left boards! Where do you cover?",
    "tip": "Rotate straight up to the left blue line! Covering for a pinching D lets our defensemen attack safely!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 14,
        "y": 42
      },
      {
        "r": "RD",
        "x": 62,
        "y": 80
      },
      {
        "r": "C",
        "x": 44,
        "y": 54,
        "you": true
      },
      {
        "r": "LW",
        "x": 18,
        "y": 24
      },
      {
        "r": "RW",
        "x": 68,
        "y": 26
      }
    ],
    "opps": [
      {
        "x": 18,
        "y": 38
      },
      {
        "x": 50,
        "y": 26
      },
      {
        "x": 64,
        "y": 30
      },
      {
        "x": 34,
        "y": 48
      },
      {
        "x": 68,
        "y": 56
      }
    ],
    "puckStart": [
      18,
      24
    ],
    "puckEnd": [
      14,
      42
    ],
    "zones": [
      {
        "l": "Cover Left Point (Blue Line)",
        "x": 22,
        "y": 78
      },
      {
        "l": "Join Left Corner",
        "x": 16,
        "y": 28
      },
      {
        "l": "Stand in Goalie Crease",
        "x": 50,
        "y": 20
      },
      {
        "l": "Right Boards",
        "x": 86,
        "y": 46
      }
    ],
    "correct": 0
  },
  {
    "id": "OC5",
    "zone": "ozone",
    "track": "center",
    "pos": "C",
    "rink": "ozone",
    "title": "O-Zone Draw \u2014 Win It Back to the Shooter!",
    "desc": "Offensive faceoff on the right dot! Our RW is lined up in the slot ready to rip a one-timer. Where do you win it?",
    "voice": "Offensive zone faceoff! You're Center on the right dot. Where do you win this draw?",
    "tip": "Win it straight back to your open shooter in the slot or to your RD at the point for an instant shot on net!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 36,
        "y": 76
      },
      {
        "r": "RD",
        "x": 76,
        "y": 76
      },
      {
        "r": "C",
        "x": 74,
        "y": 32,
        "you": true
      },
      {
        "r": "LW",
        "x": 52,
        "y": 34
      },
      {
        "r": "RW",
        "x": 66,
        "y": 46
      }
    ],
    "opps": [
      {
        "x": 74,
        "y": 26
      },
      {
        "x": 54,
        "y": 26
      },
      {
        "x": 84,
        "y": 28
      },
      {
        "x": 62,
        "y": 38
      },
      {
        "x": 42,
        "y": 42
      }
    ],
    "puckStart": [
      74,
      29
    ],
    "puckEnd": [
      74,
      32
    ],
    "zones": [
      {
        "l": "Win Back to RW / Slot",
        "x": 66,
        "y": 46
      },
      {
        "l": "Push Forward to Goalie",
        "x": 56,
        "y": 20
      },
      {
        "l": "Ring Out of Zone",
        "x": 74,
        "y": 88
      },
      {
        "l": "Kick Behind Net",
        "x": 56,
        "y": 10
      }
    ],
    "correct": 0
  },
  {
    "id": "OW1",
    "zone": "ozone",
    "track": "wingers",
    "pos": "RW",
    "rink": "ozone",
    "title": "Back-Door Tap-In!",
    "desc": "Our LW carries the puck out from the left corner with their head up! Where do you sneak for an easy tap-in?",
    "voice": "Offensive zone! You're Right Wing. Left Wing is walking out from the left corner. Where do you sneak?",
    "tip": "Sneak quietly to the back-door right post with your stick on the ice! Easy tap-in when the goalie shifts left!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 26,
        "y": 78
      },
      {
        "r": "RD",
        "x": 74,
        "y": 78
      },
      {
        "r": "C",
        "x": 46,
        "y": 44
      },
      {
        "r": "LW",
        "x": 24,
        "y": 26
      },
      {
        "r": "RW",
        "x": 76,
        "y": 46,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 28,
        "y": 28
      },
      {
        "x": 48,
        "y": 26
      },
      {
        "x": 62,
        "y": 36
      },
      {
        "x": 28,
        "y": 58
      },
      {
        "x": 70,
        "y": 58
      }
    ],
    "puckStart": [
      14,
      20
    ],
    "puckEnd": [
      24,
      26
    ],
    "zones": [
      {
        "l": "Back-Door Right Post!",
        "x": 60,
        "y": 23
      },
      {
        "l": "Stand at Blue Line",
        "x": 76,
        "y": 78
      },
      {
        "l": "Chase Left Corner",
        "x": 16,
        "y": 22
      },
      {
        "l": "Behind Their Net",
        "x": 50,
        "y": 8
      }
    ],
    "correct": 0
  },
  {
    "id": "OW2",
    "zone": "ozone",
    "track": "wingers",
    "pos": "LW",
    "rink": "ozone",
    "title": "Cycle the Puck Down Low!",
    "desc": "You're pinned on the left half-wall by a defender, and your Center skates into the left corner below you. Where's the cycle pass?",
    "voice": "Offensive zone cycle! You're Left Wing pinned on the half-wall. Where do you bump the puck?",
    "tip": "Bump it softly down the boards into the left corner for your Center! Keep possession and tire out their defenders!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 24,
        "y": 78
      },
      {
        "r": "RD",
        "x": 74,
        "y": 78
      },
      {
        "r": "C",
        "x": 16,
        "y": 22
      },
      {
        "r": "LW",
        "x": 14,
        "y": 46,
        "you": true
      },
      {
        "r": "RW",
        "x": 58,
        "y": 28
      }
    ],
    "opps": [
      {
        "x": 20,
        "y": 46
      },
      {
        "x": 46,
        "y": 26
      },
      {
        "x": 30,
        "y": 30
      },
      {
        "x": 60,
        "y": 32
      },
      {
        "x": 70,
        "y": 56
      }
    ],
    "puckStart": [
      24,
      78
    ],
    "puckEnd": [
      14,
      46
    ],
    "zones": [
      {
        "l": "Cycle Down to Left Corner",
        "x": 16,
        "y": 22
      },
      {
        "l": "Blind Pass Across Middle",
        "x": 50,
        "y": 52
      },
      {
        "l": "Dump Out to Neutral Zone",
        "x": 18,
        "y": 90
      },
      {
        "l": "Force Through 2 Defenders",
        "x": 30,
        "y": 32
      }
    ],
    "correct": 0
  },
  {
    "id": "OW3",
    "zone": "ozone",
    "track": "wingers",
    "pos": "RW",
    "rink": "ozone",
    "title": "F1 Forecheck \u2014 Hunt the Puck Carrier!",
    "desc": "We dumped the puck into the right corner and their defenseman goes back to grab it. As the closest winger (F1), what do you do?",
    "voice": "Offensive zone forecheck! You're Right Wing\u2014closest to the puck in the right corner!",
    "tip": "Skate hard as F1 on an inside-out angle! Take away the middle ice, seal them on the boards, and force a turnover!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 28,
        "y": 78
      },
      {
        "r": "RD",
        "x": 72,
        "y": 78
      },
      {
        "r": "C",
        "x": 50,
        "y": 48
      },
      {
        "r": "LW",
        "x": 30,
        "y": 38
      },
      {
        "r": "RW",
        "x": 76,
        "y": 48,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 86,
        "y": 20
      },
      {
        "x": 52,
        "y": 24
      },
      {
        "x": 30,
        "y": 30
      },
      {
        "x": 78,
        "y": 44
      },
      {
        "x": 28,
        "y": 54
      }
    ],
    "puckStart": [
      72,
      78
    ],
    "puckEnd": [
      86,
      20
    ],
    "zones": [
      {
        "l": "Attack Right Corner (F1)",
        "x": 82,
        "y": 24
      },
      {
        "l": "Wait at Blue Line",
        "x": 78,
        "y": 78
      },
      {
        "l": "Go to Left Corner",
        "x": 16,
        "y": 20
      },
      {
        "l": "Stand in Own End",
        "x": 74,
        "y": 90
      }
    ],
    "correct": 0
  },
  {
    "id": "OW4",
    "zone": "ozone",
    "track": "wingers",
    "pos": "LW",
    "rink": "ozone",
    "title": "Crash the Net for Rebounds!",
    "desc": "Our RW breaks down the right wing and rips a hard low shot at the far pad! Where do you drive?",
    "voice": "Offensive zone! You're Left Wing. Right Wing is shooting low from the right side! Where do you drive?",
    "tip": "Drive hard to the left side of the crease with your stick down! Far-pad rebounds pop straight onto your tape!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 28,
        "y": 78
      },
      {
        "r": "RD",
        "x": 72,
        "y": 78
      },
      {
        "r": "C",
        "x": 52,
        "y": 42
      },
      {
        "r": "LW",
        "x": 24,
        "y": 44,
        "you": true
      },
      {
        "r": "RW",
        "x": 78,
        "y": 32
      }
    ],
    "opps": [
      {
        "x": 70,
        "y": 34
      },
      {
        "x": 48,
        "y": 28
      },
      {
        "x": 36,
        "y": 34
      },
      {
        "x": 64,
        "y": 52
      },
      {
        "x": 32,
        "y": 56
      }
    ],
    "puckStart": [
      78,
      56
    ],
    "puckEnd": [
      78,
      32
    ],
    "zones": [
      {
        "l": "Stop at Blue Line",
        "x": 24,
        "y": 76
      },
      {
        "l": "Drive Crease for Rebound!",
        "x": 42,
        "y": 23
      },
      {
        "l": "Peel to Left Boards",
        "x": 12,
        "y": 46
      },
      {
        "l": "Skate Behind Net",
        "x": 50,
        "y": 8
      }
    ],
    "correct": 1
  },
  {
    "id": "OW5",
    "zone": "ozone",
    "track": "wingers",
    "pos": "RW",
    "rink": "ozone",
    "title": "High-Wall Outlet for Our Defensemen!",
    "desc": "Our RD is getting pressured at the right blue line and needs a quick wall pass to keep the puck in. Where do you show?",
    "voice": "Offensive zone! You're Right Wing. Right D is pressured at the point. Where do you offer an outlet?",
    "tip": "Pop up to the right half-wall facing your D-man! Give RD a clean safety pass down the boards so we never lose the zone!",
    "team": [
      {
        "r": "G",
        "x": 50,
        "y": 96
      },
      {
        "r": "LD",
        "x": 28,
        "y": 78
      },
      {
        "r": "RD",
        "x": 78,
        "y": 78
      },
      {
        "r": "C",
        "x": 48,
        "y": 32
      },
      {
        "r": "LW",
        "x": 30,
        "y": 26
      },
      {
        "r": "RW",
        "x": 68,
        "y": 26,
        "you": true
      }
    ],
    "opps": [
      {
        "x": 76,
        "y": 64
      },
      {
        "x": 50,
        "y": 28
      },
      {
        "x": 34,
        "y": 34
      },
      {
        "x": 64,
        "y": 40
      },
      {
        "x": 28,
        "y": 58
      }
    ],
    "puckStart": [
      28,
      78
    ],
    "puckEnd": [
      78,
      78
    ],
    "zones": [
      {
        "l": "Right Half-Wall Outlet",
        "x": 86,
        "y": 48
      },
      {
        "l": "Stand Behind Their Net",
        "x": 50,
        "y": 8
      },
      {
        "l": "Skate to Left Point",
        "x": 24,
        "y": 74
      },
      {
        "l": "Stay Buried in Crease",
        "x": 54,
        "y": 22
      }
    ],
    "correct": 0
  }
];

window.ALL_PLAYS = window.TEAM_SET_PLAYS.concat(window.FULL_ICE_PLAYS);
