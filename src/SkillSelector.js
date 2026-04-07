export let selectedSkills = {
  languages: [],
  frontend: [],
  backend: [],
  database: [],
  tools: []
};

export const saveSkills = () => {
  localStorage.setItem("selectedSkills", JSON.stringify(selectedSkills));
};

export const addSkill = (type, value) => {
  if (!selectedSkills[type].includes(value)) {
    selectedSkills[type].push(value);
    saveSkills();
  }
};

export const removeSkill = (type, value) => {
  selectedSkills[type] = selectedSkills[type].filter((s) => s !== value);
  saveSkills();
};

export const loadSkills = () => {
  const saved = localStorage.getItem("selectedSkills");
  if (saved) selectedSkills = JSON.parse(saved);
  return selectedSkills;
};