export type Article = {
  id: string;
  title: string;
  category: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
};

export type ArticleDraft = {
  title: string;
  category: string;
  content: string;
  imageUrl: string;
};

export type FieldErrors = Partial<Record<keyof ArticleDraft, string>>;
