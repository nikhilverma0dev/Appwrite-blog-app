const ContentContainer = ({ className, children }) => {
  return (
    <section className={`w-full px-15 py-4 ${className}`}>{children}</section>
  );
};

export default ContentContainer;
