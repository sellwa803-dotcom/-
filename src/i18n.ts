export type AppLanguage = 'en' | 'bn';

export interface Translations {
  // Nav
  navHome: string;
  navTeam: string;
  navWallet: string;
  navMine: string;

  // Greetings
  goodMorning: string;
  goodAfternoon: string;
  goodEvening: string;

  // Auth
  tagline: string;
  loginTab: string;
  registerTab: string;
  createAccountPlaceholder: string;
  passwordLabel: string;
  enterPasswordPlaceholder: string;
  confirmPasswordLabel: string;
  confirmPasswordPlaceholder: string;
  loginBtn: string;
  signupBtn: string;
  continueAs: string;

  // Home
  todaysEarnings: string;
  accountBalance: string;
  withdrawal: string;
  share: string;
  rating: string;
  fastArrival: string;
  safeReliable: string;
  manipesaTask: string;
  getStarted: string;
  noActiveTasks: string;
  recentRewards: string;
  viewWallet: string;

  // Team
  referralBonusEarned: string;
  maxPerFriend: string;
  rewardMilestones: string;
  lifetime: string;
  friendSendReward: string;
  friendSendDesc: string;
  friendWithdrawReward: string;
  friendWithdrawDesc: string;
  lifetimeShare: string;
  lifetimeShareDesc: string;
  maxEarnPerFriend: string;
  inviteEarnTitle: string;
  shareToFriends: string;
  team: string;
  more: string;

  // Wallet
  myWallet: string;
  todaysIncome: string;
  withdrawAccount: string;
  transactionRecords: string;
  recentData: string;
  noTransactions: string;
  pending: string;
  rejectedRefunded: string;

  // Mine
  currentIncome: string;
  setupLogin: string;
  myCard: string;
  invitationCode: string;
  helpSupport: string;
  languageLabel: string;
  logOut: string;

  // TaskAuth
  autoPilotTitle: string;
  estDaily: string;
  autoSend: string;
  aiMatched: string;
  completionEarnings: string;
  creditedImmediately: string;
  videoTutorial: string;
  imageTextTutorial: string;
  enterWhatsappNumber: string;
  enterWhatsappSub: string;
  whatsappPlaceholder: string;
  startTask: string;
  submitCode: string;
  waitingAdminRequest: string;
  changeNumber: string;
  enterVerificationCode: string;
  codeSubmitted: string;
  taskApproved: string;
  requestRejected: string;
  tryAgain: string;
  backHome: string;
  newNumber: string;

  // Modals
  availableBalance: string;
  withdrawalAmount: string;
  receiveAccount: string;
  confirmWithdrawal: string;
  dailyLimitReached: string;
  minLabel: string;
  dailyLimitLabel: string;
  usedLabel: string;
  dailyLimitAlert: string;
  messageAdminTitle: string;
  messageAdminSub: string;
  messagePlaceholder: string;
  saveChanges: string;
  close: string;
}

