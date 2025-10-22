"use client";

import React, { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Award, Plus, Trash2, Calendar, ExternalLink } from "lucide-react";

interface CertificateItem {
    id?: string;
    name: string;
    issuer: string;
    issueDate: string;
    expiryDate?: string;
    credentialId?: string;
    credentialUrl?: string;
    description?: string;
}

export function CertificatesForm() {
    const form = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "certificates",
    });

    const addCertificate = () => {
        const newCertificate: CertificateItem = {
            name: "",
            issuer: "",
            issueDate: "",
            expiryDate: "",
            credentialId: "",
            credentialUrl: "",
            description: "",
        };
        append(newCertificate);
    };

    const removeCertificate = (index: number) => {
        remove(index);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5" />
                        Sertifikat & Penghargaan
                    </CardTitle>
                    <CardDescription>
                        Sertifikat pelatihan, kompetisi, atau penghargaan yang pernah Anda dapatkan
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={addCertificate}
                        className="flex items-center gap-2 mb-6"
                    >
                        <Plus className="h-4 w-4" />
                        Tambah Sertifikat
                    </Button>

                    {fields.length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">Belum ada data sertifikat</p>
                            <p className="text-sm text-gray-400">
                                Tambahkan sertifikat pelatihan, kompetisi, atau penghargaan yang relevan
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {fields.map((field, index) => (
                                <Card key={field.id} className="relative">
                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg">
                                                Sertifikat #{index + 1}
                                            </CardTitle>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => removeCertificate(index)}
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
                                                name={`certificates.${index}.name`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nama Sertifikat <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="JavaScript Algorithms and Data Structures"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`certificates.${index}.issuer`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Penerbit <span className="text-red-500">*</span></FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="freeCodeCamp"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`certificates.${index}.issueDate`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <Calendar className="h-4 w-4" />
                                                            Tanggal Terbit <span className="text-red-500">*</span>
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
                                                name={`certificates.${index}.expiryDate`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Tanggal Kadaluarsa</FormLabel>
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

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name={`certificates.${index}.credentialId`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>ID Kredensial</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="ABC123XYZ"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`certificates.${index}.credentialUrl`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <ExternalLink className="h-4 w-4" />
                                                            URL Kredensial
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="url"
                                                                placeholder="https://certificate.example.com/verify/ABC123"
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
                                            name={`certificates.${index}.description`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Deskripsi</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Deskripsi singkat tentang sertifikat atau pencapaian Anda..."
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

                    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Tips:</h4>
                        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                            <li>• Sertifikat dari platform terkenal (Coursera, Udemy, Dicoding, dll)</li>
                            <li>• Sertifikat kompetisi atau olimpiade</li>
                            <li>• Sertifikat magang atau pelatihan perusahaan</li>
                            <li>• Pastikan sertifikat masih berlaku (jika ada masa kadaluarsa)</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}