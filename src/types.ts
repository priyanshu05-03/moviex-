export type Kind = 'movie' | 'song' | 'album';
export type TopKind = 'movie' | 'song';
export interface Item { id: string; kind: Kind; title: string; by: string; year: number }
export interface Collection { id: string; name: string; itemIds: string[] }
export interface User { id: string; name: string; bio: string; following: string[]; watchlist: string[]; collections: Collection[]; top3: Record<TopKind, string[]> }
export interface Comment { id: string; userId: string; text: string }
export interface Review { id: string; userId: string; itemId: string; rating: number; text: string; comments: Comment[] }
export interface State { currentUserId: string | null; users: User[]; reviews: Review[] }
