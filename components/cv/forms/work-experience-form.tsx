"use client";

import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Plus, Trash2, MapPin, Calendar, Target } from "lucide-react";

interface WorkExperienceItem {
    id?: string;
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    location?: string;
    description?: string;
    achievements?: string[];
    type: string;
}

export function WorkExperienceForm() {
    const form = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "workExperience",
    });

    const addWorkExperience = (type: string) => {
        const newExperience: WorkExperienceItem = {
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            location: "",
            description: "",
            achievements: [],
            type,
        };
        append(newExperience);
    };

    const removeWorkExperience = (index: number) => {
        remove(index);
    };

    const experienceTypes = [
        { value: "full-time", label: "Full Time" },
        { value: "part-time", label: "Part Time" },
        { value: "internship", label: "Magang" },
        { value: "freelance", label: "Freelance" },
        { value: "project", label: "Proyek" },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5" />
                        Pengalaman Kerja/Magang
                    </CardTitle>
                    <CardDescription>
                        Pengalaman kerja, magang, atau proyek yang pernah Anda lakukan
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Add Experience Buttons */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {experienceTypes.map((type) => (
                            <Button
                                key={type.value}
                                type="button"
                                variant="outline"
                                onClick={() => addWorkExperience(type.value)}
                                className="flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                Tambah {type.label}
                            </Button>
                        ))}
                    </div>

                    {fields.length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">Belum ada data pengalaman kerja</p>
                            <p className="text-sm text-gray-400">
                                Tidak masalah jika belum ada pengalaman kerja formal. Anda bisa menambahkan proyek atau magang.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {fields.map((field, index) => (
                                <Card key={field.id} className="relative">
                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg">
                                                Pengalaman #{index + 1}
                                            </CardTitle>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => removeWorkExperience(index)}
                                                className="flex items-center gap-1"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Hapus
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Nama Perusahaan */}
                                            <FormField
                                                control={form.control}
                                                name={`workExperience.${index}.company`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nama Perusahaan/Proyek <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="PT Teknologi Nusantara"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Posisi */}
                                            <FormField
                                                control={form.control}
                                                name={`workExperience.${index}.position`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Posisi/Jabatan <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Web Developer"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            {/* Tanggal Mulai */}
                                            <FormField
                                                control={form.control}
                                                name={`workExperience.${index}.startDate`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <Calendar className="h-4 w-4" />
                                                            Tanggal Mulai <span className="text-red-500">*</span>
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

                                            {/* Tanggal Selesai */}
                                            <FormField
                                                control={form.control}
                                                name={`workExperience.${index}.endDate`}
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
                                                        <p className="text-sm text-gray-500">
                                                            Kosongkan jika masih bekerja
                                                        </p>
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Lokasi */}
                                            <FormField
                                                control={form.control}
                                                name={`workExperience.${index}.location`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <MapPin className="h-4 w-4" />
                                                            Lokasi
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Jakarta Selatan"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* Tipe Pengalaman */}
                                        <FormField
                                            control={form.control}
                                            name={`workExperience.${index}.type`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Tipe Pengalaman</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Pilih tipe pengalaman" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            {experienceTypes.map((type) => (
                                                                <SelectItem key={type.value} value={type.value}>
                                                                    {type.label}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* Deskripsi */}
                                        <FormField
                                            control={form.control}
                                            name={`workExperience.${index}.description`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Deskripsi Pekerjaan</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Jelaskan tanggung jawab dan pekerjaan yang Anda lakukan..."
                                                            className="min-h-[100px]"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* Pencapaian */}
                                        <FormField
                                            control={form.control}
                                            name={`workExperience.${index}.achievements`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="flex items-center gap-2">
                                                        <Target className="h-4 w-4" />
                                                        Pencapaian (Opsional)
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="List pencapaian Anda (pisahkan dengan baris baru):&#10;- Meningkatkan performa website sebesar 40%&#10;- Berhasil menyelesaikan 3 proyek tepat waktu&#10;- Mendapatkan penghargaan karyawan terbaik"
                                                            className="min-h-[120px]"
                                                            {...field}
                                                            onChange={(e) => {
                                                                const achievements = e.target.value
                                                                    .split('\n')
                                                                    .filter(line => line.trim())
                                                                    .map(line => line.replace(/^[-•]\s*/, '').trim());
                                                                field.onChange(achievements);
                                                            }}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                    <p className="text-sm text-gray-500">
                                                        Gunakan format bullet point, pisahkan dengan baris baru
                                                    </p>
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
                            <li>• Fokus pada pencapaian, bukan hanya tanggung jawab</li>
                            <li>• Gunakan angka untuk mengukur kesuksesan (misal: "meningkatkan 40%")</li>
                            <li>• Untuk mahasiswa: proyek kuliah, magang, atau freelance sangat bernilai</li>
                            <li>• Sesuaikan deskripsi dengan posisi yang Anda lamar</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}