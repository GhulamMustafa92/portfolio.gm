export function makeCard(photoSrc) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      const W = 1024;
      const H = 1440;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const text = (value, y, size, color, weight = 700) => {
        ctx.font = `${weight} ${size}px Arial, sans-serif`;
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(value, W / 2, y, W - 100);
      };

      // Background
      ctx.fillStyle = "#050b1a";
      ctx.fillRect(0, 0, W, H);

      // Header
      text("DEVELOPER CARD", 200, 52, "#cbd5e1");

      // Photo
      const cy = 450;
      const r = 180;
      ctx.save();
      ctx.beginPath();
      ctx.arc(W / 2, cy, r, 0, Math.PI * 2);
      ctx.clip();
      const scale = Math.max((r * 2) / img.width, (r * 2) / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, W / 2 - w / 2, cy - r, w, h);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(W / 2, cy, r + 8, 0, Math.PI * 2);
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 12;
      ctx.stroke();

      // Name aur role
      text("Ghulam Mustafa", 730, 104, "#ffffff", 800);
      text("MERN STACK DEVELOPER", 830, 52, "#22d3ee");

      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(90, 895, W - 180, 6);

      // Info
      const rows = [
        ["COMPANY", "NXTVEL Technologies"],
        ["LOCATION", "Gujrat, Pakistan"],
        ["WHATSAPP", "+92 349 5540586"],
      ];

      rows.forEach(([label, value], i) => {
        const y = 960 + i * 155;
        text(label, y, 38, "#94a3b8");
        text(value, y + 62, 62, "#ffffff");
      });

      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(0, H - 24, W, 24);

      resolve(canvas.toDataURL("image/png"));
    };

    img.onerror = () => reject(new Error("Photo could not be loaded."));
    img.src = photoSrc;
  });
}