"use client";

import React, { useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Code, Plus, Trash2, Languages, Brain } from "lucide-react";

interface SkillItem {
    name: string;
    level: string;
    category?: string;
}

interface LanguageItem {
    name: string;
    proficiency: string;
}

export function SkillsForm() {
    const form = useFormContext();
    const hardSkills = useWatch({ control: form.control, name: "skills.hardSkills" }) || [];
    const softSkills = useWatch({ control: form.control, name: "skills.softSkills" }) || [];
    const languages = useWatch({ control: form.control, name: "skills.languages" }) || [];

    const [newHardSkill, setNewHardSkill] = useState<SkillItem>({ name: "", level: "intermediate", category: "" });
    const [newSoftSkill, setNewSoftSkill] = useState<SkillItem>({ name: "", level: "intermediate" });
    const [newLanguage, setNewLanguage] = useState<LanguageItem>({ name: "", proficiency: "conversational" });

    const skillLevels = [
        { value: "beginner", label: "Beginner" },
        { value: "intermediate", label: "Intermediate" },
        { value: "advanced", label: "Advanced" },
        { value: "expert", label: "Expert" },
    ];

    const languageProficiencies = [
        { value: "basic", label: "Basic" },
        { value: "conversational", label: "Conversational" },
        { value: "fluent", label: "Fluent" },
        { value: "native", label: "Native" },
    ];

    const skillCategories = [
        "Programming Language",
        "Framework/Library",
        "Database",
        "Tools/Software",
        "Design",
        "Cloud/DevOps",
        "Other"
    ];

    const addHardSkill = () => {
        if (newHardSkill.name.trim()) {
            const currentSkills = form.getValues("skills.hardSkills") || [];
            form.setValue("skills.hardSkills", [...currentSkills, newHardSkill]);
            setNewHardSkill({ name: "", level: "intermediate", category: "" });
        }
    };

    const removeHardSkill = (index: number) => {
        const currentSkills = form.getValues("skills.hardSkills") || [];
        form.setValue("skills.hardSkills", currentSkills.filter((_: any, i: number) => i !== index));
    };

    const addSoftSkill = () => {
        if (newSoftSkill.name.trim()) {
            const currentSkills = form.getValues("skills.softSkills") || [];
            form.setValue("skills.softSkills", [...currentSkills, newSoftSkill]);
            setNewSoftSkill({ name: "", level: "intermediate" });
        }
    };

    const removeSoftSkill = (index: number) => {
        const currentSkills = form.getValues("skills.softSkills") || [];
        form.setValue("skills.softSkills", currentSkills.filter((_: any, i: number) => i !== index));
    };

    const addLanguage = () => {
        if (newLanguage.name.trim()) {
            const currentLanguages = form.getValues("skills.languages") || [];
            form.setValue("skills.languages", [...currentLanguages, newLanguage]);
            setNewLanguage({ name: "", proficiency: "conversational" });
        }
    };

    const removeLanguage = (index: number) => {
        const currentLanguages = form.getValues("skills.languages") || [];
        form.setValue("skills.languages", currentLanguages.filter((_: any, i: number) => i !== index));
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        Keahlian
                    </CardTitle>
                    <CardDescription>
                        Hard skills, soft skills, dan kemampuan bahasa yang Anda kuasai
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Hard Skills */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Hard Skills</h3>

                        {/* Add Hard Skill Form */}
                        <div className="border rounded-lg p-4 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <Input
                                    placeholder="Nama skill (misal: JavaScript)"
                                    value={newHardSkill.name}
                                    onChange={(e) => setNewHardSkill({ ...newHardSkill, name: e.target.value })}
                                />
                                <Select
                                    value={newHardSkill.level}
                                    onValueChange={(value) => setNewHardSkill({ ...newHardSkill, level: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {skillLevels.map((level) => (
                                            <SelectItem key={level.value} value={level.value}>
                                                {level.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select
                                    value={newHardSkill.category}
                                    onValueChange={(value) => setNewHardSkill({ ...newHardSkill, category: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {skillCategories.map((category) => (
                                            <SelectItem key={category} value={category}>
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button
                                type="button"
                                onClick={addHardSkill}
                                className="w-full"
                                disabled={!newHardSkill.name.trim()}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Tambah Hard Skill
                            </Button>
                        </div>

                        {/* Hard Skills List */}
                        {hardSkills.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="font-medium">Daftar Hard Skills:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {hardSkills.map((skill: SkillItem, index: number) => (
                                        <Badge
                                            key={index}
                                            variant="secondary"
                                            className="flex items-center gap-1 px-3 py-1"
                                        >
                                            <span>{skill.name}</span>
                                            <span className="text-xs opacity-75">({skill.level})</span>
                                            {skill.category && (
                                                <span className="text-xs opacity-60">- {skill.category}</span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => removeHardSkill(index)}
                                                className="ml-1 text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Soft Skills */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Brain className="h-5 w-5" />
                            Soft Skills
                        </h3>

                        {/* Add Soft Skill Form */}
                        <div className="border rounded-lg p-4 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <Input
                                    placeholder="Nama soft skill (misal: Communication)"
                                    value={newSoftSkill.name}
                                    onChange={(e) => setNewSoftSkill({ ...newSoftSkill, name: e.target.value })}
                                />
                                <Select
                                    value={newSoftSkill.level}
                                    onValueChange={(value) => setNewSoftSkill({ ...newSoftSkill, level: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {skillLevels.map((level) => (
                                            <SelectItem key={level.value} value={level.value}>
                                                {level.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button
                                type="button"
                                onClick={addSoftSkill}
                                className="w-full"
                                disabled={!newSoftSkill.name.trim()}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Tambah Soft Skill
                            </Button>
                        </div>

                        {/* Soft Skills List */}
                        {softSkills.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="font-medium">Daftar Soft Skills:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {softSkills.map((skill: SkillItem, index: number) => (
                                        <Badge
                                            key={index}
                                            variant="outline"
                                            className="flex items-center gap-1 px-3 py-1"
                                        >
                                            <span>{skill.name}</span>
                                            <span className="text-xs opacity-75">({skill.level})</span>
                                            <button
                                                type="button"
                                                onClick={() => removeSoftSkill(index)}
                                                className="ml-1 text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Languages */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Languages className="h-5 w-5" />
                            Bahasa
                        </h3>

                        {/* Add Language Form */}
                        <div className="border rounded-lg p-4 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <Input
                                    placeholder="Nama bahasa (misal: English)"
                                    value={newLanguage.name}
                                    onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
                                />
                                <Select
                                    value={newLanguage.proficiency}
                                    onValueChange={(value) => setNewLanguage({ ...newLanguage, proficiency: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Proficiency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {languageProficiencies.map((prof) => (
                                            <SelectItem key={prof.value} value={prof.value}>
                                                {prof.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button
                                type="button"
                                onClick={addLanguage}
                                className="w-full"
                                disabled={!newLanguage.name.trim()}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Tambah Bahasa
                            </Button>
                        </div>

                        {/* Languages List */}
                        {languages.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="font-medium">Daftar Bahasa:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {languages.map((language: LanguageItem, index: number) => (
                                        <Badge
                                            key={index}
                                            variant="secondary"
                                            className="flex items-center gap-1 px-3 py-1"
                                        >
                                            <span>{language.name}</span>
                                            <span className="text-xs opacity-75">({language.proficiency})</span>
                                            <button
                                                type="button"
                                                onClick={() => removeLanguage(index)}
                                                className="ml-1 text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Tips */}
                    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                            <li>• Hard skills: Teknis spesifik (JavaScript, React, Photoshop, dll)</li>
                            <li>• Soft skills: Interpersonal (Communication, Leadership, Teamwork)</li>
                            <li>• Bahasa: Sebutkan tingkat kefasihan yang realistis</li>
                            <li>• Fokus pada skills yang relevan dengan posisi yang dilamar</li>
                            <li>• Jangan berlebihan - 5-10 hard skills dan 5 soft skills sudah cukup</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}