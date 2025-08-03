export interface Attendance {
laborId: number;    // Required for identifying the labor
  date: string;       // Format: 'YYYY-MM-DD'
  status: boolean;    // true = Present, false = Absent
}
