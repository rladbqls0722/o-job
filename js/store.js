// ===== O-Job State Store =====
const Store = {
  state: {
    // Auth
    isLoggedIn: false,
    user: null,
    mode: null, // 'seeker', 'employer', 'admin'
    isVerified: false,
    
    // Resume
    resume: null,
    hasResume: false,
    
    // Filters
    filters: {
      location: '',
      salary: '',
      hours: '',
      education: '',
      experience: '',
      industry: ''
    },
    
    // Notifications
    notifications: [],
    unreadCount: 3,
  },

  // Mock Data
  mockJobs: [
    {
      id: 1, premium: true, urgent: false,
      icon: '🏨', title_lo: 'ພະນັກງານຕ້ອນຮັບ', title_en: 'Receptionist', title_ko: '프론트 직원', title_zh: '前台接待',
      company: 'Landmark Mekong Hotel', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      salary: '3,000,000 - 4,000,000 KIP', hours: '08:00-17:00',
      education: 'edu_high', experience: '1',
      industry: 'ind_hotel', tags: ['skill_english', 'skill_service'],
      posted: '2h', applicants: 12,
      description_en: 'Looking for a friendly receptionist to welcome guests.',
      requirements_en: ['High school diploma', 'Basic English', 'Customer service experience'],
      benefits_en: ['Meals provided', 'Uniform', 'Staff discount'],
    },
    {
      id: 2, premium: false, urgent: true,
      icon: '🍽️', title_lo: 'ພໍ່ຄົວ', title_en: 'Chef', title_ko: '요리사', title_zh: '厨师',
      company: 'Kualao Restaurant', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      salary: '4,000,000 - 6,000,000 KIP', hours: '10:00-22:00',
      education: 'edu_vocational', experience: '2',
      industry: 'ind_restaurant', tags: ['skill_cooking'],
      posted: '5h', applicants: 8,
      description_en: 'Experienced chef needed for busy restaurant.',
      requirements_en: ['2+ years cooking experience', 'Food safety knowledge'],
      benefits_en: ['Meals provided', 'Tips sharing', 'Monthly bonus'],
    },
    {
      id: 3, premium: false, urgent: false,
      icon: '💼', title_lo: 'ພະນັກງານບັນຊີ', title_en: 'Accountant', title_ko: '회계사', title_zh: '会计',
      company: 'Lao-Korea Business Co.', location: 'ໄກສອນ',
      salary: '5,000,000 - 7,000,000 KIP', hours: '08:30-17:30',
      education: 'edu_bachelor', experience: '3',
      industry: 'ind_office', tags: ['skill_computer', 'skill_korean'],
      posted: '1d', applicants: 5,
      description_en: 'Accountant with Korean language skills preferred.',
      requirements_en: ['Bachelor in accounting', 'Korean language intermediate', 'Excel proficiency'],
      benefits_en: ['Performance bonus', 'Health insurance', '13th month salary'],
    },
    {
      id: 4, premium: true, urgent: false,
      icon: '🏗️', title_lo: 'ວິສະວະກອນ', title_en: 'Civil Engineer', title_ko: '토목 기사', title_zh: '土木工程师',
      company: 'BuildLao Construction', location: 'ຫຼວງພະບາງ',
      salary: '7,000,000 - 10,000,000 KIP', hours: '07:00-16:00',
      education: 'edu_bachelor', experience: '5',
      industry: 'ind_construction', tags: ['skill_computer', 'skill_driving'],
      posted: '3d', applicants: 3,
      description_en: 'Senior civil engineer for large-scale project.',
      requirements_en: ['Civil engineering degree', '5+ years experience', 'AutoCAD proficiency'],
      benefits_en: ['Housing allowance', 'Vehicle provided', 'Yearly bonus'],
    },
    {
      id: 5, premium: false, urgent: true,
      icon: '🛒', title_lo: 'ພະນັກງານຂາຍ', title_en: 'Sales Staff', title_ko: '판매 직원', title_zh: '销售员',
      company: 'Vientiane Center Mall', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      salary: '2,500,000 - 3,500,000 KIP', hours: '09:00-21:00',
      education: 'edu_secondary', experience: '0',
      industry: 'ind_retail', tags: ['skill_service'],
      posted: '6h', applicants: 20,
      description_en: 'Sales staff for major shopping center.',
      requirements_en: ['Secondary education', 'Good communication', 'Willing to work shifts'],
      benefits_en: ['Sales commission', 'Employee discount', 'Training provided'],
    },
    {
      id: 6, premium: false, urgent: false,
      icon: '💻', title_lo: 'ນັກພັດທະນາເວັບ', title_en: 'Web Developer', title_ko: '웹 개발자', title_zh: '网页开发',
      company: 'LaoTech Solutions', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      salary: '8,000,000 - 12,000,000 KIP', hours: '09:00-18:00',
      education: 'edu_bachelor', experience: '2',
      industry: 'ind_it', tags: ['skill_computer', 'skill_english'],
      posted: '1d', applicants: 7,
      description_en: 'Full-stack web developer for growing tech company.',
      requirements_en: ['CS/IT degree', 'JavaScript & React', 'English communication'],
      benefits_en: ['Remote work option', 'Learning budget', 'Health insurance'],
    },
  ],

  mockApplicants: [
    {
      id: 1, name: 'ສົມສີ ບຸນຍາ', nameEn: 'Somsy Bounya', avatar: '👩',
      education: 'edu_bachelor', experience: '2', skills: ['skill_english', 'skill_computer'],
      orangeScore: 4, hasWhatsapp: true, status: 'unread',
      phone: '+856 20 xxxx xxxx', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      memo: '', appliedTo: 1, appliedDate: '2h ago',
    },
    {
      id: 2, name: 'ບຸນມີ ສີສະຫວາດ', nameEn: 'Bounmy Sisavath', avatar: '👨',
      education: 'edu_high', experience: '1', skills: ['skill_service', 'skill_korean'],
      orangeScore: 5, hasWhatsapp: true, status: 'unread',
      phone: '+856 20 xxxx xxxx', location: 'ນະຄອນຫຼວງວຽງຈັນ',
      memo: '', appliedTo: 1, appliedDate: '4h ago',
    },
    {
      id: 3, name: 'ນ້ອຍ ພົມມະວົງ', nameEn: 'Noy Phommavong', avatar: '👩',
      education: 'edu_vocational', experience: '3', skills: ['skill_cooking'],
      orangeScore: 3, hasWhatsapp: false, status: 'reviewed',
      phone: '+856 20 xxxx xxxx', location: 'ໄກສອນ',
      memo: 'ປະສົບການດີ', appliedTo: 2, appliedDate: '1d ago',
    },
    {
      id: 4, name: 'ແກ້ວ ຈັນທະວົງ', nameEn: 'Kaew Chanthavong', avatar: '👨',
      education: 'edu_bachelor', experience: '5', skills: ['skill_computer', 'skill_english', 'skill_driving'],
      orangeScore: 5, hasWhatsapp: true, status: 'interview',
      phone: '+856 20 xxxx xxxx', location: 'ຫຼວງພະບາງ',
      memo: '매우 우수한 인재', appliedTo: 4, appliedDate: '2d ago',
    },
  ],

  mockNotifications: [
    { id: 1, type: 'applicant', icon: '📨', title: 'notif_new_applicant', body: 'ສົມສີ ບຸນຍາ → Receptionist', time: '2h', unread: true },
    { id: 2, type: 'applicant', icon: '📨', title: 'notif_new_applicant', body: 'ບຸນມີ ສີສະຫວາດ → Receptionist', time: '4h', unread: true },
    { id: 3, type: 'interview', icon: '📅', title: 'notif_interview_req', body: 'ແກ້ວ ຈັນທະວົງ - 15 Mar, 10:00', time: '1d', unread: false },
  ],

  mockInterviews: [
    { id: 1, applicantName: 'ແກ້ວ ຈັນທະວົງ', position: 'Civil Engineer', day: '15', month: 'MAR', time: '10:00 AM', status: 'confirmed' },
    { id: 2, applicantName: 'ສົມສີ ບຸນຍາ', position: 'Receptionist', day: '16', month: 'MAR', time: '14:00 PM', status: 'pending' },
  ],

  // Methods
  login(userType) {
    this.state.isLoggedIn = true;
    this.state.user = {
      name: userType === 'admin' ? 'Admin' : 'ທ່ານ User',
      avatar: '👤',
      type: userType,
    };
    this.state.mode = userType;
    if (userType === 'employer') {
      this.state.isVerified = true;
    }
    this.save();
  },

  logout() {
    this.state.isLoggedIn = false;
    this.state.user = null;
    this.state.mode = null;
    this.save();
  },

  setMode(mode) {
    this.state.mode = mode;
    this.save();
  },

  saveResume(data) {
    this.state.resume = data;
    this.state.hasResume = true;
    this.save();
  },

  save() {
    try {
      localStorage.setItem('ojob_state', JSON.stringify(this.state));
    } catch(e) {}
  },

  load() {
    try {
      const saved = localStorage.getItem('ojob_state');
      if (saved) {
        Object.assign(this.state, JSON.parse(saved));
      }
    } catch(e) {}
  },

  getJobTitle(job) {
    const lang = i18n.currentLang;
    if (lang === 'lo') return job.title_lo;
    if (lang === 'ko') return job.title_ko;
    if (lang === 'zh') return job.title_zh;
    return job.title_en;
  }
};

Store.load();
