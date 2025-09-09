export const HomeSel = {
  headingProjects: 'h1:has-text(/projects/i), h2:has-text(/projects/i), text=Projects',
  btnNewProject: 'a:has-text(/NEW\s+p?ROJECT/i), button:has-text(/NEW\s+p?ROJECT/i)',
  inputSearch: 'input[placeholder*="search projects" i], input[type="search"]',
  btnSearch: 'button:has-text(/search|🔍/i), [role="button"]:has-text(/search|🔍/i)',
  table: 'table',
  colNumber: { role: 'columnheader', name: /^#$/i },
  colTitle:  { role: 'columnheader', name: /project title/i },
  colOwner:  { role: 'columnheader', name: /owner/i },
  colCreated:{ role: 'columnheader', name: /date created/i },
  colUpdated:{ role: 'columnheader', name: /date updated/i },
};
