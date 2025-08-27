import { Handle, Position } from "reactflow";
import { useState, useEffect } from "react";
import FieldRenderer from "./FieldRenderer";

export const BaseNode = ({
  id,
  label,
  data = {},
  customFields = [],
  inputHandles = [],
  outputHandles = [],
  nodeStyle = {},
  handleStyle = {},
  children,
  className = null,
  handleRemove,
}) => {
  const [nodeData, setNodeData] = useState(data);

  const defaultHandleStyle = {
    background: "#fff",
    width: "15px",
    height: "15px",
    border: "1px solid #000",
  };

  // Ensure default values are set when the component mounts
  useEffect(() => {
    const defaultData = {};
    if(customFields != undefined && customFields != null && customFields.length > 0 ){
    customFields.forEach((field) => {
      if (!nodeData[field.name]) {
        if (field.name.includes("Name")) {
          // Default naming logic for fields like 'inputName' or 'outputName'
          defaultData[field.name] = id.replace(
            `custom${label}-`,
            `${label.toLowerCase()}_`
          );
        } else {
          defaultData[field.name] = field.default || "";
        }
      }
    });
    setNodeData((prevData) => ({ ...prevData, ...defaultData }));
  }
  }, [id, customFields]);

  const handleInputChange = (fieldName, value) => {
    setNodeData({
      ...nodeData,
      [fieldName]: value,
    });
  };

  const onRemoveClick = () => {
    if (handleRemove) {
      handleRemove(id);
    }
  };
  


  return (
    <div
      style={{
        ...nodeStyle,
      }}
      className={` dark:bg-zinc-900  dark:text-white px-5 py-4 w-80 border-2 bg-white flex flex-col gap-2  border-purple-600 shadow-xl/20 rounded-lg  ${className}`}
    >
       <button
          type="button"
          aria-label="Remove Node"
          onClick={onRemoveClick}
          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white flex justify-center items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

      <div>
        <span className="text-purple-500 dark:text-white text-lg">{label}</span>
      </div>
      {children && <div>{children}</div>}
      <div className="flex flex-col gap-4">
        {customFields?.map((field, index) => (
          <FieldRenderer
            key={index}
            field={field}
            value={nodeData[field.name]}
            onChange={handleInputChange}
            label={field.label}
          />
        ))}
      </div>
      {inputHandles?.map((handle, index) => (
        <Handle
          key={`${id}-input-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{ ...handleStyle, ...handle.style, ...defaultHandleStyle }}
          className="bg-white w-3 h-3 rounded-full border-1 border-purple-500"
        />
      ))}
      {outputHandles?.map((handle, index) => (
        <Handle
          key={`${id}-output-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id}
          className="bg-white w-3 h-3 rounded-full border-1 border-purple-500"
          style={{ ...handleStyle, ...handle.style, ...defaultHandleStyle }}
        />
      ))}
    </div>
  );
};
