interface Profile {
  name: string;
  roles: string[];
  tagline: string;
  intro: string;
  about: string;
  github: string;
  /** Links without a value are not shown. `cv` is a file in public/, such as "cv.pdf". */
  linkedin?: string;
  email?: string;
  cv?: string;
}

export const profile: Profile = {
  name: "Jasmeet Singh",
  roles: ["Computational Scientist", "Full-Stack Developer"],
  tagline: "Building intelligent systems and exploring the computational universe.",
  intro: "I work on web development, machine learning and data analysis.",
  about:
    "I'm a Master's student in Computational Sciences at FU Berlin. I like to build and explore, and to check that the result is right. My projects combine data analysis, machine learning and web development.",
  github: "https://github.com/jasmeet-singh-dev",
};
