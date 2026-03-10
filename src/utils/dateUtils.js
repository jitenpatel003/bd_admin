import { format, parseISO, differenceInDays, isToday, isBefore, startOfDay } from 'date-fns';

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy');
  } catch {
    return dateStr;
  }
};

export const getDaysUntilDeadline = (deadlineStr) => {
  if (!deadlineStr) return null;
  try {
    const deadline = parseISO(deadlineStr);
    const today = startOfDay(new Date());
    return differenceInDays(deadline, today);
  } catch {
    return null;
  }
};

export const getDeadlineColor = (deadlineStr) => {
  const days = getDaysUntilDeadline(deadlineStr);
  if (days === null) return '#6B7280';
  if (days < 0) return '#DC2626';
  if (days <= 2) return '#EA580C';
  if (days <= 7) return '#CA8A04';
  return '#16A34A';
};

export const getDeadlineLabel = (deadlineStr) => {
  const days = getDaysUntilDeadline(deadlineStr);
  if (days === null) return 'No deadline';
  if (days < 0) return `Overdue by ${Math.abs(days)}d`;
  if (days === 0) return 'Due Today';
  if (days === 1) return 'Due Tomorrow';
  return `Due in ${days}d`;
};

export const isDeadlineToday = (deadlineStr) => {
  if (!deadlineStr) return false;
  try {
    return isToday(parseISO(deadlineStr));
  } catch {
    return false;
  }
};

export const isOverdue = (deadlineStr, status) => {
  if (!deadlineStr) return false;
  if (status === 'Completed' || status === 'Draft') return false;
  try {
    return isBefore(parseISO(deadlineStr), startOfDay(new Date()));
  } catch {
    return false;
  }
};

export const formatTimestamp = (ts) => {
  if (!ts) return '';
  try {
    if (ts.toDate) return format(ts.toDate(), 'MMM dd, yyyy HH:mm');
    return format(parseISO(ts), 'MMM dd, yyyy HH:mm');
  } catch {
    return ts;
  }
};
