// src/services/mockStore.js
// Handles localStorage persistence and provides initial mock data for College & Generic templates

export const DEFAULT_COLLEGE_DATA = {
  template: 'college',
  orgName: 'MVGR College of Engineering',
  users: [
    { name: 'Sri. P. S. Sitharama Raju', email: 'director@mvgrce.edu.in', role: 'Director', department: 'CSE', since: '2007', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
    { name: 'Dr B. Aruna Kumari', email: 'hod.cs@mvgrce.edu.in', role: 'HOD', department: 'Computer Science', since: '2010', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Dr. G. Srinivasa Reddy', email: 'hod.physics@mvgrce.edu.in', role: 'HOD', department: 'Physics', since: '2012', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Dr. Atchuta Rao Sadu', email: 'hod.math@mvgrce.edu.in', role: 'HOD', department: 'Mathematics', since: '2011', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Prof. S. Mohan Kumar', email: 'finance@mvgrce.edu.in', role: 'Finance Head', department: 'Administration', since: '2009', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' },
    { name: 'Associate Prof. Dr. G. Satya Narayana Reddy', email: 'faculty.cs.ds@mvgrce.edu.in', role: 'Faculty', department: 'Computer Science', since: '2014', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' },
    { name: 'Prof. Dr.K. Sobha Rani', email: 'faculty.cs.web@mvgrce.edu.in', role: 'Faculty', department: 'Computer Science', since: '2013', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120' },
    { name: 'Associate Prof. Dr. B.B.V.S. Vara Prasad', email: 'faculty.physics.quantum@mvgrce.edu.in', role: 'Faculty', department: 'Physics', since: '2015', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120' },
    { name: 'Associate Prof. Dr. P. Sateesh', email: 'faculty.physics.mechanics@mvgrce.edu.in', role: 'Faculty', department: 'Physics', since: '2016', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=120' },
    { name: 'Assistant Prof. Dr. SriKavya Kolli', email: 'faculty.math.calculus@mvgrce.edu.in', role: 'Faculty', department: 'Mathematics', since: '2018', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Assistant Prof. Dr. T. Vidya Sagar', email: 'faculty.math.linear@mvgrce.edu.in', role: 'Faculty', department: 'Mathematics', since: '2017', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120' }
  ],
  departments: [
    { id: 'cs', name: 'Computer Science', budget: 2500000, spent: 2100000, facultyCount: 8, studentCount: 450, status: 'High' },
    { id: 'physics', name: 'Physics', budget: 1800000, spent: 1500000, facultyCount: 6, studentCount: 280, status: 'Moderate' },
    { id: 'math', name: 'Mathematics', budget: 1200000, spent: 950000, facultyCount: 5, studentCount: 350, status: 'High' }
  ],
  tasks: [
    { id: 'task-1', title: 'Grade Midterm Exams (CS 201)', points: 50, priority: 'HIGH', deadline: '2026-07-25', status: 'IN_PROGRESS', progress: 55, created: '5 days ago', assignedBy: 'Dr B. Aruna Kumari', assignedTo: 'faculty.cs.ds@mvgrce.edu.in', description: 'Grade 120 student midterm exams and upload records.' },
    { id: 'task-2', title: 'Design ML Course Module', points: 150, priority: 'MEDIUM', deadline: '2026-08-10', status: 'PENDING', progress: 0, created: '2 days ago', assignedBy: 'Dr B. Aruna Kumari', assignedTo: 'faculty.cs.web@mvgrce.edu.in', description: 'Design ML module for CS 301 course including syllabus and laboratory guidelines.' },
    { id: 'task-3', title: 'Weekly Mentoring - 10 Hours', points: 80, priority: 'LOW', deadline: '2026-07-30', status: 'COMPLETED', progress: 100, created: '10 days ago', completed: '2026-07-08', assignedBy: 'Dr B. Aruna Kumari', assignedTo: 'faculty.cs.ds@mvgrce.edu.in', description: 'Weekly mentoring sessions for designated undergraduate mentees.' },
    { id: 'task-4', title: 'Review 5 Student Research Papers', points: 120, priority: 'MEDIUM', deadline: '2026-08-05', status: 'IN_PROGRESS', progress: 30, created: '4 days ago', assignedBy: 'Dr B. Aruna Kumari', assignedTo: 'faculty.cs.web@mvgrce.edu.in', description: 'Review pre-prints submitted by final year project groups.' },
    { id: 'task-5', title: 'Design Mechanics Lab Module', points: 150, priority: 'MEDIUM', deadline: '2026-08-02', status: 'PENDING', progress: 0, created: '3 days ago', assignedBy: 'Dr. G. Srinivasa Reddy', assignedTo: 'faculty.physics.quantum@mvgrce.edu.in', description: 'Design mechanics experimental setup rules and print user guides.' }
  ],
  approvals: [
    { id: 'app-1', from: 'Associate Prof. Dr. G. Satya Narayana Reddy', fromEmail: 'faculty.cs.ds@mvgrce.edu.in', task: 'Grade Midterm Exams (CS 201)', status: 'PENDING', submitted: '2026-07-09 14:30', points: 50, notes: 'Submitted 100 grades. Average score: 78%', attachedFile: 'grades_cs201.csv' },
    { id: 'app-2', from: 'Associate Prof. Dr. B.B.V.S. Vara Prasad', fromEmail: 'faculty.physics.quantum@mvgrce.edu.in', task: 'Design Mechanics Lab Module', status: 'PENDING', submitted: '2026-07-09 09:15', points: 150, notes: 'New lab experiment design and instructions completed.', attachedFile: 'mechanics_lab_v1.pdf' },
    { id: 'app-3', from: 'Associate Prof. Dr. P. Sateesh', fromEmail: 'faculty.physics.mechanics@mvgrce.edu.in', task: 'Research Time - 20 hours', status: 'APPROVED', submitted: '2026-07-08', approvedBy: 'Dr. G. Srinivasa Reddy', approvedTime: '2026-07-09', points: 120, notes: 'Research publications submitted to IEEE.', attachedFile: 'ieee_draft.pdf' }
  ],
  financials: {
    totalBudget: 5500000,
    totalSpent: 4550000,
    remaining: 950000,
    monthlyExpenses: [
      { month: 'Aug', staff: 500000, equipment: 240000, other: 60000 },
      { month: 'Sep', staff: 500000, equipment: 210000, other: 65000 },
      { month: 'Oct', staff: 500000, equipment: 220000, other: 75000 },
      { month: 'Nov', staff: 500000, equipment: 150000, other: 60000 },
      { month: 'Dec', staff: 500000, equipment: 250000, other: 70000 },
      { month: 'Jan', staff: 500000, equipment: 200000, other: 85000 }
    ],
    payrollSummary: {
      totalStaff: 45,
      avgSalary: 85000,
      monthlyFixed: 500000,
      growthYoY: '5%'
    },
    transactions: [
      { date: '2026-07-09', category: 'Equipment', department: 'Computer Science', amount: 45000, status: 'Approved' },
      { date: '2026-07-08', category: 'Staff Salary', department: 'All Departments', amount: 500000, status: 'Processed' },
      { date: '2026-07-05', category: 'Equipment', department: 'Physics', amount: 30000, status: 'Pending' },
      { date: '2026-07-02', category: 'Other', department: 'Mathematics', amount: 5000, status: 'Approved' }
    ]
  },
  orgChart: [
    { id: 'node-1', name: 'Sri. P. S. Sitharama Raju', role: 'Director', email: 'director@mvgrce.edu.in', parentId: null, department: 'CSE', since: '2007' },
    { id: 'node-2', name: 'Dr B. Aruna Kumari', role: 'HOD', email: 'hod.cs@mvgrce.edu.in', parentId: 'node-1', department: 'Computer Science', since: '2010' },
    { id: 'node-3', name: 'Dr. G. Srinivasa Reddy', role: 'HOD', email: 'hod.physics@mvgrce.edu.in', parentId: 'node-1', department: 'Physics', since: '2012' },
    { id: 'node-4', name: 'Dr. Atchuta Rao Sadu', role: 'HOD', email: 'hod.math@mvgrce.edu.in', parentId: 'node-1', department: 'Mathematics', since: '2011' },
    { id: 'node-5', name: 'Prof. S. Mohan Kumar', role: 'Finance Head', email: 'finance@mvgrce.edu.in', parentId: 'node-1', department: 'Administration', since: '2009' },
    { id: 'node-6', name: 'Associate Prof. Dr. G. Satya Narayana Reddy', role: 'Faculty', email: 'faculty.cs.ds@mvgrce.edu.in', parentId: 'node-2', department: 'Computer Science', since: '2014' },
    { id: 'node-7', name: 'Prof. Dr.K. Sobha Rani', role: 'Faculty', email: 'faculty.cs.web@mvgrce.edu.in', parentId: 'node-2', department: 'Computer Science', since: '2013' },
    { id: 'node-8', name: 'Associate Prof. Dr. B.B.V.S. Vara Prasad', role: 'Faculty', email: 'faculty.physics.quantum@mvgrce.edu.in', parentId: 'node-3', department: 'Physics', since: '2015' },
    { id: 'node-9', name: 'Associate Prof. Dr. P. Sateesh', role: 'Faculty', email: 'faculty.physics.mechanics@mvgrce.edu.in', parentId: 'node-3', department: 'Physics', since: '2016' },
    { id: 'node-10', name: 'Assistant Prof. Dr. SriKavya Kolli', role: 'Faculty', email: 'faculty.math.calculus@mvgrce.edu.in', parentId: 'node-4', department: 'Mathematics', since: '2018' },
    { id: 'node-11', name: 'Assistant Prof. Dr. T. Vidya Sagar', role: 'Faculty', email: 'faculty.math.linear@mvgrce.edu.in', parentId: 'node-4', department: 'Mathematics', since: '2017' }
  ]
};

export const DEFAULT_GENERIC_DATA = {
  template: 'generic',
  orgName: 'TechStart Inc',
  users: [
    { name: 'Sarah Mitchell', email: 'ceo@techstart.com', role: 'Executive', department: 'Executive', since: '2020', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120' },
    { name: 'Alex Rodriguez', email: 'alex.r@techstart.com', role: 'Team Lead', department: 'Engineering Team', since: '2021', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
    { name: 'Jordan Chen', email: 'jordan.c@techstart.com', role: 'Team Lead', department: 'Product Team', since: '2021', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Casey Lee', email: 'casey.l@techstart.com', role: 'Team Lead', department: 'Design Team', since: '2022', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Michael Brown', email: 'michael.b@techstart.com', role: 'Finance Head', department: 'Finance Dept', since: '2020', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' },
    { name: 'Maya Patel', email: 'maya.p@techstart.com', role: 'Faculty', department: 'Engineering Team', since: '2022', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Arjun Nair', email: 'arjun.n@techstart.com', role: 'Faculty', department: 'Engineering Team', since: '2022', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120' },
    { name: 'Priya Rao', email: 'priya.r@techstart.com', role: 'Faculty', department: 'Design Team', since: '2023', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Rahul Sharma', email: 'rahul.s@techstart.com', role: 'Faculty', department: 'Design Team', since: '2023', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120' },
    { name: 'Divya Sen', email: 'divya.s@techstart.com', role: 'Faculty', department: 'Product Team', since: '2022', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' },
    { name: 'Vikram Joshi', email: 'vikram.j@techstart.com', role: 'Faculty', department: 'Product Team', since: '2023', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=120' }
  ],
  departments: [
    { id: 'eng', name: 'Engineering Team', budget: 2500000, spent: 2100000, facultyCount: 8, studentCount: 450, status: 'High' },
    { id: 'prod', name: 'Product Team', budget: 1800000, spent: 1500000, facultyCount: 6, studentCount: 280, status: 'Moderate' },
    { id: 'design', name: 'Design Team', budget: 1200000, spent: 950000, facultyCount: 5, studentCount: 350, status: 'High' }
  ],
  tasks: [
    { id: 'task-1', title: 'Fix authentication timeout bug', points: 30, priority: 'HIGH', deadline: '2026-07-24', status: 'IN_PROGRESS', progress: 70, created: '5 days ago', assignedBy: 'Alex Rodriguez', assignedTo: 'maya.p@techstart.com', description: 'Resolve the bug causing login tokens to expire immediately under slow networks.' },
    { id: 'task-2', title: 'Implement dark mode for dashboard', points: 80, priority: 'MEDIUM', deadline: '2026-08-05', status: 'PENDING', progress: 0, created: '2 days ago', assignedBy: 'Casey Lee', assignedTo: 'priya.r@techstart.com', description: 'Add CSS-based theme switches and save preferences in cache.' },
    { id: 'task-3', title: 'Review and approve payment integration PR', points: 40, priority: 'HIGH', deadline: '2026-07-22', status: 'PENDING', progress: 0, created: '3 days ago', assignedBy: 'Alex Rodriguez', assignedTo: 'arjun.n@techstart.com', description: 'Review the Stripe integration pull request for compliance and edge cases.' },
    { id: 'task-4', title: 'Write API documentation (20 endpoints)', points: 60, priority: 'LOW', deadline: '2026-08-15', status: 'COMPLETED', progress: 100, created: '10 days ago', completed: '2026-07-08', assignedBy: 'Jordan Chen', assignedTo: 'divya.s@techstart.com', description: 'Draft Swagger UI documents for public API v2 endpoints.' }
  ],
  approvals: [
    { id: 'app-1', from: 'Maya Patel', fromEmail: 'maya.p@techstart.com', task: 'Fix authentication timeout bug', status: 'PENDING', submitted: '2026-07-09 14:30', points: 30, notes: 'Code merged to main, tested locally under 3G emulation.', attachedFile: 'auth_fix_patch.txt' },
    { id: 'app-2', from: 'Priya Rao', fromEmail: 'priya.r@techstart.com', task: 'Implement dark mode for dashboard', status: 'PENDING', submitted: '2026-07-09 09:15', points: 80, notes: 'Tailwind configuration modifications completed.', attachedFile: 'darkmode_screens.png' },
    { id: 'app-3', from: 'Arjun Nair', fromEmail: 'arjun.n@techstart.com', task: 'Review and approve payment integration PR', status: 'APPROVED', submitted: '2026-07-08', approvedBy: 'Alex Rodriguez', approvedTime: '2026-07-09', points: 40, notes: 'Stripe webhook security validation completed.', attachedFile: 'stripe_audit.pdf' }
  ],
  financials: {
    totalBudget: 5500000,
    totalSpent: 4550000,
    remaining: 950000,
    monthlyExpenses: [
      { month: 'Aug', staff: 500000, equipment: 240000, other: 60000 },
      { month: 'Sep', staff: 500000, equipment: 210000, other: 65000 },
      { month: 'Oct', staff: 500000, equipment: 220000, other: 75000 },
      { month: 'Nov', staff: 500000, equipment: 150000, other: 60000 },
      { month: 'Dec', staff: 500000, equipment: 250000, other: 70000 },
      { month: 'Jan', staff: 500000, equipment: 200000, other: 85000 }
    ],
    payrollSummary: {
      totalStaff: 45,
      avgSalary: 85000,
      monthlyFixed: 500000,
      growthYoY: '5%'
    },
    transactions: [
      { date: '2026-07-09', category: 'Equipment', department: 'Engineering Team', amount: 45000, status: 'Approved' },
      { date: '2026-07-08', category: 'Staff Salary', department: 'All Teams', amount: 500000, status: 'Processed' },
      { date: '2026-07-05', category: 'Equipment', department: 'Design Team', amount: 30000, status: 'Pending' },
      { date: '2026-07-02', category: 'Other', department: 'Product Team', amount: 5000, status: 'Approved' }
    ]
  },
  orgChart: [
    { id: 'node-1', name: 'Sarah Mitchell', role: 'Executive', email: 'ceo@techstart.com', parentId: null, department: 'Management', since: '2020' },
    { id: 'node-2', name: 'Alex Rodriguez', role: 'Team Lead', email: 'alex.r@techstart.com', parentId: 'node-1', department: 'Engineering Team', since: '2021' },
    { id: 'node-3', name: 'Jordan Chen', role: 'Team Lead', email: 'jordan.c@techstart.com', parentId: 'node-1', department: 'Product Team', since: '2021' },
    { id: 'node-4', name: 'Casey Lee', role: 'Team Lead', email: 'casey.l@techstart.com', parentId: 'node-1', department: 'Design Team', since: '2022' },
    { id: 'node-5', name: 'Michael Brown', role: 'Finance Head', email: 'michael.b@techstart.com', parentId: 'node-1', department: 'Finance Dept', since: '2020' },
    { id: 'node-6', name: 'Maya Patel', role: 'Faculty', email: 'maya.p@techstart.com', parentId: 'node-2', department: 'Engineering Team', since: '2022' },
    { id: 'node-7', name: 'Arjun Nair', role: 'Faculty', email: 'arjun.n@techstart.com', parentId: 'node-2', department: 'Engineering Team', since: '2022' },
    { id: 'node-8', name: 'Priya Rao', role: 'Faculty', email: 'priya.r@techstart.com', parentId: 'node-4', department: 'Design Team', since: '2023' },
    { id: 'node-9', name: 'Rahul Sharma', role: 'Faculty', email: 'rahul.s@techstart.com', parentId: 'node-4', department: 'Design Team', since: '2023' },
    { id: 'node-10', name: 'Divya Sen', role: 'Faculty', email: 'divya.s@techstart.com', parentId: 'node-3', department: 'Product Team', since: '2022' },
    { id: 'node-11', name: 'Vikram Joshi', role: 'Faculty', email: 'vikram.j@techstart.com', parentId: 'node-3', department: 'Product Team', since: '2023' }
  ]
};

// Global Store State Accessors
export const MockStore = {
  // Load database or initialize with template default
  loadData(template = 'college') {
    if (typeof window === 'undefined') return template === 'college' ? DEFAULT_COLLEGE_DATA : DEFAULT_GENERIC_DATA;
    
    const cached = localStorage.getItem('mockData');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.template === template) {
          return parsed;
        }
      } catch (e) {
        console.error("Error reading cached data", e);
      }
    }
    const defaultData = template === 'college' ? DEFAULT_COLLEGE_DATA : DEFAULT_GENERIC_DATA;
    this.saveData(defaultData);
    return JSON.parse(JSON.stringify(defaultData));
  },

  // Save database back to localStorage
  saveData(data) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mockData', JSON.stringify(data));
    }
  },

  // Force resets the dataset and removes current template configuration
  resetDatabase() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mockData');
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('template');
      localStorage.removeItem('org_name');
      localStorage.removeItem('user_role');
    }
  },

  // Task methods
  getTasks(template) {
    const data = this.loadData(template);
    return data.tasks;
  },

  updateTaskProgress(template, taskId, progress, status) {
    const data = this.loadData(template);
    const task = data.tasks.find(t => t.id === taskId);
    if (task) {
      task.progress = parseInt(progress, 10);
      task.status = status;
      if (status === 'COMPLETED') {
        task.progress = 100;
        task.completed = new Date().toISOString().split('T')[0];
      }
      this.saveData(data);
    }
    return data;
  },

  addTask(template, task) {
    const data = this.loadData(template);
    const newId = `task-${Date.now()}`;
    const newTask = {
      id: newId,
      title: task.title,
      points: parseInt(task.points, 10) || 50,
      priority: task.priority || 'MEDIUM',
      deadline: task.deadline,
      status: 'PENDING',
      progress: 0,
      created: 'Just now',
      assignedBy: task.assignedBy || 'Admin',
      assignedTo: task.assignedTo,
      description: task.description || ''
    };
    data.tasks.push(newTask);
    this.saveData(data);
    return newTask;
  },

  // Approvals
  getApprovals(template) {
    const data = this.loadData(template);
    return data.approvals;
  },

  addApproval(template, approval) {
    const data = this.loadData(template);
    const newApp = {
      id: `app-${Date.now()}`,
      from: approval.from,
      fromEmail: approval.fromEmail,
      task: approval.task,
      status: 'PENDING',
      submitted: new Date().toISOString().replace('T', ' ').substring(0, 16),
      points: parseInt(approval.points, 10),
      notes: approval.notes || '',
      attachedFile: approval.attachedFile || 'document.pdf'
    };
    data.approvals.unshift(newApp);
    this.saveData(data);
    return newApp;
  },

  processApproval(template, appId, status, reviewerName) {
    const data = this.loadData(template);
    const approval = data.approvals.find(a => a.id === appId);
    if (approval) {
      approval.status = status;
      approval.approvedBy = reviewerName;
      approval.approvedTime = new Date().toISOString().split('T')[0];
      
      // If approved, update the task in task list to COMPLETED
      if (status === 'APPROVED') {
        const task = data.tasks.find(t => t.title === approval.task && t.assignedTo === approval.fromEmail);
        if (task) {
          task.status = 'COMPLETED';
          task.progress = 100;
          task.completed = new Date().toISOString().split('T')[0];
        }
      }
      this.saveData(data);
    }
    return data;
  },

  // Org Chart Node Insertion
  addOrgNode(template, node) {
    const data = this.loadData(template);
    const newNode = {
      id: `node-${Date.now()}`,
      name: node.name,
      role: node.role,
      email: node.email,
      parentId: node.parentId || 'node-1',
      department: node.department || '',
      since: new Date().getFullYear().toString()
    };
    
    // Also insert as a user for testing
    const newUser = {
      name: node.name,
      email: node.email,
      role: node.role === 'HOD' ? 'HOD' : node.role === 'Finance Head' ? 'Finance Head' : 'Faculty',
      department: node.department || '',
      since: newNode.since,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
    };

    data.orgChart.push(newNode);
    data.users.push(newUser);
    this.saveData(data);
    return newNode;
  }
};
