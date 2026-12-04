const colorMap = {
  purple: "bg-purple",
  yellow: "bg-yellow",
  mint: "bg-mint-800",
};

const SectionCard = ({ color = "mint", title, as: Tag = "h2", children }) => {
  return (
    <div className={`flex flex-col gap-6 ${colorMap[color]} text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6`}>
      {title && (
        <Tag className="text-3xl sm:text-4xl font-brand">{title}</Tag>
      )}
      {children}
    </div>
  );
};

export default SectionCard;
