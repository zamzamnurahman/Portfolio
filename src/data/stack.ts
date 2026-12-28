const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

export interface Tech {
  name: string;
  icon: string;
  /** Black icon: inverted in dark mode. */
  mono?: boolean;
}

// Source: skills listed in the 2026 CV.
export const stack: Tech[] = [
  { name: "Android", icon: devicon("android") },
  { name: "Kotlin", icon: devicon("kotlin") },
  { name: "Java", icon: devicon("java") },
  { name: "iOS", icon: devicon("apple"), mono: true },
  { name: "Swift", icon: devicon("swift") },
  { name: "Flutter", icon: devicon("flutter") },
  { name: "Dart", icon: devicon("dart") },
  { name: "Python", icon: devicon("python") },
  { name: "TensorFlow", icon: devicon("tensorflow") },
  { name: "JavaScript", icon: devicon("javascript") },
  { name: "C", icon: devicon("c") },
  { name: "C#", icon: devicon("csharp") },
  { name: ".NET", icon: devicon("dot-net") },
];
