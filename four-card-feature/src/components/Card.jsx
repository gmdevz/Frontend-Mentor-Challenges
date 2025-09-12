function Card({ title, description, icon, color }) {
  return (
    <article
      className={`max-w-xs rounded-lg border-t-4 bg-white p-6 shadow-lg ${color} flex flex-col justify-between`}
    >
      <div>
        <h3 className="text-neutral-dark-blue mb-2 text-lg font-semibold">
          {title}
        </h3>
        <p className="text-neutral-grayish-blue text-sm">{description}</p>
      </div>
      <img src={icon} alt={title} className="mt-6 h-12 w-12 self-end" />
    </article>
  );
}

export default Card;
