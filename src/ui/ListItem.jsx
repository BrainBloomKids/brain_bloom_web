const ListItem = ({ label, description }) => {
  return (
    <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-3 gap-y-2">
      <span className="text-lg sm:text-xl lg:text-2xl font-semibold whitespace-nowrap">{label}</span>
      <span className="text-lg sm:text-xl lg:text-2xl mx-auto text-gray-800 dark:text-gray-200">{description}</span>
    </li>
  );
};

export default ListItem;