const EN: Translations = {
  navHome: 'Home',
  navTeam: 'Team',
  navWallet: 'Wallet',
  navMine: 'Mine',

  goodMorning: 'Good Morning',
  goodAfternoon: 'Good Afternoon',
  goodEvening: 'Good Evening',

  tagline: 'Post tasks · Earn easily · Invite rewards',
  loginTab: 'Login',
  registerTab: 'Register',
  createAccountPlaceholder: 'Create Account',
  passwordLabel: 'Password',
  enterPasswordPlaceholder: 'Enter your password',
  confirmPasswordLabel: 'Confirm Password',
  confirmPasswordPlaceholder: 'Confirm your password',
  loginBtn: 'Log in',
  signupBtn: 'Sign up',
  continueAs: 'Continue as',

  todaysEarnings: "Today's Earnings",
  accountBalance: 'Account Balance',
  withdrawal: 'Withdrawal',
  share: 'Share',
  rating: 'Rating 4.8',
  fastArrival: 'Fast Arrival',
  safeReliable: 'Safe & Reliable',
  manipesaTask: 'ManiPesa Task',
  getStarted: 'Get Started',
  noActiveTasks: 'No active tasks right now. Check back soon.',
  recentRewards: 'Recent Rewards',
  viewWallet: 'View Wallet',

  referralBonusEarned: 'Referral Bonus Earned',
  maxPerFriend: 'Max per friend',
  rewardMilestones: 'Reward Milestones',
  lifetime: 'Lifetime',
  friendSendReward: 'Friend Send Reward',
  friendSendDesc: 'Friend successfully sends a link message',
  friendWithdrawReward: 'Friend Withdrawal Reward',
  friendWithdrawDesc: "Friend's first withdrawal completed",
  lifetimeShare: 'Lifetime Share',
  lifetimeShareDesc: 'of all subsequent earnings from friends, credited continuously',
  maxEarnPerFriend: 'Max earn per friend',
  inviteEarnTitle: 'Invite friends and earn money',
  shareToFriends: 'Share to my friends',
  team: 'Team',
  more: 'More',

  myWallet: 'My Wallet',
  todaysIncome: "Today's Income",
  withdrawAccount: 'Withdraw account',
  transactionRecords: 'Transaction Records',
  recentData: 'Recent Data',
  noTransactions: 'No transactions yet.',
  pending: 'Pending',
  rejectedRefunded: 'Rejected (Refunded)',

  currentIncome: 'Current income',
  setupLogin: 'Set up login',
  myCard: 'My Card',
  invitationCode: 'Invitation code',
  helpSupport: 'Help & Support Center',
  languageLabel: 'Language',
  logOut: 'Log Out',

  autoPilotTitle: 'Auto-pilot after auth',
  estDaily: 'Est. daily / per account',
  autoSend: 'Auto Send',
  aiMatched: 'AI matched',
  completionEarnings: 'Completion & Earnings',
  creditedImmediately: 'Credited Immediately',
  videoTutorial: 'Video Tutorial',
  imageTextTutorial: 'Image & Text Tutorial',
  enterWhatsappNumber: 'Enter your WhatsApp number',
  enterWhatsappSub: 'Enter any Bangladeshi number to request your task authorization code from Admin.',
  whatsappPlaceholder: 'Enter your whatsapp num...',
  startTask: 'Start task',
  submitCode: 'Submit Code',
  waitingAdminRequest: 'Waiting for Admin Code Request',
  changeNumber: 'Change Number',
  enterVerificationCode: 'Enter Verification Code',
  codeSubmitted: 'Code Submitted',
  taskApproved: 'Task Approved!',
  requestRejected: 'Request Rejected',
  tryAgain: 'Try Again',
  backHome: 'Back Home',
  newNumber: 'New Number',

  availableBalance: 'Available Balance',
  withdrawalAmount: 'Withdrawal Amount (BDT)',
  receiveAccount: 'Receive Account',
  confirmWithdrawal: 'Confirm Withdrawal',
  dailyLimitReached: 'Daily Limit Reached',
  minLabel: 'Min',
  dailyLimitLabel: 'Daily limit',
  usedLabel: 'used',
  dailyLimitAlert: 'Daily withdrawal limit reached. Please try again tomorrow.',
  messageAdminTitle: 'Message Admin · Support',
  messageAdminSub: 'Everything you write here goes straight to the Admin inbox.',
  messagePlaceholder: 'Write your message to Admin...',
  saveChanges: 'Save Changes',
  close: 'Close',
};

