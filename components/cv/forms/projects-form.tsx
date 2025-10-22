"use client";

import React, { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Plus, Trash2, ExternalLink, Code, Calendar } from "lucide-react";

interface ProjectItem {
    id?: string;
    name: string;
    description: string;
    technologies: string[];
    startDate?: string;
    endDate?: string;
    githubUrl?: string;
    demoUrl?: string;
    projectUrl?: string;
    features?: string[];
    role?: string;
    teamSize?: number;
}

export function ProjectsForm() {
    const form = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "projects",
    });

    const addProject = () => {
        const newProject: ProjectItem = {
            name: "",
            description: "",
            technologies: [],
            startDate: "",
            endDate: "",
            githubUrl: "",
            demoUrl: "",
            projectUrl: "",
            features: [],
            role: "",
            teamSize: undefined,
        };
        append(newProject);
    };

    const removeProject = (index: number) => {
        remove(index);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FolderOpen className="h-5 w-5" />
                        Proyek & Portofolio
                    </CardTitle>
                    <CardDescription>
                        Proyek yang pernah Anda kerjakan (akademik, personal, atau freelance)
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={addProject}
                        className="flex items-center gap-2 mb-6"
                    >
                        <Plus className="h-4 w-4" />
                        Tambah Proyek
                    </Button>

                    {fields.length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">Belum ada data proyek</p>
                            <p className="text-sm text-gray-400">
                                Tambahkan proyek untuk menampilkan kemampuan praktis Anda
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {fields.map((field, index) => (
                                <Card key={field.id} className="relative">
                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg">
                                                Proyek #{index + 1}
                                            </CardTitle>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => removeProject(index)}
                                                className="flex items-center gap-1"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Hapus
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.name`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nama Proyek <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Kantin App - Aplikasi Pemesanan Makanan"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.role`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Peran Anda</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Full Stack Developer"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name={`projects.${index}.description`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Deskripsi Proyek <span className="text-red-500">*</span></FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Jelaskan apa proyek ini, masalah yang diselesaikan, dan target pengguna..."
                                                            className="min-h-[100px]"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name={`projects.${index}.technologies`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="flex items-center gap-2">
                                                        <Code className="h-4 w-4" />
                                                        Teknologi <span className="text-red-500">*</span>
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="React Native, Firebase, Redux (pisahkan dengan koma)"
                                                            {...field}
                                                            onChange={(e) => {
                                                                const technologies = e.target.value
                                                                    .split(',')
                                                                    .map(tech => tech.trim())
                                                                    .filter(tech => tech.length > 0);
                                                                field.onChange(technologies);
                                                            }}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                    <p className="text-sm text-gray-500">
                                                        Pisahkan teknologi dengan koma
                                                    </p>
                                                </FormItem>
                                            )}
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.startDate`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <Calendar className="h-4 w-4" />
                                                            Tanggal Mulai
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="date"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.endDate`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Tanggal Selesai</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="date"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.githubUrl`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <ExternalLink className="h-4 w-4" />
                                                            GitHub URL
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="url"
                                                                placeholder="https://github.com/username/project"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.demoUrl`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Demo URL</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="url"
                                                                placeholder="https://project-demo.com"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`projects.${index}.teamSize`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Ukuran Tim</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="number"
                                                                placeholder="3"
                                                                min="1"
                                                                {...field}
                                                                onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                            <li>• Fokus pada proyek yang relevan dengan posisi yang dilamar</li>
                            <li>• Jelaskan masalah yang diselesaikan dan dampaknya</li>
                            <li>• Sertakan link GitHub atau demo yang bisa diakses</li>
                            <li>• Proyek akademik, freelance, atau personal semuanya bernilai</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}