import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

export const useStore = create((set, get) => ({

  
  nodes: [],
  edges: [],

  theme: typeof window !== "undefined" && (localStorage.theme === "dark" || (!localStorage.theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) ? "dark" : "light",

  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        const html = document.documentElement;
        if (newTheme === "dark") {
          html.classList.add("dark");
          localStorage.setItem("theme", "dark");
        } else {
          html.classList.remove("dark");
          localStorage.setItem("theme", "light");
        }
      }
      return { theme: newTheme };
    });
  },


  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  addNode: (node) => {
  set({
    nodes: [
      ...get().nodes,
      {
        ...node,
        data: {
          ...node.data,
          removeNode: get().removeNode,
        },
      },
    ],
  });
},
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          animated: true,
          type: "smoothstep",
          markerEnd: {
            type: MarkerType.Arrow,
            width: 15,
            height: 15,
            color: "#6B46C1",
          },
          style: {
            strokeWidth: 2,
            stroke: "#6B46C1",
          },
        },
        get().edges
      ),
    });
  },
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }
        return node;
      }),
    });
  },
  removeNode: (id) => {
  set({
    nodes: get().nodes.filter((node) => node.id !== id),
    edges: get().edges.filter(
      (edge) => edge.source !== id && edge.target !== id
    ),
  });
},

}));
