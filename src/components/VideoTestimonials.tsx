import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX, Maximize2 } from 'lucide-react';

interface VideoTestimonial {
    id: number;
    studentName: string;
    university: string;
    label: string;
    // Place your video files in /public/videos/ and reference them like '/videos/feedback1.mp4'
    // Or use a full URL like 'https://...'
    src: string;
    thumbnail?: string; // optional poster image, e.g. '/videos/feedback1-thumb.jpg'
}

/*
  ─────────────────────────────────────────────────────────────
  ADD YOUR VIDEO FEEDBACK HERE
  Put your .mp4 files inside:  /public/videos/
  Then reference them as:      '/videos/your-file.mp4'
  ─────────────────────────────────────────────────────────────
*/
const videoTestimonials: VideoTestimonial[] = [
    {
        id: 1,
        studentName: 'Students Feedback',
        university: 'Raisoni University , Lavasa',
        label: 'Workshop Experience',
        src: '/videos/feedbackstudent.mp4',
        thumbnail: '',
    },
    // ← Add more entries here following the same format
];

const VideoTestimonials = () => {
    const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (activeVideo) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [activeVideo]);

    // Sync mute state with video element
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted;
        }
    }, [isMuted]);

    const openVideo = (video: VideoTestimonial) => {
        setIsMuted(false);
        setActiveVideo(video);
    };

    const closeVideo = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }
        setActiveVideo(null);
    };

    const openFullscreen = () => {
        if (videoRef.current) {
            if (videoRef.current.requestFullscreen) {
                videoRef.current.requestFullscreen();
            }
        }
    };

    return (
        <>
            <section id="video-feedback" className="section-padding bg-secondary/30">
                <div className="container-wide">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                            Real Voices
                        </p>
                        <h2 className="heading-lg mb-4">Video Feedback</h2>
                        <p className="body-lg text-muted-foreground max-w-xl mx-auto">
                            Watch what students have to say — straight from the heart.
                        </p>
                    </motion.div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {videoTestimonials.map((video, index) => (
                            <motion.div
                                key={video.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <VideoCard video={video} onClick={() => openVideo(video)} />
                            </motion.div>
                        ))}
                    </div>

                    {videoTestimonials.length === 0 && (
                        <p className="text-center text-muted-foreground mt-8 body-sm">
                            No video testimonials yet. Add your videos to <code className="bg-secondary px-1 rounded text-xs">/public/videos/</code> and update the list above.
                        </p>
                    )}
                </div>
            </section>

            {/* Modal */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        key="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                        onClick={closeVideo}
                    >
                        {/* Backdrop blur */}
                        <div className="absolute inset-0 bg-background/90 backdrop-blur-md" />

                        <motion.div
                            key="modal-content"
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ duration: 0.3, type: 'spring', bounce: 0.25 }}
                            className="relative w-full max-w-3xl z-10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Card */}
                            <div
                                className="bg-card border border-border rounded-2xl overflow-hidden"
                                style={{ boxShadow: '0 24px 80px -16px hsl(var(--foreground)/0.3)' }}
                            >
                                {/* Gold accent bar */}
                                <div className="h-1 w-full bg-gradient-to-r from-transparent via-accent to-transparent" />

                                {/* Video */}
                                <div className="relative bg-black aspect-video">
                                    <video
                                        ref={videoRef}
                                        src={activeVideo.src}
                                        poster={activeVideo.thumbnail || undefined}
                                        autoPlay
                                        controls
                                        playsInline
                                        className="w-full h-full object-contain"
                                        style={{ maxHeight: '70vh' }}
                                    />

                                    {/* Floating controls */}
                                    <div className="absolute top-3 right-3 flex gap-2">
                                        <button
                                            onClick={openFullscreen}
                                            className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                                            title="Fullscreen"
                                        >
                                            <Maximize2 size={15} />
                                        </button>
                                        <button
                                            onClick={() => setIsMuted((m) => !m)}
                                            className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                                            title={isMuted ? 'Unmute' : 'Mute'}
                                        >
                                            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                                        </button>
                                        <button
                                            onClick={closeVideo}
                                            className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
                                            title="Close"
                                        >
                                            <X size={15} />
                                        </button>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="px-6 py-4 flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-foreground">{activeVideo.studentName}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5">{activeVideo.university}</p>
                                    </div>
                                    <span className="text-xs font-medium px-3 py-1.5 bg-accent/15 text-accent rounded-full border border-accent/20">
                                        {activeVideo.label}
                                    </span>
                                </div>
                            </div>

                            {/* Navigation hint */}
                            <p className="text-center text-xs text-muted-foreground mt-3">
                                Press <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded text-xs">Esc</kbd> or click outside to close
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

/* ── Video Card ─────────────────────────────────────────── */
const VideoCard = ({
    video,
    onClick,
}: {
    video: VideoTestimonial;
    onClick: () => void;
}) => {
    const [hovered, setHovered] = useState(false);
    const thumbRef = useRef<HTMLVideoElement>(null);

    // Silently preview on hover (muted, no controls)
    useEffect(() => {
        if (!thumbRef.current) return;
        if (hovered) {
            thumbRef.current.currentTime = 0;
            thumbRef.current.play().catch(() => { });
        } else {
            thumbRef.current.pause();
            thumbRef.current.currentTime = 0;
        }
    }, [hovered]);

    return (
        <motion.div
            className="group relative bg-card border border-border rounded-xl overflow-hidden cursor-pointer"
            style={{ boxShadow: '0 4px 20px -4px hsl(var(--foreground)/0.08)' }}
            whileHover={{ y: -4, boxShadow: '0 16px 40px -8px hsl(var(--foreground)/0.18)' }}
            transition={{ duration: 0.25 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
        >
            {/* Thumbnail / preview */}
            <div className="relative aspect-video bg-muted overflow-hidden">
                <video
                    ref={thumbRef}
                    src={video.src}
                    poster={video.thumbnail || undefined}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-accent/80 group-hover:border-accent transition-all duration-300"
                    >
                        <Play size={22} fill="white" className="text-white ml-1" />
                    </motion.div>
                </div>

                {/* Label badge */}
                <div className="absolute top-3 left-3">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-black/50 backdrop-blur-sm text-white rounded-full border border-white/20">
                        {video.label}
                    </span>
                </div>
            </div>

            {/* Info row */}
            <div className="px-4 py-3 flex items-center gap-3">
                {/* Avatar initial */}
                <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-accent">
                        {video.studentName.charAt(0)}
                    </span>
                </div>
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{video.studentName}</p>
                    <p className="text-xs text-muted-foreground truncate">{video.university}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default VideoTestimonials;
