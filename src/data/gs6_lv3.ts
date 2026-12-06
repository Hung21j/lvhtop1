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
  }
]