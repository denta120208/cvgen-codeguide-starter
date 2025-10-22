"use client";

import React from "react";
import { useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { User, Calendar, MapPin, Phone, Mail, Globe, Github, Linkedin } from "lucide-react";

export function PersonalInfoForm() {
    const form = useFormContext();

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Data Pribadi
                </CardTitle>
                <CardDescription>
                    Informasi dasar tentang diri Anda. Ini adalah bagian pertama yang akan dilihat oleh recruiter.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nama Lengkap */}
                    <FormField
                        control={form.control}
                        name="personalInfo.fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Nama Lengkap <span className="text-red-500">*</span>
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="John Doe"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Tempat Lahir */}
                    <FormField
                        control={form.control}
                        name="personalInfo.birthPlace"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    Tempat Lahir <span className="text-red-500">*</span>
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="Jakarta"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Tanggal Lahir */}
                    <FormField
                        control={form.control}
                        name="personalInfo.birthDate"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    Tanggal Lahir <span className="text-red-500">*</span>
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

                    {/* Nomor Telepon */}
                    <FormField
                        control={form.control}
                        name="personalInfo.phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    Nomor Telepon (WhatsApp) <span className="text-red-500">*</span>
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="+62 812-3456-7890"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Email */}
                    <FormField
                        control={form.control}
                        name="personalInfo.email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    Email Profesional <span className="text-red-500">*</span>
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="john.doe@example.com"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                {/* Alamat */}
                <FormField
                    control={form.control}
                    name="personalInfo.address"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                Alamat Domisili <span className="text-red-500">*</span>
                            </FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta"
                                    className="min-h-[80px]"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            <p className="text-sm text-gray-500">
                                Cukup kota + kecamatan, tidak perlu alamat lengkap
                            </p>
                        </FormItem>
                    )}
                />

                {/* Optional Fields */}
                <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Profil Online (Opsional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* LinkedIn */}
                        <FormField
                            control={form.control}
                            name="personalInfo.linkedin"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="flex items-center gap-2">
                                        <Linkedin className="h-4 w-4" />
                                        LinkedIn
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="https://linkedin.com/in/johndoe"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* GitHub */}
                        <FormField
                            control={form.control}
                            name="personalInfo.github"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="flex items-center gap-2">
                                        <Github className="h-4 w-4" />
                                        GitHub
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="https://github.com/johndoe"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Portofolio */}
                        <FormField
                            control={form.control}
                            name="personalInfo.portfolio"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="flex items-center gap-2">
                                        <Globe className="h-4 w-4" />
                                        Portofolio
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="https://johndoe.dev"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* Tips */}
                <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                    <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                        <li>• Gunakan email profesional (nama.lengkap@email.com)</li>
                        <li>• Nomor telepon yang aktif dan bisa dihubungi</li>
                        <li>• Hindari mencantumkan NIK, status pernikahan, atau agama</li>
                        <li>• Pastikan profil LinkedIn sudah lengkap jika dicantumkan</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}