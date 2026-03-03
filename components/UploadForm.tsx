'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Image, X } from 'lucide-react';
import LoadingOverlay from './LoadingOverlay';

// Zod validation schema
const bookFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  author: z.string().min(1, 'Author name is required').max(200, 'Author name is too long'),
  voiceId: z.enum(['dave', 'daniel', 'chris', 'rachel', 'sarah'], {
    errorMap: () => ({ message: 'Please select a voice' }),
  }),
});

type BookFormData = z.infer<typeof bookFormSchema>;

const voices = {
  male: [
    {
      id: 'dave',
      name: 'Dave',
      description: 'Young male, British-Essex, casual & conversational',
    },
    {
      id: 'daniel',
      name: 'Daniel',
      description: 'Middle-aged male, British, authoritative but warm',
    },
    {
      id: 'chris',
      name: 'Chris',
      description: 'Male, casual & easy-going',
    },
  ],
  female: [
    {
      id: 'rachel',
      name: 'Rachel',
      description: 'Young female, American, calm & clear',
    },
    {
      id: 'sarah',
      name: 'Sarah',
      description: 'Young female, American, soft & approachable',
    },
  ],
};

const UploadForm = () => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<BookFormData>({
    resolver: zodResolver(bookFormSchema),
    defaultValues: {
      title: '',
      author: '',
      voiceId: 'rachel',
    },
  });

  const selectedVoiceId = watch('voiceId');

  const handlePdfDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type === 'application/pdf') {
      setPdfFile(file);
    }
  };

  const handleCoverDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) {
      setCoverImage(file);
    }
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (file?.type === 'application/pdf') {
      setPdfFile(file);
    }
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (file?.type.startsWith('image/')) {
      setCoverImage(file);
    }
  };

  const onSubmit = async (data: BookFormData) => {
    if (!pdfFile) {
      alert('Please select a PDF file');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form submitted:', { ...data, pdfFile, coverImage });
      alert('Book uploaded successfully!');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="new-book-wrapper">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white rounded-lg p-8 shadow-soft">
        {/* PDF Upload Dropzone */}
        <div>
          <label className="form-label">Book PDF File</label>
          <div
            className="upload-dropzone border-2 border-dashed border-[#d4c4a8] bg-[#faf8f3] cursor-pointer hover:bg-[#f3e4c7] transition-colors"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handlePdfDrop}
            onClick={() => document.getElementById('pdf-upload')?.click()}
          >
            {pdfFile ? (
              <div className="flex items-center justify-center w-full h-full gap-4 px-4">
                <div className="flex-1 text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-[#663820] bg-opacity-10 rounded-lg mb-2">
                    <Upload className="w-5 h-5 text-[#663820]" />
                  </div>
                  <p className="font-medium text-[#663820]">{pdfFile.name}</p>
                  <p className="text-sm text-[#999]">
                    {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPdfFile(null);
                  }}
                  className="upload-dropzone-remove"
                  title="Remove file"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <Upload className="upload-dropzone-icon" />
                <p className="upload-dropzone-text">Click to upload PDF</p>
                <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
              </div>
            )}
          </div>
          <input
            id="pdf-upload"
            type="file"
            accept=".pdf"
            onChange={handlePdfUpload}
            className="hidden"
          />
        </div>

        {/* Cover Image Upload Dropzone */}
        <div>
          <label className="form-label">Cover Image (Optional)</label>
          <div
            className="upload-dropzone border-2 border-dashed border-[#d4c4a8] bg-[#faf8f3] cursor-pointer hover:bg-[#f3e4c7] transition-colors"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleCoverDrop}
            onClick={() => document.getElementById('cover-upload')?.click()}
          >
            {coverImage ? (
              <div className="flex items-center justify-center w-full h-full gap-4 px-4">
                <div className="flex-1 text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-[#663820] bg-opacity-10 rounded-lg mb-2">
                    <Image className="w-5 h-5 text-[#663820]" />
                  </div>
                  <p className="font-medium text-[#663820]">{coverImage.name}</p>
                  <p className="text-sm text-[#999]">
                    {(coverImage.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCoverImage(null);
                  }}
                  className="upload-dropzone-remove"
                  title="Remove file"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <Image className="upload-dropzone-icon" />
                <p className="upload-dropzone-text">Click to upload cover image</p>
                <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
              </div>
            )}
          </div>
          <input
            id="cover-upload"
            type="file"
            accept="image/*"
            onChange={handleCoverUpload}
            className="hidden"
          />
        </div>

        {/* Title Input */}
        <div>
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="title"
                type="text"
                placeholder="ex: Rich Dad Poor Dad"
                className={`form-input border ${errors.title ? 'border-red-500 focus:ring-red-500' : 'border-[#ddd] focus:ring-[#663820]'} focus:outline-none focus:ring-2`}
              />
            )}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-2">{errors.title.message}</p>
          )}
        </div>

        {/* Author Input */}
        <div>
          <label htmlFor="author" className="form-label">
            Author Name
          </label>
          <Controller
            name="author"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="author"
                type="text"
                placeholder="ex: Robert Kiyosaki"
                className={`form-input border ${errors.author ? 'border-red-500 focus:ring-red-500' : 'border-[#ddd] focus:ring-[#663820]'} focus:outline-none focus:ring-2`}
              />
            )}
          />
          {errors.author && (
            <p className="text-red-500 text-sm mt-2">{errors.author.message}</p>
          )}
        </div>

        {/* Voice Selector */}
        <div>
          <label className="form-label">Choose Assistant Voice</label>

          {/* Male Voices */}
          <div className="mb-6">
            <p className="text-sm font-medium text-[#666] mb-3">Male Voices</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {voices.male.map((voice) => (
                <Controller
                  key={voice.id}
                  name="voiceId"
                  control={control}
                  render={({ field }) => (
                    <label
                      className={`voice-selector-option ${
                        selectedVoiceId === voice.id
                          ? 'voice-selector-option-selected'
                          : 'voice-selector-option-default'
                      }`}
                    >
                      <input
                        type="radio"
                        value={voice.id}
                        checked={selectedVoiceId === voice.id}
                        onChange={() => field.onChange(voice.id)}
                        className="hidden"
                      />
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-[#212a3b]">{voice.name}</p>
                        <p className="text-sm text-[#666]">{voice.description}</p>
                      </div>
                    </label>
                  )}
                />
              ))}
            </div>
          </div>

          {/* Female Voices */}
          <div>
            <p className="text-sm font-medium text-[#666] mb-3">Female Voices</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {voices.female.map((voice) => (
                <Controller
                  key={voice.id}
                  name="voiceId"
                  control={control}
                  render={({ field }) => (
                    <label
                      className={`voice-selector-option ${
                        selectedVoiceId === voice.id
                          ? 'voice-selector-option-selected'
                          : 'voice-selector-option-default'
                      }`}
                    >
                      <input
                        type="radio"
                        value={voice.id}
                        checked={selectedVoiceId === voice.id}
                        onChange={() => field.onChange(voice.id)}
                        className="hidden"
                      />
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-[#212a3b]">{voice.name}</p>
                        <p className="text-sm text-[#666]">{voice.description}</p>
                      </div>
                    </label>
                  )}
                />
              ))}
            </div>
          </div>

          {errors.voiceId && (
            <p className="text-red-500 text-sm mt-2">{errors.voiceId.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" className="form-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Processing...' : 'Begin Synthesis'}
        </button>
      </form>

      {/* Loading Overlay */}
      {isSubmitting && <LoadingOverlay />}
    </div>
  );
};

export default UploadForm;