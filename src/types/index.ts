export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "achievements"
  | "certifications"
  | "profiles"
  | "contact";

export interface NavItem {
  label: string;
  href: `#${SectionId}`;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}
