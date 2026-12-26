import React from 'react'
import Image from 'next/image'
import { DictionaryType } from '../types'
import { SvgIcon, hasSvgIcon } from '../icons'
import { FaApple, FaCheckCircle, FaExternalLinkAlt, FaGooglePlay } from 'react-icons/fa'

export const Projects = ({
    projects,
}: {
    projects: DictionaryType['projects']
}) => {
    return (
        <div className="space-y-12 text-gray-900 dark:text-gray-100">
            {/* Section Header */}
            <div className="text-center space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold font-['Inter'] text-gray-900 dark:text-gray-100">
                    {projects.title}
                </h2>
                <div className="w-32 h-1 bg-sky-400 dark:bg-purple-500 mx-auto rounded-full"></div>
                <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    {projects.subtitle}
                </p>
            </div>

            <div className="grid gap-8 max-w-5xl mx-auto">
                {projects.items.map((project, index) => (
                    <article
                        key={index}
                        className="group relative rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 shadow-md hover:shadow-xl transition-all duration-300 p-6 md:p-8"
                    >
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Project visual */}
                            <div className="flex-shrink-0 mx-auto md:mx-0">
                                <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                                    <Image
                                        src={project.image}
                                        alt={`${project.name} logo`}
                                        width={320}
                                        height={320}
                                        className="object-contain w-full h-full p-4 transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Project details */}
                            <div className="flex-1 space-y-5 text-center md:text-left">
                                <div className="space-y-1">
                                    <h3 className="text-2xl md:text-3xl font-bold font-['Inter'] text-gray-900 dark:text-gray-100">
                                        {project.name}
                                    </h3>
                                    <p className="text-sky-700 dark:text-sky-300 font-semibold text-lg">
                                        {project.tagline}
                                    </p>
                                </div>

                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-justify md:text-left">
                                    {project.description}
                                </p>

                                {/* Highlights */}
                                <div className="space-y-3">
                                    <h4 className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider font-['Inter']">
                                        {projects.highlights_title}
                                    </h4>
                                    <ul className="grid sm:grid-cols-2 gap-2 text-left">
                                        {project.highlights.map(
                                            (highlight, highlightIndex) => (
                                                <li
                                                    key={highlightIndex}
                                                    className="flex items-start gap-2 text-gray-800 dark:text-gray-100"
                                                >
                                                    <FaCheckCircle className="text-emerald-500 dark:text-emerald-400 mt-1 flex-shrink-0" />
                                                    <span>
                                                        {highlight}
                                                    </span>
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div className="space-y-3">
                                    <h4 className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider font-['Inter']">
                                        {projects.tech_title}
                                    </h4>
                                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                                        {project.technologies.map(
                                            (tech, techIndex) => (
                                                <div
                                                    key={techIndex}
                                                    className="flex items-center gap-2 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-1"
                                                >
                                                    {hasSvgIcon(tech) &&
                                                        SvgIcon(tech, false)}
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                                                        {tech}
                                                    </span>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                {/* Links */}
                                <div className="flex flex-wrap gap-3 pt-2 justify-center md:justify-start">
                                    <a
                                        href={project.links.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold px-5 py-2.5 transition-colors duration-200"
                                    >
                                        <FaExternalLinkAlt />
                                        {projects.visit}
                                    </a>
                                    {project.links.appStore && (
                                        <a
                                            href={project.links.appStore}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 hover:border-sky-400 dark:hover:border-sky-500 text-gray-800 dark:text-gray-100 font-semibold px-5 py-2.5 transition-colors duration-200"
                                        >
                                            <FaApple size={20} />
                                            {projects.app_store}
                                        </a>
                                    )}
                                    {project.links.googlePlay && (
                                        <a
                                            href={project.links.googlePlay}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 hover:border-sky-400 dark:hover:border-sky-500 text-gray-800 dark:text-gray-100 font-semibold px-5 py-2.5 transition-colors duration-200"
                                        >
                                            <FaGooglePlay size={18} />
                                            {projects.google_play}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}
