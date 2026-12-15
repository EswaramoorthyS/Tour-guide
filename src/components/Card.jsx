function Card({ image, title, subtitle, description, children }) {
  return (
    <div className="card">
      {image && <img className="card-image" src={image} alt={title} loading="lazy" />}
      <div className="card-body">
        {title && <h3>{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {description && <p className="card-description">{description}</p>}
        {children}
      </div>
    </div>
  );
}

export default Card;
