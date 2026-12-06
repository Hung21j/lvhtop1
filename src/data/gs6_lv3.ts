import { IC3Question } from "./ic3Questions";

export const GS6_LEVEL3: IC3Question[] = [

  // Dữ liệu câu hỏi Level 3 — GM1 - Vietnam
  {
    id: "lv3-gm1-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 1,
    type: "matching",
    text: "Nối các thuật ngữ sau.",
    pairs: [
      { left: "Desktop Computer", right: "Capable of merging and editing large videos for a client's website" },
      { left: "Tablet", right: "Portable for classroom use, supports note taking, access to the cloud, and runs most office apps" },
      { left: "Smartphone", right: "Capable of checking email, sending messages, and receiving voice calls without Wi-Fi" }
    ]
  },
  // Dữ liệu câu hỏi Level 3 — GM1 - English
  {
    id: "lv3-gm1-01-en",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 1,
    type: "matching",
    text: "Match the specific requirement to the most appropriate digital device. To answer, move each need from the list on the left to the digital device on the right.",
    pairs: [
      { left: "Desktop Computer", right: "Capable of merging and editing large videos for a client's website" },
      { left: "Tablet", right: "Portable for classroom use, supports note taking, access to the cloud, and runs most office apps" },
      { left: "Smartphone", right: "Capable of checking email, sending messages, and receiving voice calls without Wi-Fi" }
    ]
  },
  {
    id: "lv3-gm1-02",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Your history class is taking a field trip to a museum. Some of your classmates cannot attend. Your teacher has asked for a volunteer to webcast the field trip. Which software application would be appropriate for producing a webcast?",
    options: [
      { key: "A", text: "Google Chrome" },
      { key: "B", text: "Microsoft PowerPoint" },
      { key: "C", text: "Zoom" },
      { key: "D", text: "Adobe InDesign" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-03",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 3,
    type: "matching",
    text: "You work in a school computer lab as an assistant to the network administrator. You arrive to the lab early before anyone else and notice you cannot access the Internet. You begin to troubleshoot the problem. Place the troubleshooting steps in the correct order. To answer, move each troubleshooting action from the list on the left to its step order on the right.",
    pairs: [
      { left: "Check the hardware", right: "Step 1" },
      { left: "Use ipconfig", right: "Step 2" },
      { left: "Use ping or tracert", right: "Step 3" },
      { left: "Perform a DNS check", right: "Step 4" },
      { left: "Contact your ISP", right: "Step 5" },
      { left: "Check on virus and malware protection", right: "Step 6" }
    ]
  },
  {
    id: "lv3-gm1-04",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "You are having problems with your Windows laptop computer. Before contacting support, you must gather information about your device, its processor, RAM amount, and the version of OS. On a Windows computer, where can you find the device and system information?",
    options: [
      { key: "A", text: "Desktop > System Info" },
      { key: "B", text: "File > Info" },
      { key: "C", text: "Settings > About" },
      { key: "D", text: "Settings > System Info" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-05",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Which two are types of digital licensing that typically allow use for no cost? (Choose two)",
    options: [
      { key: "A", text: "Per-seat" },
      { key: "B", text: "Creative Commons" },
      { key: "C", text: "Per-user" },
      { key: "D", text: "Site" },
      { key: "E", text: "Public Domain" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-06",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "What are two reasons for software versioning? (Choose two)",
    options: [
      { key: "A", text: "Enables computing devices to use less memory." },
      { key: "B", text: "Allows programmers to track changes." },
      { key: "C", text: "Allows retailers to charge more money." },
      { key: "D", text: "Enables customers to recognize updated versions." },
      { key: "E", text: "Allows software publishers to more efficiently track sales." }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-gm1-07",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Your Windows 10 laptop computer has several communication apps installed, including Mozilla Firefox and Zoom Meetings. You want all apps to use maximum volume when playing audio. Where can you configure the default audio volume used by all apps?",
    options: [
      { key: "A", text: "Advanced Sound Options" },
      { key: "B", text: "System > Sound > Device Properties" },
      { key: "C", text: "Apps" },
      { key: "D", text: "Video Playback" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm1-08",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Microsoft Office is known for making it easy to use common features across similar applications such as Word, Excel and PowerPoint. What user interface makes it easy to use common features across similar Microsoft Office applications?",
    options: [
      { key: "A", text: "the Ribbon" },
      { key: "B", text: "Options Menu" },
      { key: "C", text: "Task Bar" },
      { key: "D", text: "Panels" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm1-09",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Which three actions might compromise your online privacy? (Choose three)",
    options: [
      { key: "A", text: "Downloading files." },
      { key: "B", text: "Opening email attachments." },
      { key: "C", text: "Staying logged into websites." },
      { key: "D", text: "Allowing and keeping browser cookies." },
      { key: "E", text: "Posting in a forum." },
      { key: "F", text: "Using the same login and password for multiple accounts." }
    ],
    correctKeys: ["C", "D", "F"]
  },
  {
    id: "lv3-gm1-10",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Which three situations would compromise your privacy by allowing your email message to be available to an employer or school administration? (Choose 3)",
    options: [
      { key: "A", text: "Send the email from a work computer using the work account." },
      { key: "B", text: "Send the email from a work computer using a personal account." },
      { key: "C", text: "Send the email from a smartphone using the work account." },
      { key: "D", text: "Send the email from a school computer using the personal account." },
      { key: "E", text: "Send the email from a work computer using the school account." }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-gm1-11",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 11,
    type: "yes_no",
    text: "Your best friend feels you should exchange passwords to your school online accounts. Your instructor has instructed your class that allowing another person to know your password has risks associated with it. Select Yes if knowing the password is an acceptable risk or No if it is not.",
    statements: [
      { text: "Your mother is in the hospital and asks that you pay her electric bill electronically. She gives you her login and password to the power company.", correct: "True" },
      { text: "Your friend has the login and password to your Facebook account.", correct: "False" },
      { text: "Your friend has the login and password to your PayPal account.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-12",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Which are two types of legal claims that relate to unauthorized publication of personal and private information? (Choose two)",
    options: [
      { key: "A", text: "Browsing Habits collected by Cookies" },
      { key: "B", text: "Sharing an IP Address" },
      { key: "C", text: "Posting Evaluations of a Contractor's Performance" },
      { key: "D", text: "Using the Name or Likeness of Another" },
      { key: "E", text: "Publication of Private Facts" }
    ],
    correctKeys: ["D", "E"]
  },
  {
    id: "lv3-gm1-13",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 13,
    type: "yes_no",
    text: "You have just graduated with a degree in Information Technology and hired as a member of an IT Department within a large corporation. How can you keep your digital knowledge current? Select Yes if the action will help keep your digital knowledge current or No if it will not.",
    statements: [
      { text: "Volunteer to sit on the advisory board of a non-profit organization.", correct: "False" },
      { text: "Read weekly technology newsfeeds related to your field.", correct: "True" },
      { text: "Talk to experienced colleagues about new technologies.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-14",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 14,
    type: "matching",
    text: "You want to be a good digital citizen by responsibly reporting dangerous, illegal, or harmful behavior. Match each type of illegal online activity to an example of its behavior. To answer, move each illegal activity from the list on the left to an example of its behavior on the right.",
    pairs: [
      { left: "Internet Fraud", right: "The seller of a car online claims they are in the military, but will ship the car to you after you pay for it." },
      { left: "Phishing", right: "You receive an email claiming your bank account has been compromised and instructing you to click a link in the email to login and prove it is your account." },
      { left: "Spoofing", right: "You receive a duplicate friend request on Facebook from someone who is already your friend." }
    ]
  },
  {
    id: "lv3-gm1-15",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 15,
    type: "matching",
    text: "You must search for the source of a variety of information types. Match each type of search to the search engine to use. To answer, move the search engine from the list on the left to the type of search on the right.",
    pairs: [
      { left: "Shazam", right: "Identifies music, movies, advertising, and television shows, based on a short sample played and using the microphone on the device." },
      { left: "TinEye", right: "Reports the first appearance, and subsequent appearances, of an image online." },
      { left: "Google", right: "Lists website locations matching keywords." }
    ]
  },
  {
    id: "lv3-gm1-16",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 16,
    type: "yes_no",
    text: "You are conducting online research using Boolean searches. Select Yes if the Boolean search will achieve the desired result, or No if it will not.",
    statements: [
      { text: "To narrow results, combine search terms using the AND operator.", correct: "True" },
      { text: "To broaden results, exclude words using the NOT operator.", correct: "False" },
      { text: "To broaden search results, combine alternative search terms using the OR operator.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-17",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 17,
    type: "yes_no",
    text: "You have been given an assignment to validate the perspective of search results and digital artifacts. For each statement about validating perspective, organize it by True or False.",
    statements: [
      { text: "A left-wing bias favors social equality, liberalism, and revolutionary ideas.", correct: "True" },
      { text: "A right-wing bias favors free enterprise, private ownership, and socially conservative ideas.", correct: "True" },
      { text: "Stories published by a major media network always present both sides and an equal perspective.", correct: "False" },
      { text: "All stories published on the Internet have a neutral perspective.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-18",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 18,
    type: "matching",
    text: "Each student in your class is presenting research on a controversial topic. One of your classmates shares an article about children being locked in cages at the U.S border. The article claims it occurred last month and it includes a photo. Another student presents an article predicting the end of the world in less than 20 years due to human-caused climate change. You leave the class confused, not knowing what to believe and what not to believe. How can you assess the accuracy of a search result or digital artifact? Match each fact checking tool to its function.",
    pairs: [
      { left: "ClimateFeedback.org", right: "A worldwide network of scientists sorting fact from fiction in climate change media coverage. The goal is to help readers know which news to trust." },
      { left: "Leadstories.com", right: "Hunts for trending stories, images, videos and posts that contain false information in order to fact check them as quickly as possible." },
      { left: "Our.news", right: "Available as a mobile app called Newstrition®, it provides an interactive nutrition label attached to all news stories online." },
      { left: "Tineye.com", right: "Searches an uploaded image and provides results showing articles and dates the image appeared." }
    ]
  },
  {
    id: "lv3-gm1-19",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 19,
    type: "yes_no",
    text: "You have been given an assignment to create a video presentation on the historical significance of monuments. For each statement about editing video and audio content, organize it as True or False.",
    statements: [
      { text: "You can use still images and some simple editing techniques to create a visually interesting video.", correct: "True" },
      { text: "You can make a polished video using only stock footage.", correct: "True" },
      { text: "It's generally not feasible to voiceover an older video to repurpose it.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-20",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Which of these file formats is capable of holding audio, video, and other media by containing data rather than code?",
    options: [
      { key: "A", text: "WMA" },
      { key: "B", text: "MP4" },
      { key: "C", text: "MP3" },
      { key: "D", text: "WAV" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm1-21",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 21,
    type: "yes_no",
    text: "When choosing the best way to distribute information, you should consider the audience and the communication form available. For each statement, organize them according to whether it demonstrates the best form of communication for the audience or not.",
    statements: [
      { text: "A marketing director chooses video to introduce users to the ease of operating a new sewing machine.", correct: "True" },
      { text: "A meditation instructor creates an audio podcast for people who want to learn her methods.", correct: "True" },
      { text: "The author of a weekly subscription-based newsletter about stock market picks decides to post the information to the public on social media.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-22",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Which two software tools would be best for producing business graphics? (Choose two).",
    options: [
      { key: "A", text: "Affinity Designer" },
      { key: "B", text: "Microsoft Excel" },
      { key: "C", text: "Google Sheets" },
      { key: "D", text: "Intuit QuickBooks" },
      { key: "E", text: "Adobe Illustrator" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-gm1-23",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Which two software tools would be best to build tables, charts, and visual representations of raw data? (Choose two).",
    options: [
      { key: "A", text: "Adobe Illustrator" },
      { key: "B", text: "Intuit QuickBooks" },
      { key: "C", text: "Microsoft Excel" },
      { key: "D", text: "Affinity Designer" },
      { key: "E", text: "Google Sheets" }
    ],
    correctKeys: ["C", "E"]
  },
  {
    id: "lv3-gm1-24",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Which two circumstances would create a new cloud version in Google Drive? (Choose two)",
    options: [
      { key: "A", text: "Viewing contents of a folder." },
      { key: "B", text: "Editing a Google Doc." },
      { key: "C", text: "Copying a folder." },
      { key: "D", text: "Downloading a file." },
      { key: "E", text: "Renaming a folder." }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-25",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Which is the highest screen resolution?",
    options: [
      { key: "A", text: "1536×864" },
      { key: "B", text: "1920×1080" },
      { key: "C", text: "1440×900" },
      { key: "D", text: "1366×768" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm1-26",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Which two adjustments will make a website more accessible to users with visual impairments? (Choose two)",
    options: [
      { key: "A", text: "Use color to convey information." },
      { key: "B", text: "Use textures and patterns." },
      { key: "C", text: "Avoid monochromatic color scheme." },
      { key: "D", text: "Use a dark background with fonts that are navy blue, brown, or black." },
      { key: "E", text: "Use contrasting colors." }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-27",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Which two are the most popular ways to distinguish between paragraph headings and body text on a website? (Choose two)",
    options: [
      { key: "A", text: "Use only serif fonts." },
      { key: "B", text: "Use the same size font for both headings and body text." },
      { key: "C", text: "Use a larger font for headings than body text." },
      { key: "D", text: "Use one font for headings and a different font for body text." },
      { key: "E", text: "Use the same font for both headings and body text." }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-gm1-28",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "What is readability?",
    options: [
      { key: "A", text: "Font sizes too large to see clearly." },
      { key: "B", text: "Text that overflows the page." },
      { key: "C", text: "Quality of text being legible or decipherable." },
      { key: "D", text: "Red colored fonts." }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-29",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 29,
    type: "multiple_choice",
    text: "What is alt text?",
    options: [
      { key: "A", text: "Changes the content on a web page." },
      { key: "B", text: "Offers users alternate languages to view web pages." },
      { key: "C", text: "Describes the function of an image." },
      { key: "D", text: "Allows for alternate endings in a story." }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-30",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 30,
    type: "yes_no",
    text: "Fair Use copyright disputes are resolved by examining factors about the work that was illegally copied. Which factors will a judge use to determine if Fair Use was violated? For each statement, select Yes if it is a factor, or No if it is not.",
    statements: [
      { text: "Purpose and use of the copy.", correct: "True" },
      { text: "Nature of the work copied.", correct: "True" },
      { text: "Amount and substantiality of the portion taken.", correct: "True" },
      { text: "Whether the copy was for use by a student or teacher.", correct: "False" },
      { text: "Effect of the copy on the potential market of the original work.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-31",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "What is the name of human ideas, which are internationally protected by either copyright, patent, trademark, or trade secret?",
    options: [
      { key: "A", text: "Tangible Property" },
      { key: "B", text: "Imaginary Property" },
      { key: "C", text: "Real Property" },
      { key: "D", text: "Intellectual Property" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm1-32",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 32,
    type: "yes_no",
    text: "You are developing a website that accepts online orders to be packaged and shipped by your client. You have decided to create a prototype of the website before making it live to the public. Select Yes if a prototype would achieve the stated goal, or No if it would not.",
    statements: [
      { text: "You want a select audience to test the navigation and ease of ordering on the website.", correct: "True" },
      { text: "You want to collect feedback from customers about the products sold on the website.", correct: "False" },
      { text: "You want to test the accuracy of flow from ordering to shipping.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-33",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Your science class has been divided into teams. Each team is to build an online presentation for an elementary school. Your team has been assigned to build a presentation for 5 to 6 year old students. Your team needs to ensure the audience will watch and listen to your presentation. Which action will increase this audience's engagement during your presentation?",
    options: [
      { key: "A", text: "Put the entire script to your presentation on slides so the audience can read it." },
      { key: "B", text: "Use only visuals in your presentation with no talking." },
      { key: "C", text: "Place an image on each slide. Keep the narrative for each slide very brief and interesting." },
      { key: "D", text: "Ask the students what they want to learn, then do an impromptu presentation." }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-34",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 34,
    type: "yes_no",
    text: "You've been assigned to lead a customer service team for a specific product within your company. Your team members are located in various time zones. Your goal is to identify and understand issues with the product so you can recommend solutions to the company. For each statement, select Yes if it will achieve success in a virtual team, or No if it will not.",
    statements: [
      { text: "Insist that all team communication use live video, even if it requires some members to participate late at night.", correct: "False" },
      { text: "Establish a shared storage location so team members can access and collaborate on files.", correct: "True" },
      { text: "Require that each team member identify travel funds to meet together monthly so they can form a closer relationship.", correct: "False" },
      { text: "As much as possible, use only asynchronous forms of communication.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-35",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 35,
    type: "yes_no",
    text: "You work at a call center. Your job is to resolve customer issues and retain their business. For each statement, select Yes if it builds customer confidence towards resolving issues, or No if it does not.",
    statements: [
      { text: "After the customer presents the problem, paraphrase what the customer said.", correct: "True" },
      { text: "Tell the customer how much the company values their business.", correct: "True" },
      { text: "If the customer sounds angry or frustrated, suggest they take their business elsewhere.", correct: "False" },
      { text: "Respond with the same language the customer uses to show that you can relate to them, even if the language is vulgar.", correct: "False" },
      { text: "Reassure the customer that you will resolve the issue.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-36",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 36,
    type: "multiple_choice",
    text: "You are designing security for a website. Which should you pair with a password to create multifactor authentication?",
    options: [
      { key: "A", text: "User ID" },
      { key: "B", text: "Phone number" },
      { key: "C", text: "Mother's maiden name" },
      { key: "D", text: "Fingerprint" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm1-37",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Which skill is being lost in society because of reliance on technology?",
    options: [
      { key: "A", text: "Organization" },
      { key: "B", text: "Depth perception" },
      { key: "C", text: "Map navigation" },
      { key: "D", text: "Dexterity" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-38",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 38,
    type: "multiple_choice",
    text: "What is the fastest growing form of waste worldwide?",
    options: [
      { key: "A", text: "Artificial Intelligence" },
      { key: "B", text: "Unused software licenses" },
      { key: "C", text: "E-waste" },
      { key: "D", text: "Recycled precious metals" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-39",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 39,
    type: "matching",
    text: "Identify the appropriate visual format to express the described data set. Complete the sentences by selecting the correct option from each drop-down list.",
    pairs: [
      { left: "A [___] would be best to illustrate simple part-to-whole relationships within a small data set.", right: "Pie Chart" },
      { left: "To show how one or more data series change over time, you should use a [___].", right: "Line Graph" },
      { left: "Displaying sales volumes of various products is best illustrated with a [___].", right: "Column Chart" }
    ]
  },
  {
    id: "lv3-gm1-40",
    language: "en",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 40,
    type: "matching",
    text: "You are composing a flowchart to accompany a set of instructions. Refer to the image below and complete the sentences by selecting the correct option from each drop-down list. (Shapes: A = Rounded Rectangle/Terminator, B = Diamond/Decision, C = Parallelogram/Input-Output, D = Rectangle/Process)",
    pairs: [
      { left: "When composing a flowchart, a decision such as Yes vs. No or True vs. False is represented by [___].", right: "B (Diamond)" },
      { left: "[___] can be used to represent either Input or Output in a flowchart.", right: "C (Parallelogram)" },
      { left: "[___] marks the beginning and end of a flowchart.", right: "A (Terminator)" }
    ]
  },

  // Dữ liệu câu hỏi Level 3 — LV3_OT1 (id: "lv3-ot1-01-en" -> "lv3-ot1-40-en", language: "en", levelId: "level-3", subsetId: "OT1")

  {
    id: "lv3-ot1-01-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 1,
    type: "multiple_choice",
    text: "In the following image, which information is System information used to identify the Model number of the PC?",
    options: [
      { key: "A", text: "81Y6" },
      { key: "B", text: "UEFI" },
      { key: "C", text: "10.0.18363 Build 18363" },
      { key: "D", text: "x64-based PC" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-02-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Why is it important for a user to know the OS and OS version? (Choose two)",
    options: [
      { key: "A", text: "Tasks differ between operating systems" },
      { key: "B", text: "Version updates are available" },
      { key: "C", text: "Software is expensive" },
      { key: "D", text: "Many apps are free" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-ot1-03-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 3,
    type: "matching",
    text: "Place the steps for using the Start Menu to uninstall Outlook on a PC in the correct order.",
    pairs: [
      { left: "Select the Start Menu icon", right: "Step 1" },
      { left: "Select and hold (or right-click) Outlook", right: "Step 2" },
      { left: "Select Uninstall", right: "Step 3" }
    ]
  },
  {
    id: "lv3-ot1-04-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Select the appropriate word to complete the following statement: \"A Computer Model Number is a personalized number assigned to a computer by its __________ manufacturer.\"",
    options: [
      { key: "A", text: "Software" },
      { key: "B", text: "Model" },
      { key: "C", text: "OS" },
      { key: "D", text: "Hardware" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-05-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "You need to find drivers for a Windows 10 laptop computer. Device Manager displays \"unknown device\" for a few device components. What should you do?",
    options: [
      { key: "A", text: "Restart the computer and use the repair tool for Windows 10" },
      { key: "B", text: "From Device Manager, scan for hardware changes" },
      { key: "C", text: "Use the computer's Model Number to find drivers on the laptop manufacturer's website" },
      { key: "D", text: "Buy driver installation software from the store that sold the computer" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-06-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "For an application to work, what must a computer's hardware and software have in common?",
    options: [
      { key: "A", text: "Special Program" },
      { key: "B", text: "Binary Language" },
      { key: "C", text: "Supplemental Code" },
      { key: "D", text: "Network" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-07-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 7,
    type: "matching",
    text: "Place the steps for using the Apple Menu to check for updates on a Mac in the correct order.",
    pairs: [
      { left: "Select the Apple Menu icon", right: "Step 1" },
      { left: "Select System Preferences", right: "Step 2" },
      { left: "Select Software Update", right: "Step 3" }
    ]
  },
  {
    id: "lv3-ot1-08-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 8,
    type: "yes_no",
    text: "You post a video to your company's website. Users complain that the video takes too long to load. You need to reduce video loading time. For each action, select Yes if the action helps load the video faster, or No if it does not.",
    statements: [
      { text: "Increase the video bit rate", correct: "False" },
      { text: "Convert the video to HTML5", correct: "True" },
      { text: "Decrease the video resolution", correct: "True" },
      { text: "Replace the video with an uncompressed version", correct: "False" }
    ]
  },
  {
    id: "lv3-ot1-09-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "What is the effect of increasing image resolution before taking a photo?",
    options: [
      { key: "A", text: "The image becomes pixelated" },
      { key: "B", text: "Image quality is improved" },
      { key: "C", text: "Image dimensions are smaller" },
      { key: "D", text: "File size is reduced" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-10-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "A user presses the power button, but the computer does not start. Which actions can the user take to troubleshoot the problem? (Choose three)",
    options: [
      { key: "A", text: "Check if a circuit breaker tripped" },
      { key: "B", text: "Switch to a new computer" },
      { key: "C", text: "Make sure the outlet is working" },
      { key: "D", text: "Wait 24 hours before trying to turn the computer back on" },
      { key: "E", text: "Make sure the power cable is plugged in" }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-ot1-11-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Software communicates with and provides ________________ for hardware.",
    options: [
      { key: "A", text: "Suggestions" },
      { key: "B", text: "Instructions" },
      { key: "C", text: "Assistance" },
      { key: "D", text: "Malware" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-12-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Which program can be used to close a frozen application?",
    options: [
      { key: "A", text: "Windows Update" },
      { key: "B", text: "Settings" },
      { key: "C", text: "Finder" },
      { key: "D", text: "Task Manager" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-13-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 13,
    type: "multiple_choice",
    text: "__________________ involves machines programmed to think and perform actions like humans.",
    options: [
      { key: "A", text: "SCADA systems" },
      { key: "B", text: "RNGs" },
      { key: "C", text: "iRobot" },
      { key: "D", text: "Artificial Intelligence" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-14-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Which action helps remove personal data from a device?",
    options: [
      { key: "A", text: "Software update" },
      { key: "B", text: "Quick scan" },
      { key: "C", text: "Turn off the device" },
      { key: "D", text: "Factory reset" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-15-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Which type of software is unlicensed and not protected by copyright?",
    options: [
      { key: "A", text: "Permissive" },
      { key: "B", text: "Freeware" },
      { key: "C", text: "Public Domain" },
      { key: "D", text: "Copyleft" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-16-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Which option is assigned to each software version?",
    options: [
      { key: "A", text: "Unchangeable settings" },
      { key: "B", text: "Different encryption" },
      { key: "C", text: "Unique version name" },
      { key: "D", text: "Topical guide" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-17-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 17,
    type: "multiple_choice",
    text: "How do cloud data centers negatively impact the environment? (Choose two)",
    options: [
      { key: "A", text: "They use chemical coolants, often made from hazardous materials" },
      { key: "B", text: "They are built in cold climates, harming the habitats of polar bears and other wildlife" },
      { key: "C", text: "They use significant amounts of electricity drawn from non-renewable energy sources" },
      { key: "D", text: "They dump waste heat into nearby water sources, raising temperatures beyond what aquatic life can survive" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-18-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Which type of software does not allow sharing or modifying source code?",
    options: [
      { key: "A", text: "Shareware" },
      { key: "B", text: "Closed Source" },
      { key: "C", text: "Freeware" },
      { key: "D", text: "Public Domain" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-19-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 19,
    type: "yes_no",
    text: "For each statement about automation technology, select True or False.",
    statements: [
      { text: "Automation will replace some existing job roles", correct: "True" },
      { text: "Automation will create new job roles", correct: "True" },
      { text: "Activities requiring social interaction are more likely to be automated than others", correct: "False" },
      { text: "Activities requiring physical manipulation in the environment are predicted to be more likely to be automated than others", correct: "True" }
    ]
  },
  {
    id: "lv3-ot1-20-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Which keyboard shortcuts are commonly used across software applications? (Choose two)",
    options: [
      { key: "A", text: "Ctrl+C" },
      { key: "B", text: "Shift+P" },
      { key: "C", text: "Shift+S" },
      { key: "D", text: "Ctrl+D" },
      { key: "E", text: "Ctrl+P" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot1-21-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Nowadays, devices can become obsolete very quickly. What should users do with a device they want to dispose of?",
    options: [
      { key: "A", text: "Use it for an art project" },
      { key: "B", text: "Recycle it" },
      { key: "C", text: "Store it for future generations" },
      { key: "D", text: "Throw it away" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-22-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "What is the most common video file format used for posting to social media?",
    options: [
      { key: "A", text: "MP4" },
      { key: "B", text: "SAV" },
      { key: "C", text: "PRO" },
      { key: "D", text: "JPEG" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-23-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Which statements are true about a high-resolution file compared to a low-resolution file? (Choose three)",
    options: [
      { key: "A", text: "Longer download time" },
      { key: "B", text: "Greater sharpness and clarity" },
      { key: "C", text: "Shorter download time" },
      { key: "D", text: "Reduced pixel count" },
      { key: "E", text: "Larger file size" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot1-24-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Which keyboard shortcut can you use to save a document?",
    options: [
      { key: "A", text: "Ctrl+S" },
      { key: "B", text: "Ctrl+P" },
      { key: "C", text: "Ctrl+D" },
      { key: "D", text: "Ctrl+C" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-25-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "For which media types is the WAV file format commonly used? (Choose three)",
    options: [
      { key: "A", text: "TV" },
      { key: "B", text: "CDs" },
      { key: "C", text: "Social Media Posts" },
      { key: "D", text: "DVDs" },
      { key: "E", text: "Web Pages" },
      { key: "F", text: "Web Videos" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot1-26-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Is the following statement True or False: \"One benefit of cloud versioning is that users can store multiple versions of a file.\"",
    options: [
      { key: "A", text: "True" },
      { key: "B", text: "False" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-27-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Is the following statement True or False: \"Older devices can play HD content just as well as newer devices, so exporting in 1080p is always a good idea.\"",
    options: [
      { key: "A", text: "True" },
      { key: "B", text: "False" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-28-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Is the following statement True or False: \"Users can do whatever they want after installing their software. They are not required to read the software license.\"",
    options: [
      { key: "A", text: "True" },
      { key: "B", text: "False" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-29-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 29,
    type: "multiple_choice",
    text: "You need to find out which version of Windows your computer is running. In which area of the Settings window should you do this?",
    options: [
      { key: "A", text: "System" },
      { key: "B", text: "Devices" },
      { key: "C", text: "Personalization" },
      { key: "D", text: "Update & Security" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-30-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Experts are concerned that society will lose certain skills due to reliance on technology. Which skills may be used less because of technology? (Choose three)",
    options: [
      { key: "A", text: "Mental math" },
      { key: "B", text: "Organization" },
      { key: "C", text: "Dexterity" },
      { key: "D", text: "Hand-eye coordination" },
      { key: "E", text: "Map navigation" },
      { key: "F", text: "Memorization" }
    ],
    correctKeys: ["A", "E", "F"]
  },
  {
    id: "lv3-ot1-31-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "You plan to sell your computer. You delete personal files on the hard drive and then empty the Recycle Bin or Trash. What data remains on your hard drive?",
    options: [
      { key: "A", text: "References to the files on the hard drive are deleted. File data still remains" },
      { key: "B", text: "Nothing remains. References to the files on the hard drive and file data are completely deleted" },
      { key: "C", text: "Everything remains. References to the files on the hard drive still remain. File data still remains" },
      { key: "D", text: "References to the files on the hard drive still remain. File data is deleted" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-32-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Which options are examples of AI? (Choose two)",
    options: [
      { key: "A", text: "Predicting fraudulent banking transactions" },
      { key: "B", text: "Recording music" },
      { key: "C", text: "Converting speech to text" },
      { key: "D", text: "Using GPS" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-33-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "You save and edit files on Google Drive with Cloud Versioning enabled. You delete the live version of a file without specifying a Generation Number. Which statement is true about the result?",
    options: [
      { key: "A", text: "The Live Version is permanently deleted" },
      { key: "B", text: "The Live Version becomes a Noncurrent Version and retains its Generation Number" },
      { key: "C", text: "A copy of a Noncurrent Version replaces the Live Version and receives a new Generation Number" },
      { key: "D", text: "The Noncurrent Version is permanently deleted" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-34-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 34,
    type: "multiple_choice",
    text: "What happens when you enlarge a small bitmap image downloaded from a website?",
    options: [
      { key: "A", text: "Image file size decreases" },
      { key: "B", text: "Image resolution decreases" },
      { key: "C", text: "The image becomes pixelated" },
      { key: "D", text: "The image becomes sharper" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-35-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Your computer runs Windows 10 with Microsoft Edge, Microsoft Internet Explorer, and Google Chrome installed. Whenever you click a web link in your email, it opens in Microsoft Edge, but you want it to open in Google Chrome. Which setting should you customize on your computer?",
    options: [
      { key: "A", text: "Notifications" },
      { key: "B", text: "Task Manager" },
      { key: "C", text: "Email Privacy Settings" },
      { key: "D", text: "Default Apps" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-36-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Which types of data are deleted when an Android mobile device is factory reset? (Choose three)",
    options: [
      { key: "A", text: "Preloaded screensavers" },
      { key: "B", text: "Text messaging app" },
      { key: "C", text: "Photos" },
      { key: "D", text: "User's Google account information" },
      { key: "E", text: "Downloaded apps" }
    ],
    correctKeys: ["C", "D", "E"]
  },
  {
    id: "lv3-ot1-37-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Which file size is the largest?",
    options: [
      { key: "A", text: "2 terabyte (TB)" },
      { key: "B", text: "16 gigabyte (GB)" },
      { key: "C", text: "1.44 megabyte (MB)" },
      { key: "D", text: "3 petabyte (PB)" },
      { key: "E", text: "640 kilobyte (KB)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-38-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 38,
    type: "matching",
    text: "Match each troubleshooting action on the left to the corresponding problem on the right.",
    pairs: [
      { left: "Check resource usage in Task Manager", right: "The computer screen freezes while you are working on a project file" },
      { left: "Check the network connection", right: "Web pages load slowly while you are searching for information on the Internet" },
      { left: "Check for hard drive read/write head wear", right: "When you start the computer, you hear a rhythmic clicking sound inside the case" },
      { left: "Check app permissions", right: "Your smartphone camera shutter makes a sound, but you are not currently taking a photo" }
    ]
  },
  {
    id: "lv3-ot1-39-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Images and text on your laptop screen appear distorted. You need to resolve this issue. What is the first thing you should do?",
    options: [
      { key: "A", text: "Download the computer's user manual" },
      { key: "B", text: "Check display settings" },
      { key: "C", text: "Attach an external monitor" },
      { key: "D", text: "Call technical support" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-40-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 40,
    type: "multiple_choice",
    text: "You purchased a software program for your project. After finishing the project, a friend asks to borrow the software program, and you do not know if lending it is allowed. Where is the appropriate place to find this information?",
    options: [
      { key: "A", text: "Access Control List (ACL)" },
      { key: "B", text: "Content Management System (CMS)" },
      { key: "C", text: "Entertainment Software Rating Board (ESRB)" },
      { key: "D", text: "End User License Agreement (EULA)" }
    ],
    correctKeys: ["D"]
  },

  // Dữ liệu câu hỏi Level 3 — LV3_OT1 (id: "lv3-ot1-01" -> "lv3-ot1-40", language: "vi", levelId: "level-3", subsetId: "OT1")

  {
    id: "lv3-ot1-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Trong hình ảnh sau đây, thông tin nào là thông tin hệ thống (System information) để xác định số kiểu máy (Model number) của PC?",
    options: [
      { key: "A", text: "81Y6" },
      { key: "B", text: "UEFI" },
      { key: "C", text: "10.0.18363 Build 18363" },
      { key: "D", text: "x64-based PC" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Tại sao người dùng biết hệ điều hành và phiên bản của hệ điều hành rất quan trọng? (Chọn 2)",
    options: [
      { key: "A", text: "Các tác vụ khác nhau giữa các hệ điều hành" },
      { key: "B", text: "Các bản cập nhật phiên bản khả dụng" },
      { key: "C", text: "Phần mềm có giá đắt" },
      { key: "D", text: "Nhiều ứng dụng miễn phí" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-ot1-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 3,
    type: "matching",
    text: "Hãy sắp xếp các bước sử dụng Start Menu để gỡ cài đặt Outlook trên PC:",
    pairs: [
      { left: "Chọn biểu tượng Start Menu", right: "Bước 1" },
      { left: "Chọn và giữ (hoặc nhấp chuột phải) Outlook", right: "Bước 2" },
      { left: "Chọn gỡ cài đặt (Uninstall)", right: "Bước 3" }
    ]
  },
  {
    id: "lv3-ot1-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Hãy chọn từ thích hợp để hoàn thành phát biểu sau đây: \"Số kiểu máy tính (Computer Model Number) là một số được cá nhân hóa do nhà sản xuất __________ của nó cấp cho một máy tính.\"",
    options: [
      { key: "A", text: "Software" },
      { key: "B", text: "Model" },
      { key: "C", text: "OS" },
      { key: "D", text: "Hardware" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Bạn cần tìm các trình điều khiển (Driver) cho máy tính xách tay chạy Windows 10. Trình quản lý thiết bị hiển thị \"thiết bị không xác định\" đối với một vài thành phần thiết bị. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Khởi động lại máy tính và sử dụng công cụ sửa chữa cho Windows 10" },
      { key: "B", text: "Từ trình quản lý thiết bị, tìm nhanh các thay đổi phần cứng" },
      { key: "C", text: "Sử dụng số dòng máy (Model Number) của máy để tìm Driver trên trang web của nhà sản xuất máy tính xách tay" },
      { key: "D", text: "Mua phần mềm cài đặt Driver từ cửa hàng đã bán máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Để một ứng dụng hoạt động, phần cứng và phần mềm của máy tính phải có chung điểm gì?",
    options: [
      { key: "A", text: "Chương trình đặc biệt (Special Program)" },
      { key: "B", text: "Ngôn ngữ nhị phân (Binary Language)" },
      { key: "C", text: "Mã bổ sung (Supplemental Code)" },
      { key: "D", text: "Mạng (Network)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 7,
    type: "matching",
    text: "Hãy sắp xếp các bước sử dụng Menu Apple để kiểm tra các bản cập nhật trên máy Mac:",
    pairs: [
      { left: "Chọn biểu tượng Menu Apple", right: "Bước 1" },
      { left: "Chọn System Preferences", right: "Bước 2" },
      { left: "Chọn Software Update", right: "Bước 3" }
    ]
  },
  {
    id: "lv3-ot1-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 8,
    type: "yes_no",
    text: "Bạn đăng một video lên trang Web của công ty. Người dùng than phiền rằng video tải quá lâu. Bạn cần giảm thời gian tải video. Đối với mỗi hành động, hãy chọn Có nếu hành động đó giúp tải video nhanh hơn. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Tăng tốc độ bit của video", correct: "False" },
      { text: "Chuyển đổi video thành HTML5", correct: "True" },
      { text: "Giảm độ phân giải của video", correct: "True" },
      { text: "Thay thế video bằng phiên bản chưa nén", correct: "False" }
    ]
  },
  {
    id: "lv3-ot1-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Bạn hãy cho biết, tác dụng của việc tăng độ phân giải hình ảnh trước khi chụp ảnh?",
    options: [
      { key: "A", text: "Hình ảnh bị vỡ nét" },
      { key: "B", text: "Chất lượng hình ảnh được cải thiện" },
      { key: "C", text: "Kích thước hình ảnh nhỏ hơn" },
      { key: "D", text: "Kích thước tập tin giảm xuống" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Người dùng nhấn nút nguồn nhưng máy tính không khởi động. Người dùng có thể thực hiện hành động nào sau đây để khắc phục sự cố? (Chọn 3)",
    options: [
      { key: "A", text: "Xem cầu dao có bị nổ không" },
      { key: "B", text: "Chuyển sang một máy tính mới" },
      { key: "C", text: "Đảm bảo ổ cắm đang hoạt động" },
      { key: "D", text: "Chờ 24 giờ trước khi thử bật lại máy tính" },
      { key: "E", text: "Đảm bảo đã cắm dây nguồn" }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-ot1-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Phần mềm giao tiếp và cung cấp ________________ cho phần cứng.",
    options: [
      { key: "A", text: "Đề nghị (Suggestions)" },
      { key: "B", text: "Chỉ dẫn (Instructions)" },
      { key: "C", text: "Hỗ trợ (Assistance)" },
      { key: "D", text: "Phần mềm độc hại (Malware)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Chương trình nào sau đây có thể được sử dụng để đóng một ứng dụng đang bị đóng băng?",
    options: [
      { key: "A", text: "Windows Update" },
      { key: "B", text: "Settings" },
      { key: "C", text: "Finder" },
      { key: "D", text: "Task Manager" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 13,
    type: "multiple_choice",
    text: "__________________ liên quan đến máy móc được lập trình để suy nghĩ và thực hiện các hành động như con người.",
    options: [
      { key: "A", text: "Hệ thống SCADA" },
      { key: "B", text: "RNGs" },
      { key: "C", text: "iRobot" },
      { key: "D", text: "Trí tuệ nhân tạo (Artificial Intelligence)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là hành động giúp xóa dữ liệu cá nhân khỏi thiết bị?",
    options: [
      { key: "A", text: "Cập nhật phần mềm" },
      { key: "B", text: "Quét nhanh" },
      { key: "C", text: "Tắt thiết bị" },
      { key: "D", text: "Khôi phục cài đặt gốc" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Loại phần mềm nào sau đây không được cấp phép, không được bảo vệ bản quyền?",
    options: [
      { key: "A", text: "Cho phép (Permissive)" },
      { key: "B", text: "Phần mềm miễn phí (Freeware)" },
      { key: "C", text: "Miền công cộng (Public Domain)" },
      { key: "D", text: "Copyleft" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được chỉ định cho mỗi phiên bản (Version) phần mềm?",
    options: [
      { key: "A", text: "Cài đặt không thể thay đổi" },
      { key: "B", text: "Mã hóa khác biệt" },
      { key: "C", text: "Tên phiên bản duy nhất" },
      { key: "D", text: "Hướng dẫn chuyên đề" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Trung tâm dữ liệu điện toán đám mây tác động tiêu cực đến môi trường theo cách nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Các trung tâm này sử dụng chất làm mát hóa học, thường được làm từ các vật liệu nguy hiểm" },
      { key: "B", text: "Các trung tâm này được xây dựng ở vùng khí hậu lạnh, gây tổn hại đến môi trường sống của gấu Bắc Cực và các động vật hoang dã khác" },
      { key: "C", text: "Các trung tâm này sử dụng một lượng điện đáng kể được lấy từ các nguồn năng lượng không thể tái tạo" },
      { key: "D", text: "Các trung tâm này đổ nhiệt thải vào các nguồn nước gần đó, làm tăng nhiệt, vượt quá mức mà các sinh vật thủy sinh có thể tồn tại" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Loại phần mềm nào không cho phép chia sẻ hoặc sửa đổi mã nguồn?",
    options: [
      { key: "A", text: "Shareware" },
      { key: "B", text: "Closed Source" },
      { key: "C", text: "Freeware" },
      { key: "D", text: "Public Domain" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 19,
    type: "yes_no",
    text: "(*) Với từng phát biểu về công nghệ tự động hoá, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Tự động hóa sẽ thay thế một số vai trò công việc hiện có", correct: "True" },
      { text: "Tự động hóa sẽ tạo ra các vai trò công việc mới", correct: "True" },
      { text: "Các hoạt động cần tương tác xã hội có nhiều khả năng sẽ được tự động hóa nhiều hơn những hoạt động khác", correct: "False" },
      { text: "Các hoạt động cần thao tác vật lý trong môi trường được dự đoán có nhiều khả năng sẽ được tự động hóa nhiều hơn những hoạt động khác", correct: "True" }
    ]
  },
  {
    id: "lv3-ot1-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Những phím tắt nào được sử dụng phổ biến trên các ứng dụng phần mềm? (Chọn 2)",
    options: [
      { key: "A", text: "Ctrl+C" },
      { key: "B", text: "Shift+P" },
      { key: "C", text: "Shift+S" },
      { key: "D", text: "Ctrl+D" },
      { key: "E", text: "Ctrl+P" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot1-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Ngày nay, các thiết bị có thể trở nên lỗi thời rất nhanh. Người dùng nên làm gì với thiết bị mà họ muốn loại bỏ?",
    options: [
      { key: "A", text: "Sử dụng cho một dự án nghệ thuật" },
      { key: "B", text: "Tái chế" },
      { key: "C", text: "Lưu trữ cho các thế hệ tương lai" },
      { key: "D", text: "Ném di" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Định dạng tập tin video phổ biến nhất được sử dụng để đăng lên mạng xã hội là gì?",
    options: [
      { key: "A", text: "MP4" },
      { key: "B", text: "SAV" },
      { key: "C", text: "PRO" },
      { key: "D", text: "JPEG" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là đúng với tập tin có độ phân giải cao so với tập tin có độ phân giải thấp? (Chọn 3)",
    options: [
      { key: "A", text: "Thời gian tải xuống lâu hơn" },
      { key: "B", text: "Độ sắc nét và rõ ràng hơn" },
      { key: "C", text: "Thời gian tải xuống ngắn hơn" },
      { key: "D", text: "Số lượng pixel bị giảm" },
      { key: "E", text: "Kích thước tập tin lớn hơn" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot1-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Bạn có thể sử dụng tổ hợp phím nào sau đây để lưu tài liệu?",
    options: [
      { key: "A", text: "Ctrl+S" },
      { key: "B", text: "Ctrl+P" },
      { key: "C", text: "Ctrl+D" },
      { key: "D", text: "Ctrl+C" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Loại tập tin WAV thường được sử dụng cho những loại phương tiện nào? (Chọn 3)",
    options: [
      { key: "A", text: "TV" },
      { key: "B", text: "CDs" },
      { key: "C", text: "Social Media Posts" },
      { key: "D", text: "DVDs" },
      { key: "E", text: "Web Pages" },
      { key: "F", text: "Web Videos" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot1-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Phát biểu sau đây là Đúng hay Sai: \"Một lợi ích của lập phiên bản đám mây là người dùng có thể lưu trữ nhiều phiên bản của một tập tin.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Bạn hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Các thiết bị cũ có thể phát nội dung HD tốt tương tự như các thiết bị mới hơn, vì vậy bạn nên luôn xuất ra định dạng 1080p là một ý tưởng tốt.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Người dùng có thể làm bất cứ điều gì mà họ muốn sau khi họ đã cài đặt phần mềm của mình. Họ không bắt buộc phải đọc giấy phép phần mềm.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Bạn cần tìm ra phiên bản Windows mà máy tính của bạn đang chạy. Bạn nên thực hiện hành động này ở khu vực nào của cửa sổ Cài đặt (Setting)? (Để trả lời, hãy nhấp chuột vào biểu tượng phù hợp trong hình sau đây)",
    options: [
      { key: "A", text: "Hệ thống" },
      { key: "B", text: "Thiết bị" },
      { key: "C", text: "Cá nhân hóa" },
      { key: "D", text: "Cập nhật & Bảo mật" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Các chuyên gia lo ngại rằng xã hội sẽ mất đi một số kỹ năng do sự phụ thuộc vào công nghệ. Tùy chọn nào sau đây là kỹ năng có thể ít được vận dụng do sử dụng công nghệ? (Chọn 3)",
    options: [
      { key: "A", text: "Tính nhẩm" },
      { key: "B", text: "Tổ chức" },
      { key: "C", text: "Sự khéo léo" },
      { key: "D", text: "Phối hợp tay và mắt" },
      { key: "E", text: "Điều hướng bản đồ" },
      { key: "F", text: "Học thuộc lòng" }
    ],
    correctKeys: ["A", "E", "F"]
  },
  {
    id: "lv3-ot1-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Bạn lên kế hoạch bán máy tính của mình. Bạn xoá các tập tin cá nhân trên ổ cứng và sau đó, bạn dọn sạch thùng rác của máy tính (Recycle Bin hoặc Trash). Trên ổ cứng của bạn còn lại dữ liệu nào?",
    options: [
      { key: "A", text: "Tham chiếu đến các tập tin trên ổ cứng sẽ bị xóa. Dữ liệu tập tin vẫn còn" },
      { key: "B", text: "Không còn gì. Tham chiếu đến các tập tin trên ổ cứng và dữ liệu tập tin bị xóa hoàn toàn" },
      { key: "C", text: "Tất cả. Tham chiếu đến các tập tin trên ổ cứng vẫn còn. Dữ liệu tập tin vẫn còn" },
      { key: "D", text: "Tham chiếu đến các tập tin trên ổ cứng vẫn còn. Dữ liệu tập tin bị xóa hoàn toàn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là ví dụ về AI? (Chọn 2)",
    options: [
      { key: "A", text: "Dự đoán các giao dịch ngân hàng gian lận" },
      { key: "B", text: "Ghi âm nhạc" },
      { key: "C", text: "Chuyển đổi âm thanh thành văn bản" },
      { key: "D", text: "Sử dụng GPS" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Bạn lưu và chỉnh sửa tập tin trên Google Drive. Tính năng lập phiên bản trên nền tảng điện toán đám mây (Cloud Versioning) đã được bật. Bạn xoá phiên bản trực tiếp (live version) của tập tin mà không chỉ định số khởi tạo (Generation Number). Tùy chọn nào sau đây là đúng khi nói về kết quả sẽ xảy ra?",
    options: [
      { key: "A", text: "Phiên bản trực tiếp (Live Version) bị xoá vĩnh viễn" },
      { key: "B", text: "Phiên bản trực tiếp (Live Version) trở thành phiên bản không hiện hành (Noncurrent Version) và số khởi tạo (Generation Number) sẽ được giữ nguyên" },
      { key: "C", text: "Một bản sao của phiên bản không hiện hành (Noncurrent Version) thay thế phiên bản trực tiếp (Live Version) và nhận số khởi tạo (Generation Number) mới" },
      { key: "D", text: "Phiên bản không hiện hành (Noncurrent Version) bị xoá vĩnh viễn" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Điều gì sẽ xảy ra khi bạn phóng to một hình ảnh Bitmap nhỏ được tải xuống từ trang Web?",
    options: [
      { key: "A", text: "Kích thước tập tin ảnh giảm xuống" },
      { key: "B", text: "Độ phân giải ảnh giảm xuống" },
      { key: "C", text: "Hình ảnh bị vỡ nét" },
      { key: "D", text: "Hình ảnh rõ nét hơn" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Máy tính của bạn sử dụng hệ điều hành Windows 10. Trên máy tính đã cài đặt sẵn các trình duyệt Web như Microsoft Edge, Microsoft Internet Explorer và Google Chrome. Mỗi khi bạn nhấp chuột vào một liên kết trang Web trong Email của mình, trang Web của liên kết đó được mở ra trên trình duyệt Web Microsoft Edge. Tuy nhiên, bạn lại muốn mỗi khi nhấp chuột vào các liên kết trong Email thì các trang Web sẽ được mở trên trình duyệt Web Google Chrome. Tùy chọn nào sau đây là thích hợp để bạn có thể tùy chỉnh trên máy tính của mình?",
    options: [
      { key: "A", text: "Các thông báo (Notifications)" },
      { key: "B", text: "Trình quản lý tác vụ (Task Manager)" },
      { key: "C", text: "Các cài đặt quyền riêng tư cho Email (Email Privacy Settings)" },
      { key: "D", text: "Các ứng dụng mặc định (Default Apps)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Loại dữ liệu nào sau đây sẽ bị xóa khi thiết bị di động Android được khôi phục cài đặt gốc? (Chọn 3)",
    options: [
      { key: "A", text: "Trình bảo vệ màn hình được tải sẵn" },
      { key: "B", text: "Ứng dụng nhắn tin văn bản" },
      { key: "C", text: "Các hình ảnh" },
      { key: "D", text: "Thông tin tài khoản Google của người dùng" },
      { key: "E", text: "Các ứng dụng đã tải xuống" }
    ],
    correctKeys: ["C", "D", "E"]
  },
  {
    id: "lv3-ot1-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Kích thước tập tin nào sau đây là lớn nhất?",
    options: [
      { key: "A", text: "2 terabyte (TB)" },
      { key: "B", text: "16 gigabyte (GB)" },
      { key: "C", text: "1,44 megabyte (MB)" },
      { key: "D", text: "3 petabyte (PB)" },
      { key: "E", text: "640 kilobyte (KB)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 38,
    type: "matching",
    text: "Bạn cần khắc phục một số vấn đề gặp phải trên máy tính và điện thoại thông minh của mình. Hãy nối cách khắc phục sự cố trong danh sách ở cột bên phải tương ứng với vấn đề mà bạn gặp phải ở cột bên trái.",
    pairs: [
      { left: "Kiểm tra mức độ sử dụng tài nguyên trên trình quản lý tác vụ (Task manager)", right: "Màn hình máy tính bị đóng băng khi bạn đang làm việc với tập tin dự án" },
      { left: "Kiểm tra kết nối mạng", right: "Các trang web hiển thị nội dung chậm khi bạn đang tìm kiếm thông tin trên Internet" },
      { left: "Kiểm tra hiện tượng mòn đầu đọc/ghi trên ổ đĩa cứng", right: "Khi bạn khởi động máy tính, bạn nghe thấy tiếng tích tắc nhịp nhàng bên trong thùng máy" },
      { left: "Kiểm tra các quyền ứng dụng", right: "Màn trập máy ảnh trên điện thoại thông minh của bạn phát ra âm thanh, nhưng hiện tại bạn đang không chụp ảnh" }
    ]
  },
  {
    id: "lv3-ot1-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Hình ảnh và văn bản trên màn hình máy tính xách tay của bạn xuất hiện méo mó. Bạn cần giải quyết vấn đề này. Việc đầu tiên bạn nên làm là gì?",
    options: [
      { key: "A", text: "Tải xuống tài liệu hướng dẫn sử dụng của máy tính" },
      { key: "B", text: "Kiểm tra cài đặt hiển thị" },
      { key: "C", text: "Gắn thêm một màn hình ngoài" },
      { key: "D", text: "Gọi hỗ trợ kỹ thuật" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Bạn mua một chương trình phần mềm để phục vụ cho việc thực hiện dự án của mình. Sau khi bạn đã hoàn thành dự án, một người bạn hỏi mượn chương trình phần mềm này. Bạn không biết việc cho mượn chương trình phần mềm như vậy có được phép hay không. Tùy chọn nào sau đây là nơi thích hợp để bạn tìm kiếm thông tin?",
    options: [
      { key: "A", text: "Danh sách kiểm soát truy nhập (ACL)" },
      { key: "B", text: "Hệ thống quản lý nội dung (CMS)" },
      { key: "C", text: "Bảng đánh giá phần mềm điện tử (ESRB)" },
      { key: "D", text: "Thỏa thuận giấy phép người dùng cuối (EULA)" }
    ],
    correctKeys: ["D"]
  }
];
