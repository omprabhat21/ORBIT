import { CATEGORY_COLORS } from '../../data/mockData';

export default function Badge({ category, label }) {
  const colors = CATEGORY_COLORS[category] || { bg: '#ffffff11', text: '#ffffff', border: '#ffffff22' };
  return (
    <span style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
      className="text-xs px-2 py-0.5 rounded-md font-medium capitalize">
      {label || category}
    </span>
  );
}
