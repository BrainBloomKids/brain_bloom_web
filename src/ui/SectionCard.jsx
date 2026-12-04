const colorMap = {
  purple: "bg-purple dark:bg-purple-900",
  yellow: "bg-yellow dark:bg-yellow-700",
  mint: "bg-mint-800 dark:bg-mint-900",
};

const colorMapTitle = {
  purple: "text-purple-900 dark:text-purple-100",
  yellow: "text-yellow-900 dark:text-yellow-100",
  mint: "text-mint-900 dark:text-mint-100",
};
const SectionCard = ({ color = "mint", title, text, as: Tag = "h2", children }) => {
  const lines = Array.isArray(text) ? text : text ? [text] : null;

  return (
    <div className={`flex flex-col gap-6 ${colorMap[color]} text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6`}>
      {title && (
        <Tag className={`text-3xl sm:text-5xl font-brand  ${colorMapTitle[color]}`}>{title}</Tag>
      )}
      {lines && (
        <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-700 dark:text-gray-200">
          {lines.map((line, i) => (
            <span key={i}>{line}{i < lines.length - 1 && <br />}</span>
          ))}
        </p>
      )}
      {children}
    </div>
  );
};

export default SectionCard;
