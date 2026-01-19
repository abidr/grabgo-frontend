const InputField = (props: {
  label: string;
  type?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">
        {props.label}
      </label>
      <input
        type={props.type || 'text'}
        onChange={props.onChange}
        value={props.value}
        className="mt-1 w-full border p-1"
      />
    </div>
  );
};

export default InputField;
