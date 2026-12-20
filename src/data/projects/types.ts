import { ReactNode } from "react";

export interface RoleDetails {
    name: string;
    icon: ReactNode | null;
}

export interface TechDetails {
    name: string;
    icon: ReactNode | null;
}

export interface ProjectProps {
    slug: string;
    title: string;
    screenshot?: string;
    roles: RoleDetails[];
    description: string;
    about: string;
    livelink: string;
    /** Omit when the source is private. */
    githublink?: string;
    /** Set when the project belongs to someone else and I contribute to it. */
    isContributor?: boolean;
    technologies: TechDetails[];
    /** Omit to leave the Features section off the project page. */
    features?: string[];
}
