export interface ReposProps {
    id: string;
    name: string | null;
    order?: number;
    description: string | null;
    url: string;
    topics: string[];
    previewImage?: string;
    publishedUrl?: string;
}