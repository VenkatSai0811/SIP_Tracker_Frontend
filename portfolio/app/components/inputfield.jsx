export default function InputField(props) {
  return (
    <input
      className="bg-purple-300 border border-gray-300 rounded-md px-4 py-2 mb-4 w-[300px] text-white"
      placeholder={props.placeholder}
      type={props.type}
      onChange={(e) => {
        props.inputvalue(e.target.value);
      }}
    />
  );
}