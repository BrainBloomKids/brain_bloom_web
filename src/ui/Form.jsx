const Form = ({ action, method = "post", target, children }) => {
  return (
    <form
      action={action}
      method={method}
      target={target}
      className="flex flex-col gap-2 max-w-2xl mx-auto w-full"
    >
      {children}
    </form>
  );
};

export default Form;
