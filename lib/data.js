import {
  Inbox,
  FilePenLine,
  ChartColumn,
  TriangleAlert,
  Tags,
  Sparkles,
  UserCheck,
} from "lucide-react";

export const nav = [
  ["/", "Home"],
  ["/how-it-works", "How It Works"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/about", "About & Contact"],
];

export const workflows = [
  {
    id: "WF1",
    icon: Inbox,
    name: "Email processing",
    text: "Receives qualifying Gmail messages, validates and tidies the data, checks for duplicates, classifies and prioritizes, records each one and prepares a suggested reply where appropriate.",
    note: "The current test setup only picks up messages matching a Gmail query or filter.",
  },
  {
    id: "WF2",
    icon: FilePenLine,
    name: "Approval and Gmail draft",
    text: "Finds responses that meet the approval conditions, checks that no draft exists yet, creates a Gmail draft and records its details.",
    note: "A draft is not sent. A person decides whether to send it.",
  },
  {
    id: "WF3",
    icon: ChartColumn,
    name: "Tracking and analytics",
    text: "Reads email and response records, combines them, removes duplicates by Email ID, calculates summary metrics and saves a snapshot.",
    note: "Figures are snapshots, not a live feed.",
  },
  {
    id: "WF4",
    icon: TriangleAlert,
    name: "Error handling and recovery",
    text: "Captures failures from across the workflows, structures the details, writes an Error Logs record and notifies the reviewer.",
    note: "It logs and alerts. It does not retry automatically.",
  },
];

export const features = [
  [
    Tags,
    "Email organization",
    "Incoming messages are classified and given a priority, so urgent enquiries are easier to spot.",
  ],
  [
    Sparkles,
    "AI-assisted replies",
    "Suggested responses are prepared for you to review and check.",
  ],
  [
    UserCheck,
    "Human approval",
    "A person stays in control before any Gmail draft is created.",
  ],
  [
    FilePenLine,
    "Gmail drafts",
    "Approved replies are saved as drafts. Nothing is sent automatically.",
  ],
  [
    ChartColumn,
    "Analytics visibility",
    "See totals, categories, priorities, approvals and pending reviews.",
  ],
  [
    TriangleAlert,
    "Error monitoring",
    "Failures are logged and the reviewer is notified.",
  ],
];

export const emails = [
  {
    from: "Amina Yusuf",
    subject: "Question about my order",
    tag: "Order",
    priority: "High",
  },
  {
    from: "David Okafor",
    subject: "Request for a quotation",
    tag: "Sales",
    priority: "Medium",
  },
  {
    from: "Grace Bello",
    subject: "Change of meeting time",
    tag: "General",
    priority: "Low",
  },
];

export const plans = [
  [
    "Starter",
    "For a single shared inbox",
    ["Email classification", "Suggested replies", "Human approval"],
  ],
  [
    "Growth",
    "For a small team",
    ["Everything in Starter", "Gmail draft creation", "Analytics snapshots"],
  ],
  [
    "Business",
    "For busier operations",
    ["Everything in Growth", "Error logging and alerts", "Setup discussion"],
  ],
];
