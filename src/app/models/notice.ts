export interface Notice {
  id: number;
  title: string;
  content: string;
  dept: string;
  expiryDate: string;
  fileUrl?: string;
  type: 'Event' | 'Holiday' | 'Exam' | 'Announcement'; // Helps in styling
}
