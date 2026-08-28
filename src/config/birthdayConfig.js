/**
 * =========================================================================
 * 🎂 BIRTHDAY SURPRISE MASTER CONFIGURATION
 * =========================================================================
 * 
 * Edit anything in this file to personalize the birthday website!
 * You can also change photos by placing your images in:
 *    /public/assets/photos/
 * 
 * And gift images in:
 *    /public/assets/gifts/
 */

export const birthdayConfig = {
  // 🎈 Basic Information
  recipientName: "Gawar",
  birthdayDate: "Happy 25th Birthday!",
  pin: "1234", // 4-digit PIN for Screen 1 unlock

  // 🎵 Audio Settings
  music: {
    enabled: true,
    audioSrc: "/assets/music/birthday.mp3",
    autoPlayPrompt: "Tap anywhere or click music icon to play song 🎶",
  },

  // 🖼️ Memory Photos (Screens 3, 4, 7)
  photos: [
    {
      id: 1,
      url: "/assets/photos/mem1.jpg",
      caption: "Garden vibes & peace signs ✌️🌸",
      date: "Sweet Moments 💖",
      note: "Always looking cute while you do your classic pose!"
    },
    {
      id: 2,
      url: "/assets/photos/mem2.jpg",
      caption: "Waterfall chilling & pure peace 🌊✨",
      date: "Adventure Days ⛰️",
      note: "Wasting petrol to reach the best scenic spots!"
    },
    {
      id: 3,
      url: "/assets/photos/mem3.jpg",
      caption: "Laughing at your nonsense as always 😂❤️",
      date: "Unfiltered Us 🫶🏻",
      note: "The candid moments where you're being your goofy self."
    },
    {
      id: 4,
      url: "/assets/photos/mem4.jpg",
      caption: "The whole gang together 📸🎉",
      date: "Squad Goals 🌟",
      note: "Unforgettable times and endless mirror selfies!"
    },
    {
      id: 5,
      url: "/assets/photos/mem5.png",
      caption: "Pout & thumbs up signature duo 👍😘",
      date: "Chaos & Comfort 🍕",
      note: "Best partner in crime for all random food plans!"
    }
  ],

  // 💌 Screen Messages
  messages: {
    // Screen 1: Unlock Screen
    unlockTitle: "unlock",
    unlockSubtitle: "Enter the secret PIN to reveal your surprise ✨",
    unlockHint: "Hint: Try 1234 💖",
    unlockPhoto: "/assets/photos/photo1.png",

    // Screen 2: Surprise Question
    surpriseHeading: "Hey birthday superstar! 🌸",
    surpriseMessage: "I have little surprise for you.\nWanna see it?",
    yesButtonText: "YES, Show me! 💖",
    noButtonText: "No thanks 🙈",

    // Screen 3: Birthday Celebration
    birthdayTitle: "HAPPY BIRTHDAY",
    birthdaySubtitle: "Wishing you the most magical and joyful day ever! 🎂🎈",
    celebrationPhoto: "/assets/photos/gawar_bike.jpg",
    celebrationButtonText: "Open Memories & Surprises ✨",

    // Screen 4: Memory Gallery
    galleryTitle: "Our Sweet Memories",
    gallerySubtitle: "Swipe through some of our favorite moments 📸",
    galleryNextButton: "Continue to Gifts 🎁",

    // Screen 5 & 6: Gift Selection
    giftSelectionTitle: "select any gift",
    giftSelectionSubtitle: "Tap a gift box to reveal a special surprise prepared just for you! 🎀",

    // Screen 7: Final Emotional Message
    finalHeading: "Happy 25th Birthday, Gawar! 🥳❤️",
    finalLetter: [
      "Dear Gawar,",
      "HAPPY 25th BIRTHDAY, old man! 🥳😂\n25 already?? Honestly, I’m concerned because you’re growing older but your brain is still buffering. 🤡",
      "You are genuinely one of the most delulu, gawar, chipku and unnecessarily available people I know. You somehow manage to misunderstand the simplest things, spend half your petrol just roaming around here and there, and still think every random plan with me is a good idea. 😂",
      "But jokes apart, I’m actually really lucky to have you. ❤️ You’ve always been there for me—whether I need help, someone to roam around with, someone to eat with, or simply someone who will waste an unreasonable amount of petrol with me for absolutely no reason. 😭",
      "I love all our random rides, stupid conversations, food plans, unnecessary roaming and all the nonsense we do together. And I genuinely appreciate how you always think about me before yourself. That’s something I’ll never take for granted.",
      "Although sometimes you become wayyy too chipku, and at those times I strongly believe you should remember that personal space is a real concept. Please learn it before 26. 😂",
      "But honestly, beneath all your gawarpan and delulu behaviour, you have a really good heart. So don’t ever change that part of you.",
      "Here’s to 25—may you become wiser, less delulu, slightly less chipku, and PLEASE finally start understanding things without needing a full PowerPoint presentation from me. 😭😂",
      "Happy Birthday, Gawar! ❤️\nStay annoying. Stay stupid. Stay you.",
      "And yes… I’m lucky to have you, idiot. 🫶🏻",
      "— Your favourite person to waste petrol with 😂❤️"
    ],
    finalPhoto: "/assets/photos/photo1.png",
    replayButtonText: "Replay Surprise 🔄"
  },

  // 🎁 Gift Cards Data (Screen 5 & 6)
  gifts: [
    {
      id: 1,
      title: "GIFT_1: Sweet Wish 💌",
      boxColor: "from-pink-300 to-rose-300",
      accentColor: "#F472B6",
      image: "/assets/gifts/gift1.svg",
      message: "GIFT_MESSAGE_1: May all your biggest dreams and secret wishes come true this year! You deserve the world and more! 🌟🎂",
      specialPhoto: "/assets/photos/photo1.png",
      surpriseTag: "Endless Happiness & Warmth"
    },
    {
      id: 2,
      title: "GIFT_2: Special Voucher 🎟️",
      boxColor: "from-purple-300 to-indigo-300",
      accentColor: "#A855F7",
      image: "/assets/gifts/gift2.svg",
      message: "GIFT_MESSAGE_2: Redeemable for 1x Unlimited Treat & Hangout Day of your choice! Anywhere, anytime! 🍦🍕✨",
      specialPhoto: "/assets/photos/photo2.png",
      surpriseTag: "VIP Birthday Pass"
    },
    {
      id: 3,
      title: "GIFT_3: Mystery Box ✨",
      boxColor: "from-amber-200 to-yellow-300",
      accentColor: "#F59E0B",
      image: "/assets/gifts/gift3.svg",
      message: "GIFT_MESSAGE_3: A promise of endless support, fun laughs, and warm hugs whenever you need them! 🧸💖",
      specialPhoto: "/assets/photos/photo3.png",
      surpriseTag: "Lifetime Friendship & Love"
    }
  ]
};

export default birthdayConfig;
