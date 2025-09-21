export interface UploadedFile {
  file: File;
  base64: string;
}

export interface GeneratedImage {
  src: string;
  name: string;
  size: number; // in bytes
  width: number;
  height: number;
}

export interface ProductCopy {
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  generatedImage: GeneratedImage;
  prompts: string[];
  originalImageBase64: string;
}
