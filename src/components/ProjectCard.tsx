type Props = {
    title: string;
    description: string;
    details: string;
    link: string;
}

const ProjectCard = (props: Props) => {
    return (
        <article className="rounded-xl border p-4 shadow-sm">
            <h3 className="text-lg font-semibold">{ props.title }</h3>
            <p className="text-sm text-gray-600">{ props.description }</p>

            <div className="mt-3 flex items-center justify-between gap-2">
                <a className="text-sm underline underline-offset-4 hover:no-underline" href={ props.link }>View Project</a>
            </div>
        </article>
    );
}

export default ProjectCard;