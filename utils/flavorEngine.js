window.FlavorEngine = {
    config: {
        apiKey: "2e1fc48f-01ea-4a13-871f-fb1faa2af8a5", 
        endpointId: "ep-20260106120516-6s2wh"
    },

    getMockStories: (dishName) => [
        {
            type: "野史学家",
            icon: "icon-scroll-text",
            color: "text-[var(--color-neon-pink)]",
            content: `这不仅仅是${dishName}。在公元前138年，张骞出使西域带回胡瓜（黄瓜前身）时，他绝对想不到2000年后，这东西会被拍碎。据说，‘拍’这个动作最早源于武林高手的掌力练习，后来发现拍碎的瓜比切开的更入味，因为物理破坏了细胞壁……这道菜里藏着中原武林的没落史。`,
            question: "如果有机会穿越回古代，你最想带给古人尝的一道现代菜是什么？"
        },
        {
            type: "赛博极客",
            icon: "icon-cpu",
            color: "text-[var(--color-neon-blue)]",
            content: `警报！你正在食用植物界的‘水库’。${dishName}含水量极高，从结构力学角度看，你吃的不是固体，而是被纤维素禁锢的液体炸弹。调料与食材的混合，正在微观层面进行剧烈的酯化反应。听，那是细胞在齿间爆裂的哀鸣，多么美妙的生物交响乐。`,
            question: "如果不考虑消化问题，你最想尝尝哪种非食物的味道？比如云朵，或者岩浆？"
        },
        {
            type: "中二诗人",
            icon: "icon-heart-handshake",
            color: "text-[var(--color-neon-yellow)]",
            content: `${dishName}本是完整的，为了来到你的餐桌，它经历了破碎与重组。它的一生，像极了每一个在深夜痛哭过后，第二天依然清爽见人的成年人。那种味道，是它最后的倔强，也是与这世界和解的证明。`,
            question: "你最近一次觉得生活像被这道菜一样‘重塑’了，是什么时候？"
        }
    ],

    // Utility to compress image
    compressImage: (base64Str, maxWidth = 512, quality = 0.6) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = base64Str;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                // Reduce quality slightly more to ensure small payload
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => {
                resolve(base64Str);
            }
        });
    },

    // Helper to call Doubao API via Proxy
    // We use the OpenAI-compatible endpoint as it's the most stable for Ark
    async callDoubaoAPI(messages) {
        if (!this.config.apiKey) {
             throw new Error("Missing Volcengine API Key");
        }
        if (!this.config.endpointId) {
            throw new Error("Missing Volcengine Endpoint ID");
        }

        const url = `https://ark.cn-beijing.volces.com/api/v3/chat/completions`;
        const proxyUrl = `https://proxy-api.trickle-app.host/?url=${encodeURIComponent(url)}`;
        
        try {
            const response = await fetch(proxyUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify({
                    model: this.config.endpointId,
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 1000,
                    stream: false // Explicitly disable streaming
                })
            });

            if (!response.ok) {
                const errText = await response.text().catch(() => response.statusText);
                console.error(`Doubao API Error (${response.status}):`, errText);
                
                if (response.status >= 500) {
                     throw new Error(`Server Error ${response.status}. The AI service might be busy.`);
                }
                throw new Error(`API Error ${response.status}`);
            }

            const data = await response.json();
            if (!data.choices || data.choices.length === 0) {
                throw new Error("Empty response from AI");
            }
            return data.choices[0].message.content;
        } catch (error) {
            console.error("Doubao API Call Failed:", error);
            throw error;
        }
    },

    // Step 1: Identify Dish Name from Image
    identifyDish: async (imageBase64) => {
        try {
            if (!imageBase64 || !imageBase64.startsWith('data:image')) {
                throw new Error("Invalid image data");
            }

            // Aggressive compression for vision task
            const compressedImage = await window.FlavorEngine.compressImage(imageBase64, 400, 0.6);

            const messages = [
                {
                    role: "user",
                    content: [
                        { type: "text", text: "What is this dish? Please only return the dish name in Chinese. If unknown, say '神秘料理'." },
                        { 
                            type: "image_url", 
                            image_url: { 
                                url: compressedImage
                            } 
                        }
                    ]
                }
            ];
            
            const result = await window.FlavorEngine.callDoubaoAPI(messages);
            // Cleanup result
            let name = result ? result.replace(/[。，\.]/g, '').trim() : "";
            if (!name) name = "神秘料理"; // Fallback if empty
            if (name.length > 20) name = name.substring(0, 20); // Safety cap
            return name;
        } catch (error) {
            console.error("Identification failed:", error);
            return "神秘料理"; 
        }
    },

    // Step 2: Generate Stories
    generateStories: async (dishName) => {
        const systemPrompt = `
You are the "Tri-Prism Engine" for FoodLore. Generate 3 creative cards about a dish.
Input: Dish Name.
Output: JSON Array of 3 objects. 

Personas:
1. GOSSIPER (野史学家): Historical gossip. Tone: Suspenseful.
2. GEEK (赛博极客): Sci-fi/Science. Tone: Cold humor.
3. ROMANTIC (中二诗人): Emotional. Tone: Sentimental.

Format:
[
  { "persona": "GOSSIPER", "content": "...", "question": "..." },
  { "persona": "GEEK", "content": "...", "question": "..." },
  { "persona": "ROMANTIC", "content": "...", "question": "..." }
]
Language: Chinese. No markdown.
        `;
        
        try {
            const messages = [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Dish: ${dishName}` }
            ];
            const responseText = await window.FlavorEngine.callDoubaoAPI(messages);
            
            const jsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            // Try parsing
            try {
                const data = JSON.parse(jsonStr);
                return window.FlavorEngine.parseStories(data);
            } catch (parseError) {
                console.error("JSON Parse Error:", parseError);
                return window.FlavorEngine.getMockStories(dishName);
            }
        } catch (e) {
            console.error("AI Generation failed, using mock.", e);
            return window.FlavorEngine.getMockStories(dishName);
        }
    },

    parseStories: (data) => {
        if (!Array.isArray(data)) return [];
        return data.map(item => {
            let type = "中二诗人";
            let icon = "icon-heart-handshake";
            let color = "text-[var(--color-neon-yellow)]";

            if (item.persona === 'GOSSIPER') {
                type = "野史学家";
                icon = "icon-scroll-text";
                color = "text-[var(--color-neon-pink)]";
            } else if (item.persona === 'GEEK') {
                type = "赛博极客";
                icon = "icon-cpu";
                color = "text-[var(--color-neon-blue)]";
            }

            return {
                type,
                icon,
                color,
                content: item.content || "内容生成失败...",
                question: item.question || "..."
            };
        });
    }
};