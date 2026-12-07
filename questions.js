// The 23 questions.
// type: "award" = a colleague's name, "word" = one word, "text" = short answer, "long" = a few sentences.
// "part" on a question shows a part intro card before it.
// The ids must match QUESTION_IDS in Code.gs.
window.AGF_QUESTIONS = [
  { id: "movie_title", type: "text", emoji: "🎬", short: "Your 2026 movie title",
    part: { n: 1, title: "Let's set the mood!", sub: "Two easy ones to warm you up.", emoji: "🎉" },
    title: "Welcome to the 2026 AGF Quirk Awards!", prompt: "If your year at AGF were a movie, what would its title be?", placeholder: "e.g. Mission Impossible: Q4 Edition" },
  { id: "one_word_year", type: "word", emoji: "✍️", short: "Your year in one word",
    title: "Your AGF year in ONE word", prompt: "Describe your AGF experience this year in one word.", placeholder: "One word…" },

  { id: "be_there_in_5", type: "award", emoji: "⏰",
    part: { n: 2, title: "The AGF Office Characters", sub: "We all know these people. Some of us ARE these people!", emoji: "🎭" },
    title: "The \"I'll Be There in 5\" Award", prompt: "Who has perfected the art of making five minutes last half an hour?" },
  { id: "breaking_news", type: "award", emoji: "📰", title: "The Breaking News Correspondent", prompt: "Who always seems to know what's happening around the office before everyone else?" },
  { id: "walking_voice_note", type: "award", emoji: "🎙️", title: "The Walking Voice Note", prompt: "Who can turn a simple story into a full length documentary?" },
  { id: "let_me_just", type: "award", emoji: "⏳", title: "The \"Let Me Just...\" Award", prompt: "Who can turn a quick task into an entire afternoon's project?" },
  { id: "human_calendar", type: "award", emoji: "📅", title: "The Human Calendar", prompt: "Who remembers everyone's meetings, deadlines, appointments and important dates?" },
  { id: "office_therapist", type: "award", emoji: "🛋️", title: "The Office Therapist", prompt: "Who is everyone's unofficial counsellor, listening ear and trusted confidant?" },
  { id: "disappearing_act", type: "award", emoji: "🫥", title: "The Professional Disappearing Act", prompt: "Who has perfected the art of being mysteriously unavailable when you need them most?" },

  { id: "main_character", type: "award", emoji: "🌟",
    part: { n: 3, title: "The AGF Unfiltered Awards", sub: "The little habits, funny moments and unforgettable personalities!", emoji: "😜" },
    title: "The Main Character Energy Award", prompt: "Who naturally manages to steal the spotlight, even without trying?" },
  { id: "comeback_champion", type: "award", emoji: "😏", title: "The Comeback Champion", prompt: "Who always has the perfect response, witty remark or comeback for every situation?" },
  { id: "meeting_podcast", type: "award", emoji: "🎧", title: "The \"Is This a Meeting or a Podcast?\" Award", prompt: "Who can talk through an entire meeting without running out of things to say?" },
  { id: "human_search_engine", type: "award", emoji: "🔎", title: "The Human Search Engine", prompt: "Who somehow knows everything, from office procedures to the most random information?" },
  { id: "calm_in_chaos", type: "award", emoji: "🧘", title: "The Calm in the Chaos Award", prompt: "Who remains completely composed even when everything around them is falling apart?" },
  { id: "one_more_thing", type: "award", emoji: "☝️", title: "The \"One More Thing\" Award", prompt: "Who never lets a conversation, meeting or discussion end without adding one more thing?" },
  { id: "entertainment_package", type: "award", emoji: "🤹", title: "The Office Entertainment Package", prompt: "Who can make an ordinary working day feel like a comedy show?" },

  { id: "unsung_hero", type: "award", emoji: "🦸",
    part: { n: 4, title: "The People Who Make AGF", sub: "Behind every great organisation are people who make a difference. This round celebrates them.", emoji: "💚" },
    title: "The Unsung Hero Award", prompt: "Who quietly gets things done, makes things happen and rarely asks for recognition?" },
  { id: "safety_net", type: "award", emoji: "🛟", title: "The Human Safety Net", prompt: "Who is always willing to step in, offer help or catch someone when things get overwhelming?" },
  { id: "difference_maker", type: "award", emoji: "🚀", title: "The Difference Maker Award", prompt: "Who consistently goes the extra mile and makes a positive difference to the team?" },
  { id: "walking_inspiration", type: "award", emoji: "💡", title: "The Walking Inspiration Award", prompt: "Who inspires others through their attitude, dedication, resilience and example?" },
  { id: "agf_spirit", type: "award", emoji: "🤝", title: "The AGF Spirit Award", prompt: "Who best represents what it means to be part of the AGF family?" },

  { id: "team_one_word", type: "word", emoji: "💚", short: "AGF team in one word",
    part: { n: 5, title: "The Final Word", sub: "Because AGF is more than just a workplace!", emoji: "🎤" },
    title: "The AGF team in ONE word", prompt: "Describe the AGF team in one word.", placeholder: "One word…" },
  { id: "collective_award", type: "long", emoji: "🏅", short: "Collective award idea",
    title: "One award for all of us", prompt: "If you could give AGF colleagues one collective award, what would you call it and why?", placeholder: "Award name, and why they deserve it…" }
];
