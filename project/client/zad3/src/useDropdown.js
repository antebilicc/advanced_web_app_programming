import { useEffect, useState } from "react";

export function useDropdown(
    options,
    placeholder,
    onValueChange,
    getOptionLabel = (option) => option.name,
    disabled = false,
    selectId = ""
) {
    const [value, setValue] = useState("");

    useEffect(() => {
        const exists = options.some(
            (option) => String(option.id) === value
        );

        if (!exists) {
            setValue(options.length > 0 ? String(options[0].id) : "");
        }
    }, [options, value]);

    function handleChange(event) {
        const newValue = event.target.value;

        setValue(newValue);

        if (onValueChange) {
            onValueChange(newValue);
        }
    }

    const select = (
        <select
            id={selectId}
            value={value}
            onChange={handleChange}
            disabled={disabled || options.length === 0}
        >
            {options.length === 0 && (
                <option value="">{placeholder}</option>
            )}

            {options.map((option) => (
                <option key={option.id} value={option.id}>
                    {getOptionLabel(option)}
                </option>
            ))}
        </select>
    );

    return {
        select,
        value,
        setValue
    };
}
