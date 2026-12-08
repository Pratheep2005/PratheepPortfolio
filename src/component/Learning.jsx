export default function Learning() {
    const learning = [
        {
            title: "Backend systems in Go",
            detail: "Building reliable APIs, services, and backend foundations.",
        },
        {
            title: "System design basics",
            detail: "Improving architecture decisions, scalability, and tradeoff thinking.",
        },
        {
            title: "Data Structures & Algorithms",
            detail: "Practicing problem solving with cleaner logic and stronger fundamentals.",
        },
    ];

    return (
        <section className="section learning-section" id="learning" data-reveal>
            <div className="section-heading">
                <p className="eyebrow">Learning</p>
                <h2>Currently exploring and improving</h2>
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
