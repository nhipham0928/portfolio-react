import GithubRepos from './GithubRepos';

const PROJECTS = [
  {
    number: '01',
    title: 'EEG Deception Detection',
    description: 'EEG signal processing and machine learning for deception detection.',
    image: '/project1.jpg',
    alt: 'EEG Deception Detection',
    link: 'https://github.com/nhipham0928',
    tags: ['Python', 'EEG', 'Machine Learning'],
  },
  {
    number: '02',
    title: 'Tea Leaf Fortune Card',
    description: 'A C++ card game with a graphical interface built using SFML.',
    image: '/project2.gif',
    alt: 'Tea Leaf Fortune Card',
    link: 'https://github.com/nhipham0928',
    tags: ['C++', 'SFML', 'OOP'],
  },
  {
    number: '03',
    title: 'Image Processing',
    description: 'Experiments with image processing, filtering and computer vision techniques.',
    image: '/project3.jpg',
    alt: 'Image Processing',
    link: 'https://github.com/nhipham0928',
    tags: ['Python', 'OpenCV', 'DIP'],
  },
  {
    number: '04',
    title: 'Personal Website',
    description: 'A personal little corner of the internet for projects, hobbies and random things.',
    image: '/project4.gif',
    alt: 'Personal Website',
    link: 'https://github.com/nhipham0928',
    tags: ['React', 'CSS', 'JavaScript'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <h2>Projects</h2>
      </div>

      <div className="projects-showcase">
        {PROJECTS.map((pj) => (
          <a
            key={pj.number}
            href={pj.link}
            className="project-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="project-image">
              <img src={pj.image} alt={pj.alt} loading="lazy" decoding="async" />
            </div>
            <div className="project-info">
              <p className="project-number">{pj.number}</p>
              <h3>{pj.title}</h3>
              <p className="project-description">{pj.description}</p>
              <div className="project-tags">
                {pj.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>

      <GithubRepos username="nhipham0928" />
    </section>
  );
}