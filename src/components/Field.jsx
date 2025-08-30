import { memo } from "react";

export const Field = memo(({ label, value, onChange, name }) => {
  console.log(name);

  return (
    <label>
      <span>{label}:</span>
      <input type="number" name={name} value={value} onChange={onChange} />
    </label>
  );
});
