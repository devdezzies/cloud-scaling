module.exports = (req, res) => {
    const userAgent = req.headers['user-agent'];
    
    const start = Date.now();
    while (Date.now() - start < 100) {} 

    // kirim respon JSON
    res.status(200).json({
        status: "Sukses",
        message: "Server menangani request ini secara serverless!",
        timestamp: new Date().toISOString(),
        info: "Sistem ini auto-scaling berdasarkan demand.",
        client_device: userAgent
    });
};