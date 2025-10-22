"use client";

import React, { useState, useEffect } from "react";
import { CVForm } from "@/components/cv/cv-form";
import { toast } from "sonner";

// Mock data for development
const mockCVData = {
    personalInfo: {
        fullName: "John Doe",
        birthPlace: "Jakarta",
        birthDate: "2000-01-15",
        address: "Jakarta Selatan, DKI Jakarta",
        phone: "+62 812-3456-7890",
        email: "john.doe@example.com",
        linkedin: "https://linkedin.com/in/johndoe",
        github: "https://github.com/johndoe",
        portfolio: "https://johndoe.dev",
    },
    education: [
        {
            id: "1",
            institutionName: "Universitas Indonesia",
            major: "Teknik Informatika",
            startYear: 2020,
            endYear: 2024,
            gpa: 3.85,
            description: "Active in student organizations and programming competitions",
        },
    ],
    workExperience: [
        {
            id: "1",
            company: "PT Teknologi Nusantara",
            position: "Web Developer Intern",
            startDate: "2024-01-15",
            endDate: "2024-03-15",
            location: "Jakarta Selatan",
            description: "Developed web applications using React and Node.js",
            achievements: [
                "Implemented payment gateway integration",
                "Improved website performance by 40%",
                "Built responsive UI components"
            ],
            type: "internship",
        },
    ],
    skills: {
        hardSkills: [
            { name: "JavaScript", level: "advanced", category: "Programming Language" },
            { name: "React", level: "advanced", category: "Framework/Library" },
            { name: "Node.js", level: "intermediate", category: "Framework/Library" },
            { name: "PostgreSQL", level: "intermediate", category: "Database" },
        ],
        softSkills: [
            { name: "Problem Solving", level: "advanced" },
            { name: "Teamwork", level: "advanced" },
            { name: "Communication", level: "intermediate" },
        ],
        languages: [
            { name: "Indonesian", proficiency: "native" },
            { name: "English", proficiency: "fluent" },
        ],
    },
    certificates: [
        {
            id: "1",
            name: "JavaScript Algorithms and Data Structures",
            issuer: "freeCodeCamp",
            issueDate: "2023-06-15",
            credentialUrl: "https://freecodecamp.org/certification",
        },
    ],
    projects: [
        {
            id: "1",
            name: "Kantin App - Aplikasi Pemesanan Makanan",
            description: "Mobile application for school canteen food ordering with real-time order tracking",
            technologies: ["React Native", "Firebase", "Redux", "Tailwind CSS"],
            startDate: "2023-09-01",
            endDate: "2023-12-15",
            githubUrl: "https://github.com/johndoe/kantin-app",
            demoUrl: "https://kantin-app-demo.com",
            features: [
                "User authentication system",
                "Real-time order tracking",
                "Push notifications",
                "Payment integration"
            ],
            role: "Full Stack Developer",
            teamSize: 3,
        },
    ],
    personalSummary: {
        summaryText: "Fullstack Web Developer dengan fokus pada React dan Node.js. Berpengalaman membuat aplikasi berbasis CRUD, integrasi payment gateway, dan desain UI modern. Siap berkontribusi dalam tim pengembangan software.",
    },
};

export default function CVPage() {
    const [cvData, setCvData] = useState(mockCVData);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading data from API
        const loadCVData = async () => {
            try {
                setIsLoading(true);
                // In a real app, you would fetch data from your API
                // const response = await fetch('/api/cv');
                // const data = await response.json();

                // For now, use mock data
                setTimeout(() => {
                    setIsLoading(false);
                }, 1000);
            } catch (error) {
                toast.error("Gagal memuat data CV");
                setIsLoading(false);
            }
        };

        loadCVData();
    }, []);

    const handleSave = async (data: any) => {
        try {
            // In a real app, you would save data to your API
            // await fetch('/api/cv', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // });

            console.log("Saving CV data:", data);
            setCvData(data);
            toast.success("CV berhasil disimpan!");
        } catch (error) {
            toast.error("Gagal menyimpan CV");
            console.error("Save error:", error);
        }
    };

    const handlePreviewChange = (data: any) => {
        setCvData(data);
    };

    if (isLoading) {
        return (
            <div className="container mx-auto p-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="h-32 bg-gray-300 dark:bg-gray-700 rounded"></div>
                            <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded"></div>
                        </div>
                        <div className="h-96 bg-gray-300 dark:bg-gray-700 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto p-6">
                <CVForm
                    initialData={cvData}
                    onSave={handleSave}
                    onPreviewChange={handlePreviewChange}
                />
            </div>
        </div>
    );
}