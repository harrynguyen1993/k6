import ws from 'k6/ws';
import { check } from 'k6';
/**
 * Scenario:
A chat application wants to test its WebSocket server for real-time messaging under concurrent connections.
Basic load testing (Case 1, Case 2).
Stress testing (Case 3).
Advanced workflows (Case 4, Case 5).
Real-time WebSocket testing (Case 7).

 */
export default function () {
    const url = 'wss://chat.example.com';
    const params = { tags: { my_tag: 'test' } };

    const res = ws.connect(url, params, function (socket) {
        socket.on('open', () => {
            console.log('Connected');
            socket.send(JSON.stringify({ event: 'message', data: 'Hello World' }));
        });

        socket.on('message', (data) => {
            console.log('Message received:', data);
        });

        socket.on('close', () => {
            console.log('Disconnected');
        });
    });

    check(res, { 'Connection established': (r) => r && r.status === 101 });
}