const BN: Translations = {
  navHome: 'হোম',
  navTeam: 'টিম',
  navWallet: 'ওয়ালেট',
  navMine: 'প্রোফাইল',

  goodMorning: 'সুপ্রভাত',
  goodAfternoon: 'শুভ অপরাহ্ণ',
  goodEvening: 'শুভ সন্ধ্যা',

  tagline: 'টাস্ক দিন · সহজে আয় করুন · রেফারেল বোনাস',
  loginTab: 'লগইন',
  registerTab: 'রেজিস্টার',
  createAccountPlaceholder: 'অ্যাকাউন্ট নাম বা ফোন',
  passwordLabel: 'পাসওয়ার্ড',
  enterPasswordPlaceholder: 'আপনার পাসওয়ার্ড লিখুন',
  confirmPasswordLabel: 'পাসওয়ার্ড নিশ্চিত করুন',
  confirmPasswordPlaceholder: 'আবার পাসওয়ার্ড লিখুন',
  loginBtn: 'লগ ইন',
  signupBtn: 'সাইন আপ',
  continueAs: 'চালিয়ে যান',

  todaysEarnings: 'আজকের আয়',
  accountBalance: 'অ্যাকাউন্ট ব্যালেন্স',
  withdrawal: 'উইথড্র',
  share: 'শেয়ার',
  rating: 'রেটিং ৪.৮',
  fastArrival: 'দ্রুত পেমেন্ট',
  safeReliable: 'নিরাপদ ও বিশ্বস্ত',
  manipesaTask: 'ManiPesa Task',
  getStarted: 'শুরু করুন',
  noActiveTasks: 'এই মুহূর্তে কোনো চালু টাস্ক নেই। পরে আবার চেষ্টা করুন।',
  recentRewards: 'সাম্প্রতিক আয়',
  viewWallet: 'ওয়ালেট দেখুন',

  referralBonusEarned: 'মোট রেফারেল আয়',
  maxPerFriend: 'প্রতি বন্ধুতে সর্বোচ্চ',
  rewardMilestones: 'রিওয়ার্ড মাইলস্টোন',
  lifetime: 'লাইফটাইম',
  friendSendReward: 'বন্ধু মেসেজ পাঠালে বোনাস',
  friendSendDesc: 'বন্ধু সফলভাবে লিংক মেসেজ পাঠালে',
  friendWithdrawReward: 'বন্ধুর উইথড্রয়াল বোনাস',
  friendWithdrawDesc: 'বন্ধুর প্রথম উইথড্র সম্পন্ন হলে',
  lifetimeShare: 'লাইফটাইম শেয়ার',
  lifetimeShareDesc: 'বন্ধুর পরবর্তী সব আয়ের কমিশন নিয়মিত যুক্ত হবে',
  maxEarnPerFriend: 'প্রতি বন্ধুতে সর্বোচ্চ আয়',
  inviteEarnTitle: 'বন্ধুদের ইনভাইট করে আয় করুন',
  shareToFriends: 'বন্ধুদের কাছে শেয়ার করুন',
  team: 'টিম',
  more: 'আরও',

  myWallet: 'আমার ওয়ালেট',
  todaysIncome: 'আজকের আয়',
  withdrawAccount: 'উইথড্র অ্যাকাউন্ট',
  transactionRecords: 'লেনদেনের তালিকা',
  recentData: 'সাম্প্রতিক লেনদেন',
  noTransactions: 'এখনো কোনো লেনদেন নেই।',
  pending: 'পেন্ডিং',
  rejectedRefunded: 'বাতিল (রিফান্ড হয়েছে)',

  currentIncome: 'বর্তমান আয়',
  setupLogin: 'লগইন সেটআপ',
  myCard: 'আমার কার্ড',
  invitationCode: 'ইনভাইটেশন কোড',
  helpSupport: 'হেল্প ও সাপোর্ট সেন্টার',
  languageLabel: 'ভাষা (Language)',
  logOut: 'লগ আউট',

  autoPilotTitle: 'অনুমোদনের পর অটো-পাইলট',
  estDaily: 'সম্ভাব্য দৈনিক / প্রতি অ্যাকাউন্ট',
  autoSend: 'অটো সেন্ড',
  aiMatched: 'AI ম্যাচড',
  completionEarnings: 'কাজ ও আয়',
  creditedImmediately: 'সাথে সাথে ব্যালেন্সে যোগ',
  videoTutorial: 'ভিডিও টিউটোরিয়াল',
  imageTextTutorial: 'ছবি ও লেখা টিউটোরিয়াল',
  enterWhatsappNumber: 'আপনার WhatsApp নাম্বার লিখুন',
  enterWhatsappSub: 'অ্যাডমিন থেকে টাস্ক কোড পেতে যেকোনো বাংলাদেশী নাম্বার লিখুন।',
  whatsappPlaceholder: 'বাংলাদেশী নাম্বার লিখুন...',
  startTask: 'টাস্ক শুরু করুন',
  submitCode: 'কোড সাবমিট করুন',
  waitingAdminRequest: 'অ্যাডমিনের কোড অনুরোধের অপেক্ষা',
  changeNumber: 'নাম্বার পরিবর্তন',
  enterVerificationCode: 'ভেরিফিকেশন কোড দিন',
  codeSubmitted: 'কোড জমা হয়েছে',
  taskApproved: 'টাস্ক অনুমোদিত!',
  requestRejected: 'অনুরোধ বাতিল হয়েছে',
  tryAgain: 'আবার চেষ্টা করুন',
  backHome: 'হোমে ফিরুন',
  newNumber: 'নতুন নাম্বার',

  availableBalance: 'ব্যবহারযোগ্য ব্যালেন্স',
  withdrawalAmount: 'উইথড্র পরিমাণ (BDT)',
  receiveAccount: 'রিসিভ অ্যাকাউন্ট',
  confirmWithdrawal: 'উইথড্র নিশ্চিত করুন',
  dailyLimitReached: 'দৈনিক সীমা শেষ',
  minLabel: 'মিনিমাম',
  dailyLimitLabel: 'দৈনিক সীমা',
  usedLabel: 'ব্যবহৃত',
  dailyLimitAlert: 'আজকের উইথড্রয়াল সীমা শেষ হয়ে গেছে। আগামীকাল আবার চেষ্টা করুন।',
  messageAdminTitle: 'অ্যাডমিনকে মেসেজ · সাপোর্ট',
  messageAdminSub: 'আপনার লেখা যেকোনো মেসেজ সরাসরি অ্যাডমিন প্যানেলের ইনবক্সে চলে যাবে।',
  messagePlaceholder: 'অ্যাডমিনকে মেসেজ লিখুন...',
  saveChanges: 'সেভ করুন',
  close: 'বন্ধ করুন',
};

export function getTranslations(lang: AppLanguage): Translations {
  return lang === 'bn' ? BN : EN;
}

export function getLocalizedGreeting(lang: AppLanguage): string {
  const hour = new Date().getHours();
  const t = getTranslations(lang);
  if (hour < 12) return t.goodMorning;
  if (hour < 17) return t.goodAfternoon;
  return t.goodEvening;
}
