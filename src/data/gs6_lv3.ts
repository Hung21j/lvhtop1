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
    image: "/images/lv3-ot1-1.png",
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
    image: "/images/lv3-ot1-1.png",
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
  },

  // Dữ liệu câu hỏi Level 3 — LV3_OT2 (id: "lv3-ot2-01-en" -> "lv3-ot2-40-en", language: "en", levelId: "level-3", subsetId: "OT2")

  {
    id: "lv3-ot2-01-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Before resetting a Mac, the user must first sign out of all used or licensed applications on the computer. Which option can the user select to initiate this process?",
    options: [
      { key: "A", text: "Settings" },
      { key: "B", text: "Finder" },
      { key: "C", text: "System Preferences" },
      { key: "D", text: "Disk Utility" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-02-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 2,
    type: "multiple_choice",
    text: "You customized your Google Chrome settings and are dissatisfied with some of the changes. You need to restore Google Chrome to its default state using a single command on the Settings menu as shown in the image. Which command should you select?",
    image: "/images/lv3-ot2-2.png",
    options: [
      { key: "A", text: "Appearance" },
      { key: "B", text: "You and Google" },
      { key: "C", text: "Reset and clean up" },
      { key: "D", text: "On startup" },
      { key: "E", text: "Default browser" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-03-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Which common interface features can users find in Adobe software? (Choose three)",
    options: [
      { key: "A", text: "Option Bar" },
      { key: "B", text: "Menu Bar" },
      { key: "C", text: "Dialog Box" },
      { key: "D", text: "Task Ribbon" },
      { key: "E", text: "Toolbox" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot2-04-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Which type of software can be used online as well as on iOS and Android devices?",
    options: [
      { key: "A", text: "Microsoft 365" },
      { key: "B", text: "Windows 11" },
      { key: "C", text: "macOS" },
      { key: "D", text: "Chrome OS" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-05-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Jackson works at a computer store. A customer calls to inquire about a malfunctioning laptop that is an older model, while newer, updated versions are available for purchase at the store. What is the best first step Jackson should take to understand the issue?",
    options: [
      { key: "A", text: "Ask the customer about any error messages" },
      { key: "B", text: "Explain to the customer that the laptop may be too old to repair" },
      { key: "C", text: "Suggest that the customer buy a new laptop" },
      { key: "D", text: "Ask the customer to come to the store immediately for a refund" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-06-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 6,
    type: "multiple_choice",
    text: "What is the purpose of the Health Insurance Portability and Accountability Act (HIPAA)?",
    options: [
      { key: "A", text: "To legally bind healthcare professionals to a life of secrecy and skepticism" },
      { key: "B", text: "To legally protect an individual's health information by restricting access to the individuals themselves or trusted guardians" },
      { key: "C", text: "To help individuals better understand their health information" },
      { key: "D", text: "To ensure health information is shared with all requesting family members" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-07-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 7,
    type: "matching",
    text: "Complete the following statements by selecting the correct option for each authentication factor category.",
    pairs: [
      { left: "Biometric", right: "Fingerprints and facial recognition are examples of authentication factors" },
      { left: "Physical", right: "Smartphones and employee access badges are examples of authentication factors" },
      { left: "Logical", right: "Passwords and personal identification numbers (PINs) are examples of authentication factors" }
    ]
  },
  {
    id: "lv3-ot2-08-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 8,
    type: "multiple_choice",
    text: "You are conducting online research and find a series of videos that appear to support your hypothesis. You need to determine whether the videos were edited to alter the original message. Which two audio editing methods indicate that a video was modified to change its message? (Choose two)",
    options: [
      { key: "A", text: "Subtitles were added to the original audio" },
      { key: "B", text: "Words were rearranged or added" },
      { key: "C", text: "The original audio was replaced with background music" },
      { key: "D", text: "A voiceover crediting the videographer was added at the end of the video" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-09-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 9,
    type: "matching",
    text: "A friend of yours is being bullied and needs to report the bullying. Match each appropriate authority or entity to the corresponding bullying incident.",
    pairs: [
      { left: "School department", right: "A bully writes insults from a social media post onto the other friend's physical education locker" },
      { left: "Law enforcement", right: "A bully threatens physical harm to your friend" },
      { left: "Social media provider", right: "A bully posts a flood of insults targeting your friend from a compromised social media account" }
    ]
  },
  {
    id: "lv3-ot2-10-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 10,
    type: "yes_no",
    text: "You are conducting online research during a class. For each search query, select Yes if Boolean search operators should be used to locate relevant results faster, or No if they are not needed.",
    statements: [
      { text: "Zoos outside of Africa", correct: "True" },
      { text: "General information about zebras", correct: "False" },
      { text: "A specific quote by an author", correct: "True" },
      { text: "Elephants in the Southern Hemisphere", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-11-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 11,
    type: "matching",
    text: "Arrange the steps to configure Facebook account privacy settings using Privacy Shortcuts to review key settings and check who can see what you share.",
    pairs: [
      { left: "Select the Account drop-down arrow", right: "Step 1" },
      { left: "Select Settings", right: "Step 2" },
      { left: "Select Privacy", right: "Step 3" },
      { left: "Select Check a few important settings", right: "Step 4" },
      { left: "Select Who can see what you share", right: "Step 5" },
      { left: "Select Continue", right: "Step 6" }
    ]
  },
  {
    id: "lv3-ot2-12-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 12,
    type: "multiple_choice",
    text: "You copy a 30-second video clip from the Internet and do not know who created it. Which scenario is an unlawful use of the video clip?",
    options: [
      { key: "A", text: "You use the video clip in a news report" },
      { key: "B", text: "You use the video clip for teaching" },
      { key: "C", text: "You create a political advertisement using the video clip" },
      { key: "D", text: "You create a parody using the video clip" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-13-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 13,
    type: "yes_no",
    text: "For each statement below, select True (Protect) if it helps protect your intellectual property, or False (Risk) if it poses a risk to your intellectual property.",
    statements: [
      { text: "Registering copyrights, trademarks, and patents", correct: "True" },
      { text: "Requiring each employee to sign a non-disclosure agreement", correct: "True" },
      { text: "Granting unrestricted access to your products to third parties", correct: "False" },
      { text: "Discussing your ideas with many people to gauge interest", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-14-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 14,
    type: "yes_no",
    text: "You are conducting online research. When should you use Boolean search operators? Match each blank (1)–(6) with the corresponding option: To _(1)_ search results using the _(2)_ method with the AND operator; To _(3)_ search results using the _(4)_ method with the OR operator; To _(5)_ search results using the _(6)_ method with the NOT operator.",
    statements: [
      {text: "(1)", correct: "Narrow"},
      {text: "(2)", correct: "Combine terms"},
      {text: "(3)", correct: "Broaden"},
      {text: "(4)", correct: "Include search choices"},
      {text: "(5)", correct: "Narrow"},
      {text: "(6)", correct: "Exclude"},
    ],
    columnLabels: ["Narrow","Broaden","Combine terms","Include search choices","Exclude"],
  },
  { 
    id: "lv3-ot2-15-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Which Facebook privacy option allows users to share information with all of their friends except for specific individuals?",
    options: [
      { key: "A", text: "Friends" },
      { key: "B", text: "Friends except" },
      { key: "C", text: "Specific friends" },
      { key: "D", text: "Only me" },
      { key: "E", text: "Public" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-16-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 16,
    type: "yes_no",
    text: "You need to properly protect your Personally Identifiable Information (PII). For each statement below, select True or False.",
    statements: [
      { text: "Personally Identifiable Information (PII) collected by websites can be used for identity theft", correct: "True" },
      { text: "Using multi-factor authentication increases the risk of others accessing your PII", correct: "False" },
      { text: "Permanently closing an online account deletes your PII from the website's hosting servers", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-17-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Is the following statement True or False: \"If an individual witnesses dangerous, illegal, or harmful behavior, the appropriate action is to report it to the authorities.\"",
    options: [
      { key: "A", text: "True" },
      { key: "B", text: "False" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-18-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Fill in the blank to complete the statement: \"_______________ occurs when someone uses harmful words or images online to threaten, hurt, embarrass, or intentionally cause negative effects to another person.\"",
    options: [
      { key: "A", text: "Tweeting" },
      { key: "B", text: "Policing" },
      { key: "C", text: "Challenging" },
      { key: "D", text: "Cyberbullying" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-19-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 19,
    type: "yes_no",
    text: "E-waste refers to discarded, donated, or recycled electronic devices. For each statement about e-waste, select True or False.",
    statements: [
      { text: "More than 60% of e-waste is recycled", correct: "False" },
      { text: "E-waste is the slowest-growing waste stream worldwide", correct: "False" },
      { text: "E-waste contains precious metals such as gold and silver that can be recovered and reused", correct: "True" },
      { text: "E-waste contains toxic metals such as lead and mercury that can cause human illness if they leach into groundwater", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-20-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Select the appropriate word to complete the statement: \"Users should make every effort to keep their information and their supervisor's information confidential. ________________ should not be written down and left where others might accidentally see them.\"",
    options: [
      { key: "A", text: "Phone numbers" },
      { key: "B", text: "Passwords" },
      { key: "C", text: "Work hours" },
      { key: "D", text: "Email addresses" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-21-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 21,
    type: "multiple_choice",
    text: "If someone chooses to share their account information with a close friend, what should that friend do with the information?",
    options: [
      { key: "A", text: "Impersonate the friend as a joke" },
      { key: "B", text: "Steal and share personally identifiable information" },
      { key: "C", text: "Keep the information secure" },
      { key: "D", text: "Use the information to make purchases" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-22-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 22,
    type: "yes_no",
    text: "You must keep your digital citizenship knowledge up to date. For each item below, select Yes if you need to review it regularly, or No if you do not.",
    statements: [
      { text: "Copyright laws", correct: "True" },
      { text: "Digital etiquette", correct: "True" },
      { text: "Social media privacy settings", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-23-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 23,
    type: "multiple_choice",
    text: "You plan to seek a job in the information technology industry and need to stay current with the latest digital technologies. What should you do?",
    options: [
      { key: "A", text: "Refresh your knowledge of digital technology by taking a new course once every three years" },
      { key: "B", text: "Write a monthly blog post about a new technology that interests you" },
      { key: "C", text: "Volunteer to create a monthly newsletter for a local school" },
      { key: "D", text: "Subscribe to and read updates from reputable technology websites" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-24-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 24,
    type: "multiple_choice",
    text: "What is one of the best ways to keep account credentials and passwords confidential?",
    options: [
      { key: "A", text: "Pay a friend to keep the information safe" },
      { key: "B", text: "Use a screen protector" },
      { key: "C", text: "Share the information with family and friends" },
      { key: "D", text: "Avoid sharing the information with others" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-25-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Which environmentally sound technology practices can users adopt? (Choose three)",
    options: [
      { key: "A", text: "Dispose of old devices in regular trash" },
      { key: "B", text: "Recycle old devices" },
      { key: "C", text: "Use paperless billing and payments" },
      { key: "D", text: "Use apps that help track fuel and water consumption" },
      { key: "E", text: "Print all desired documents" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot2-26-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 26,
    type: "yes_no",
    text: "You work at an architectural design firm during the day and attend design classes at a community college in the evening. You have company-issued and school-issued email accounts, and use a personal Gmail account for personal matters. You need to send an email containing private information and do not want the company or school to know about it. For each scenario, select Yes if the company or school could access/know the email contents, or No otherwise.",
    statements: [
      { text: "Sending the email from a smartphone using the company-issued email account", correct: "True" },
      { text: "Sending the email from a workplace computer using the company-issued email account", correct: "True" },
      { text: "Sending the email from a personal computer using the school-issued email account", correct: "True" },
      { text: "Sending the email from a school computer using your personal email account", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-27-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 27,
    type: "multiple_choice",
    text: "You are an assistant coach for an adult soccer league and collect registration details from each player. You decide to create a team contact list. Which player information must you NOT share without the player's consent?",
    options: [
      { key: "A", text: "Player name and team position" },
      { key: "B", text: "City where the player resides" },
      { key: "C", text: "Player allergies" },
      { key: "D", text: "Player full name" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-28-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 28,
    type: "multiple_choice",
    text: "If an Internet challenge poses health risks and involves illegal activity, to whom should it be reported? (Choose two)",
    options: [
      { key: "A", text: "Grandparents" },
      { key: "B", text: "The social media platform where the post appears" },
      { key: "C", text: "Law enforcement / Police" },
      { key: "D", text: "A group chat" },
      { key: "E", text: "A friend" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-29-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Digital users should maintain current knowledge about which topics? (Choose two)",
    options: [
      { key: "A", text: "Data breaches" },
      { key: "B", text: "The Deep Web" },
      { key: "C", text: "Early computer history" },
      { key: "D", text: "Emerging technologies" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot2-30-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Which action best demonstrates an understanding of intellectual property principles when reusing someone else's work?",
    options: [
      { key: "A", text: "Providing attribution after adhering to fair use guidelines" },
      { key: "B", text: "Listing the source in a bibliography instead of using in-text citations or direct quotes" },
      { key: "C", text: "Using a small portion of the work under the assumption that it qualifies as fair use" },
      { key: "D", text: "Slightly modifying the original work and presenting it as your own" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-31-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 31,
    type: "yes_no",
    text: "You work for a company with strict security policies, and a coworker shares their password with you. For each statement, select True or False.",
    statements: [
      { text: "If you use someone else's password, your company may restrict your future access to the company network", correct: "True" },
      { text: "Using a coworker's password to log into the company network because they are running late is a security/policy violation", correct: "True" },
      { text: "If multiple people know a coworker's password and a security breach occurs, all of them may be held accountable", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-32-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Which qualities should users look for in their online search results? (Choose two)",
    options: [
      { key: "A", text: "Bias" },
      { key: "B", text: "Currency" },
      { key: "C", text: "Importance" },
      { key: "D", text: "Irrelevance" },
      { key: "E", text: "Objectivity" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-ot2-33-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Which scenario is a permissible use of a commercial movie? (Note: You do not own rights to the movie.)",
    options: [
      { key: "A", text: "You include three still frames from the movie in an online review on a site that generates ad revenue for you" },
      { key: "B", text: "You make a copy of the movie and give it to a friend who agrees to delete it after watching" },
      { key: "C", text: "You upload the movie to your website and charge viewers per watch" },
      { key: "D", text: "You screen the movie outdoors next to your house and invite neighbors to watch for free" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-34-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Which search operator can be used to retrieve results containing multiple keywords?",
    options: [
      { key: "A", text: "BUT" },
      { key: "B", text: "EXCERT" },
      { key: "C", text: "OR" },
      { key: "D", text: "AND" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-35-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Which URL prefix indicates a secure connection that users can trust when transmitting credit card information?",
    options: [
      { key: "A", text: "https://" },
      { key: "B", text: ".com" },
      { key: "C", text: "www." },
      { key: "D", text: "http://" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-36-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 36,
    type: "matching",
    text: "You need to perform several searches. Match each search type on the left to the corresponding search goal on the right.",
    pairs: [
      { left: "Transactional", right: "Third-party options when purchasing software" },
      { left: "Navigational", right: "A specific website or page" },
      { left: "Informational", right: "Population statistics" }
    ]
  },
  {
    id: "lv3-ot2-37-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 37,
    type: "multiple_choice",
    text: "A post about a college exam study guide appears on your social media news feed, stating that a recent study of 1,000 students showed a 25% score improvement and quoting a prominent professor saying: \"If students do not use this study guide, they may not achieve the scores needed for college admission.\" You notice the post contains two common logical fallacies and may be inaccurate or biased. Which two logical fallacies are present? (Choose two)",
    options: [
      { key: "A", text: "Appeal to Tradition, overlooking past problems and assuming past practices are better than present ones" },
      { key: "B", text: "Appeal to Authority, relying on the credibility of a named or unnamed expert to support an argument" },
      { key: "C", text: "False Dilemma, limiting available options to avoid considering alternatives and making hasty generalizations" },
      { key: "D", text: "Ad hominem, attacking a person's character rather than addressing the issue" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-38-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 38,
    type: "multiple_choice",
    text: "What should users look for to determine an author's credibility? (Choose three)",
    options: [
      { key: "A", text: "Social media comments discussing the author's data" },
      { key: "B", text: "Other articles on the same topic" },
      { key: "C", text: "The author's educational background" },
      { key: "D", text: "Details about the author's family life" },
      { key: "E", text: "The author's lived experience" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot2-39-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Which search filter provides users with results for items they can purchase?",
    options: [
      { key: "A", text: "Videos" },
      { key: "B", text: "Maps" },
      { key: "C", text: "Images" },
      { key: "D", text: "Shopping" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-40-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Which factors play the strongest role in shaping a person's perspective or point of view? (Choose three)",
    options: [
      { key: "A", text: "Favorite sports team" },
      { key: "B", text: "Age" },
      { key: "C", text: "Education level" },
      { key: "D", text: "Socioeconomic status" },
      { key: "E", text: "Favorite food" }
    ],
    correctKeys: ["B", "C", "D"]
  },

  // Dữ liệu câu hỏi Level 3 — LV3_OT2 (id: "lv3-ot2-01" -> "lv3-ot2-40", language: "vi", levelId: "level-3", subsetId: "OT2")

  {
    id: "lv3-ot2-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Trước khi đặt lại máy Mac, trước tiên người dùng phải đăng xuất tất cả các ứng dụng đã sử dụng hoặc được cấp phép trên máy tính. Tùy chọn nào sau đây, người dùng có thể chọn để bắt đầu quá trình này?",
    options: [
      { key: "A", text: "Settings" },
      { key: "B", text: "Finder" },
      { key: "C", text: "System Preferences" },
      { key: "D", text: "Disk Utility" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Bạn tuỳ chỉnh phần cài đặt Google Chrome của mình. Bạn không hài lòng với một số thay đổi. Bạn cần trả Google Chrome về trạng thái mặc định bằng cách chỉ sử dụng một lệnh trên menu Settings như hiển thị trong hình. Bạn nên chọn lệnh nào?",
    options: [
      { key: "A", text: "Appearance (hình thức hiển thị)" },
      { key: "B", text: "You and Google (bạn và Google)" },
      { key: "C", text: "Reset and clean up (đặt lại và dọn dẹp)" },
      { key: "D", text: "On startup (khi khởi động)" },
      { key: "E", text: "Default browser (trình duyệt mặc định)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Người dùng có thể tìm thấy tính năng phổ biến nào trong phần mềm Adobe? (Chọn 3)",
    options: [
      { key: "A", text: "Option Bar" },
      { key: "B", text: "Menu Bar" },
      { key: "C", text: "Dialog Box" },
      { key: "D", text: "Task Ribbon" },
      { key: "E", text: "Toolbox" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot2-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Loại phần mềm nào có thể sử dụng trực tuyến và trên các thiết bị iOS và Android?",
    options: [
      { key: "A", text: "Microsoft 365" },
      { key: "B", text: "Windows 11" },
      { key: "C", text: "macOS" },
      { key: "D", text: "Chrome OS" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Jackson đang làm việc tại một cửa hàng vi tính. Một khách hàng gọi đến để hỏi về một chiếc máy tính xách tay bị lỗi. Chiếc máy tính xách tay này là mẫu cũ và có những phiên bản mới hơn, cập nhật hơn để mua tại cửa hàng. Bước tốt nhất đầu tiên mà Jackson nên thực hiện để hiểu vấn đề là gì?",
    options: [
      { key: "A", text: "Hỏi khách hàng về bất kỳ thông báo lỗi nào" },
      { key: "B", text: "Giải thích với khách hàng rằng máy tính xách tay có thể đã quá cũ để sửa" },
      { key: "C", text: "Gợi ý khách hàng mua máy tính xách tay mới" },
      { key: "D", text: "Yêu cầu khách hàng đến cửa hàng ngay để được hoàn tiền" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Mục đích của đạo luật về trách nhiệm giải trình và cung cấp thông tin bảo hiểm y tế (HIPAA - Health Insurance Portability and Accountability Act) là gì?",
    options: [
      { key: "A", text: "Để ràng buộc các chuyên gia y tế một cách hợp pháp với một cuộc sống bí mật và hoài nghi" },
      { key: "B", text: "Để bảo vệ hợp pháp thông tin y tế của cá nhân bằng cách hạn chế quyền truy cập đến thông tin y tế của chính họ hoặc người giám hộ đáng tin cậy" },
      { key: "C", text: "Để giúp các cá nhân hiểu rõ hơn về thông tin y tế của họ" },
      { key: "D", text: "Để đảm bảo rằng thông tin y tế được chia sẻ với tất cả các thành viên trong gia đình có yêu cầu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 7,
    type: "matching",
    text: "Hoàn thành các câu sau đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Sinh trắc học", right: "Dấu vân tay và nhận dạng khuôn mặt là những ví dụ về yếu tố xác thực" },
      { left: "Vật lý", right: "Điện thoại thông minh và thẻ ra vào của nhân viên là những ví dụ về yếu tố xác thực" },
      { left: "Logic", right: "Mật khẩu và số nhận dạng cá nhân (PIN) là những ví dụ về yếu tố xác thực" }
    ]
  },
  {
    id: "lv3-ot2-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Bạn đang thực hiện một nghiên cứu trên nền tảng trực tuyến. Bạn thấy một loạt các video có vẻ hỗ trợ giả thuyết của mình. Bạn cần xác định xem liệu video có bị chỉnh sửa hay không để thay đổi thông điệp ban đầu. Hai phương pháp chỉnh sửa âm thanh nào cho biết rằng video đã được chỉnh sửa để thay đổi thông điệp? (Chọn 2)",
    options: [
      { key: "A", text: "Phụ đề đã được thêm vào âm thanh gốc" },
      { key: "B", text: "Từ ngữ được sắp xếp lại hoặc thêm vào" },
      { key: "C", text: "Âm thanh gốc đã được thay thế bằng nhạc nền" },
      { key: "D", text: "Giọng thuyết minh giới thiệu người quay phim đã được thêm vào cuối video" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 9,
    type: "matching",
    text: "Một người bạn của bạn bị bắt nạt. Bạn ấy cần báo cáo hành vi bắt nạt với ai? Nối mỗi cơ quan có thẩm quyền với hành vi bắt nạt tương ứng.",
    pairs: [
      { left: "Khoa trong trường", right: "Kẻ bắt nạt viết lời lăng mạ từ bài đăng trên mạng xã hội lên tủ khoá trong lớp thể dục của người bạn kia" },
      { left: "Cơ quan hành pháp", right: "Kẻ bắt nạt đe dọa sẽ gây tổn thương thể chất tới bạn của bạn" },
      { left: "Nhà cung cấp mạng xã hội", right: "Kẻ bắt nạt đăng hàng loạt lời lăng mạ bạn của bạn trên một tài khoản mạng xã hội bị tấn công" }
    ]
  },
  {
    id: "lv3-ot2-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 10,
    type: "yes_no",
    text: "Bạn đang tiến hành nghiên cứu trên mạng trong một tiết học. Với mỗi câu tìm kiếm, hãy chọn Có nếu phải sử dụng toán tử tìm kiếm (Boolean) để hỗ trợ xác định các kết quả liên quan nhanh hơn. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Các sở thú bên ngoài Châu Phi", correct: "True" },
      { text: "Thông tin chung về ngựa vằn", correct: "False" },
      { text: "Một câu trích dẫn cụ thể của một tác giả nào đó", correct: "True" },
      { text: "Voi ở nam bán cầu", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 11,
    type: "matching",
    text: "Sắp xếp các bước để cài đặt quyền riêng tư của tài khoản Facebook. Sử dụng Privacy Shortcuts để kiểm tra một số cài đặt quan trọng. Kiểm tra ai có thể xem những gì mà bạn chia sẻ:",
    pairs: [
      { left: "Chọn mũi tên thả xuống của Tài khoản (Account)", right: "Bước 1" },
      { left: "Chọn Cài đặt (Settings)", right: "Bước 2" },
      { left: "Chọn Quyền riêng tư (Privacy)", right: "Bước 3" },
      { left: "Chọn Kiểm tra một vài cài đặt quan trọng", right: "Bước 4" },
      { left: "Chọn Ai có thể xem những gì bạn chia sẻ", right: "Bước 5" },
      { left: "Chọn tiếp tục", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-ot2-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Bạn sao chép một đoạn video dài 30 giây từ Internet. Bạn không biết ai đã tạo ra video này. Tùy chọn nào sau đây là trường hợp sử dụng đoạn video Không hợp pháp?",
    options: [
      { key: "A", text: "Bạn sử dụng đoạn video trong bản tin" },
      { key: "B", text: "Bạn sử dụng đoạn video để dạy học" },
      { key: "C", text: "Bạn tạo ra một quảng cáo chính trị có sử dụng đoạn video đó" },
      { key: "D", text: "Bạn tạo nên một bản Parody có sử dụng đoạn video đó" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 13,
    type: "yes_no",
    text: "Với từng phát biểu sau đây, hãy chọn Bảo vệ nếu là phát biểu giúp bảo vệ tài sản trí tuệ của bạn hoặc chọn Rủi ro nếu là phát biểu mang lại Rủi ro cho tài sản trí tuệ của bạn.",
    statements: [
      { text: "Đăng ký bản quyền, nhãn hiệu và bằng sáng chế", correct: "True" },
      { text: "Yêu cầu từng nhân viên ký thỏa thuận không tiết lộ", correct: "True" },
      { text: "Cấp quyền truy cập không giới hạn các sản phẩm của bạn cho bên thứ ba", correct: "False" },
      { text: "Thảo luận ý tưởng của bạn với thật nhiều người để đánh giá sự quan tâm", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 14,
    type: "yes_no",
    text: "Bạn đang thực hiện một nghiên cứu trên nền tảng trực tuyến. Khi nào bạn nên sử dụng toán tử tìm kiếm (Boolean)? Hoàn thành các câu sau đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống. Để _(1)_ kết quả tìm kiếm sử dụng phương pháp _(2)_ bằng cách sử dụng toán tử AND. Để _(3)_ kết quả tìm kiếm sử dụng phương pháp _(4)_ bằng cách sử dụng toán tử OR. Để _(5)_ kết quả tìm kiếm sử dụng phương pháp _(6)_ bằng cách sử dụng toán tử NOT.",
    statements: [
      { text: "(1)", correct: "Thu hẹp" },
      { text: "(2)", correct: "Kết hợp" },
      { text: "(3)", correct: "Mở rộng" },
      { text: "(4)", correct: "Bao gồm lựa chọn" },
      { text: "(5)", correct: "Thu hẹp" },
      { text: "(6)", correct: "Loại trừ" }
    ],
    columnLabels: ["Thu hẹp", "Mở rộng", "Kết hợp", "Bao gồm lựa chọn", "Loại trừ"]
  },
  {
    id: "lv3-ot2-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Tùy chọn quyền riêng tư nào của Facebook cho phép người dùng chia sẻ thông tin với tất cả bạn bè của họ, ngoại trừ một số lựa chọn?",
    options: [
      { key: "A", text: "Friends" },
      { key: "B", text: "Friends except" },
      { key: "C", text: "Specific friends" },
      { key: "D", text: "Only me" },
      { key: "E", text: "Public" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 16,
    type: "yes_no",
    text: "Bạn cần bảo vệ thông tin nhận dạng cá nhân (PII) của mình một cách thích hợp. Với mỗi phát biểu sau đây, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Thông tin nhận dạng cá nhân (PII) mà các trang web thu thập có thể bị sử dụng cho các mục đích đánh cắp danh tính", correct: "True" },
      { text: "Việc sử dụng xác thực đa yếu tố làm tăng nguy cơ người khác truy cập PII của bạn", correct: "False" },
      { text: "Việc đóng tài khoản trực tuyến vĩnh viễn sẽ xoá PII của bạn khỏi máy chủ lưu trữ trang web", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Em hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Nếu một cá nhân tận mắt chứng kiến hành vi nguy hiểm, bất hợp pháp hoặc gây hại, thì hành động thích hợp là báo cho nhà chức trách.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Hãy điền từ thích hợp vào chỗ trống để hoàn thành phát biểu sau đây: \" _______________ xảy ra khi ai đó sử dụng các từ hoặc hình ảnh có hại trên mạng để đe dọa, làm tổn thương, xấu hổ hoặc cố tình gây ra ảnh hưởng tiêu cực đến người khác.\"",
    options: [
      { key: "A", text: "Tweeting" },
      { key: "B", text: "Policing" },
      { key: "C", text: "Challenging" },
      { key: "D", text: "Cyberbullying" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 19,
    type: "yes_no",
    text: "Rác thải điện tử (E-waste) là các thiết bị điện tử đã qua sử dụng bị vứt bỏ, được quyên tặng hoặc đưa cho người tái chế. Với mỗi phát biểu về rác thải điện tử, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Hơn 60% rác thải điện tử được tái chế", correct: "False" },
      { text: "Rác thải điện tử là loại chất thải phát triển chậm nhất trên toàn thế giới", correct: "False" },
      { text: "Rác thải điện tử chứa các kim loại quý như vàng và bạc có thể được phục hồi và tái sử dụng", correct: "True" },
      { text: "Rác thải điện tử chứa các kim loại độc hại như chì và thủy ngân là nguyên nhân gây bệnh cho con người nếu chúng ngấm vào nguồn nước ngầm", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Hãy chọn từ thích hợp điền vào chỗ trống để hoàn thành phát biểu sau đây: \"Người dùng nên cố gắng hết sức để giữ bí mật thông tin của họ và thông tin của cấp trên của họ. ________________ không nên được viết ra và để lại bất cứ nơi nào mà người khác có thể tình cờ nhìn thấy chúng.\"",
    options: [
      { key: "A", text: "Phone numbers" },
      { key: "B", text: "Passwords" },
      { key: "C", text: "Work hours" },
      { key: "D", text: "Email addresses" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Nếu ai đó chọn chia sẻ thông tin tài khoản của họ với một người bạn thân, người bạn đó nên làm gì với thông tin đó?",
    options: [
      { key: "A", text: "Mạo danh bạn bè như một trò đùa" },
      { key: "B", text: "Đánh cắp và chia sẻ thông tin nhận dạng cá nhân" },
      { key: "C", text: "Giữ thông tin an toàn" },
      { key: "D", text: "Sử dụng thông tin để mua hàng" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 22,
    type: "yes_no",
    text: "Bạn phải cập nhật kiến thức về quyền công dân kỹ thuật số của mình. Với mỗi phát biểu sau đây, hãy chọn Có nếu bạn cần phải thường xuyên xem lại kiến thức. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Luật về bản quyền", correct: "True" },
      { text: "Các quy tắc ứng xử (Etiquette) trên môi trường kỹ thuật số", correct: "True" },
      { text: "Cài đặt quyền riêng tư trên mạng truyền thông xã hội", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Bạn lên kế hoạch tìm kiếm một công việc trong ngành công nghệ thông tin. Bạn cần cập nhật kiến thức về các công nghệ kỹ thuật số mới nhất. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Làm mới kiến thức của bạn về công nghệ kỹ thuật số bằng cách tham gia một lớp học mới ba năm một lần" },
      { key: "B", text: "Hàng tháng, bạn cần viết một bài đăng trên Blog về công nghệ mới mà bạn quan tâm" },
      { key: "C", text: "Tình nguyện tạo bản tin hàng tháng cho một trường học địa phương" },
      { key: "D", text: "Đăng ký và đọc thông báo từ các trang web công nghệ uy tín" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Một trong những cách tốt nhất để giữ bí mật thông tin tài khoản và mật khẩu là gì?",
    options: [
      { key: "A", text: "Trả tiền cho một người bạn để giữ thông tin an toàn" },
      { key: "B", text: "Sử dụng miếng dán bảo vệ màn hình" },
      { key: "C", text: "Chia sẻ thông tin với gia đình và bạn bè" },
      { key: "D", text: "Tránh chia sẻ thông tin với người khác" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Người dùng có thể thực hiện một số phương pháp công nghệ lành mạnh nào liên quan đến môi trường? (Chọn 3)",
    options: [
      { key: "A", text: "Vứt bỏ các thiết bị cũ" },
      { key: "B", text: "Tái chế thiết bị cũ" },
      { key: "C", text: "Hãy thử thanh toán không cần giấy tờ" },
      { key: "D", text: "Sử dụng các ứng dụng có thể giúp theo dõi mức tiêu thụ nhiên liệu và nước" },
      { key: "E", text: "In tất cả các tài liệu mong muốn" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot2-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 26,
    type: "yes_no",
    text: "Bạn làm việc cho một công ty thiết kế kiến trúc vào ban ngày và tham gia lớp học thiết kế tại trường cao đẳng cộng đồng vào buổi tối. Bạn có các tài khoản email được cung cấp bởi công ty và trường học. Bạn sử dụng tài khoản Gmail để nhận và gửi email cho các việc cá nhân. Bạn cần gửi một email có chứa các thông tin riêng tư. Bạn không muốn công ty hay trường học biết đến email này. Với mỗi phát biểu sau đây, hãy chọn Có nếu công ty hoặc nhà trường sẽ biết nội dung email. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Gửi email từ một chiếc điện thoại thông minh sử dụng tài khoản email của công ty cấp", correct: "True" },
      { text: "Gửi email từ một máy tính tại nơi làm việc sử dụng tài khoản email của công ty cấp", correct: "True" },
      { text: "Gửi email từ một máy tính cá nhân sử dụng tài khoản email của trường", correct: "True" },
      { text: "Gửi email từ một máy tính của trường sử dụng tài khoản email cá nhân", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Bạn là trợ lý huấn luyện của một giải bóng đá dành cho người lớn. Bạn thu thập thông tin đăng kí của mỗi cầu thủ. Bạn quyết định tạo một danh sách liên hệ của đội. Thông tin nào sau đây của cầu thủ mà bạn Không được chia sẻ khi chưa có sự đồng ý của cầu thủ?",
    options: [
      { key: "A", text: "Tên cầu thủ và vị trí của cầu thủ trong đội" },
      { key: "B", text: "Thành phố mà cầu thủ đang cư trú" },
      { key: "C", text: "Các chứng dị ứng của cầu thủ" },
      { key: "D", text: "Họ và tên của cầu thủ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Nếu một thách thức Internet gây ra rủi ro về sức khỏe và liên quan đến hoạt động bất hợp pháp, thì điều đó nên được báo cáo cho ai? (Chọn 2)",
    options: [
      { key: "A", text: "Ông bà" },
      { key: "B", text: "Nền tảng truyền thông xã hội của bài viết" },
      { key: "C", text: "Cảnh sát" },
      { key: "D", text: "Một cuộc trò chuyện nhóm" },
      { key: "E", text: "Một người bạn" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Người dùng kỹ thuật số nên có kiến thức hiện tại về điều gì? (Chọn 2)",
    options: [
      { key: "A", text: "Dữ liệu bị xâm nhập" },
      { key: "B", text: "Hố sâu Internet" },
      { key: "C", text: "Lịch sử máy tính ban đầu" },
      { key: "D", text: "Công nghệ mới nhất" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot2-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Hành động nào thể hiện rõ nhất sự hiểu biết về các nguyên tắc sở hữu trí tuệ khi tái sử dụng tác phẩm của người khác?",
    options: [
      { key: "A", text: "Cung cấp ghi nhận tác giả sau khi tuân thủ các nguyên tắc sử dụng hợp lý" },
      { key: "B", text: "Ghi rõ nguồn gốc trong phần tài liệu tham khảo thay vì sử dụng trích dẫn trực tiếp trong văn bản" },
      { key: "C", text: "Sử dụng một phần nhỏ tác phẩm với giả định rằng nó thuộc phạm vi sử dụng hợp lý" },
      { key: "D", text: "Đảm bảo bạn sửa đổi tác phẩm gốc một chút và sau đó trình bày nó như tác phẩm của riêng bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 31,
    type: "yes_no",
    text: "Bạn làm việc cho một công ty có chính sách bảo mật nghiêm ngặt. Một đồng nghiệp chia sẻ mật khẩu của họ với bạn. Với mỗi câu, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Nếu bạn sử dụng mật khẩu của người khác, công ty của bạn có thể hạn chế quyền truy cập của bạn vào mạng công ty trong tương lai", correct: "True" },
      { text: "Sử dụng mật khẩu của đồng nghiệp để đăng nhập vào mạng công ty vì họ đi làm muộn là hành vi gian lận", correct: "True" },
      { text: "Nếu nhiều người biết mật khẩu của đồng nghiệp và xảy ra vi phạm bảo mật, tất cả đều có thể phải chịu trách nhiệm", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Người dùng nên tìm kiếm những phẩm chất nào trong kết quả tìm kiếm trực tuyến của họ? (Chọn 2)",
    options: [
      { key: "A", text: "Thiên kiến (Bias)" },
      { key: "B", text: "Hiện hành (Currency)" },
      { key: "C", text: "Quan trọng (Importance)" },
      { key: "D", text: "Không liên quan (Irrelevance)" },
      { key: "E", text: "Tính khách quan (Objectivity)" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-ot2-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Kịch bản nào sau đây là được phép sử dụng một bộ phim thương mại? (Lưu ý: Bạn không sở hữu các quyền đối với bộ phim)",
    options: [
      { key: "A", text: "Bạn sử dụng ba khung hình tĩnh từ bộ phim đó vào một bài đánh giá mà bạn đăng trực tuyến. Trang web mà bạn đăng bài đánh giá sẽ tạo ra doanh thu quảng cáo cho bạn" },
      { key: "B", text: "Bạn tạo ra một bản sao của bộ phim và đưa nó cho một người bạn. Người bạn đó đồng ý sẽ xóa bản sao sau khi xem phim" },
      { key: "C", text: "Bạn đăng phim lên trang Web của mình và cho phép mọi người trả tiền cho bạn mỗi lần họ xem phim" },
      { key: "D", text: "Bạn chiếu phim bên cạnh nhà mình và mời các hàng xóm xem phim miễn phí cùng với bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Có thể sử dụng toán tử tìm kiếm nào để xem kết quả chứa nhiều từ khóa?",
    options: [
      { key: "A", text: "BUT" },
      { key: "B", text: "EXCERT" },
      { key: "C", text: "OR" },
      { key: "D", text: "AND" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Người dùng có thể tin tưởng vào tiêu đề URL nào với thông tin thẻ tín dụng của họ?",
    options: [
      { key: "A", text: "https://" },
      { key: "B", text: ".com" },
      { key: "C", text: "www." },
      { key: "D", text: "http://" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 36,
    type: "matching",
    text: "Bạn phải thực hiện tìm kiếm nhiều thông tin. Nối từng loại tìm kiếm mà bạn cần sử dụng trong danh sách ở cột bên phải tương ứng với câu cần tìm kiếm ở cột bên trái.",
    pairs: [
      { left: "Giao dịch", right: "Các tùy chọn bên thứ ba khi mua phần mềm" },
      { left: "Điều hướng", right: "Một trang cụ thể" },
      { left: "Thông tin", right: "Số liệu thống kê dân số" }
    ]
  },
  {
    id: "lv3-ot2-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Câu chuyện về tài liệu hướng dẫn ôn tập cho kì thi đại học xuất hiện trên nguồn cung cấp tin tức (News Feed) trên mạng truyền thông xã hội của bạn. Câu chuyện chứa nội dung sau đây: Một nghiên cứu gần đây được thực hiện trên 1000 sinh viên cho thấy rằng sinh viên đã cải thiện 25% điểm thi của mình khi sử dụng tài liệu hướng dẫn ôn tập này. Một giáo sư đại học nổi tiếng tham gia nghiên cứu đã phát biểu rằng: “Nếu sinh viên không sử dụng tài liệu hướng dẫn ôn tập này, họ có thể không đạt được điểm số cần có để được nhận vào trường cao đẳng hoặc đại học\". Bạn thấy rằng nội dung của câu chuyện trên có chứa hai ngụy biện Logic phổ biến và câu trên có thể không chính xác hoặc đã thiên vị. Câu chuyện chứa hai ngụy biện Logic nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Ngụy biện vin vào truyền thống (Appeal to Tradition), bỏ qua những vấn đề trong quá khứ và cho rằng mọi thứ đã xảy ra trong quá khứ đều tốt đẹp hơn hiện tại" },
      { key: "B", text: "Ngụy biện lợi dụng người nổi tiếng (Appeal to Authority), dựa vào uy tín của một chuyên gia có thể được nêu tên hoặc giấu tên, để làm cơ sở cho lập luận" },
      { key: "C", text: "Ngụy biện song đề sai (False Dilemma), hạn chế các lựa chọn có thể có để tránh việc cân nhắc một lựa chọn khác và khái quát vội vàng" },
      { key: "D", text: "Ngụy biện tấn công cá nhân (Ad hominem), tập trung công kích cá nhân chứ không tấn công vào vấn đề" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Người dùng nên tìm kiếm điều gì để xác định độ tin cậy của tác giả? (Chọn 3)",
    options: [
      { key: "A", text: "Các bình luận trên mạng xã hội thảo luận về dữ liệu của tác giả" },
      { key: "B", text: "Các bài viết khác cùng chủ đề" },
      { key: "C", text: "Trình độ học vấn của tác giả" },
      { key: "D", text: "Thông tin về cuộc sống gia đình của tác giả" },
      { key: "E", text: "Kinh nghiệm sống của tác giả" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot2-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Bộ lọc tìm kiếm nào sẽ cung cấp cho người dùng kết quả về các mặt hàng họ có thể mua?",
    options: [
      { key: "A", text: "Videos" },
      { key: "B", text: "Maps" },
      { key: "C", text: "Images" },
      { key: "D", text: "Shopping" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Lựa chọn nào đóng vai trò tốt nhất trong việc định hình quan điểm của một người nào đó? (Chọn 3)",
    options: [
      { key: "A", text: "Đội thể thao yêu thích" },
      { key: "B", text: "Tuổi tác" },
      { key: "C", text: "Trình độ học vấn" },
      { key: "D", text: "Địa vị xã hội" },
      { key: "E", text: "Thực phẩm yêu thích" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  // Dữ liệu câu hỏi Level 3 — LV3_OT3 (id: "lv3-ot3-01-en" -> "lv3-ot3-40-en", language: "en", levelId: "level-3", subsetId: "OT3")

  {
    id: "lv3-ot3-01-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Which icon do some web browsers display to the left of the web address field to indicate that a website is secure?",
    options: [
      { key: "A", text: "Key" },
      { key: "B", text: "Lock" },
      { key: "C", text: "Lightbulb" },
      { key: "D", text: "Bell" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-02-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 2,
    type: "multiple_choice",
    text: "When creating a business promotional flyer, Natasha found this image on creativecommons.org. Why is she not permitted to use the image for her project?",
    image: "/images/lv3-ot3-2.png",
    options: [
      { key: "A", text: "The image lists the ShareAlike condition" },
      { key: "B", text: "The image lists the NonCommercial condition" },
      { key: "C", text: "The image lists no Creative Commons conditions" },
      { key: "D", text: "The image requires Attribution" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-03-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Which of the following are reasons why an author might publish biased information? (Choose two)",
    options: [
      { key: "A", text: "They enjoy distorting the truth" },
      { key: "B", text: "They are liars" },
      { key: "C", text: "They may gain financial or status benefits" },
      { key: "D", text: "The information best aligns with their beliefs" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-04-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 4,
    type: "multiple_choice",
    text: "When searching for reliable and accurate information online, users should be cautious about which of the following? (Choose two)",
    options: [
      { key: "A", text: "Social media posts that do not cite their sources" },
      { key: "B", text: "Websites that cite the sources of their information" },
      { key: "C", text: "Scientific articles with clear information about the authors and their credentials" },
      { key: "D", text: "Web articles that have been reviewed by credible scholars" },
      { key: "E", text: "Opinions of friends and family members presented as the basis of an argument" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot3-05-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Which reason is most likely to cause some .edu top-level domains to display inaccurate or misleading information?",
    options: [
      { key: "A", text: "Their educators are unreliable" },
      { key: "B", text: "They intend to misinform the public" },
      { key: "C", text: "The institution prioritizes maximizing profit for shareholders" },
      { key: "D", text: "They prefer misrepresenting their students" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-06-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Which option is used to protect an invention from being copied?",
    options: [
      { key: "A", text: "Cloud Storage" },
      { key: "B", text: "Patent" },
      { key: "C", text: "Copyright" },
      { key: "D", text: "Trademark" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-07-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Which option is an example of personal property?",
    options: [
      { key: "A", text: "A blog written for a business" },
      { key: "B", text: "A technical document written on company equipment" },
      { key: "C", text: "Photos from a road trip" },
      { key: "D", text: "A video recorded using a company camera" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-08-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Which resource is best for a person to use when writing a report about the planets?",
    options: [
      { key: "A", text: "A social media post" },
      { key: "B", text: "A scientific journal" },
      { key: "C", text: "A blog page" },
      { key: "D", text: "A fictional novel" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-09-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 9,
    type: "multiple_choice",
    text: "What elements does a website citation typically include? (Choose three)",
    options: [
      { key: "A", text: "Publisher" },
      { key: "B", text: "Publication Date" },
      { key: "C", text: "Website Name" },
      { key: "D", text: "Book Title" },
      { key: "E", text: "URL" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot3-10-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Which type of release allows a user to use an individual's likeness or image?",
    options: [
      { key: "A", text: "Location Release" },
      { key: "B", text: "Model Release" },
      { key: "C", text: "Marketing Release" },
      { key: "D", text: "Media Release" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-11-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 11,
    type: "multiple_choice",
    text: "What should business owners consider doing to best protect their company's assets? (Choose two)",
    options: [
      { key: "A", text: "Business degree" },
      { key: "B", text: "Registering their business name, domain name, and products" },
      { key: "C", text: "A non-disclosure agreement for employees and partners to sign" },
      { key: "D", text: "A unscrupulous lawyer" },
      { key: "E", text: "CPA knowledge" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot3-12-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Which Creative Commons condition allows copying, distributing, displaying, or performing the original work, but does not allow modifications without the owner's permission?",
    options: [
      { key: "A", text: "NoDerivatives" },
      { key: "B", text: "Attribution" },
      { key: "C", text: "NonCommercial" },
      { key: "D", text: "ShareAlike" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-13-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 13,
    type: "multiple_choice",
    text: "To avoid co-ownership of intellectual property, what should a user do?",
    options: [
      { key: "A", text: "Designate only one person as the owner and draw up formal legal agreements with a lawyer" },
      { key: "B", text: "Hire an IT professional to protect asset information" },
      { key: "C", text: "Encrypt the data so a co-owner loses access" },
      { key: "D", text: "Set strong passwords on all computers storing the content" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-14-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 14,
    type: "multiple_choice",
    text: "You are searching the Internet for facts and information for a research project, but the results are not giving you the answers you expected. Which action should you take?",
    options: [
      { key: "A", text: "Rephrase your search terms to be more specific" },
      { key: "B", text: "Clear the browser cache and search again" },
      { key: "C", text: "Reload the page and search again" },
      { key: "D", text: "Use fewer words in your search query" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-15-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 15,
    type: "yes_no",
    text: "You are searching the Internet for information about apples. For each research topic, select Yes if a Boolean search helps locate relevant results faster, or No if it does not.",
    statements: [
      { text: "Types of apples", correct: "False" },
      { text: "History of the apple farming industry", correct: "False" },
      { text: "Apple pie or pastry recipes", correct: "True" },
      { text: "Macintosh apples, but not Macintosh computers", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-16-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 16,
    type: "yes_no",
    text: "For each statement, select True or False.",
    statements: [
      { text: "Websites are more reliable if they provide source citations for their content", correct: "True" },
      { text: "You know a source is reliable simply because the website address ends with a trusted domain", correct: "False" },
      { text: "Cross-referencing multiple sources is a good way to verify a website's accuracy", correct: "True" },
      { text: "Search engines distinguish between good and bad websites; the first result is usually the most reliable", correct: "False" }
    ]
  },
  {
    id: "lv3-ot3-17-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 17,
    type: "matching",
    text: "You are composing a diagram to accompany a set of instructions. Refer to the image below and match each flowchart shape on the left to its function on the right.",
    pairs: [
      { left: "Parallelogram", right: "Used to represent Input or Output", leftImage: "/images/lv3-ot3-data.png" },
      { left: "Rounded Rectangle (Terminator)", right: "Marks the beginning and end of a diagram",leftImage: "/images/lv3-ot3-end.png" },
      { left: "Rectangle (Process)", right: "Processes in a diagram",leftImage: "/images/lv3-ot3-process.png" },
      { left: "Diamond (Decision)", right: "A decision such as \"Yes\" vs. \"No\" or \"True\" vs. \"False\"",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-18-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 18,
    type: "multiple_choice",
    text: "On which page of the Word Options dialog box can users find formatting and printing options?",
    options: [
      { key: "A", text: "Display" },
      { key: "B", text: "Language" },
      { key: "C", text: "General" },
      { key: "D", text: "Proofing" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-19-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 19,
    type: "multiple_choice",
    text: "On the Home tab in Word, which group allows users to set default line spacing?",
    options: [
      { key: "A", text: "Styles" },
      { key: "B", text: "Font" },
      { key: "C", text: "Paragraph" },
      { key: "D", text: "Layout" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-20-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Which software application allows users to perform advanced edits and modifications on images?",
    options: [
      { key: "A", text: "Photoshop" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Grammarly" },
      { key: "D", text: "Screencast" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-21-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Which assistive software feature benefits users who have reading difficulties or visual impairments?",
    options: [
      { key: "A", text: "PowerPoint" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Photoshop" },
      { key: "D", text: "Audacity" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-22-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 22,
    type: "multiple_choice",
    text: "You are the digital design team lead creating a poster for a local fundraising event. After sending a draft to the client, the client requests changes that you and your team believe will make the poster less appealing and less effective. You need to communicate effectively with the client regarding the design changes. Which three actions should you take? (Choose three)",
    options: [
      { key: "A", text: "Ask the client to explain the reason for the changes and their impact on the poster" },
      { key: "B", text: "Keep the discussion focused on design choices rather than reacting emotionally to the client's changes" },
      { key: "C", text: "Tell the client that their ideas are unwelcome" },
      { key: "D", text: "Remind the client of your team's knowledge and experience in designing an effective final poster" },
      { key: "E", text: "Create a poster mockup incorporating the client's changes and send it to them" },
      { key: "F", text: "Tell the client that you do not want to make the changes" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot3-23-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 23,
    type: "multiple_choice",
    text: "You are preparing a presentation about population growth in your city over several years and need to show how the population increases over time effectively. Which visual formats are most effective? (Choose two)",
    options: [
      { key: "A", text: "Line chart" },
      { key: "B", text: "Diagram" },
      { key: "C", text: "Pie chart" },
      { key: "D", text: "Bar chart" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot3-24-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 24,
    type: "multiple_choice",
    text: "You are using a new program for the first time and need to save your work. Based on standard software conventions, on which menu should you find the Save feature?",
    options: [
      { key: "A", text: "Help File" },
      { key: "B", text: "Share" },
      { key: "C", text: "View" },
      { key: "D", text: "Edit" },
      { key: "E", text: "File" }
    ],
    correctKeys: ["E"]
  },
  {
    id: "lv3-ot3-25-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 25,
    type: "multiple_choice",
    text: "When considering accessibility for users with visual impairments, which options should be taken into account? (Choose three)",
    options: [
      { key: "A", text: "Using textured fonts or charts is very difficult to read" },
      { key: "B", text: "Traditional white backgrounds with black text or black backgrounds with white text are typically easiest to read" },
      { key: "C", text: "Both very high and very low contrast colors can be difficult to read" },
      { key: "D", text: "Large text is easiest to read" },
      { key: "E", text: "Bright neon colors are easier to read" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot3-26-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 26,
    type: "multiple_choice",
    text: "You need to present a series of images and handwritten notes for a history class. Which application should you use?",
    options: [
      { key: "A", text: "Quicken" },
      { key: "B", text: "Microsoft Excel" },
      { key: "C", text: "Audacity" },
      { key: "D", text: "Google Slides" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-27-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 27,
    type: "multiple_choice",
    text: "What is the name of the computer process that converts images or footage into their final output form?",
    options: [
      { key: "A", text: "Initializing" },
      { key: "B", text: "Rendering" },
      { key: "C", text: "Rasterizing" },
      { key: "D", text: "Computing" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-28-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 28,
    type: "multiple_choice",
    text: "You are using Microsoft Word on a Windows 10 computer to write about your company. The company name, ABusiness, starts with two capital letters, and each time you type it, the software corrects the capitalization. Where can you change this autocorrect option?",
    options: [
      { key: "A", text: "In the computer's operating system options" },
      { key: "B", text: "In Grammar & Refinements settings" },
      { key: "C", text: "In AutoCorrect Options" },
      { key: "D", text: "In Office Language Preferences" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-29-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Which type of chart or graph is used to observe correlation and distribution in data?",
    options: [
      { key: "A", text: "Table Chart" },
      { key: "B", text: "Line Graph" },
      { key: "C", text: "Scatter Plot Graph" },
      { key: "D", text: "Pie Chart" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-30-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 30,
    type: "matching",
    text: "You need to choose a project demonstrating your understanding of a novel read for English class. Match each application on the left to its appropriate task on the right.",
    pairs: [
      { left: "Adobe Photoshop", right: "Design a poster for the novel" },
      { left: "Grammarly", right: "Find and fix errors in an essay about the novel" },
      { left: "Audacity", right: "Record a podcast reviewing the novel" },
      { left: "Microsoft Teams", right: "Meet classmates online to discuss the novel" }
    ]
  },
  {
    id: "lv3-ot3-31-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Which font size range is most commonly used for headings?",
    options: [
      { key: "A", text: "18-28 pts" },
      { key: "B", text: "8-12 pts" },
      { key: "C", text: "30-50 pts" },
      { key: "D", text: "10-14 pts" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-32-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 32,
    type: "matching",
    text: "You are creating a flowchart. Match each flowchart symbol on the left to its description on the right.",
    pairs: [
      { left: "Parallelogram", right: "Data: Can represent any type of data in a flowchart",leftImage: "/images/lv3-ot3-data.png" },
      { left: "Rounded Rectangle (Terminator)", right: "Terminator: Indicates the start or end point of a process",leftImage: "/images/lv3-ot3-end.png" },
      { left: "D-Shape (Delay)", right: "Delay: Indicates a delay in the process",leftImage: "/images/lv3-ot3-delay.png" },
      { left: "Diamond", right: "Decision: Indicates a decision point between two or more branches",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-33-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Which software delivery mode allows users to access an application over the Internet?",
    options: [
      { key: "A", text: "Diagnostic" },
      { key: "B", text: "Online" },
      { key: "C", text: "Local" },
      { key: "D", text: "Wi-Fi" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-34-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 34,
    type: "multiple_choice",
    text: "You are tasked with designing a website to: (1) make it easy for students to submit absence requests, (2) allow students to state the reason for their absence, (3) support access for students with slow Internet connections, and (4) be completed within two weeks. Which two criteria are design constraints? (Choose two)",
    options: [
      { key: "A", text: "The website must perform well over slow Internet connections" },
      { key: "B", text: "The website must provide a way for students to state their reason for absence" },
      { key: "C", text: "You must complete the website within two weeks" },
      { key: "D", text: "The website must be easy to use" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot3-35-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 35,
    type: "yes_no",
    text: "You are adding Alt Text to images on your website. For each type of information below, select Yes if it should be included in the Alt Text, or No if it should not.",
    statements: [
      { text: "Image copyright information", correct: "False" },
      { text: "Brief description of the image", correct: "True" },
      { text: "Context and details relevant to the image's purpose", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-36-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 36,
    type: "multiple_choice",
    text: "If a user has large amounts of structured data to organize or display, which applications are most appropriate to use? (Choose two)",
    options: [
      { key: "A", text: "Excel" },
      { key: "B", text: "Teams" },
      { key: "C", text: "Access" },
      { key: "D", text: "Google Docs" },
      { key: "E", text: "PowerPoint" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot3-37-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Which of the following are known for using serif fonts? (Choose two)",
    options: [
      { key: "A", text: "Social Media" },
      { key: "B", text: "Newspaper" },
      { key: "C", text: "Heading and Title" },
      { key: "D", text: "Book" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot3-38-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 38,
    type: "multiple_choice",
    text: "You designed a website for your school to track student club participation and conduct a usability test to see how easily students use it. Which two actions should you take to ensure quality test data? (Choose two)",
    options: [
      { key: "A", text: "Instruct students on how to use the website" },
      { key: "B", text: "Tell students why the school asked you to build the website" },
      { key: "C", text: "Listen to students and record any questions they have about using the website" },
      { key: "D", text: "Observe students using the website and note any issues they encounter" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-39-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Which group of users primarily relies on Alternative Text (Alt Text)?",
    options: [
      { key: "A", text: "Users who are deaf or hard of hearing" },
      { key: "B", text: "Users with speech impairments" },
      { key: "C", text: "Users who cannot read" },
      { key: "D", text: "Users with visual impairments" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-40-en",
    language: "en",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Using _____________ can help users with color blindness distinguish between different chart elements.",
    options: [
      { key: "A", text: "Bright Colors" },
      { key: "B", text: "Textures" },
      { key: "C", text: "Small Text" },
      { key: "D", text: "Numbers" }
    ],
    correctKeys: ["B"]
  },
  // Dữ liệu câu hỏi Level 3 — LV3_OT3 (id: "lv3-ot3-01" -> "lv3-ot3-40", language: "vi", levelId: "level-3", subsetId: "OT3")

  {
    id: "lv3-ot3-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Biểu tượng nào mà một số trình duyệt Web hiển thị ở bên trái trường địa chỉ web để cho biết rằng một trang web an toàn?",
    options: [
      { key: "A", text: "Key" },
      { key: "B", text: "Lock" },
      { key: "C", text: "Lightbulb" },
      { key: "D", text: "Bell" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Khi tạo một tờ rơi quảng cáo doanh nghiệp, Natasha đã tìm thấy hình ảnh này trên creativecommons.org. Tại sao cô ấy không được phép sử dụng hình ảnh cho dự án của mình?",
    image: "/images/lv3-ot3-2.png",
    options: [
      { key: "A", text: "Hình ảnh liệt kê điều kiện ShareAlike" },
      { key: "B", text: "Hình ảnh liệt kê điều kiện Phi thương mại (NonCommercial)" },
      { key: "C", text: "Hình ảnh không liệt kê điều kiện Creative Commons" },
      { key: "D", text: "Hình ảnh yêu cầu Attribution" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là lí do mà một tác giả có thể xuất bản thông tin mang tính thiên vị? (Chọn 2)",
    options: [
      { key: "A", text: "Họ thích làm sai lệch sự thật" },
      { key: "B", text: "Họ là những kẻ nói dối" },
      { key: "C", text: "Họ có thể nhận được các quyền lợi về tiền bạc hoặc địa vị" },
      { key: "D", text: "Thông tin phù hợp nhất với niềm tin của họ" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Khi tìm kiếm thông tin đáng tin cậy và chính xác trên mạng, người dùng nên cẩn trọng với những điều nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Các bài đăng trên mạng xã hội không trích dẫn nguồn của chúng" },
      { key: "B", text: "Những trang web có chú thích nguồn của thông tin" },
      { key: "C", text: "Bài báo khoa học có thông tin rõ ràng về tác giả và lý lịch của họ" },
      { key: "D", text: "Các bài báo trên web đã được đánh giá bởi các học giả đáng tin cậy" },
      { key: "E", text: "Ý kiến của bạn bè và thành viên gia đình được trình bày dưới dạng cơ sở lập luận" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot3-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Lý do nào sau đây có nhiều khả năng nhất khiến một số miền cấp cao nhất .edu hiển thị các thông tin sai lệch?",
    options: [
      { key: "A", text: "Các nhà giáo dục của họ không đáng tin cậy" },
      { key: "B", text: "Họ muốn thông tin sai lệch cho quần chúng" },
      { key: "C", text: "Trường hướng tới mục tiêu tối đa hóa lợi nhuận cho các cổ đông" },
      { key: "D", text: "Họ thích xuyên tạc về sinh viên của họ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được sử dụng để bảo vệ một sáng chế không bị sao chép?",
    options: [
      { key: "A", text: "Cloud Storage" },
      { key: "B", text: "Patent" },
      { key: "C", text: "Copyright" },
      { key: "D", text: "Trademark" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là một ví dụ về tài sản cá nhân?",
    options: [
      { key: "A", text: "Một blog được viết cho một doanh nghiệp" },
      { key: "B", text: "Một tài liệu kỹ thuật được viết trên thiết bị của công ty" },
      { key: "C", text: "Hình ảnh từ một chuyến đi đường" },
      { key: "D", text: "Một video được quay bằng camera của công ty" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Tài nguyên nào tốt nhất để một người sử dụng khi viết báo cáo về các hành tinh?",
    options: [
      { key: "A", text: "Một bài đăng trên mạng xã hội" },
      { key: "B", text: "Một tạp chí khoa học" },
      { key: "C", text: "Một trang blog" },
      { key: "D", text: "Một tiểu thuyết hư cấu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Trích dẫn (Citation) trang web thường bao gồm những gì? (Chọn 3)",
    options: [
      { key: "A", text: "Publisher" },
      { key: "B", text: "Publication Date" },
      { key: "C", text: "Website Name" },
      { key: "D", text: "Book Title" },
      { key: "E", text: "URL" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot3-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Loại bản phát hành nào cho phép người dùng tận dụng hình ảnh của một cá nhân?",
    options: [
      { key: "A", text: "Location Release" },
      { key: "B", text: "Model Release" },
      { key: "C", text: "Marketing Release" },
      { key: "D", text: "Media Release" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Các chủ doanh nghiệp nên cân nhắc làm gì để bảo vệ tài sản công ty của mình tốt nhất? (Chọn 2)",
    options: [
      { key: "A", text: "Bằng kinh doanh" },
      { key: "B", text: "Đăng ký tên doanh nghiệp, tên miền và sản phẩm của họ" },
      { key: "C", text: "Một biểu mẫu không tiết lộ cho nhân viên và đối tác ký" },
      { key: "D", text: "Một luật sư gian xảo" },
      { key: "E", text: "Hiểu biết CPA" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot3-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Điều kiện nào của Creative Commons cho phép sao chép, phân phối, hiển thị hoặc trình diễn bản gốc của tác phẩm nhưng không thể thực hiện sửa đổi nếu không có sự cho phép của chủ sở hữu?",
    options: [
      { key: "A", text: "NoDerivatives" },
      { key: "B", text: "Attribution" },
      { key: "C", text: "NonCommercial" },
      { key: "D", text: "ShareAlike" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Để tránh bị đồng sở hữu tài sản trí tuệ, người dùng phải làm gì?",
    options: [
      { key: "A", text: "Xác định chỉ một người là chủ sở hữu và lập giấy tờ hợp pháp với luật sư" },
      { key: "B", text: "Thuê một chuyên gia CNTT để bảo vệ thông tin tài sản" },
      { key: "C", text: "Mã hóa dữ liệu để một chủ sở hữu chung mất quyền truy cập" },
      { key: "D", text: "Đặt mật khẩu mạnh cho tất cả các máy tính liên quan đến lưu trữ nội dung" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Bạn đang tìm kiếm trên Internet các dữ kiện và thông tin để sử dụng cho một dự án nghiên cứu, nhưng kết quả không mang lại cho bạn câu trả lời như mong đợi. Bạn nên thực hiện hành động nào?",
    options: [
      { key: "A", text: "Diễn đạt lại thuật ngữ tìm kiếm của bạn cho cụ thể hơn" },
      { key: "B", text: "Xóa bộ nhớ đệm của trình duyệt và tìm kiếm lại" },
      { key: "C", text: "Tải lại trang và tìm kiếm lại" },
      { key: "D", text: "Sử dụng ít từ hơn trong từ khóa tìm kiếm của bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 15,
    type: "yes_no",
    text: "Bạn đang tìm kiếm thông tin về quả táo trên Internet. Đối với mỗi chủ đề nghiên cứu, hãy chọn Có nếu tìm kiếm Boolean sẽ giúp xác định kết quả có liên quan nhanh hơn hoặc Không nếu tìm kiếm Boolean không giúp xác định kết quả có liên quan nhanh hơn.",
    statements: [
      { text: "Các loại táo", correct: "False" },
      { text: "Lịch sử của ngành nông nghiệp trồng táo", correct: "False" },
      { text: "Công thức làm bánh táo hoặc bánh ngọt", correct: "True" },
      { text: "Táo Macintosh, nhưng không phải máy tính Macintosh", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 16,
    type: "yes_no",
    text: "Đối với mỗi câu, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Các trang web sẽ đáng tin cậy hơn nếu có đăng trích dẫn nguồn cho nội dung", correct: "True" },
      { text: "Bạn biết một nguồn đáng tin cậy khi địa chỉ trang web kết thúc bằng tên miền đáng tin cậy", correct: "False" },
      { text: "Tham khảo nhiều nguồn là một cách tốt để xác định độ chính xác của một trang web", correct: "True" },
      { text: "Công cụ tìm kiếm phân biệt giữa các trang web tốt và xấu; kết quả đầu tiên thường đáng tin cậy nhất", correct: "False" }
    ]
  },
  {
    id: "lv3-ot3-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 17,
    type: "matching",
    text: "Bạn đang soạn một sơ đồ để đi kèm với một tập hợp các hướng dẫn. Tham khảo hình ảnh bên dưới và hoàn thành các câu bằng cách kéo từng khối hình từ bên phải sang chức năng của nó bên trái.",
    pairs: [
      { left: "Hình bình hành", right: "Được sử dụng để biểu diễn Đầu vào (Input) hoặc Đầu ra (Output)",leftImage: "/images/lv3-ot3-data.png" },
      { left: "Hình chữ nhật bo tròn", right: "Đánh dấu phần đầu và phần cuối của một sơ đồ",leftImage: "/images/lv3-ot3-end.png" },
      { left: "Hình chữ nhật", right: "Các quy trình trong một sơ đồ",leftImage: "/images/lv3-ot3-process.png" },
      { left: "Hình thoi", right: "Một quyết định (Decision) như \"Có\" so với \"Không\" hoặc \"Đúng\" so với \"Sai\"",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Người dùng có thể tìm thấy các tùy chọn định dạng và in trên trang nào trong hộp thoại Word Options?",
    options: [
      { key: "A", text: "Display" },
      { key: "B", text: "Language" },
      { key: "C", text: "General" },
      { key: "D", text: "Proofing" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Trên thẻ Home trong Word, nhóm nào cho phép người dùng đặt giãn cách dòng mặc định?",
    options: [
      { key: "A", text: "Styles" },
      { key: "B", text: "Font" },
      { key: "C", text: "Paragraph" },
      { key: "D", text: "Layout" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Phần mềm bổ trợ nào sau đây cho phép người dùng thực hiện các chỉnh sửa và thay đổi nâng cao với hình ảnh?",
    options: [
      { key: "A", text: "Photoshop" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Grammarly" },
      { key: "D", text: "Screencast" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Phần mềm tiện ích bổ sung nào sau đây có lợi cho người dùng gặp khó khăn với việc đọc hoặc bị suy giảm thị lực?",
    options: [
      { key: "A", text: "PowerPoint" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Photoshop" },
      { key: "D", text: "Audacity" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Bạn là trưởng nhóm thiết kế kỹ thuật số. Nhóm của bạn đang sáng tác một áp phích cho sự kiện gây quỹ tại địa phương. Bạn gửi bản dự thảo của áp phích cho khách hàng. Khách hàng muốn có một số thay đổi mà bạn và các thành viên trong nhóm tin rằng sẽ làm cho áp phích kém hấp dẫn và kém hiệu quả hơn. Bạn cần giao tiếp hiệu quả với khách hàng về những thay đổi trong thiết kế. Bạn nên thực hiện ba hành động nào? (Chọn 3)",
    options: [
      { key: "A", text: "Yêu cầu khách hàng giải thích lý do thay đổi và tác động của các thay đổi này đối với áp phích" },
      { key: "B", text: "Hướng cuộc thảo luận tập trung vào các lựa chọn thiết kế, thay vì phản ứng theo cảm xúc của bạn đối với những thay đổi của khách hàng" },
      { key: "C", text: "Nói chuyện với khách hàng rằng ý tưởng của họ không được hoan nghênh" },
      { key: "D", text: "Nhắc nhở khách hàng rằng nhóm của bạn có kiến thức và kinh nghiệm để thiết kế nên một áp phích hoàn thiện hiệu quả" },
      { key: "E", text: "Tạo mẫu áp phích theo những thay đổi của khách hàng và gửi cho họ" },
      { key: "F", text: "Nói với khách hàng rằng bạn không muốn thực hiện các thay đổi đó" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot3-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Bạn đang chuẩn bị một bài thuyết trình về quá trình tăng dân số ở thành phố của bạn qua nhiều năm. Bạn cần thể hiện sự gia tăng dân số theo thời gian một cách hiệu quả. Tùy chọn nào sau đây là hình thức trình bày trực quan hiệu quả nhất? (Chọn 2)",
    options: [
      { key: "A", text: "Biểu đồ đường" },
      { key: "B", text: "Sơ đồ" },
      { key: "C", text: "Biểu đồ tròn" },
      { key: "D", text: "Biểu đồ thanh" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot3-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Bạn đang sử dụng một chương trình mới lần đầu tiên. Bạn cần lưu lại công việc của mình. Dựa trên những tiêu chuẩn của phần mềm, bạn nên tìm tính năng Save trên menu nào sau đây?",
    options: [
      { key: "A", text: "Help File" },
      { key: "B", text: "Share" },
      { key: "C", text: "View" },
      { key: "D", text: "Edit" },
      { key: "E", text: "File" }
    ],
    correctKeys: ["E"]
  },
  {
    id: "lv3-ot3-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Khi nói đến khả năng tiếp cận cho người dùng khiếm thị, tùy chọn nào sau đây cần được xem xét? (Chọn 3)",
    options: [
      { key: "A", text: "Sử dụng phông chữ hoặc biểu đồ có kết cấu rất khó đọc" },
      { key: "B", text: "Nền trắng truyền thống với văn bản đen hoặc nền đen với văn bản trắng thường dễ đọc nhất" },
      { key: "C", text: "Màu sắc tương phản cao và thấp có thể khó đọc" },
      { key: "D", text: "Văn bản lớn dễ đọc nhất" },
      { key: "E", text: "Màu neon sáng dễ đọc hơn" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot3-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Bạn cần thuyết trình một loạt hình ảnh và nội dung viết tay trong lớp lịch sử. Bạn nên sử dụng ứng dụng nào sau đây?",
    options: [
      { key: "A", text: "Quicken" },
      { key: "B", text: "Microsoft Excel" },
      { key: "C", text: "Audacity" },
      { key: "D", text: "Google Slides" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Tên quy trình của máy tính để chuyển đổi hình ảnh hoặc cảnh quay thành dạng cuối cùng của nó là gì?",
    options: [
      { key: "A", text: "Initializing" },
      { key: "B", text: "Rendering" },
      { key: "C", text: "Rasterizing" },
      { key: "D", text: "Computing" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Bạn đang sử dụng ứng dụng Microsoft Word trên máy tính sử dụng hệ điều hành Windows 10 để viết bài về công ty. Tên công ty, ABusiness, bắt đầu với hai chữ cái in hoa. Mỗi khi bạn gõ tên công ty, phần mềm sẽ sửa các chữ in hoa. Bạn có thể thay đổi tuỳ chọn chỉnh sửa này ở đâu?",
    options: [
      { key: "A", text: "Trong các tuỳ chọn hệ điều hành của máy tính" },
      { key: "B", text: "Trong cài đặt Grammar & Refinements" },
      { key: "C", text: "Trong AutoCorrect Options" },
      { key: "D", text: "Trong Language Preference của Office" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Loại biểu đồ hoặc đồ thị nào được sử dụng để quan sát sự tương quan và phân bố của dữ liệu?",
    options: [
      { key: "A", text: "Table Chart" },
      { key: "B", text: "Line Graph" },
      { key: "C", text: "Scatter Plot Graph" },
      { key: "D", text: "Pie Chart" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 30,
    type: "matching",
    text: "Bạn cần chọn một dự án để nói lên cách hiểu của mình về một cuốn tiểu thuyết mà bạn đọc cho lớp tiếng Anh. Nối từng ứng dụng với tác vụ thích hợp.",
    pairs: [
      { left: "Adobe Photoshop", right: "Thiết kế một tấm áp phích cho cuốn tiểu thuyết" },
      { left: "Grammarly", right: "Tìm và sửa lỗi bài luận về cuốn tiểu thuyết" },
      { left: "Audacity", right: "Thu âm một bản Podcast đánh giá cuốn tiểu thuyết" },
      { left: "Microsoft Teams", right: "Gặp bạn cùng lớp trên mạng để thảo luận về cuốn tiểu thuyết" }
    ]
  },
  {
    id: "lv3-ot3-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Kích thước phông chữ nào được sử dụng phổ biến nhất cho các tiêu đề?",
    options: [
      { key: "A", text: "18-28 pts" },
      { key: "B", text: "8-12 pts" },
      { key: "C", text: "30-50 pts" },
      { key: "D", text: "10-14 pts" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 32,
    type: "matching",
    text: "Bạn đang tạo một lưu đồ. Hãy nối từng mô tả kí hiệu với kí hiệu tương ứng.",
    pairs: [
      { left: "Hình bình hành", right: "Dữ liệu: Có thể trình bày bất kì loại dữ liệu nào trong một lưu đồ",leftImage: "/images/lv3-ot3-data.png" },
      { left: "Hình chữ nhật bo tròn", right: "Điểm cuối: Thể hiện điểm bắt đầu hoặc kết thúc quy trình",leftImage: "/images/lv3-ot3-end.png" },
      { left: "Hình chữ D (Delay)", right: "Độ trễ: Thể hiện độ trễ trong quy trình",leftImage: "/images/lv3-ot3-delay.png" },
      { left: "Hình thoi", right: "Quyết định: Thể hiện điểm quyết định giữa hai hoặc nhiều đường trong bảng",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Phiên bản phần mềm nào cho phép người dùng truy cập một ứng dụng qua Internet?",
    options: [
      { key: "A", text: "Diagnostic" },
      { key: "B", text: "Online" },
      { key: "C", text: "Local" },
      { key: "D", text: "Wi-Fi" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Bạn được giao nhiệm vụ thiết kế một trang web nhằm đạt được các mục tiêu sau đây: • Giúp sinh viên dễ dàng điền thời gian xin nghỉ học. • Cho phép sinh viên nếu lí do vắng mặt. • Hỗ trợ truy cập trang web cho sinh viên có kết nối Internet chậm. • Bạn cần phải hoàn thành trang web này trong hai tuần nữa. Hai tiêu chí trang web nào ràng buộc về thiết kế? (Chọn 2)",
    options: [
      { key: "A", text: "Trang web cần hoạt động tốt với kết nối Internet chậm" },
      { key: "B", text: "Trang web cần đưa ra phương pháp để sinh viên chỉ ra lí do vắng mặt" },
      { key: "C", text: "Bạn cần phải hoàn thành trang web này trong hai tuần nữa" },
      { key: "D", text: "Trang web phải dễ sử dụng" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot3-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 35,
    type: "yes_no",
    text: "Bạn đang thêm văn bản thay thế (Alt Text) vào hình ảnh trên trang web của mình. Với mỗi loại thông tin sau đây, hãy chọn Có nếu thấy cần thêm thông tin đó vào văn bản thay thế hoặc Không nếu không cần.",
    statements: [
      { text: "Bản quyền hình ảnh", correct: "False" },
      { text: "Mô tả ngắn về hình ảnh", correct: "True" },
      { text: "Bối cảnh và chỉ tiết liên quan đến mục đích của hình ảnh", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Nếu một người dùng có nhiều dữ liệu để hiển thị thì ứng dụng nào là phù hợp nhất để họ sử dụng? (Chọn 2)",
    options: [
      { key: "A", text: "Excel" },
      { key: "B", text: "Teams" },
      { key: "C", text: "Access" },
      { key: "D", text: "Google Docs" },
      { key: "E", text: "PowerPoint" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot3-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được biết đến với việc sử dụng phông chữ Serif? (Chọn 2)",
    options: [
      { key: "A", text: "Phương tiện truyền thông xã hội (Social Media)" },
      { key: "B", text: "Báo (Newspaper)" },
      { key: "C", text: "Đề mục và tiêu đề (Heading and Title)" },
      { key: "D", text: "Sách (Book)" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot3-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Bạn thiết kế một trang web cho trường học để theo dõi sự tham gia của sinh viên vào các câu lạc bộ. Bạn tổ chức một buổi kiểm thử khả năng sử dụng để tìm hiểu xem sinh viên sử dụng trang web thành thạo đến đâu. Bạn nên thực hiện hai hành động nào để đảm bảo nhận được dữ liệu kiểm thử chất lượng? (Chọn 2)",
    options: [
      { key: "A", text: "Hướng dẫn sinh viên cách sử dụng trang web" },
      { key: "B", text: "Cho sinh viên biết lý do nhà trường yêu cầu bạn tạo trang web" },
      { key: "C", text: "Lắng nghe sinh viên và ghi lại bất kỳ câu hỏi nào của họ về cách sử dụng trang web" },
      { key: "D", text: "Theo dõi các sinh viên sử dụng trang web và lưu ý xem họ gặp vấn đề gì không" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Đối tượng nào sau đây chủ yếu sử dụng văn bản thay thế (Alternative Text)?",
    options: [
      { key: "A", text: "Người khiếm thính" },
      { key: "B", text: "Những người có trở ngại về lời nói" },
      { key: "C", text: "Những người không biết đọc" },
      { key: "D", text: "Người khiếm thị" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Sử dụng _____________ có thể giúp những người bị mù màu phân biệt giữa các thành phần biểu đồ khác nhau.",
    options: [
      { key: "A", text: "Bright Colors" },
      { key: "B", text: "Textures" },
      { key: "C", text: "Small Text" },
      { key: "D", text: "Numbers" }
    ],
    correctKeys: ["B"]
  }


];
