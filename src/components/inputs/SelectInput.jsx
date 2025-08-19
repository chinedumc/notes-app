const SelectInput = ({ name, value, label, onChange, options }) => {
	return (
		<div className="mb-4">
			<label htmlFor={name} className="block font-semibold">
				{label}
			</label>
			<select
				name={name}
				// type="text"
				className="w-full p-2 border rounded-lg"
				value={value}
				// onChange={(e) => setPriority(e.target.value)}
				onChange={onChange}
			>
				{/* <option value="High">High</option>
				<option value="Medium">Medium</option>
				<option value="Low">Low</option> */}

				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
};

export default SelectInput;
