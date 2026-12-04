const List = ({ children }) => {
  return (
    <ul className="flex flex-col gap-4 items-start text-left mx-auto w-full max-w-3xl md:px-10 md:pb-6">
      {children}
    </ul>
  );
};

export default List;
