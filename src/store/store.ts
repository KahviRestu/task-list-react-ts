import { create } from "zustand";

interface List {
  name: string;
  emoji: string;
}

interface Workspace {
  name: string;
  emoji: string;
}

interface Todo {
  text: string;
  list: string;
  workspace: string;
}

interface AppState {
  // modal
  modalType: "List" | "Workspace" | null;
  modalName: string;
  modalEmoji: string;
  setModalName: (name: string) => void;
  setModalEmoji: (emoji: string) => void;
  setModalType: (type: "List" | "Workspace") => void;
  handleSaveModal: () => void;

  //   list
  lists: List[];
  addList: (name: string, emoji: string) => void;
  isListModalOpen: boolean;
  openListModal: () => void;
  closeListModal: () => void;

  //   workspaces
  workspaces: Workspace[];
  addWorkspace: (name: string, emoji: string) => void;
  isWorkspaceModalOpen: boolean;
  openWorkspaceModal: () => void;
  closeWorkspaceModal: () => void;

  //   todo
  todos: Todo[];
  handleAddTodo: () => void;
  selectedList: string;
  selectedWorkspace: string;
  todoText: string;
  setTodoText: (text: string) => void;
  setSelectedList: (list: string) => void;
  setSelectedWorkspace: (workspace: string) => void;

  dropdownIndex: number | null;
  handleDropdownClick: (index: number) => void;

  deleteTodo: (index: number) => void;
  editIndex: number | null;
  editText: string;

  handleEdit: (index: number) => void;
  handleUpdate: (index: number) => void;

  setEditText: (text: string) => void;
  setEditIndex: (index: number | null) => void;
}

export const useStore = create<AppState>((set) => ({
  // modal
  modalType: null,
  modalName: "",
  modalEmoji: "",
  handleSaveModal: () =>
    set((state) => {
      const { modalName, modalEmoji, modalType } = state;
      if (modalName.trim() === "") return state;

      if (modalType === "List") {
        state.addList(modalName, modalEmoji);
      } else if (modalType === "Workspace") {
        state.addWorkspace(modalName, modalEmoji);
      }

      return {
        modalName: "",
        modalEmoji: "",
        modalType: null,
        isListModalOpen: false,
        isWorkspaceModalOpen: false,
      };
    }),

  setModalName: (name) => set({ modalName: name }),
  setModalEmoji: (emoji) => set({ modalEmoji: emoji }),
  setModalType: (type) => set({ modalType: type }),

  //   list
  lists: [],
  isListModalOpen: false,
  addList: (name, emoji) =>
    set((state) => ({
      lists: [...state.lists, { name, emoji }],
    })),
  openListModal: () => set({ isListModalOpen: true, modalType: "List" }),
  closeListModal: () =>
    set({
      isListModalOpen: false,
      modalName: "",
      modalEmoji: "",
      modalType: null,
    }),

  //   workspace
  workspaces: [],
  isWorkspaceModalOpen: false,
  openWorkspaceModal: () =>
    set({ isWorkspaceModalOpen: true, modalType: "Workspace" }),
  addWorkspace: (name, emoji) =>
    set((state) => ({
      workspaces: [...state.workspaces, { name, emoji }],
    })),
  closeWorkspaceModal: () =>
    set({
      isWorkspaceModalOpen: false,
      modalName: "",
      modalEmoji: "",
      modalType: null,
    }),

  // todo
  todos: [],
  selectedList: "",
  selectedWorkspace: "",
  todoText: "",

  editIndex: null,
  editText: "",
  dropdownIndex: null,

  setTodoText: (text) => set({ todoText: text }),
  setSelectedList: (list) => set({ selectedList: list }),
  setSelectedWorkspace: (workspace) => set({ selectedWorkspace: workspace }),
  setEditText: (text) => set({ editText: text }),
  setEditIndex: (index) => set({ editIndex: index, editText: "" }),

  handleAddTodo: () =>
    set((state) => {
      const { todoText, selectedList, selectedWorkspace } = state;
      if (todoText.trim() === "") {
        alert("Todo cannot be empty");
        return state;
      }
      const newTodo = {
        text: todoText,
        list: selectedList,
        workspace: selectedWorkspace,
      };

      return {
        todos: [...state.todos, newTodo],
        todoText: "",
        selectedList: "",
        selectedWorkspace: "",
      };
    }),

  handleDropdownClick: (index) =>
    set((state) => ({
      dropdownIndex: index === state.dropdownIndex ? null : index,
    })),

  deleteTodo: (index) =>
    set((state) => ({
      todos: state.todos.filter((_, i) => i !== index),
      dropdownIndex: null,
    })),

  handleEdit: (index) =>
    set((state) => ({
      editIndex: index,
      editText: state.todos[index].text,
      dropdownIndex: null,
    })),
  handleUpdate: (index) =>
    set((state) => {
      const updatedTodo = {
        ...state.todos[index],
        text: state.editText,
      };
      const newTodos = [...state.todos];
      newTodos[index] = updatedTodo;
      return {
        todos: newTodos,
        editIndex: null,
        editText: "",
      };
    }),
}));
