"use client";

import React from "react";
import { useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare } from "lucide-react";

export function PersonalSummaryForm() {
    const form = useFormContext();
    const summaryValue = form.watch("personalSummary.summaryText") || "";
    const charCount = summaryValue.length;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Ringkasan Diri (Professional Summary)
                </CardTitle>
                <CardDescription>
                    Deskripsi singkat 2-3 kalimat tentang diri Anda secara profesional
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                    control={form.control}
                    name="personalSummary.summaryText"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Ringkasan Diri <span className="text-red-500">*</span></FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Fullstack Web Developer dengan fokus pada Laravel dan React. Berpengalaman membuat aplikasi berbasis CRUD, integrasi payment gateway, dan desain UI modern. Siap berkontribusi dalam tim pengembangan software."
                                    className="min-h-[120px]"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500">
                                    Minimal 50 karakter, maksimal 500 karakter
                                </span>
                                <span className={`${charCount < 50 ? 'text-red-500' : charCount > 500 ? 'text-red-500' : 'text-green-600'}`}>
                                    {charCount}/500 karakter
                                </span>
                            </div>
                        </FormItem>
                    )}
                />

                <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                    <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                        <li>• 2-3 kalimat yang mencerminkan keunggulan Anda</li>
                        <li>• Sebutkan spialisasi dan pengalaman utama</li>
                        <li>• Fokus pada nilai yang bisa Anda berikan ke perusahaan</li>
                        <li>• Hindari kalimat yang terlalu umum atau klise</li>
                    </ul>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">📝 Contoh Ringkasan Diri:</h4>
                    <div className="space-y-3">
                        <div className="p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                <strong>IT Developer:</strong> Fullstack Web Developer dengan 3+ tahun pengalaman mengembangkan aplikasi web menggunakan React, Node.js, dan PostgreSQL. Berpengalaman dalam integrasi API payment gateway dan implementasi sistem otentikasi yang aman.
                            </p>
                        </div>
                        <div className="p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                <strong>UI/UX Designer:</strong> UI/UX Designer dengan passion menciptakan pengalaman pengguna yang intuitif dan estetis. Mahir menggunakan Figma dan Adobe Creative Suite, telah mengerjakan 15+ proyek desain untuk startup dan perusahaan teknologi.
                            </p>
                        </div>
                        <div className="p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                <strong>Marketing:</strong> Digital Marketing Specialist dengan expertise dalam SEO, SEM, dan social media marketing. Berhasil meningkatkan leads sebesar 150% melalui strategi konten dan campaign berbasis data untuk perusahaan B2B.
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}