import { Link } from 'react-router-dom';

function Breadcrumb({ trail }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {trail.map((item, idx) => (
        <span key={item.label}>
          {idx > 0 && <span className="breadcrumb-sep">/</span>}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumb;
