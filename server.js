const express = require('express');
const app = express();
app.use(express.json());

// ============ FORWARD NOTIFICATION TO TELEGRAM ============
app.post('/api/forward', async (req, res) => {
    const { botToken, chatId, appName, title, text, time, deviceName, ip, battery } = req.body;
    
    // Validation
    if (!botToken || !chatId) {
        return res.json({ 
            success: false, 
            error: 'Missing botToken or chatId' 
        });
    }
    
    try {
        // Create message
        const message = `🔔 *NOTIFICATION*\n\n` +
                       `📱 *App:* ${appName || 'Unknown'}\n` +
                       `📌 *Title:* ${title || 'No Title'}\n` +
                       `💬 *Message:* ${text || 'No Content'}\n` +
                       `⏰ *Time:* ${time || new Date().toLocaleTimeString()}\n` +
                       `📱 *Device:* ${deviceName || 'Unknown'}\n` +
                       `🌐 *IP:* ${ip || 'Unknown'}\n` +
                       `🔋 *Battery:* ${battery || 'Unknown'}%\n\n` +
                       `👨‍💻 Made By HACKER TF`;
        
        // Send to Telegram
        const fetch = require('node-fetch');
        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown'
            })
        });
        
        const result = await response.json();
        
        if (result.ok) {
            console.log(`✅ Notification sent to ${chatId}`);
            res.json({ success: true });
        } else {
            console.log(`❌ Telegram error: ${result.description}`);
            res.json({ success: false, error: result.description });
        }
        
    } catch (err) {
        console.log(`❌ Server error: ${err.message}`);
        res.json({ success: false, error: err.message });
    }
});

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'active', 
        time: new Date().toISOString(),
        message: 'Notification forwarder is running'
    });
});

// ============ HOME PAGE ============
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Notification Forwarder</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .container {
                    background: white;
                    border-radius: 20px;
                    padding: 40px;
                    text-align: center;
                    max-width: 500px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                }
                h1 {
                    color: #667eea;
                    margin-bottom: 10px;
                }
                .status {
                    background: #4caf50;
                    color: white;
                    padding: 10px 20px;
                    border-radius: 30px;
                    display: inline-block;
                    margin: 20px 0;
                }
                .info {
                    color: #666;
                    font-size: 14px;
                    margin: 10px 0;
                }
                .made {
                    margin-top: 30px;
                    color: #888;
                    font-size: 12px;
                }
                .endpoint {
                    background: #f5f5f5;
                    padding: 10px;
                    border-radius: 10px;
                    font-family: monospace;
                    font-size: 12px;
                    margin: 15px 0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🔔 Notification Forwarder</h1>
                <div class="status">✅ SERVER ACTIVE</div>
                <div class="info">Your notification forwarding server is running</div>
                <div class="endpoint">
                    POST /api/forward
                </div>
                <div class="made">👨‍💻 Made By HACKER TF</div>
            </div>
        </body>
        </html>
    `);
});

// ============ START SERVER ============
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log('========================================');
    console.log('🔔 NOTIFICATION FORWARDER SERVER');
    console.log('🚀 Port:', PORT);
    console.log('✅ Status: Active');
    console.log('📡 Endpoint: POST /api/forward');
    console.log('========================================');
});