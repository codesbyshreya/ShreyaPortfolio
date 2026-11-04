
const experiences = [
    {
        number: '01',
        status: 'CURRENT',
        category: 'EVENT OPERATIONS',
        role: 'OC — Operating Team',
        organisation: 'AXIOS EDIC',
        description:
            'Part of the organising committee, contributing to operational and coordination activities involved in college initiatives and events.',
    },
    {
        number: '02',
        status: 'CURRENT',
        category: 'STUDENT LEADERSHIP',
        role: 'Secretary Associate',
        organisation: 'SORT',
        description:
            'Contributing to student activities, event coordination, documentation, and communication as part of the college committee.',
    },
    {
        number: '03',
        status: 'PREVIOUS',
        category: 'PUBLICATION',
        role: 'Publication Working Committee',
        organisation: 'ISTE',
        description:
            'Supporting content preparation, documentation, and coordination of publication-related tasks.',
    },
    {
        number: '04',
        status: 'PREVIOUS',
        category: 'PUBLICATION',
        role: 'Publication Working Committee',
        organisation: 'Green Club',
        description:
            'Contributing to publication-related activities, content organisation, and documentation.',
    },
];

function HorizontalTimeline() {
    return (
        <section id="experience" className="experience-section">

            <div className="experience-content">

                <div className="experience-heading">
                    <p className="section-tag reveal">BEYOND THE CODE</p>
                    <h2 className="reveal">Experience & Involvement</h2>
                    <p className="reveal">
                        My journey beyond academics, one experience at a time.
                    </p>
                </div>

                <div className="experience-timeline">

                    {experiences.map((item) => (
                        <article
                            className="experience-item reveal"
                            key={item.number}
                        >
                            <div className="experience-marker">
                                {item.number}
                            </div>

                            <div className="experience-panel">
                                <span className={`experience-status ${item.status.toLowerCase()}`}>
                                    {item.status}
                                </span>

                                <span className="timeline-category">
                                    {item.category}
                                </span>

                                <h3>{item.role}</h3>
                                <h4>{item.organisation}</h4>

                                <p>{item.description}</p>

                            </div>
                        </article>
                    ))}

                </div>

                <div className="experience-orb experience-orb--one"></div>
                <div className="experience-orb experience-orb--two"></div>
                <div className="experience-ring"></div>

            </div>

        </section>
    );
}

export default HorizontalTimeline;
