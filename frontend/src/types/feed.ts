export interface Feed {
  id: string;
  message: string;
  createdAt: string;
}

export interface FeedResponse {
  source: string;
  feeds: Array<{ _id?: string; message: string; createdAt: string }>;
}
