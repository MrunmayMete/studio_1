import type { Student, Teacher, EcoTask } from "./types";
import placeholderImagesData from "./placeholder-images.json";

const { placeholderImages } = placeholderImagesData;

export const students: Student[] = [
  {
    id: "student-1",
    name: "Aarav Sharma",
    school: "Delhi Public School",
    ecoPoints: 125,
    role: "student",
    rollNumber: "DPS123",
    class: "8th A",
    avatarUrl: placeholderImages.find(p => p.id === "student-avatar-1")!.imageUrl,
    badges: ["Tree Planter", "Water Saver"],
    streak: 12,
    timeline: [
      { id: "post-1", imageUrl: placeholderImages.find(p => p.id === "timeline-post-1")!.imageUrl, imageHint: "tree planting", caption: "Planted a mango sapling in my backyard! 🌳", date: "2024-05-20", taskType: "Tree Plantation" },
      { id: "post-2", imageUrl: placeholderImages.find(p => p.id === "timeline-post-2")!.imageUrl, imageHint: "park cleaning", caption: "Fixed the leaky tap in the school washroom.", date: "2024-05-18", taskType: "Report Leaky Tap" },
      { id: "post-3", imageUrl: placeholderImages.find(p => p.id === "timeline-post-3")!.imageUrl, imageHint: "watering plants", caption: "Cleaned up the community park today.", date: "2024-05-15", taskType: "Report Garbage" },
    ],
  },
  {
    id: "student-2",
    name: "Priya Singh",
    school: "Kendriya Vidyalaya",
    ecoPoints: 90,
    role: "student",
    rollNumber: "KV456",
    class: "7th C",
    avatarUrl: "https://picsum.photos/seed/avatar2/200/200",
    badges: ["Waste Warrior"],
    streak: 5,
    timeline: [],
  },
    {
    id: "student-3",
    name: "Rohan Mehta",
    school: "Delhi Public School",
    ecoPoints: 150,
    role: "student",
    rollNumber: "DPS789",
    class: "8th A",
    avatarUrl: "https://picsum.photos/seed/avatar3/200/200",
    badges: ["Eco-Pro", "Water Saver"],
    streak: 20,
    timeline: [],
  },
];

export const teachers: Teacher[] = [
  {
    id: "teacher-1",
    name: "Mrs. Gupta",
    school: "Delhi Public School",
    ecoPoints: 255,
    role: "teacher",
    teacherId: "T-DPS01",
    avatarUrl: "https://picsum.photos/seed/teacher1/200/200",
  },
  {
    id: "teacher-2",
    name: "Mr. Khan",
    school: "Kendriya Vidyalaya",
    ecoPoints: 180,
    role: "teacher",
    teacherId: "T-KV05",
    avatarUrl: "https://picsum.photos/seed/teacher2/200/200",
  },
];

export const verificationQueue: EcoTask[] = [
    {
        id: "task-1",
        studentId: "student-1",
        studentName: "Aarav Sharma",
        studentAvatar: students[0].avatarUrl,
        taskType: "Tree Plantation",
        imageUrl: placeholderImages.find(p => p.id === "tree-plantation-1")!.imageUrl,
        imageHint: "tree planting",
        status: "pending",
        submittedAt: "2024-05-22T10:00:00Z",
    },
    {
        id: "task-2",
        studentId: "student-2",
        studentName: "Priya Singh",
        studentAvatar: students[1].avatarUrl,
        taskType: "Report Leaky Tap",
        imageUrl: placeholderImages.find(p => p.id === "leaky-tap-1")!.imageUrl,
        imageHint: "leaky tap",
        status: "pending",
        submittedAt: "2024-05-22T11:30:00Z",
    },
    {
        id: "task-3",
        studentId: "student-3",
        studentName: "Rohan Mehta",
        studentAvatar: students[2].avatarUrl,
        taskType: "Report Garbage",
        imageUrl: placeholderImages.find(p => p.id === "garbage-pile-1")!.imageUrl,
        imageHint: "garbage pile",
        status: "pending",
        submittedAt: "2024-05-21T15:00:00Z",
    }
]
