"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, MapPin, Calendar, Globe, Github, Linkedin, Briefcase, GraduationCap, Award, Code, FolderOpen, MessageSquare } from "lucide-react";

interface CVPreviewProps {
    data: any;
}

export function CVPreview({ data }: CVPreviewProps) {
    const { personalInfo, education, workExperience, skills, certificates, projects, personalSummary } = data;

    if (!personalInfo?.fullName) {
        return (
            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Preview akan muncul di sini setelah Anda mengisi data pribadi</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-900 border rounded-lg shadow-sm p-6 space-y-6 text-sm">
            {/* Header - Personal Information */}
            <div className="text-center border-b pb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {personalInfo.fullName}
                </h1>

                <div className="flex flex-wrap justify-center gap-3 text-gray-600 dark:text-gray-400 text-xs">
                    {personalInfo.email && (
                        <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.address && (
                        <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{personalInfo.address}</span>
                        </div>
                    )}
                </div>

                {personalInfo.birthPlace && personalInfo.birthDate && (
                    <div className="flex items-center justify-center gap-1 text-gray-600 dark:text-gray-400 text-xs mt-2">
                        <Calendar className="h-3 w-3" />
                        <span>{personalInfo.birthPlace}, {new Date(personalInfo.birthDate).toLocaleDateString('id-ID')}</span>
                    </div>
                )}

                <div className="flex flex-wrap justify-center gap-3 mt-3">
                    {personalInfo.linkedin && (
                        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-xs flex items-center gap-1">
                            <Linkedin className="h-3 w-3" />
                            LinkedIn
                        </a>
                    )}
                    {personalInfo.github && (
                        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800 text-xs flex items-center gap-1">
                            <Github className="h-3 w-3" />
                            GitHub
                        </a>
                    )}
                    {personalInfo.portfolio && (
                        <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-800 text-xs flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            Portfolio
                        </a>
                    )}
                </div>
            </div>

            {/* Personal Summary */}
            {personalSummary?.summaryText && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Ringkasan Diri
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {personalSummary.summaryText}
                    </p>
                </div>
            )}

            {/* Education */}
            {education && education.length > 0 && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        Pendidikan
                    </h2>
                    <div className="space-y-3">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{edu.institutionName}</h3>
                                        <p className="text-gray-700 dark:text-gray-300">{edu.major}</p>
                                        {edu.description && (
                                            <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">{edu.description}</p>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-600 dark:text-gray-400 text-xs">
                                            {edu.startYear} - {edu.endYear}
                                        </p>
                                        {edu.gpa && (
                                            <p className="text-gray-600 dark:text-gray-400 text-xs">IPK: {edu.gpa}</p>
                                        )}
                                        {edu.averageScore && (
                                            <p className="text-gray-600 dark:text-gray-400 text-xs">Nilai: {edu.averageScore}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Work Experience */}
            {workExperience && workExperience.length > 0 && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        Pengalaman Kerja
                    </h2>
                    <div className="space-y-3">
                        {workExperience.map((exp: any, index: number) => (
                            <div key={index} className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{exp.position}</h3>
                                        <p className="text-gray-700 dark:text-gray-300">{exp.company}</p>
                                        {exp.location && (
                                            <p className="text-gray-600 dark:text-gray-400 text-xs flex items-center gap-1">
                                                <MapPin className="h-3 w-3" />
                                                {exp.location}
                                            </p>
                                        )}
                                        {exp.description && (
                                            <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">{exp.description}</p>
                                        )}
                                        {exp.achievements && exp.achievements.length > 0 && (
                                            <ul className="mt-2 space-y-1">
                                                {exp.achievements.map((achievement: string, achIndex: number) => (
                                                    <li key={achIndex} className="text-gray-600 dark:text-gray-400 text-xs">
                                                        • {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-600 dark:text-gray-400 text-xs">
                                            {new Date(exp.startDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'short' })}
                                            {exp.endDate && ` - ${new Date(exp.endDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'short' })}`}
                                        </p>
                                        <Badge variant="secondary" className="text-xs mt-1">
                                            {exp.type}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills */}
            {skills && (skills.hardSkills?.length > 0 || skills.softSkills?.length > 0) && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <Code className="h-4 w-4" />
                        Keahlian
                    </h2>

                    {skills.hardSkills && skills.hardSkills.length > 0 && (
                        <div className="mb-4">
                            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Hard Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.hardSkills.map((skill: any, index: number) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                        {skill.name} ({skill.level})
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {skills.softSkills && skills.softSkills.length > 0 && (
                        <div>
                            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Soft Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.softSkills.map((skill: any, index: number) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                        {skill.name} ({skill.level})
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {skills.languages && skills.languages.length > 0 && (
                        <div className="mt-4">
                            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Bahasa</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.languages.map((lang: any, index: number) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                        {lang.name} ({lang.proficiency})
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Projects */}
            {projects && projects.length > 0 && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <FolderOpen className="h-4 w-4" />
                        Proyek
                    </h2>
                    <div className="space-y-3">
                        {projects.map((project: any, index: number) => (
                            <div key={index} className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{project.name}</h3>
                                    {project.role && (
                                        <p className="text-gray-600 dark:text-gray-400 text-xs">Peran: {project.role}</p>
                                    )}
                                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{project.description}</p>
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {project.technologies.map((tech: string, techIndex: number) => (
                                                <Badge key={techIndex} variant="outline" className="text-xs">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-xs flex items-center gap-1 mt-2">
                                            <Github className="h-3 w-3" />
                                            GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Certificates */}
            {certificates && certificates.length > 0 && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        Sertifikat
                    </h2>
                    <div className="space-y-2">
                        {certificates.map((cert: any, index: number) => (
                            <div key={index} className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{cert.name}</h3>
                                        <p className="text-gray-700 dark:text-gray-300 text-xs">{cert.issuer}</p>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 text-xs">
                                        {new Date(cert.issueDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'short' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}