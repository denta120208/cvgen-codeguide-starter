"use client";

import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Save, Eye, Download, FileText, User, GraduationCap, Briefcase, Award, Code, FolderOpen, MessageSquare } from "lucide-react";
import { toast } from "sonner";

import { PersonalInfoForm } from "./forms/personal-info-form";
import { EducationForm } from "./forms/education-form";
import { WorkExperienceForm } from "./forms/work-experience-form";
import { SkillsForm } from "./forms/skills-form";
import { CertificatesForm } from "./forms/certificates-form";
import { ProjectsForm } from "./forms/projects-form";
import { PersonalSummaryForm } from "./forms/personal-summary-form";
import { CVPreview } from "./preview/cv-preview";

// Form validation schema combining all sections
const cvFormSchema = z.object({
    personalInfo: z.object({
        fullName: z.string().min(1, "Nama lengkap wajib diisi"),
        birthPlace: z.string().min(1, "Tempat lahir wajib diisi"),
        birthDate: z.string(),
        address: z.string().min(1, "Alamat wajib diisi"),
        phone: z.string().min(10, "Nomor telepon minimal 10 digit"),
        email: z.string().email("Format email tidak valid"),
        linkedin: z.string().optional(),
        github: z.string().optional(),
        portfolio: z.string().optional(),
    }),
    education: z.array(z.object({
        id: z.string().optional(),
        institutionName: z.string().min(1, "Nama institusi wajib diisi"),
        major: z.string().min(1, "Jurusan wajib diisi"),
        startYear: z.number(),
        endYear: z.number(),
        gpa: z.number().optional(),
        averageScore: z.number().optional(),
        description: z.string().optional(),
    })),
    workExperience: z.array(z.object({
        id: z.string().optional(),
        company: z.string().min(1, "Nama perusahaan wajib diisi"),
        position: z.string().min(1, "Posisi wajib diisi"),
        startDate: z.string(),
        endDate: z.string().optional(),
        location: z.string().optional(),
        description: z.string().optional(),
        achievements: z.array(z.string()).optional(),
        type: z.string(),
    })),
    skills: z.object({
        hardSkills: z.array(z.object({
            name: z.string(),
            level: z.string(),
            category: z.string().optional(),
        })),
        softSkills: z.array(z.object({
            name: z.string(),
            level: z.string(),
        })),
        languages: z.array(z.object({
            name: z.string(),
            proficiency: z.string(),
        })),
    }),
    certificates: z.array(z.object({
        id: z.string().optional(),
        name: z.string().min(1, "Nama sertifikat wajib diisi"),
        issuer: z.string().min(1, "Penerbit wajib diisi"),
        issueDate: z.string(),
        expiryDate: z.string().optional(),
        credentialId: z.string().optional(),
        credentialUrl: z.string().optional(),
        description: z.string().optional(),
    })),
    projects: z.array(z.object({
        id: z.string().optional(),
        name: z.string().min(1, "Nama proyek wajib diisi"),
        description: z.string().min(1, "Deskripsi proyek wajib diisi"),
        technologies: z.array(z.string()),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        githubUrl: z.string().optional(),
        demoUrl: z.string().optional(),
        projectUrl: z.string().optional(),
        features: z.array(z.string()).optional(),
        role: z.string().optional(),
        teamSize: z.number().optional(),
    })),
    personalSummary: z.object({
        summaryText: z.string().min(50, "Ringkasan diri minimal 50 karakter"),
    }),
});

type CVFormData = z.infer<typeof cvFormSchema>;

interface CVFormProps {
    initialData?: Partial<CVFormData>;
    onSave?: (data: CVFormData) => void;
    onPreviewChange?: (data: CVFormData) => void;
}

