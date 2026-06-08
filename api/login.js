import { kv } from '@vercel/kv';

export default async function handler(req, res) {
    // السماح بـ CORS لطلبات الواجهة
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    const { name, number } = req.body;
    if (!name || typeof number !== 'number' || number < 1 || number > 100) {
        return res.status(400).json({ error: 'بيانات غير صالحة' });
    }
    const key = `user:${name}:${number}`;
    // التحقق من وجود المستخدم مسبقاً
    const exists = await kv.get(key);
    if (exists) {
        // موجود مسبقاً -> يسمح بالدخول (نفس المستخدم)
        return res.json({ success: true });
    }
    // أول مرة: نقوم بتسجيله
    await kv.set(key, { name, number, registeredAt: Date.now() });
    return res.json({ success: true });
}
