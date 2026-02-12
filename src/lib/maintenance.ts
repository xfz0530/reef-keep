export type MaintenanceStatus = {
  remainingDays: number;
  percentage: number; // 0-100
  status: 'good' | 'warning' | 'critical';
  color: string; // Tailwind class
};

/**
 * Calculate the maintenance status of equipment based on the last maintenance date and cycle days.
 * 
 * @param dateStr - The installation date or last maintenance date (string or Date object)
 * @param cycleDays - The maintenance cycle in days
 * @returns MaintenanceStatus object containing remaining days, percentage, status, and color
 */
export function calculateMaintenanceStatus(
  dateStr: string | Date,
  cycleDays: number
): MaintenanceStatus {
  const startDate = new Date(dateStr);
  const today = new Date();
  
  // Calculate next maintenance date
  const nextMaintenanceDate = new Date(startDate);
  nextMaintenanceDate.setDate(startDate.getDate() + cycleDays);
  
  // Calculate difference in time and days
  const diffTime = nextMaintenanceDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Calculate percentage remaining
  // If diffDays is negative (overdue), percentage is 0
  // If diffDays > cycleDays (shouldn't happen normally unless future date), cap at 100
  let percentage = (diffDays / cycleDays) * 100;
  percentage = Math.max(0, Math.min(100, percentage));
  
  // Determine status and color
  let status: MaintenanceStatus['status'];
  let color: string;
  
  if (percentage > 50) {
    status = 'good';
    color = 'bg-green-500';
  } else if (percentage >= 20) {
    status = 'warning';
    color = 'bg-yellow-500';
  } else {
    status = 'critical';
    color = 'bg-red-500';
  }
  
  return {
    remainingDays: diffDays,
    percentage: Math.round(percentage),
    status,
    color
  };
}
