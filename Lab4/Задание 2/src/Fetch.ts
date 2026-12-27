import { Api, CommentDTO, PostDTO } from "./Api";

const api = new Api();


export async function getOddPosts(): Promise<PostDTO[]> {
    const posts = await api.getPosts();
    return posts.filter((post) => post.id % 2 !== 0).slice(0, 5);

}

export async function getEvenComments(): Promise<CommentDTO[]> {
    const comments = await api.getComments();
    return comments.filter((comment) => comment.id % 2 === 0).slice(0, 5);
}

export interface PostWithUserName {
    username: string;
    id: number;
    title: string;
    body: string;
}

export async function getPostsWithUserName(): Promise<PostWithUserName[]> {
    const posts = await api.getPosts();

    const uniqueUserIds = Array.from(new Set(posts.map((post) => post.userId)));
    const users = await Promise.all(
        uniqueUserIds.map((userId) => api.getUserById(userId))
    );

    const usernameById = new Map<number, string>(
        users.map((user) => [user.id, user.username])
    );

    return posts.map(({ userId, id, title, body }) => ({
        username: usernameById.get(userId) ?? "",
        id,
        title,
        body,
    }));
}