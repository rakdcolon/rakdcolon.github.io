const roles = [
  {
    when: "Now",
    organization: "Capital One",
    role: "Software engineer",
    detail: "I work on a platform that other teams use to delete or mask sensitive data. I focus on keeping those jobs reliable as datasets grow.",
  },
  {
    when: "2025",
    organization: "Rutgers AI and Data Science Collaboratory",
    role: "Research fellow",
    detail: "I automated simulations of brain tissue in Python and trained recurrent neural networks to predict how the tissue deforms under load.",
  },
  {
    when: "2024",
    organization: "GE Aerospace",
    role: "Machine learning engineer intern",
    detail: "I used historical flight disruptions to train a model that recommends which scheduling strategy to try first when a crew misses a connection.",
  },
  {
    when: "2023–24",
    organization: "Rutgers University",
    role: "Calculus teaching assistant",
    detail: "I led weekly problem-solving sessions for Calculus I and II while studying computer science and mathematics at Rutgers.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol>
        {roles.map(({ when, organization, role, detail }) => (
          <li key={organization}>
            <span className="when">{when}</span>
            <div>
              <h3>{organization}</h3>
              <p className="job">{role}</p>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