export function CVForm({ initialData, onSave, onPreviewChange }: CVFormProps) {
    const [activeTab, setActiveTab] = useState("personal");
    const [isSaving, setIsSaving] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [completionStatus, setCompletionStatus] = useState({
        personalInfo: false,
        education: false,
        workExperience: false,
        skills: false,
        certificates: false,
        projects: false,
        personalSummary: false,
    });

    const methods = useForm<CVFormData>({
        resolver: zodResolver(cvFormSchema),
        defaultValues: {
            personalInfo: {
                fullName: "",
                birthPlace: "",
                birthDate: "",
                address: "",
                phone: "",
                email: "",
                linkedin: "",
                github: "",
                portfolio: "",
            },
            education: [],
            workExperience: [],
            skills: {
                hardSkills: [],
                softSkills: [],
                languages: [],
            },
            certificates: [],
            projects: [],
            personalSummary: {
                summaryText: "",
            },
            ...initialData,
        },
    });

    const { watch, setValue, getValues } = methods;
    const formData = watch();

    // Calculate completion status
    useEffect(() => {
        const status = {
            personalInfo: !!formData.personalInfo?.fullName && !!formData.personalInfo?.email,
            education: formData.education?.length > 0,
            workExperience: formData.workExperience?.length > 0,
            skills: formData.skills?.hardSkills?.length > 0 || formData.skills?.softSkills?.length > 0,
            certificates: formData.certificates?.length > 0,
            projects: formData.projects?.length > 0,
            personalSummary: !!formData.personalSummary?.summaryText && formData.personalSummary.summaryText.length >= 50,
        };
        setCompletionStatus(status);
    }, [formData]);

    // Auto-save functionality
    useEffect(() => {
        const timer = setTimeout(() => {
            if (Object.values(completionStatus).some(Boolean)) {
                handleAutoSave();
            }
        }, 2000); // 2 seconds delay

        return () => clearTimeout(timer);
    }, [formData]);

    // Update preview when form data changes
    useEffect(() => {
        onPreviewChange?.(formData);
    }, [formData, onPreviewChange]);

    const handleAutoSave = async () => {
        try {
            setIsSaving(true);
            // Here you would call your API to save the data
            // await saveCVData(formData);
            console.log("Auto-saving CV data:", formData);
        } catch (error) {
            console.error("Auto-save failed:", error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            const isValid = await methods.trigger();

            if (!isValid) {
                toast.error("Mohon lengkapi semua field yang wajib diisi");
                return;
            }

            const data = getValues();
            onSave?.(data);

            // Here you would call your API to save the data
            // await saveCVData(data);

            toast.success("CV berhasil disimpan!");
        } catch (error) {
            toast.error("Gagal menyimpan CV. Silakan coba lagi.");
            console.error("Save failed:", error);
        } finally {
            setIsSaving(false);
        }
    };

    const calculateCompletionPercentage = () => {
        const completedSections = Object.values(completionStatus).filter(Boolean).length;
        return Math.round((completedSections / Object.keys(completionStatus).length) * 100);
    };

    const completionPercentage = calculateCompletionPercentage();

    const tabs = [
        { id: "personal", label: "Data Pribadi", icon: User, completed: completionStatus.personalInfo },
        { id: "education", label: "Pendidikan", icon: GraduationCap, completed: completionStatus.education },
        { id: "experience", label: "Pengalaman", icon: Briefcase, completed: completionStatus.workExperience },
        { id: "skills", label: "Keahlian", icon: Code, completed: completionStatus.skills },
        { id: "certificates", label: "Sertifikat", icon: Award, completed: completionStatus.certificates },
        { id: "projects", label: "Proyek", icon: FolderOpen, completed: completionStatus.projects },
        { id: "summary", label: "Ringkasan", icon: MessageSquare, completed: completionStatus.personalSummary },
    ];

    return (
        <div className="container mx-auto p-6 max-w-7xl">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Generator CV Profesional
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Lengkapi data diri Anda untuk membuat CV yang profesional
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            onClick={() => setShowPreview(!showPreview)}
                            className="flex items-center gap-2"
                        >
                            <Eye className="h-4 w-4" />
                            {showPreview ? "Sembunyikan" : "Lihat"} Preview
                        </Button>
                        <Button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center gap-2"
                        >
                            <Save className="h-4 w-4" />
                            {isSaving ? "Menyimpan..." : "Simpan"}
                        </Button>
                    </div>
                </div>

                {/* Progress Bar */}
                <Card className="mb-6">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Progress CV</span>
                            <span className="text-sm font-medium">{completionPercentage}%</span>
                        </div>
                        <Progress value={completionPercentage} className="h-2" />
                        <div className="flex flex-wrap gap-2 mt-4">
                            {tabs.map((tab) => (
                                <Badge
                                    key={tab.id}
                                    variant={tab.completed ? "default" : "secondary"}
                                    className="flex items-center gap-1"
                                >
                                    <tab.icon className="h-3 w-3" />
                                    {tab.label}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div className="lg:col-span-1">
                    <FormProvider {...methods}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                <TabsList className="grid w-full grid-cols-4 h-auto">
                                    {tabs.slice(0, 4).map((tab) => (
                                        <TabsTrigger
                                            key={tab.id}
                                            value={tab.id}
                                            className="flex flex-col items-center gap-1 p-2 text-xs"
                                        >
                                            <tab.icon className="h-4 w-4" />
                                            <span>{tab.label}</span>
                                        </TabsTrigger>
                                    ))}
                                </TabsList>

                                <TabsList className="grid w-full grid-cols-3 h-auto mt-2">
                                    {tabs.slice(4).map((tab) => (
                                        <TabsTrigger
                                            key={tab.id}
                                            value={tab.id}
                                            className="flex flex-col items-center gap-1 p-2 text-xs"
                                        >
                                            <tab.icon className="h-4 w-4" />
                                            <span>{tab.label}</span>
                                        </TabsTrigger>
                                    ))}
                                </TabsList>

                                <div className="mt-6">
                                    <TabsContent value="personal">
                                        <PersonalInfoForm />
                                    </TabsContent>

                                    <TabsContent value="education">
                                        <EducationForm />
                                    </TabsContent>

                                    <TabsContent value="experience">
                                        <WorkExperienceForm />
                                    </TabsContent>

                                    <TabsContent value="skills">
                                        <SkillsForm />
                                    </TabsContent>

                                    <TabsContent value="certificates">
                                        <CertificatesForm />
                                    </TabsContent>

                                    <TabsContent value="projects">
                                        <ProjectsForm />
                                    </TabsContent>

                                    <TabsContent value="summary">
                                        <PersonalSummaryForm />
                                    </TabsContent>
                                </div>
                            </Tabs>
                        </form>
                    </FormProvider>
                </div>

                {/* Preview Section */}
                <div className="lg:col-span-1">
                    {showPreview && (
                        <div className="sticky top-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <FileText className="h-5 w-5" />
                                        Preview CV
                                    </CardTitle>
                                    <CardDescription>
                                        Preview real-time CV Anda akan muncul di sini
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <CVPreview data={formData} />
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}