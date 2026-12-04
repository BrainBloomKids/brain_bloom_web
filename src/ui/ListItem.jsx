const ListItem = ({ label, description }) => {
  return (
    <li className="grid grid-cols-1 lg:grid-cols-[14rem_1fr] gap-x-4 gap-y-1">
      <span className="text-lg sm:text-xl lg:text-2xl font-semibold ">{label}</span>
      <span className="text-lg sm:text-xl lg:text-2xl min-w-0 text-gray-800 dark:text-gray-200">{description}</span>
    </li>
  );
};

export default ListItem;
