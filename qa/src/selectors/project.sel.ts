export const ProjectSel = {
  headingCreate: 'h1:has-text(/create project/i), h2:has-text(/create project/i), text=Create project',
  owner: 'input[name="owner"], input#owner, input[id*="owner" i], input[placeholder*="owner" i]',
  title: 'input[name="title"], input#title, input[id*="title" i], input[placeholder*="title" i]',
  description: 'textarea[name="description"], textarea#description, textarea[id*="description" i], textarea[placeholder*="description" i]',
  btnSubmit: 'button[type="submit"], button:has-text(/submit/i), input[type="submit"]',
};
