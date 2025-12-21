"use client";

import React, { useState, useRef } from "react";
import { Upload, File, X, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { storage, STORAGE_BUCKET_ID } from "@/lib/appwrite";
import { ID } from "appwrite";
import { PDFDocument } from "pdf-lib";

interface FileUploadProps {
    onNext: (files: any[]) => void;
}

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_TYPES = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
];

export const FileUpload: React.FC<FileUploadProps> = ({ onNext }) => {
    const [files, setFiles] = useState<any[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        validateAndAddFiles(selectedFiles);
    };

    const validateAndAddFiles = (selectedFiles: File[]) => {
        setError("");
        const validFiles: File[] = [];

        for (const file of selectedFiles) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                setError("Only PDF, JPG, PNG, and DOCX are allowed.");
                return;
            }
            if (file.size > MAX_FILE_SIZE) {
                setError("File size must be less than 50MB.");
                return;
            }
            validFiles.push(file);
        }

        setFiles((prev) => [...prev, ...validFiles]);
    };

    const removeFile = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const getPdfPageCount = async (file: File) => {
        if (file.type !== "application/pdf") return 1;
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
            return pdfDoc.getPageCount();
        } catch (e) {
            console.error("Error reading PDF pages:", e);
            return 1;
        }
    };

    const handleUpload = async () => {
        if (files.length === 0) return;
        setIsUploading(true);
        setError("");

        try {
            const uploadedFiles = await Promise.all(
                files.map(async (file) => {
                    const pageCount = await getPdfPageCount(file);
                    const response = await storage.createFile(
                        STORAGE_BUCKET_ID,
                        ID.unique(),
                        file
                    );
                    return {
                        id: response.$id,
                        name: response.name,
                        type: file.type,
                        size: response.sizeOriginal,
                        pages: pageCount,
                    };
                })
            );
            onNext(uploadedFiles);
        } catch (err: any) {
            setError(err.message || "Failed to upload files. Check permissions.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Upload Documents</h2>
                <p className="text-slate-400 text-sm">Select files you want to print (Max 50MB each)</p>
            </div>

            <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                    "relative group border-2 border-dashed border-glass-border bg-glass/20 rounded-2xl p-10 transition-all hover:bg-glass/40 hover:border-primary cursor-pointer flex flex-col items-center justify-center space-y-4",
                    files.length > 0 && "py-6"
                )}
            >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Upload size={24} />
                </div>
                <div className="text-center">
                    <p className="text-white font-medium">Click to select files</p>
                    <p className="text-slate-500 text-xs mt-1">PDF, JPG, PNG or DOCX</p>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.docx"
                />
            </div>

            {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs p-3 rounded-lg flex items-center space-x-2">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                </div>
            )}

            {files.length > 0 && (
                <div className="space-y-3">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Selected Files ({files.length})</p>
                    <div className="space-y-2">
                        {files.map((file, idx) => (
                            <div key={idx} className="glass-card p-3 flex items-center justify-between border-glass-border">
                                <div className="flex items-center space-x-3 overflow-hidden">
                                    <div className="flex-shrink-0 w-8 h-8 rounded bg-white/5 flex items-center justify-center text-slate-400">
                                        <File size={16} />
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-sm text-white truncate max-w-[200px]">{file.name}</p>
                                        <p className="text-[10px] text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFile(idx)}
                                    className="p-1 text-slate-500 hover:text-destructive transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={handleUpload}
                disabled={files.length === 0 || isUploading}
                className="btn-primary w-full py-4 text-lg font-bold disabled:opacity-50 flex items-center justify-center space-x-2"
            >
                {isUploading ? (
                    <>
                        <Loader2 className="animate-spin" size={20} />
                        <span>Uploading...</span>
                    </>
                ) : (
                    <span>Continue</span>
                )}
            </button>
        </div>
    );
};
