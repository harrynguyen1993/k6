import http from 'k6/http';
import { check } from 'k6';

/**
 * Scenario:
A social media platform wants to test its REST API endpoints for creating, retrieving, updating, and deleting posts (CRUD operations).
 */
export const options = {
    vus: 10,
    duration: '30s',
};

export default function () {
    const url = 'https://api.socialmedia.com/posts';

    // Create a post
    const createPayload = JSON.stringify({ title: 'Test Post', content: 'This is a test post.' });
    const params = { headers: { 'Content-Type': 'application/json' } };
    const createRes = http.post(url, createPayload, params);
    check(createRes, { 'Post created successfully': (r) => r.status === 201 });

    // Retrieve the post
    const postId = JSON.parse(createRes.body).id;
    const getRes = http.get(`${url}/${postId}`);
    check(getRes, { 'Post retrieved successfully': (r) => r.status === 200 });

    // Update the post
    const updatePayload = JSON.stringify({ title: 'Updated Test Post' });
    const updateRes = http.put(`${url}/${postId}`, updatePayload, params);
    check(updateRes, { 'Post updated successfully': (r) => r.status === 200 });

    // Delete the post
    const deleteRes = http.del(`${url}/${postId}`);
    check(deleteRes, { 'Post deleted successfully': (r) => r.status === 200 });
}
