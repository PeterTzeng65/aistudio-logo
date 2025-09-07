
export interface UploadedImage {
  base64: string;
  mimeType: string;
  name: string;
}

export interface GeneratedData {
  imageBase64: string | null;
  text: string | null;
}
