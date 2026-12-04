const List = ({ children }) => {
  return (
    <ul className="flex flex-col gap-2 items-start text-left mx-auto w-fit md:px-20 md:py-10">
      {children}
    </ul>
  );
};

export default List;
