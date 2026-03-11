import { useState, useCallback } from "react";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";

const PolaroidGallery = () => {
  const [uploadedPhotos, setUploadedPhotos] = useState<{ src: string; caption: string }[]>([]);
  const allPhotos = [...siteContent.photos, ...uploadedPhotos];

  const rotations = [-3, 2, -1, 3, -2, 1, -3, 2, -1, 3, -2, 1, -3, 2, -1, 3, -2, 1, -3, 2];

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadedPhotos((prev) => [
          ...prev,
          { src: ev.target?.result as string, caption: file.name.replace(/\.[^.]+$/, "") },
        ]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-8">
      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {allPhotos.map((photo, i) => (
          <motion.div
            key={i}
            className="relative"
            initial={{ opacity: 0, y: 20, rotate: rotations[i % rotations.length] }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
          >
            {/* Tape */}
            <div
              className="tape"
              style={{ "--tape-rotation": `${(i % 2 === 0 ? -3 : 3)}deg` } as React.CSSProperties}
            />
            {/* Polaroid frame */}
            <div
              className="bg-card p-3 pb-14 shadow-lg rounded-sm"
              style={{ "--rotation": `${rotations[i % rotations.length]}deg` } as React.CSSProperties}
            >
              <div className="aspect-square bg-muted rounded-sm overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/placeholder.svg";
                  }}
                />
              </div>
              <p className="absolute bottom-3 left-0 right-0 text-center text-xs md:text-sm font-body text-muted-foreground px-2">
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Drop zone hint */}
        <motion.div
          className="flex items-center justify-center border-2 border-dashed border-primary/30 rounded-lg p-6 min-h-[200px] cursor-pointer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ borderColor: "hsl(var(--primary))" }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <div className="text-center text-muted-foreground">
            <p className="text-3xl mb-2">📸</p>
            <p className="text-sm font-body">Drag & drop photos here</p>
            <p className="text-xs">(session only)</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PolaroidGallery;
