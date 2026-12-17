
import TextInput from "./TextInput";
import DateInput from "./DateField";
import Dropdown from "./DropDown";
import { textFields, dateFields, dropDownFields } from "./accountFormFields";

// ✅ Styled UI component
export default function AccountForm({ formData, handleChange, handleFileChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {textFields.map((field) => (
        <TextInput
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type}
          placeholder={field.placeholder}
          value={formData[field.name] || ""}
          onChange={handleChange}
          required={field.required}
          
        />
      ))}

      {dateFields.map((field) => (
        <DateInput
          key={field.name}
          label={field.label}
          name={field.name}
          value={formData[field.name] || ""}
          onChange={handleChange}
          required={field.required}
        />
      ))}

      {dropDownFields.map((field) => (
        <Dropdown
          key={field.name}
          label={field.label}
          name={field.name}
          options={field.options}
          value={formData[field.name] || ""}
          onChange={handleChange}
          required={field.required}
        />
      ))}

      {/* File Upload */}
      <div className="flex flex-col">
        <label htmlFor="image" className="text-sm font-semibold mb-2">
          Image
        </label>
        <input
          type="file"
          id="image"
          name="image"
          onChange={handleFileChange}
          className="border border-gray-300 px-3 sm:px-4 py-2 rounded-md w-full text-base sm:text-lg"
        />
      </div>
    </div>
  );
}
