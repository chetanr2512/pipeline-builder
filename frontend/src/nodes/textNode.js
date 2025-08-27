// textNode.js

import { Textarea } from "@nextui-org/react";
import {BaseNode} from "../components/BaseNode";
import {useState, useEffect, useRef} from "react";

export const TextNode = ({id, data}) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
const { removeNode } = data;
  useEffect(() => {
    const matches = currText.match(/\{\{([^}]+)\}\}/g) || [];
    const vars = matches.map((match) => match.slice(2, -2).trim());
    setVariables([...new Set(vars)]);
  }, [currText]);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputHandles={variables.map((v) => ({id: v}))}
      outputHandles={[{id: "output"}]}
      type="text"
      data={data}
      handleRemove={removeNode}
    >
      <Textarea
        ref={textareaRef}
        label="Prompt"
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        placeholder="Enter text with {{variables}}"
        variant="bordered"
          radius="full"
          className="w-full h-full text-xl"
      />
      {variables.length > 0 && (
        <div className="variables-list">Variables: {variables.join(", ")}</div>
      )}
    </BaseNode>
  );
};