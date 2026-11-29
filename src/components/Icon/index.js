// Renders a FontAwesome icon definition as plain inline SVG, without the FontAwesome runtime.
const sizes = {
  lg: { fontSize: '1.25em', lineHeight: '0.05em', verticalAlign: '-0.075em' },
  '2xl': { fontSize: '2em', lineHeight: '0.03125em', verticalAlign: '-0.1875em' },
};

const Icon = ({ icon, size = 'lg', className = '' }) => {
  const [width, height, , , path] = icon.icon;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{ display: 'inline-block', height: '1em', width: 'auto', overflow: 'visible', ...sizes[size] }}
    >
      <path fill="currentColor" d={path} />
    </svg>
  );
};

export default Icon;
