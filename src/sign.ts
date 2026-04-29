import crypto from 'crypto';

export function generateSign(path: string, method: string, headers: Record<string, string>, query: string, body: string, token: string): string {
    let stringToSign = path + (method === "GET" ? (query || "") : (body || ""));
    if (headers.timestamp) stringToSign += headers.timestamp.toString();
    
    const headerObj: Record<string, string> = {};
    ["platform", "timestamp", "dId", "vName"].forEach(key => {
        if (headers[key] !== undefined) {
            headerObj[key] = headers[key];
        } else if (key === "dId") {
            headerObj[key] = "";
        }
    });
    
    stringToSign += JSON.stringify(headerObj);
    
    // HMAC SHA-256
    const hmacHex = crypto.createHmac('sha256', token).update(stringToSign).digest('hex');
    
    // MD5
    const md5Hex = crypto.createHash('md5').update(hmacHex, 'utf8').digest('hex');
    
    return md5Hex;
}
