export default function Learning() {
    const learning = [
        {
            title: "Advanced React Development",
            detail: "Exploring advanced React concepts, reusable components, and frontend optimization.",
        },
        {
            title: "Backend Development",
            detail: "Strengthening Node.js skills and exploring Go for building efficient backend services.",
        },
    ];

    return (
        <section className="section learning-section" id="learning" data-reveal>
            <div className="section-heading">
                <p className="eyebrow">Learning</p>
                <h2>Continuously learning and improving</h2>
            </div>

            <div className="learning-grid">
                {learning.map((item, index) => (
                    <article className="learning-card" key={item.title}>
                        <span className="learning-number">0{index + 1}</span>
                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.detail}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
