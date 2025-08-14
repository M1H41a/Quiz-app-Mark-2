const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next");
const categoryScreen = document.getElementById("category-screen");
const categoryButtons = document.querySelectorAll("#categories button");
const quizBox = document.getElementById("quiz-box");

let selectedCategory = "";
let currentQuestionIndex = 0;
let score = 0;
let questions = [];

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    loadCategoryQuestions(selectedCategory);
    categoryScreen.style.display = "none";
    quizBox.style.display = "block";

    // Remove all category classes from body
    document.body.className = ''; // Clear all classes

    // Add the selected category class
    document.body.classList.add(selectedCategory);
  });
});



function loadCategoryQuestions(category) {
  const allQuestions = {
    cars: [
  // Brands & Manufacturers
  {
    question: "Which company manufactures the Mustang?",
    answers: [
      { text: "Chevrolet", correct: false },
      { text: "Ford", correct: true },
      { text: "Dodge", correct: false },
      { text: "Tesla", correct: false }
    ]
  },
  {
    question: "Which car brand has a logo featuring a prancing horse?",
    answers: [
      { text: "Lamborghini", correct: false },
      { text: "Ferrari", correct: true },
      { text: "Porsche", correct: false },
      { text: "Jaguar", correct: false }
    ]
  },
  {
    question: "What does BMW stand for?",
    answers: [
      { text: "British Motor Works", correct: false },
      { text: "Bavarian Motor Works", correct: true },
      { text: "Berlin Motor Wagon", correct: false },
      { text: "Bremen Machine Works", correct: false }
    ]
  },
  {
    question: "Which company owns Bugatti, Lamborghini, and Porsche?",
    answers: [
      { text: "Volkswagen Group", correct: true },
      { text: "General Motors", correct: false },
      { text: "Stellantis", correct: false },
      { text: "Toyota", correct: false }
    ]
  },
  {
    question: "Which brand is known for the slogan 'The Ultimate Driving Machine'?",
    answers: [
      { text: "Mercedes-Benz", correct: false },
      { text: "Audi", correct: false },
      { text: "BMW", correct: true },
      { text: "Lexus", correct: false }
    ]
  },

  // Car Models
  {
    question: "Which car is known as the 'Godzilla' of Japanese sports cars?",
    answers: [
      { text: "Toyota Supra", correct: false },
      { text: "Nissan GT-R", correct: true },
      { text: "Mazda RX-7", correct: false },
      { text: "Honda NSX", correct: false }
    ]
  },
  {
    question: "What was the first mass-produced hybrid car?",
    answers: [
      { text: "Tesla Model S", correct: false },
      { text: "Toyota Prius", correct: true },
      { text: "Honda Insight", correct: false },
      { text: "Chevrolet Volt", correct: false }
    ]
  },
  {
    question: "Which car model has been in continuous production since 1964?",
    answers: [
      { text: "Ford Mustang", correct: true },
      { text: "Chevrolet Corvette", correct: false },
      { text: "Porsche 911", correct: false },
      { text: "Volkswagen Beetle", correct: false }
    ]
  },
  {
    question: "What was the first car to exceed 250 mph (400 km/h) in production?",
    answers: [
      { text: "Bugatti Veyron", correct: true },
      { text: "Koenigsegg Agera", correct: false },
      { text: "Hennessey Venom GT", correct: false },
      { text: "McLaren F1", correct: false }
    ]
  },
  {
    question: "Which car is nicknamed the 'People's Car'?",
    answers: [
      { text: "Ford Model T", correct: false },
      { text: "Volkswagen Beetle", correct: true },
      { text: "Toyota Corolla", correct: false },
      { text: "Fiat 500", correct: false }
    ]
  },

  // Technology & Features
  {
    question: "What does 'ABS' stand for in cars?",
    answers: [
      { text: "Anti-Brake System", correct: false },
      { text: "Automatic Braking System", correct: false },
      { text: "Anti-lock Braking System", correct: true },
      { text: "Advanced Brake Setup", correct: false }
    ]
  },
  {
    question: "Which safety feature inflates during a crash to protect passengers?",
    answers: [
      { text: "Seatbelt tensioner", correct: false },
      { text: "Airbag", correct: true },
      { text: "ABS", correct: false },
      { text: "Traction control", correct: false }
    ]
  },
  {
    question: "What does 'V8' refer to in an engine?",
    answers: [
      { text: "8-speed transmission", correct: false },
      { text: "8-valve system", correct: false },
      { text: "8-cylinder engine", correct: true },
      { text: "8-liter displacement", correct: false }
    ]
  },
  {
    question: "Which type of car uses both an electric motor and a gasoline engine?",
    answers: [
      { text: "EV (Electric Vehicle)", correct: false },
      { text: "Hybrid", correct: true },
      { text: "Diesel", correct: false },
      { text: "Hydrogen Fuel Cell", correct: false }
    ]
  },
  {
    question: "What does 'AWD' stand for?",
    answers: [
      { text: "All-Wheel Drive", correct: true },
      { text: "Automatic Wheel Drive", correct: false },
      { text: "Advanced Wheel Design", correct: false },
      { text: "Anti-Wheel Drift", correct: false }
    ]
  },

  // History & Firsts
  {
    question: "What was the first car ever produced?",
    answers: [
      { text: "Ford Model T", correct: false },
      { text: "Benz Patent-Motorwagen", correct: true },
      { text: "Oldsmobile Curved Dash", correct: false },
      { text: "Duryea Motor Wagon", correct: false }
    ]
  },
  {
    question: "Which car was the first to feature seat belts as standard?",
    answers: [
      { text: "Volvo PV544", correct: true },
      { text: "Ford Model A", correct: false },
      { text: "Chevrolet Bel Air", correct: false },
      { text: "Mercedes 300SL", correct: false }
    ]
  },
  {
    question: "In what year was the Ford Model T introduced?",
    answers: [
      { text: "1896", correct: false },
      { text: "1908", correct: true },
      { text: "1925", correct: false },
      { text: "1939", correct: false }
    ]
  },
  {
    question: "Which car had the first production V8 engine?",
    answers: [
      { text: "Ford Flathead", correct: true },
      { text: "Chevrolet Small Block", correct: false },
      { text: "Cadillac Type 51", correct: false },
      { text: "Buick Straight-8", correct: false }
    ]
  },
  {
    question: "What was the first car with a built-in GPS navigation system?",
    answers: [
      { text: "1990 Mazda Eunos Cosmo", correct: true },
      { text: "1989 Toyota Celsior", correct: false },
      { text: "1995 BMW 7 Series", correct: false },
      { text: "2000 Mercedes S-Class", correct: false }
    ]
  },

  // Fun Facts & Pop Culture
  {
    question: "Which movie featured a DeLorean as a time machine?",
    answers: [
      { text: "The Fast and the Furious", correct: false },
      { text: "Back to the Future", correct: true },
      { text: "Knight Rider", correct: false },
      { text: "Mad Max", correct: false }
    ]
  },
  {
    question: "What car does James Bond famously drive in many films?",
    answers: [
      { text: "Jaguar E-Type", correct: false },
      { text: "Aston Martin DB5", correct: true },
      { text: "Lotus Esprit", correct: false },
      { text: "BMW Z8", correct: false }
    ]
  },
  {
    question: "Which car holds the record for the fastest production car (as of 2023)?",
    answers: [
      { text: "Bugatti Chiron Super Sport 300+", correct: false },
      { text: "SSC Tuatara", correct: false },
      { text: "Koenigsegg Jesko Absolut", correct: false },
      { text: "Bugatti Bolide", correct: true }
    ]
  },
  {
    question: "What car was known as the 'Love Bug' in a famous movie series?",
    answers: [
      { text: "Volkswagen Beetle", correct: true },
      { text: "Fiat 500", correct: false },
      { text: "Mini Cooper", correct: false },
      { text: "Porsche 911", correct: false }
    ]
  },
  {
    question: "Which car brand has a logo with a bull?",
    answers: [
      { text: "Ferrari", correct: false },
      { text: "Lamborghini", correct: true },
      { text: "Maserati", correct: false },
      { text: "Alfa Romeo", correct: false }
    ]
  }
  ],



    movies: [
  // Blockbusters & Franchises
  {
    question: "Which movie features the quote: 'May the Force be with you'?",
    answers: [
      { text: "Star Trek", correct: false },
      { text: "Star Wars", correct: true },
      { text: "The Matrix", correct: false },
      { text: "Avatar", correct: false }
    ]
  },
  {
    question: "What is the highest-grossing film of all time (as of 2024)?",
    answers: [
      { text: "Avengers: Endgame", correct: false },
      { text: "Avatar", correct: false },
      { text: "Avatar: The Way of Water", correct: false },
      { text: "Avengers: Infinity War", correct: true } // *Note: Adjust based on latest data
    ]
  },
  {
    question: "Which actor played Iron Man in the MCU?",
    answers: [
      { text: "Chris Evans", correct: false },
      { text: "Robert Downey Jr.", correct: true },
      { text: "Chris Hemsworth", correct: false },
      { text: "Mark Ruffalo", correct: false }
    ]
  },
  {
    question: "In 'The Dark Knight', who plays the Joker?",
    answers: [
      { text: "Jared Leto", correct: false },
      { text: "Jack Nicholson", correct: false },
      { text: "Heath Ledger", correct: true },
      { text: "Joaquin Phoenix", correct: false }
    ]
  },
  {
    question: "Which movie features a talking raccoon named Rocket?",
    answers: [
      { text: "Star Wars", correct: false },
      { text: "Guardians of the Galaxy", correct: true },
      { text: "Men in Black", correct: false },
      { text: "Zootopia", correct: false }
    ]
  },

  // Directors & Oscars
  {
    question: "Who directed 'Inception' and 'The Dark Knight'?",
    answers: [
      { text: "Steven Spielberg", correct: false },
      { text: "Christopher Nolan", correct: true },
      { text: "Quentin Tarantino", correct: false },
      { text: "Martin Scorsese", correct: false }
    ]
  },
  {
    question: "Which film won the first-ever Academy Award for Best Picture in 1929?",
    answers: [
      { text: "Sunrise", correct: false },
      { text: "Wings", correct: true },
      { text: "Metropolis", correct: false },
      { text: "The Jazz Singer", correct: false }
    ]
  },
  {
    question: "Who is the only director to win 3 Oscars for Best Director?",
    answers: [
      { text: "Steven Spielberg", correct: false },
      { text: "John Ford", correct: true },
      { text: "Frank Capra", correct: false },
      { text: "William Wyler", correct: false }
    ]
  },
  {
    question: "Which movie won Best Picture in 1994, beating 'Pulp Fiction' and 'The Shawshank Redemption'?",
    answers: [
      { text: "Forrest Gump", correct: true },
      { text: "The Lion King", correct: false },
      { text: "Jurassic Park", correct: false },
      { text: "Speed", correct: false }
    ]
  },
  {
    question: "Which director is known for films like 'Pulp Fiction' and 'Kill Bill'?",
    answers: [
      { text: "David Fincher", correct: false },
      { text: "Quentin Tarantino", correct: true },
      { text: "Wes Anderson", correct: false },
      { text: "Coen Brothers", correct: false }
    ]
  },

  // Animated Films
  {
    question: "What is the highest-grossing animated film of all time?",
    answers: [
      { text: "Frozen II", correct: false },
      { text: "The Lion King (2019)", correct: true },
      { text: "Toy Story 4", correct: false },
      { text: "Incredibles 2", correct: false }
    ]
  },
  {
    question: "Which studio produced 'Spirited Away'?",
    answers: [
      { text: "Pixar", correct: false },
      { text: "Studio Ghibli", correct: true },
      { text: "DreamWorks", correct: false },
      { text: "Disney", correct: false }
    ]
  },
  {
    question: "In 'Toy Story', what is the name of Andy's neighbor who destroys toys?",
    answers: [
      { text: "Sid", correct: true },
      { text: "Buzz", correct: false },
      { text: "Al", correct: false },
      { text: "Lotso", correct: false }
    ]
  },
  {
    question: "Which Disney film features the song 'Let It Go'?",
    answers: [
      { text: "Moana", correct: false },
      { text: "Tangled", correct: false },
      { text: "Frozen", correct: true },
      { text: "Encanto", correct: false }
    ]
  },
  {
    question: "What type of animal is Remy in 'Ratatouille'?",
    answers: [
      { text: "Mouse", correct: false },
      { text: "Rat", correct: true },
      { text: "Rabbit", correct: false },
      { text: "Squirrel", correct: false }
    ]
  },

  // Quotes & Iconic Scenes
  {
    question: "Which movie contains the line: 'Here's looking at you, kid'?",
    answers: [
      { text: "Gone with the Wind", correct: false },
      { text: "Casablanca", correct: true },
      { text: "The Godfather", correct: false },
      { text: "Breakfast at Tiffany's", correct: false }
    ]
  },
  {
    question: "Who says: 'You can't handle the truth!' in 'A Few Good Men'?",
    answers: [
      { text: "Tom Cruise", correct: false },
      { text: "Jack Nicholson", correct: true },
      { text: "Demi Moore", correct: false },
      { text: "Kevin Bacon", correct: false }
    ]
  },
  {
    question: "In 'Titanic', what is the name of the necklace Rose wears?",
    answers: [
      { text: "The Heart of the Ocean", correct: true },
      { text: "The Titanic Teardrop", correct: false },
      { text: "The Rose Diamond", correct: false },
      { text: "The Jack's Gift", correct: false }
    ]
  },
  {
    question: "Which film ends with the line: 'After all, tomorrow is another day'?",
    answers: [
      { text: "The Wizard of Oz", correct: false },
      { text: "Gone with the Wind", correct: true },
      { text: "Breakfast at Tiffany's", correct: false },
      { text: "Sunset Boulevard", correct: false }
    ]
  },  // Horror & Thrillers
  {
    question: "Which horror film is based on a novel by Stephen King about a haunted hotel?",
    answers: [
      { text: "The Exorcist", correct: false },
      { text: "The Shining", correct: true },
      { text: "Psycho", correct: false },
      { text: "Hereditary", correct: false }
    ]
  },
  {
    question: "What is the name of the doll in the 'Child's Play' horror franchise?",
    answers: [
      { text: "Slappy", correct: false },
      { text: "Annabelle", correct: false },
      { text: "Chucky", correct: true },
      { text: "Billy", correct: false }
    ]
  },

  // Sci-Fi & Fantasy
  {
    question: "In 'The Matrix', what color pill does Neo take to learn the truth?",
    answers: [
      { text: "Blue", correct: false },
      { text: "Red", correct: true },
      { text: "Green", correct: false },
      { text: "Yellow", correct: false }
    ]
  },
  {
    question: "Which actor played Wolverine in the 'X-Men' films?",
    answers: [
      { text: "Ryan Reynolds", correct: false },
      { text: "Hugh Jackman", correct: true },
      { text: "Chris Pratt", correct: false },
      { text: "Tom Hardy", correct: false }
    ]
  },

  // Comedy & Romance
  {
    question: "Which 90s rom-com features the line: 'You had me at hello'?",
    answers: [
      { text: "Pretty Woman", correct: false },
      { text: "Jerry Maguire", correct: true },
      { text: "Notting Hill", correct: false },
      { text: "Sleepless in Seattle", correct: false }
    ]
  },
  {
    question: "What fictional country is featured in 'The Princess Diaries'?",
    answers: [
      { text: "Genovia", correct: true },
      { text: "Florin", correct: false },
      { text: "Aldovia", correct: false },
      { text: "Cordonia", correct: false }
    ]
  }
  ],



    games: [
      {
        question: "What game features characters named Link and Zelda?",
        answers: [
          { text: "Final Fantasy", correct: false },
          { text: "The Legend of Zelda", correct: true },
          { text: "Minecraft", correct: false },
          { text: "Dark Souls", correct: false }
        ]
      },
      {
        question: "What year was Minecraft officially released?",
        answers: [
          { text: "2007", correct: false },
          { text: "2009", correct: false },
          { text: "2011", correct: true },
          { text: "2013", correct: false }
        ]
      },
  // Classic Games
  {
    question: "What game features characters named Mario and Luigi?",
    answers: [
      { text: "Sonic the Hedgehog", correct: false },
      { text: "Super Mario Bros.", correct: true },
      { text: "Donkey Kong", correct: false },
      { text: "The Legend of Zelda", correct: false }
    ]
  },
  {
    question: "Which company created the PlayStation console?",
    answers: [
      { text: "Nintendo", correct: false },
      { text: "Microsoft", correct: false },
      { text: "Sega", correct: false },
      { text: "Sony", correct: true }
    ]
  },

  // FPS & Shooters
  {
    question: "What is the best-selling first-person shooter franchise of all time?",
    answers: [
      { text: "Call of Duty", correct: true },
      { text: "Halo", correct: false },
      { text: "Battlefield", correct: false },
      { text: "Counter-Strike", correct: false }
    ]
  },
  {
    question: "Which game popularized the battle royale genre?",
    answers: [
      { text: "Fortnite", correct: false },
      { text: "Apex Legends", correct: false },
      { text: "PlayerUnknown's Battlegrounds (PUBG)", correct: true },
      { text: "Call of Duty: Warzone", correct: false }
    ]
  },

  // RPGs
  {
    question: "Which game is set in the fantasy world of Tamriel?",
    answers: [
      { text: "The Witcher", correct: false },
      { text: "Dragon Age", correct: false },
      { text: "The Elder Scrolls", correct: true },
      { text: "Dark Souls", correct: false }
    ]
  },
  {
    question: "What year was 'The Legend of Zelda: Ocarina of Time' released?",
    answers: [
      { text: "1996", correct: false },
      { text: "1998", correct: true },
      { text: "2000", correct: false },
      { text: "1994", correct: false }
    ]
  },

  // Indie Games
  {
    question: "Which indie game features a character trying to climb a mountain?",
    answers: [
      { text: "Hollow Knight", correct: false },
      { text: "Celeste", correct: true },
      { text: "Stardew Valley", correct: false },
      { text: "Undertale", correct: false }
    ]
  },
  {
    question: "What game popularized the 'roguelike' genre in the 2010s?",
    answers: [
      { text: "Spelunky", correct: false },
      { text: "The Binding of Isaac", correct: true },
      { text: "Dead Cells", correct: false },
      { text: "Hades", correct: false }
    ]
  },

  // Mobile Games
  {
    question: "Which mobile game features colorful candies you match to progress?",
    answers: [
      { text: "Angry Birds", correct: false },
      { text: "Candy Crush Saga", correct: true },
      { text: "Clash of Clans", correct: false },
      { text: "Pokémon GO", correct: false }
    ]
  },
  {
    question: "What was the first augmented reality (AR) mobile game to go viral?",
    answers: [
      { text: "Pokémon GO", correct: true },
      { text: "Harry Potter: Wizards Unite", correct: false },
      { text: "Ingress", correct: false },
      { text: "Jurassic World Alive", correct: false }
    ]
  },
  // Esports
  {
    question: "Which game has the largest esports prize pool in history?",
    answers: [
      { text: "League of Legends", correct: false },
      { text: "Dota 2", correct: true },
      { text: "Counter-Strike: Global Offensive", correct: false },
      { text: "Fortnite", correct: false }
    ]
  },
  {
    question: "What is the most-watched esports game on Twitch?",
    answers: [
      { text: "Valorant", correct: false },
      { text: "League of Legends", correct: true },
      { text: "Minecraft", correct: false },
      { text: "Call of Duty", correct: false }
    ]
  },
  // Game Design
  {
    question: "Who is considered the 'father of modern video games'?",
    answers: [
      { text: "Shigeru Miyamoto", correct: true },
      { text: "Hideo Kojima", correct: false },
      { text: "Gabe Newell", correct: false },
      { text: "Todd Howard", correct: false }
    ]
  },
  {
    question: "Which game introduced the 'open-world' concept?",
    answers: [
      { text: "Grand Theft Auto III", correct: false },
      { text: "The Legend of Zelda", correct: true },
      { text: "Elder Scrolls II: Daggerfall", correct: false },
      { text: "Minecraft", correct: false }
    ]
  },
  // Fun Facts
  {
    question: "What was the first video game to feature a 'save' function?",
    answers: [
      { text: "The Legend of Zelda (1986)", correct: true },
      { text: "Super Mario Bros. (1985)", correct: false },
      { text: "Final Fantasy (1987)", correct: false },
      { text: "Metroid (1986)", correct: false }
    ]
  },
  {
    question: "Which game was originally a mod for 'Warcraft III'?",
    answers: [
      { text: "League of Legends", correct: false },
      { text: "Dota 2", correct: true },
      { text: "Heroes of the Storm", correct: false },
      { text: "Smite", correct: false }
    ]
  },

  // Retro Games
  {
    question: "What was the first commercially sold arcade video game?",
    answers: [
      { text: "Pong", correct: false },
      { text: "Space Invaders", correct: false },
      { text: "Computer Space", correct: true },
      { text: "Pac-Man", correct: false }
    ]
  },
  {
    question: "Which console was the first to use CDs instead of cartridges?",
    answers: [
      { text: "Sega Genesis", correct: false },
      { text: "Nintendo 64", correct: false },
      { text: "Sega CD", correct: false },
      { text: "PlayStation", correct: true }
    ]
  },

  // MMOs
  {
    question: "Which MMO popularized the 'themepark' style of questing?",
    answers: [
      { text: "World of Warcraft", correct: true },
      { text: "Final Fantasy XIV", correct: false },
      { text: "EVE Online", correct: false },
      { text: "Guild Wars 2", correct: false }
    ]
  },
  {
    question: "What is the longest-running MMORPG still in operation?",
    answers: [
      { text: "Ultima Online", correct: false },
      { text: "EverQuest", correct: false },
      { text: "Tibia", correct: true },
      { text: "RuneScape", correct: false }
    ]
  },

  // Controversies
  {
    question: "Which game's launch was infamous for its 'No Man's Sky' controversy?",
    answers: [
      { text: "Anthem", correct: false },
      { text: "Fallout 76", correct: false },
      { text: "Cyberpunk 2077", correct: false },
      { text: "No Man's Sky", correct: true }
    ]
  },
  {
    question: "What game popularized 'loot boxes,' sparking global debates?",
    answers: [
      { text: "Overwatch", correct: true },
      { text: "FIFA Ultimate Team", correct: false },
      { text: "Star Wars Battlefront II", correct: false },
      { text: "Genshin Impact", correct: false }
    ]
  },

  // Future of Gaming
  {
    question: "Which company is leading the cloud gaming revolution with 'Xbox Cloud Gaming'?",
    answers: [
      { text: "Sony", correct: false },
      { text: "Microsoft", correct: true },
      { text: "Google (Stadia)", correct: false },
      { text: "NVIDIA (GeForce Now)", correct: false }
    ]
  }
      // Add more game questions...
    ],



    history: [
  // Ancient History
  {
    question: "Which ancient civilization built the pyramids of Giza?",
    answers: [
      { text: "Ancient Greeks", correct: false },
      { text: "Ancient Egyptians", correct: true },
      { text: "Mesopotamians", correct: false },
      { text: "Romans", correct: false }
    ]
  },
  {
    question: "Who was the first emperor of unified China?",
    answers: [
      { text: "Confucius", correct: false },
      { text: "Qin Shi Huang", correct: true },
      { text: "Genghis Khan", correct: false },
      { text: "Sun Tzu", correct: false }
    ]
  },

  // Medieval History
  {
    question: "What was the name of the deadly pandemic that swept through Europe in the 14th century?",
    answers: [
      { text: "Spanish Flu", correct: false },
      { text: "Black Death", correct: true },
      { text: "Smallpox", correct: false },
      { text: "Cholera", correct: false }
    ]
  },
  {
    question: "Which English king had six wives?",
    answers: [
      { text: "Richard the Lionheart", correct: false },
      { text: "Henry VIII", correct: true },
      { text: "Edward IV", correct: false },
      { text: "John I", correct: false }
    ]
  },

  // American History
  {
    question: "In what year did the United States declare independence from Britain?",
    answers: [
      { text: "1776", correct: true },
      { text: "1789", correct: false },
      { text: "1492", correct: false },
      { text: "1812", correct: false }
    ]
  },
  {
    question: "Who was the first President of the United States?",
    answers: [
      { text: "Thomas Jefferson", correct: false },
      { text: "John Adams", correct: false },
      { text: "George Washington", correct: true },
      { text: "Benjamin Franklin", correct: false }
    ]
  },

  // European History
  {
    question: "Which country was ruled by Napoleon Bonaparte?",
    answers: [
      { text: "Spain", correct: false },
      { text: "Italy", correct: false },
      { text: "France", correct: true },
      { text: "Germany", correct: false }
    ]
  },
  {
    question: "When did the Berlin Wall fall, symbolizing the end of the Cold War?",
    answers: [
      { text: "1985", correct: false },
      { text: "1989", correct: true },
      { text: "1991", correct: false },
      { text: "1975", correct: false }
    ]
  },

  // World Wars
  {
    question: "Which event triggered World War I in 1914?",
    answers: [
      { text: "Bombing of Pearl Harbor", correct: false },
      { text: "Invasion of Poland", correct: false },
      { text: "Assassination of Archduke Franz Ferdinand", correct: true },
      { text: "Signing of the Treaty of Versailles", correct: false }
    ]
  },
  {
    question: "Which country dropped atomic bombs on Hiroshima and Nagasaki?",
    answers: [
      { text: "Soviet Union", correct: false },
      { text: "Germany", correct: false },
      { text: "United States", correct: true },
      { text: "United Kingdom", correct: false }
    ]
  },

  // Explorers & Discoveries
  {
    question: "Who is credited with discovering America in 1492?",
    answers: [
      { text: "Vasco da Gama", correct: false },
      { text: "Christopher Columbus", correct: true },
      { text: "Ferdinand Magellan", correct: false },
      { text: "Marco Polo", correct: false }
    ]
  },
  {
    question: "Which explorer completed the first circumnavigation of the Earth?",
    answers: [
      { text: "Christopher Columbus", correct: false },
      { text: "Ferdinand Magellan", correct: true },
      { text: "James Cook", correct: false },
      { text: "Amerigo Vespucci", correct: false }
    ]
  },

  // Revolutions
  {
    question: "Where did the Industrial Revolution begin?",
    answers: [
      { text: "United States", correct: false },
      { text: "France", correct: false },
      { text: "Germany", correct: false },
      { text: "Great Britain", correct: true }
    ]
  },
  {
    question: "What was the main issue that sparked the American Civil War?",
    answers: [
      { text: "Taxation without representation", correct: false },
      { text: "States' rights and slavery", correct: true },
      { text: "Foreign invasion", correct: false },
      { text: "Religious differences", correct: false }
    ]
  },

  // Asian History
  {
    question: "Which dynasty built the Great Wall of China?",
    answers: [
      { text: "Ming Dynasty", correct: true },
      { text: "Qing Dynasty", correct: false },
      { text: "Tang Dynasty", correct: false },
      { text: "Han Dynasty", correct: false }
    ]
  },
  {
    question: "Who was the founder of the Mongol Empire?",
    answers: [
      { text: "Kublai Khan", correct: false },
      { text: "Attila the Hun", correct: false },
      { text: "Genghis Khan", correct: true },
      { text: "Darius the Great", correct: false }
    ]
  },

  // African History
  {
    question: "Which ancient African kingdom was known for its wealth in gold?",
    answers: [
      { text: "Zulu Kingdom", correct: false },
      { text: "Kingdom of Aksum", correct: false },
      { text: "Mali Empire", correct: true },
      { text: "Carthage", correct: false }
    ]
  },
  {
    question: "Who was the first black president of South Africa?",
    answers: [
      { text: "Nelson Mandela", correct: true },
      { text: "Thabo Mbeki", correct: false },
      { text: "Jacob Zuma", correct: false },
      { text: "Cyril Ramaphosa", correct: false }
    ]
  },

  // Modern History
  {
    question: "Which year did the Soviet Union collapse?",
    answers: [
      { text: "1985", correct: false },
      { text: "1989", correct: false },
      { text: "1991", correct: true },
      { text: "1995", correct: false }
    ]
  },
  {
    question: "What was the name of the ship that sank in 1912, leading to one of the deadliest maritime disasters?",
    answers: [
      { text: "Lusitania", correct: false },
      { text: "Titanic", correct: true },
      { text: "Bismarck", correct: false },
      { text: "Queen Mary", correct: false }
    ]
  },

  // Cultural History
  {
    question: "Which ancient wonder was located in Alexandria, Egypt?",
    answers: [
      { text: "Hanging Gardens of Babylon", correct: false },
      { text: "Colossus of Rhodes", correct: false },
      { text: "Lighthouse of Alexandria", correct: true },
      { text: "Great Pyramid of Giza", correct: false }
    ]
  },
  {
    question: "Who wrote 'The Communist Manifesto' with Friedrich Engels?",
    answers: [
      { text: "Vladimir Lenin", correct: false },
      { text: "Leon Trotsky", correct: false },
      { text: "Karl Marx", correct: true },
      { text: "Joseph Stalin", correct: false }
    ]
  },

  // Bonus Questions
  {
    question: "Which empire was ruled by Suleiman the Magnificent?",
    answers: [
      { text: "Roman Empire", correct: false },
      { text: "Byzantine Empire", correct: false },
      { text: "Ottoman Empire", correct: true },
      { text: "Persian Empire", correct: false }
    ]
  },
  {
    question: "What was the name of the first successful English colony in America?",
    answers: [
      { text: "Plymouth", correct: false },
      { text: "Roanoke", correct: false },
      { text: "Jamestown", correct: true },
      { text: "New Amsterdam", correct: false }
    ]
  },
      {
        question: "In what year did the Berlin Wall fall?",
        answers: [
          { text: "1989", correct: true },
          { text: "1991", correct: false },
          { text: "1985", correct: false },
          { text: "1993", correct: false }
        ]
      },
      
    ],



    nature: [
  // Ecosystems & Biomes
  {
    question: "What is the largest type of ecosystem on Earth?",
    answers: [
      { text: "Tropical rainforest", correct: false },
      { text: "Ocean", correct: true },
      { text: "Desert", correct: false },
      { text: "Grassland", correct: false }
    ]
  },
  {
    question: "Which biome is characterized by permafrost?",
    answers: [
      { text: "Tundra", correct: true },
      { text: "Taiga", correct: false },
      { text: "Savanna", correct: false },
      { text: "Temperate forest", correct: false }
    ]
  },

  // Wildlife
  {
    question: "What is the only mammal capable of true flight?",
    answers: [
      { text: "Flying squirrel", correct: false },
      { text: "Bat", correct: true },
      { text: "Sugar glider", correct: false },
      { text: "Colugo", correct: false }
    ]
  },
  {
    question: "Which animal has the longest migration route?",
    answers: [
      { text: "Monarch butterfly", correct: false },
      { text: "Humpback whale", correct: false },
      { text: "Arctic tern", correct: true },
      { text: "Caribou", correct: false }
    ]
  },

  // Plants & Trees
  {
    question: "What is the tallest type of tree in the world?",
    answers: [
      { text: "Giant sequoia", correct: false },
      { text: "Coast redwood", correct: true },
      { text: "Douglas fir", correct: false },
      { text: "Eucalyptus", correct: false }
    ]
  },
  {
    question: "Which plant is known as nature's 'fastest mover' (can snap shut in 0.1 seconds)?",
    answers: [
      { text: "Sundew", correct: false },
      { text: "Venus flytrap", correct: true },
      { text: "Pitcher plant", correct: false },
      { text: "Bladderwort", correct: false }
    ]
  },

  // Geology & Landforms
  {
    question: "What is the hardest natural substance on Earth?",
    answers: [
      { text: "Gold", correct: false },
      { text: "Quartz", correct: false },
      { text: "Diamond", correct: true },
      { text: "Topaz", correct: false }
    ]
  },
  {
    question: "Which waterfall is the world's tallest uninterrupted waterfall?",
    answers: [
      { text: "Niagara Falls", correct: false },
      { text: "Victoria Falls", correct: false },
      { text: "Angel Falls", correct: true },
      { text: "Iguazu Falls", correct: false }
    ]
  },

  // Weather & Climate
  {
    question: "What is the most extreme wind speed ever recorded on Earth?",
    answers: [
      { text: "253 mph (407 km/h)", correct: true },
      { text: "185 mph (298 km/h)", correct: false },
      { text: "318 mph (512 km/h)", correct: false },
      { text: "150 mph (241 km/h)", correct: false }
    ]
  },
  {
    question: "Which gas makes up 78% of Earth's atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon dioxide", correct: false },
      { text: "Nitrogen", correct: true },
      { text: "Argon", correct: false }
    ]
  },

  // Oceans & Marine Life
  {
    question: "What is the largest animal on Earth?",
    answers: [
      { text: "African elephant", correct: false },
      { text: "Blue whale", correct: true },
      { text: "Colossal squid", correct: false },
      { text: "Whale shark", correct: false }
    ]
  },
  {
    question: "Which marine creature has three hearts?",
    answers: [
      { text: "Dolphin", correct: false },
      { text: "Octopus", correct: true },
      { text: "Great white shark", correct: false },
      { text: "Sea turtle", correct: false }
    ]
  },

  // Conservation
  {
    question: "Approximately what percentage of Earth's land surface is protected as national parks or reserves?",
    answers: [
      { text: "5%", correct: false },
      { text: "15%", correct: true },
      { text: "25%", correct: false },
      { text: "35%", correct: false }
    ]
  },
  {
    question: "Which of these is NOT a UNESCO World Heritage Site?",
    answers: [
      { text: "Great Barrier Reef", correct: false },
      { text: "Amazon Rainforest", correct: false },
      { text: "Serengeti National Park", correct: false },
      { text: "Bermuda Triangle", correct: true }
    ]
  },

  // Fun Facts
  {
    question: "How many times can a hummingbird flap its wings per second?",
    answers: [
      { text: "10-20 times", correct: false },
      { text: "50-80 times", correct: true },
      { text: "100-120 times", correct: false },
      { text: "150-200 times", correct: false }
    ]
  },
  {
    question: "What percentage of Earth's water is freshwater?",
    answers: [
      { text: "1%", correct: false },
      { text: "3%", correct: true },
      { text: "10%", correct: false },
      { text: "25%", correct: false }
    ]
  },

  // Extreme Nature
  {
    question: "Where is the hottest place on Earth?",
    answers: [
      { text: "Death Valley, USA", correct: false },
      { text: "Dasht-e Lut, Iran", correct: true },
      { text: "Sahara Desert", correct: false },
      { text: "Outback, Australia", correct: false }
    ]
  },
  {
    question: "What is the deepest point in the ocean?",
    answers: [
      { text: "Mariana Trench", correct: true },
      { text: "Puerto Rico Trench", correct: false },
      { text: "Java Trench", correct: false },
      { text: "Tonga Trench", correct: false }
    ]
  },

  // Plant Adaptations
  {
    question: "Which plant can survive for thousands of years in the desert?",
    answers: [
      { text: "Saguaro cactus", correct: false },
      { text: "Welwitschia", correct: true },
      { text: "Baobab tree", correct: false },
      { text: "Joshua tree", correct: false }
    ]
  },
  {
    question: "What is the world's largest flower (can grow over 3 feet wide)?",
    answers: [
      { text: "Corpse flower", correct: false },
      { text: "Sunflower", correct: false },
      { text: "Rafflesia", correct: true },
      { text: "Titan arum", correct: false }
    ]
  },

  // Natural Phenomena
  {
    question: "What causes the northern lights (aurora borealis)?",
    answers: [
      { text: "Moonlight refraction", correct: false },
      { text: "Solar particles colliding with Earth's atmosphere", correct: true },
      { text: "Underwater volcanic activity", correct: false },
      { text: "Magnetic rocks in the Arctic", correct: false }
    ]
  },
  {
    question: "How fast can a cheetah run (in mph)?",
    answers: [
      { text: "50-55 mph", correct: false },
      { text: "60-65 mph", correct: true },
      { text: "70-75 mph", correct: false },
      { text: "80+ mph", correct: false }
    ]
  },

  // Bonus Question
  {
    question: "Which bird has the largest wingspan?",
    answers: [
      { text: "Bald eagle", correct: false },
      { text: "Albatross", correct: true },
      { text: "Andean condor", correct: false },
      { text: "Pelican", correct: false }
    ]
  },
      {
        question: "What process do plants use to make food?",
        answers: [
          { text: "Photosynthesis", correct: true },
          { text: "Fermentation", correct: false },
          { text: "Respiration", correct: false },
          { text: "Digestion", correct: false }
        ]
      },
      {
        question: "What gas do plants absorb?",
        answers: [
          { text: "Oxygen", correct: false },
          { text: "Carbon Dioxide", correct: true },
          { text: "Nitrogen", correct: false },
          { text: "Hydrogen", correct: false }
        ]
      }
      // Add more nature questions...
    ],



    general: [
  // Human Body & Biology
  {
    question: "What is the only bone in the human body not connected to another bone?",
    answers: [
      { text: "Femur", correct: false },
      { text: "Hyoid (in your throat)", correct: true },
      { text: "Patella (Kneecap)", correct: false },
      { text: "Coccyx (Tailbone)", correct: false }
    ]
  },
  {
    question: "How many taste buds does the average human tongue have?",
    answers: [
      { text: "100", correct: false },
      { text: "1,000", correct: false },
      { text: "10,000", correct: true },
      { text: "100,000", correct: false }
    ]
  },

  // Space & Universe
  {
    question: "What is the hottest planet in our solar system?",
    answers: [
      { text: "Mercury", correct: false },
      { text: "Venus", correct: true },
      { text: "Mars", correct: false },
      { text: "Jupiter", correct: false }
    ]
  },
  {
    question: "How long does it take sunlight to reach Earth?",
    answers: [
      { text: "8 seconds", correct: false },
      { text: "8 minutes", correct: true },
      { text: "8 hours", correct: false },
      { text: "8 days", correct: false }
    ]
  },

  // Food & Drink
  {
    question: "Which fruit contains natural latex (like rubber)?",
    answers: [
      { text: "Banana", correct: false },
      { text: "Kiwi", correct: true },
      { text: "Mango", correct: false },
      { text: "Pineapple", correct: false }
    ]
  },
  {
    question: "What percentage of a watermelon is water?",
    answers: [
      { text: "50%", correct: false },
      { text: "72%", correct: false },
      { text: "65%", correct: false },
      { text: "92%", correct: true }
    ]
  },

  // Animals
  {
    question: "Which animal can sleep with one eye open?",
    answers: [
      { text: "Owl", correct: false },
      { text: "Shark", correct: false },
      { text: "Dolphin", correct: true },
      { text: "Crocodile", correct: false }
    ]
  },
  {
    question: "What is the only mammal that can't jump?",
    answers: [
      { text: "Sloth", correct: false },
      { text: "Rhino", correct: false },
      { text: "Elephant", correct: true },
      { text: "Hippopotamus", correct: false }
    ]
  },

  // Technology
  {
    question: "The first computer virus was created in what year?",
    answers: [
      { text: "1971", correct: false },
      { text: "1982", correct: true },
      { text: "1995", correct: false },
      { text: "2001", correct: false }
    ]
  },
  {
    question: "How many zeros are in a googol?",
    answers: [
      { text: "10", correct: false },
      { text: "100", correct: true },
      { text: "1,000", correct: false },
      { text: "1 million", correct: false }
    ]
  },

  // Geography
  {
    question: "Which country has the most time zones?",
    answers: [
      { text: "United States", correct: false },
      { text: "Russia", correct: false },
      { text: "France", correct: true },
      { text: "China", correct: false }
    ]
  },
  {
    question: "What is the flattest country on Earth?",
    answers: [
      { text: "Netherlands", correct: false },
      { text: "Maldives", correct: true },
      { text: "Denmark", correct: false },
      { text: "Qatar", correct: false }
    ]
  },

  // History
  {
    question: "How long did the shortest war in history last?",
    answers: [
      { text: "6 minutes", correct: false },
      { text: "38 minutes", correct: true },
      { text: "1 day", correct: false },
      { text: "12 days", correct: false }
    ]
  },
  {
    question: "Which ancient wonder is still standing today?",
    answers: [
      { text: "Lighthouse of Alexandria", correct: false },
      { text: "Hanging Gardens of Babylon", correct: false },
      { text: "Great Pyramid of Giza", correct: true },
      { text: "Colossus of Rhodes", correct: false }
    ]
  },

  // Science
  {
    question: "What is the only metal that's liquid at room temperature?",
    answers: [
      { text: "Bromine", correct: false },
      { text: "Gallium", correct: false },
      { text: "Mercury", correct: true },
      { text: "Sodium", correct: false }
    ]
  },
  {
    question: "How many elements are on the periodic table?",
    answers: [
      { text: "92", correct: false },
      { text: "118", correct: true },
      { text: "150", correct: false },
      { text: "206", correct: false }
    ]
  },

  // Pop Culture
  {
    question: "What was the first feature-length animated movie?",
    answers: [
      { text: "Snow White (1937)", correct: true },
      { text: "Fantasia (1940)", correct: false },
      { text: "Bambi (1942)", correct: false },
      { text: "Cinderella (1950)", correct: false }
    ]
  },
  {
    question: "Which cartoon character has appeared in the most films?",
    answers: [
      { text: "Mickey Mouse", correct: false },
      { text: "Bugs Bunny", correct: false },
      { text: "Superman", correct: false },
      { text: "Godzilla", correct: true }
    ]
  },

  // Random Fun Facts
  {
    question: "What is the only letter that doesn't appear in any U.S. state name?",
    answers: [
      { text: "Q", correct: true },
      { text: "Z", correct: false },
      { text: "X", correct: false },
      { text: "U", correct: false }
    ]
  },
  {
    question: "How many dimples are on an average golf ball?",
    answers: [
      { text: "112", correct: false },
      { text: "256", correct: false },
      { text: "336", correct: true },
      { text: "500", correct: false }
    ]
  },
  {
    question: "What is the most common letter in English?",
    answers: [
      { text: "A", correct: false },
      { text: "E", correct: true },
      { text: "I", correct: false },
      { text: "T", correct: false }
    ]
  },
  {
    question: "Which planet in our solar system rotates on its side?",
    answers: [
      { text: "Saturn", correct: false },
      { text: "Neptune", correct: false },
      { text: "Uranus", correct: true },
      { text: "Mars", correct: false }
    ]
  },
  {
    question: "What is the only continent without reptiles or snakes?",
    answers: [
      { text: "Europe", correct: false },
      { text: "Australia", correct: false },
      { text: "Antarctica", correct: true },
      { text: "North America", correct: false }
    ]
  },
  {
    question: "How many muscles does a cat have in each ear?",
    answers: [
      { text: "5", correct: false },
      { text: "12", correct: false },
      { text: "32", correct: true },
      { text: "50", correct: false }
    ]
  },
  {
    question: "What is the most stolen food in the world?",
    answers: [
      { text: "Bacon", correct: false },
      { text: "Cheese", correct: true },
      { text: "Coffee", correct: false },
      { text: "Chocolate", correct: false }
    ]
  },
  {
    question: "Which language has the most words?",
    answers: [
      { text: "Mandarin", correct: false },
      { text: "Chinesse", correct: false },
      { text: "Arabic", correct: false },
      { text: "English", correct: true }
    ]
  },
  {
    question: "What is the only fruit with seeds on the outside?",
    answers: [
      { text: "Pineapple", correct: false },
      { text: "Strawberry", correct: true },
      { text: "Raspberry", correct: false },
      { text: "Kiwi", correct: false }
    ]
  },
  {
    question: "How many hearts does an octopus have?",
    answers: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "3", correct: true },
      { text: "4", correct: false }
    ]
  },
  {
    question: "What is the most common birthday in the U.S.?",
    answers: [
      { text: "January 1", correct: false },
      { text: "June 16", correct: false },
      { text: "September 16", correct: true },
      { text: "December 25", correct: false }
    ]
  },
  {
    question: "Which planet has the most moons?",
    answers: [
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: true },
      { text: "Uranus", correct: false },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "What is the only food that never spoils?",
    answers: [
      { text: "Salt", correct: false },
      { text: "Sugar", correct: false },
      { text: "Honey", correct: true },
      { text: "Rice", correct: false }
    ]
  },
  {
    question: "How many times does the average person blink per day?",
    answers: [
      { text: "1,000", correct: false },
      { text: "5,000", correct: false },
      { text: "15,000", correct: false },
      { text: "28,000", correct: true }
    ]
  },
  {
    question: "Which animal has fingerprints most similar to humans?",
    answers: [
      { text: "Koala", correct: true },
      { text: "Raccoon", correct: false },
      { text: "Gorilla", correct: false },
      { text: "Chimpanzee", correct: false }
    ]
  },
  {
    question: "What is the most common name in the world?",
    answers: [
      { text: "Wei", correct: false },
      { text: "John", correct: false },
      { text: "Maria", correct: false },
      { text: "Mohammed", correct: true }
    ]
  },
  {
    question: "How many bones are in a shark's body?",
    answers: [
      { text: "0", correct: true },
      { text: "50", correct: false },
      { text: "100", correct: false },
      { text: "200", correct: false }
    ]
  },
  {
    question: "What is the only letter that doesn't appear in any element's name on the periodic table?",
    answers: [
      { text: "J", correct: true },
      { text: "Q", correct: false },
      { text: "X", correct: false },
      { text: "Z", correct: false }
    ]
  },
  {
    question: "Which country invented ice cream?",
    answers: [
      { text: "China", correct: true },
      { text: "Italy", correct: false },
      { text: "France", correct: false },
      { text: "United States", correct: false }
    ]
  },
  {
    question: "How many languages are written from right to left?",
    answers: [
      { text: "5", correct: false },
      { text: "12", correct: true },
      { text: "25", correct: false },
      { text: "50", correct: false }
    ]
  },
  {
    question: "What is the most common blood type?",
    answers: [      
      { text: "O", correct: true },
      { text: "A", correct: false },
      { text: "B", correct: false },
      { text: "AB", correct: false }
    ]
  },
  {
    question: "Which planet rains diamonds?",
    answers: [
      { text: "Uranus", correct: true },
      { text: "Saturn", correct: false },
      { text: "Jupiter", correct: false },
      { text: "Neptune", correct: false }
    ]
  },
  {
    question: "What is the only bird that can fly backwards?",
    answers: [
      { text: "Owl", correct: false },
      { text: "Eagle", correct: false },
      { text: "Parrot", correct: false },
      { text: "Hummingbird", correct: true },
    ]
  },
  {
    question: "How many teeth does an adult human have?",
    answers: [
      { text: "30", correct: false },
      { text: "32", correct: true },
      { text: "34", correct: false },
      { text: "36", correct: false }
    ]
  },
  {
    question: "Which country has the most pyramids?",
    answers: [
      { text: "Peru", correct: false },
      { text: "Sudan", correct: true },
      { text: "Egypt", correct: false },
      { text: "Mexico", correct: false },
    ]
  },
  {
    question: "What is the most expensive spice in the world?",
    answers: [
      { text: "Truffle", correct: false },
      { text: "Saffron", correct: true },
      { text: "Vanilla", correct: false },
      { text: "Cardamom", correct: false }
    ]
  },
  {
    question: "How many colors are in a rainbow?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "What is the only mammal that can fly?",
    answers: [
      { text: "Bat", correct: true },
      { text: "Colugo", correct: false },
      { text: "Sugar glider", correct: false },
      { text: "Flying squirrel", correct: false }
    ]
  }
  ]
  };

  const shuffled = allQuestions[category].sort(() => Math.random() - 0.5);
  questions = shuffled.slice(0, 10);
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  document.getElementById("progress").innerText = 
    `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.dataset.correct = answer.correct;
    answerButtons.appendChild(button);

    button.addEventListener("click", () => {
      const isCorrect = button.dataset.correct === "true";
      if (isCorrect) {
        button.classList.add("correct");
        score++;
        correctSound.play();
      } else {
        button.classList.add("wrong");
        wrongSound.play();
      }

      Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.correct === "true") {
          btn.classList.add("correct");
        }
      });

      nextButton.style.display = "block";
    });
  });
}

const correctSound = new Audio("correct.wav");
const wrongSound = new Audio("wrong.mp3");


function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

function showScore() {
  resetState();
  // Store high score
  const highScoreKey = `highScore_${selectedCategory}`;
  const currentHighScore = localStorage.getItem(highScoreKey) || 0;
  
  if (score > currentHighScore) {
    localStorage.setItem(highScoreKey, score);
    questionElement.innerHTML = `
      New high score! 🎉<br>
      You scored ${score} out of ${questions.length}!<br>
      (Previous best: ${currentHighScore})
    `;
  } else {
    questionElement.innerHTML = `
      You scored ${score} out of ${questions.length}!<br>
      (High score: ${currentHighScore})
    `;
  }
  
  nextButton.innerText = "Restart";
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  if (nextButton.innerText === "Restart") {
    // Reset everything properly
    nextButton.innerText = "Next";
    currentQuestionIndex = 0;
    score = 0;
    
    // Show category screen again
    categoryScreen.style.display = "flex";
    quizBox.style.display = "none";
    
    // Remove any quiz-specific classes from body
    document.body.className = '';
  } else {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }
});
