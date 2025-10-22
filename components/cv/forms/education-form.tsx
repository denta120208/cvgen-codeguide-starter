"use client";

import React, { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Plus, Trash2, Calendar } from "lucide-react";

interface EducationItem {
    id?: string;
    institutionName: string;
    major: string;
    startYear: number;
    endYear: number;
    gpa?: number;
    averageScore?: number;
    description?: string;
}

export function EducationForm() {
    const form = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "education",
    });

    const [educationType, setEducationType] = useState<"university" | "school">("university");

    const addEducation = (type: "university" | "school") => {
        const newEducation: EducationItem = {
            institutionName: "",
            major: "",
            startYear: new Date().getFullYear(),
            endYear: new Date().getFullYear(),
            gpa: type === "university" ? undefined : undefined,
            averageScore: type === "school" ? undefined : undefined,
            description: "",
        };
        append(newEducation);
    };

    const removeEducation = (index: number) => {
        remove(index);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5" />
                        Pendidikan
                    </CardTitle>
                    <CardDescription>
                        Riwayat pendidikan Anda, dari yang terbaru hingga yang lama
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Add Education Buttons */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => addEducation("university")}
                            className="flex items-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Tambah Pendidikan Universitas
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => addEducation("school")}
                            className="flex items-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Tambah Pendidikan Sekolah
                        </Button>
                    </div>

                    {fields.length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                            <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">Belum ada data pendidikan</p>
                            <p className="text-sm text-gray-400">
                                Klik tombol di atas untuk menambahkan riwayat pendidikan
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {fields.map((field, index) => (
                                <Card key={field.id} className="relative">
                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg">
                                                Pendidikan #{index + 1}
                                            </CardTitle>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => removeEducation(index)}
                                                className="flex items-center gap-1"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Hapus
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Nama Institusi */}
                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.institutionName`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nama Institusi <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Universitas Indonesia"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Jurusan */}
                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.major`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Jurusan <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Teknik Informatika"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Tahun Mulai */}
                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.startYear`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <Calendar className="h-4 w-4" />
                                                            Tahun Mulai <span className="text-red-500">*</span>
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="number"
                                                                placeholder="2020"
                                                                min="1950"
                                                                max={new Date().getFullYear()}
                                                                {...field}
                                                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Tahun Selesai */}
                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.endYear`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Tahun Selesai <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="number"
                                                                placeholder="2024"
                                                                min="1950"
                                                                max={new Date().getFullYear() + 10}
                                                                {...field}
                                                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* GPA or Average Score */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.gpa`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>IPK (Opsional)</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="number"
                                                                placeholder="3.85"
                                                                step="0.01"
                                                                min="0"
                                                                max="4"
                                                                {...field}
                                                                onChange={(e) => field.onChange(parseFloat(e.target.value) || undefined)}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                        <p className="text-sm text-gray-500">
                                                            Skala 4.0, disarankan jika ≥ 3.00
                                                        </p>
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`education.${index}.averageScore`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nilai Rata-rata (Opsional)</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="number"
                                                                placeholder="88"
                                                                min="0"
                                                                max="100"
                                                                {...field}
                                                                onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                        <p className="text-sm text-gray-500">
                                                            Untuk sekolah (skala 100)
                                                        </p>
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* Deskripsi */}
                                        <FormField
                                            control={form.control}
                                            name={`education.${index}.description`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Deskripsi (Opsional)</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Pencapaian akademik, organisasi, kegiatan ekstrakurikuler, dll."
                                                            className="min-h-[80px]"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Tips */}
                    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                            <li>• Tulis dari pendidikan terbaru hingga yang lama</li>
                            <li>• Cantumkan IPK jika ≥ 3.00 (skala 4.0)</li>
                            <li>• Untuk SMA/SMK, cantumkan jurusan dan nilai rata-rata</li>
                            <li>• Tambahkan pencapaian relevan (juara kelas, organisasi, dll)</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}