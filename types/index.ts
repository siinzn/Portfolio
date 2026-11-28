export type blogType= {
    id: string,
    title: string,
    date: string,
    description: string
}

export type Project = {
    id: number,
    name: string,
    description: string,
    link: string,
    language: string,
    /** Shown on the home page when true; every project shows on /projects. */
    featured?: boolean
}
