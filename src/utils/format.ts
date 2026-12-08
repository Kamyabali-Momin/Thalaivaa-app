const inrFormatter = new Intl.NumberFormat('en-IN');

export function formatINR(amount: number): string {
  return `₹${inrFormatter.format(Math.round(amount))}`;
}

export function getRatingBgClass(rating: number): string {
  if (rating >= 4.0) return 'bg-rating-high';
  if (rating >= 3.5) return 'bg-rating-mid';
  if (rating >= 3.0) return 'bg-rating-low';
  return 'bg-rating-poor';
}
