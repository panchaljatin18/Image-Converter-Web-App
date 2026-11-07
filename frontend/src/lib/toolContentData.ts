export interface FAQItem {
  q: string;
  a: string;
}

export interface StepItem {
  title: string;
  text: string;
}

export interface BenefitItem {
  title: string;
  text: string;
  icon: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ToolContent {
  howToUseSteps: StepItem[];
  faqs: FAQItem[];
  benefits: BenefitItem[];
  comparisonTable?: ComparisonTable;
  technicalDescription: string;
  about?: FAQItem[];
}

export const toolContentMap: Record<string, ToolContent> = Object.freeze({
  "heic-to-jpg": {
    howToUseSteps: [
      { title: "Select HEIC Photo", text: "Click the upload panel or drag and drop your Apple .heic or .heif files into the browser converter." },
      { title: "Configure Quality", text: "Adjust the JPEG quality slider. 90% is highly recommended to maintain crisp details while reducing file size." },
      { title: "Manage Metadata", text: "Choose whether to preserve EXIF metadata (GPS, camera info) or remove it for complete privacy." },
      { title: "Convert & Download", text: "Click the 'Convert to JPG' button. Once finished, click 'Download JPG' to save your new universally compatible image." }
    ],
    about: [
      { q: "Why did Apple adopt the HEIC format instead of JPG?", a: "Apple adopted HEIC (High Efficiency Image Container) starting with iOS 11 to save storage space on iPhones and iPads. Using advanced HEVC (H.265) compression algorithms, HEIC achieves roughly 50% smaller file sizes than traditional JPEG while maintaining superior 16-bit color fidelity, wide color gamut, and dynamic range." },
      { q: "Why do I need to convert HEIC to JPG on Windows or Android?", a: "While Apple devices read HEIC natively, Windows PCs, Android smartphones, web browsers, and many government, educational, and e-commerce submission portals lack built-in HEIC decoders. Converting HEIC to standard JPEG provides universal compatibility across every operating system, photo viewer, and social media platform." },
      { q: "Does HEIC to JPG conversion preserve camera EXIF metadata?", a: "Yes, our converter provides complete control over EXIF camera metadata. You can retain original timestamp, camera exposure, lens settings, and GPS geolocation, or choose to strip all metadata for enhanced digital privacy before sharing online." },
      { q: "How does ConvertGalaxy convert HEIC without uploading files?", a: "ConvertGalaxy utilizes client-side WebAssembly (Wasm) decoder engines compiled directly to run in your local web browser sandbox. Your private photos never leave your device, ensuring maximum confidentiality and zero data leaks." }
    ],
    faqs: [
      { q: "What is HEIC and why should I convert it to JPG?", a: "HEIC (High Efficiency Image Container) is the default image format used by modern iPhones and iPads. While it saves space, it is not supported natively on Windows, legacy Android systems, or many online upload forms. Converting to JPG makes it instantly viewable everywhere." },
      { q: "Will I lose image quality when converting HEIC to JPG?", a: "Our converter preserves the original photo details and sharpness. If you keep the output quality setting around 85% to 95%, the resulting JPG will look virtually identical to your original HEIC file." },
      { q: "Are my personal iPhone photos safe?", a: "Absolutely. All processing happens entirely in your browser using client-side WebAssembly. Your files are never uploaded to any external server, ensuring complete privacy." },
      { q: "Can I convert HEIC photos in bulk?", a: "Yes, our converter supports processing multiple HEIC files. You can upload multiple files and convert them at once to save time." },
      { q: "Does this HEIC to JPG converter work on Windows 11 and 10?", a: "Yes! Because ConvertGalaxy runs inside any standard browser (Chrome, Edge, Firefox, Safari), you can convert Apple HEIC photos on Windows 11, Windows 10, Mac, Linux, and Android with zero plugins required." }
    ],
    benefits: [
      { title: "EXIF Preservation", text: "Retain capture dates, GPS details, and camera settings, or choose to strip them.", icon: "Layers" },
      { title: "100% Private Sandbox", text: "Client-side WebAssembly processing ensures photos never touch cloud servers.", icon: "Shield" },
      { title: "Zero Install", text: "Works inside any modern web browser on Windows, Mac, iOS, and Android.", icon: "Sparkles" }
    ],
    comparisonTable: {
      title: "HEIC vs. JPG Technical Comparison",
      headers: ["Feature", "HEIC Format", "JPG/JPEG Format"],
      rows: [
        ["Compression", "Lossy (HEVC/H.265 compression)", "Lossy (JPEG standard)"],
        ["File Size", "Extremely Small (saves ~50% space)", "Medium to Large (less efficient)"],
        ["Transparency", "Yes (supports alpha transparency channels)", "No (replaces transparent areas with background)"],
        ["Color Depth", "Supports 16-bit color depth for rich details", "Limited to 8-bit color depth"],
        ["Compatibility", "Limited (Apple ecosystem, requires plugins elsewhere)", "Universal (every device, OS, and browser)"]
      ]
    },
    technicalDescription: "HEIC (High Efficiency Image Container) was introduced by Apple in iOS 11 as a way to store high-quality photographs at roughly half the file size of standard JPEGs. It achieves this by using the HEVC (High Efficiency Video Coding) codec. Despite its technological advantages, compatibility remains HEIC's greatest challenge. By converting HEIC to JPEG, users translate the modern HEVC-compressed image stream into a standard baseline JPEG format, ensuring the image can be loaded by web engines, legacy operating systems, and image processing libraries worldwide without additional codecs."
  },

  "jpg-to-png": {
    howToUseSteps: [
      { title: "Upload JPG Files", text: "Drag and drop your JPG or JPEG images into the upload area or browse them from your local computer." },
      { title: "Initiate Conversion", text: "No complex setup needed. Click the 'Convert to PNG' button to begin encoding standard JPEG format into lossless PNG." },
      { title: "Lossless Rendering", text: "The converter decodes the image and wraps it in a lossless compression container to prevent further quality loss." },
      { title: "Download Image", text: "Click the 'Download PNG' button to store the converted lossless image on your device." }
    ],
    about: [
      { q: "What is the primary advantage of converting JPG to PNG?", a: "While JPG uses lossy compression (which discards subtle image details each time the file is saved), PNG uses lossless DEFLATE compression. Converting JPG to PNG prevents further generational degradation during photo editing, graphic composition, and web asset preparation." },
      { q: "Can I make a JPG transparent by converting it to PNG?", a: "Standard JPG images have opaque, solid backgrounds and do not contain an alpha transparency channel. Converting to PNG wraps the image in a lossless container that supports alpha transparency, allowing you to easily remove the background using graphic editors or transparency tools without further compression loss." },
      { q: "Why is a PNG file larger than the original JPG?", a: "PNG retains 100% of pixel coordinates and color values mathematically using lossless DEFLATE algorithms. Because it does not discard high-frequency visual information like JPEG's Discrete Cosine Transform does, the resulting PNG file size is naturally larger to preserve bit-perfect fidelity." },
      { q: "When should I use PNG instead of JPG?", a: "PNG is the industry standard for company logos, digital icons, text screenshots, UI assets, and graphics requiring transparent backgrounds. JPG is best reserved for photographs where smaller file size is prioritized over pixel perfection." }
    ],
    faqs: [
      { q: "Why would I convert a JPG to PNG?", a: "JPG uses lossy compression, which degrades each time you edit and save the image. PNG is a lossless format, making it ideal if you need to perform multiple edits, add transparency, or keep text and logos razor-sharp." },
      { q: "Will converting a JPG to PNG make the background transparent?", a: "No. Standard JPGs do not contain transparent background data. Converting it to PNG preserves the image exactly as is, but wraps it in a format that supports transparency for subsequent editing." },
      { q: "Is this JPG to PNG converter free?", a: "Yes, our online tool is 100% free with no registration, email sign-ups, watermarks, or file limits required." },
      { q: "Are my uploaded photos secure?", a: "Yes. All images are processed locally in your web browser. We do not store, view, or keep copies of your files." },
      { q: "Does converting JPG to PNG increase image resolution?", a: "Converting to PNG cannot recreate pixels that were already discarded during JPEG compression, but it prevents any further compression decay when re-saving or modifying the graphic." }
    ],
    benefits: [
      { title: "Lossless Quality", text: "Encode images into a lossless compression container, avoiding further quality degradation.", icon: "Sparkles" },
      { title: "Logo & Graphics Ready", text: "Ideal for preparing images for graphic editing, web layout design, and logo design.", icon: "FileImage" },
      { title: "100% Client-Side Privacy", text: "Browser-based processing guarantees that sensitive files never touch external servers.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "JPG vs. PNG Technical Comparison",
      headers: ["Feature", "JPG Format", "PNG Format"],
      rows: [
        ["Compression", "Lossy (reduces quality to save space)", "Lossless (preserves every pixel perfectly)"],
        ["Transparency", "No", "Yes (full alpha transparency support)"],
        ["File Size", "Small (optimized for web images and photos)", "Large (due to high-fidelity pixel retention)"],
        ["Best Use Case", "Complex photographs, colorful scenery", "Logos, charts, digital icons, text screenshots"],
        ["Compression Type", "Discrete Cosine Transform (DCT)", "DEFLATE (Zip-like compression)"]
      ]
    },
    technicalDescription: "JPEG is an abbreviation for Joint Photographic Experts Group, which uses lossy compression to discard visual information that the human eye is less sensitive to, creating small files. PNG (Portable Network Graphics) was created as a patent-free replacement for GIF, utilizing lossless DEFLATE compression. Converting a JPG image to PNG converts the image from a lossy compressed format to a lossless container. While this does not reconstruct lost pixels, it ensures no further compression artifacts are introduced during future saves, making it a critical step before professional image editing."
  },

  "png-to-jpg": {
    howToUseSteps: [
      { title: "Upload PNG Files", text: "Click the selection zone or drop your PNG files into the uploader." },
      { title: "Set Background Color", text: "Since JPG doesn't support transparency, choose white or custom color to fill transparent regions." },
      { title: "Adjust Quality Level", text: "Use the quality slider to set the balance between compression ratio and output image details (85% recommended)." },
      { title: "Convert & Save", text: "Trigger the 'Convert to JPG' operation and download your compressed, web-optimized JPEG files." }
    ],
    about: [
      { q: "Why should I convert PNG images to JPG format?", a: "High-resolution PNG files can easily reach 5MB to 20MB in size, slowing down website loading speeds and exceeding email attachment limits. Converting PNG to JPG applies intelligent Discrete Cosine Transform (DCT) compression, shrinking file sizes by 70% to 90% for instant sharing." },
      { q: "What happens to transparent backgrounds when converting PNG to JPG?", a: "Because the JPEG standard does not have an alpha transparency channel, transparent pixels must be rendered with a solid color. ConvertGalaxy automatically fills transparent areas with a clean white or customized background color." },
      { q: "What is the optimal JPG quality setting for web use?", a: "An output quality between 80% and 90% is the sweet spot. At 85% quality, the human eye cannot discern any visual difference from the uncompressed PNG, while the file size is reduced by up to 80%, providing a massive boost to page load speeds." },
      { q: "Does converting PNG to JPG improve Google PageSpeed and SEO?", a: "Yes! Large uncompressed PNG images are the #1 cause of poor Largest Contentful Paint (LCP) scores on Google PageSpeed Insights. Converting PNG to JPG drastically reduces page payload, lowering bounce rates and boosting organic search rankings." }
    ],
    faqs: [
      { q: "What happens to transparency when converting PNG to JPG?", a: "Because JPG does not support transparency, any transparent background pixels in your PNG will be filled with a solid background color (default is white) during conversion." },
      { q: "Why should I convert PNG to JPG?", a: "PNG images with high resolutions are often massive in file size, which slows down websites and eats storage. JPG compression reduces file sizes by up to 80%, making files much easier to email, share, and post online." },
      { q: "Does converting PNG to JPG reduce image quality?", a: "Yes, because JPG uses lossy compression. However, setting the quality slider to 85%-90% results in compression that is visually identical to the original PNG to the human eye while saving significant storage space." },
      { q: "Can I convert files from my mobile device?", a: "Yes, ConvertGalaxy works in any mobile browser on iOS and Android. You can convert PNG to JPG on the go with zero installation." },
      { q: "Is there a limit on how many PNG files I can convert?", a: "No. You can convert unlimited PNG files completely free without registration or fees." }
    ],
    benefits: [
      { title: "Custom Backgrounds", text: "Control what color replaces transparent PNG layers during the JPG conversion process.", icon: "Layers" },
      { title: "Extreme Size Reduction", text: "Shrink massive screenshot PNG files into light, storage-friendly JPEGs.", icon: "Zap" },
      { title: "Universal Compatibility", text: "Ensure your converted images load quickly and reliably on any device or platform.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "PNG vs. JPG Technical Comparison",
      headers: ["Feature", "PNG Format", "JPG Format"],
      rows: [
        ["Compression", "Lossless", "Lossy"],
        ["Transparency", "Yes (Alpha channel)", "No (filled with solid color)"],
        ["File Size", "Very Large", "Small & Compressed"],
        ["Web Loading Speed", "Slower (due to large payload size)", "Faster (perfect for web publishing)"],
        ["Editing", "Excellent for multi-layer revisions", "Not recommended for multiple resaves due to decay"]
      ]
    },
    technicalDescription: "PNG (Portable Network Graphics) preserves all pixel coordinates and color values perfectly using the DEFLATE algorithm, which is highly efficient for flat graphics but yields large file sizes for photos. When converting a PNG to JPG, the converter strips the alpha transparency channel (filling transparent layers with a selected background color) and applies the JPEG compression codec. This converts the pixel values using Discrete Cosine Transform (DCT) blocks, compressing the file and decreasing download latency, which is essential for SEO and page performance."
  },

  "png-to-webp": {
    howToUseSteps: [
      { title: "Select & Upload PNG Image", text: "Drag and drop your .png file into our free PNG to WebP converter upload box, or click to browse files from your computer or mobile device." },
      { title: "Configure WebP Quality & Compression", text: "Use the WebP quality slider to select your ideal compression ratio (80% recommended for maximum file size reduction with zero visible loss)." },
      { title: "Instant PNG to WebP Conversion", text: "Click 'Convert to WebP' to process your image locally in your browser context, preserving 100% of alpha background transparency without server uploads." },
      { title: "Download WebP File Immediately", text: "View your real-time file size savings (KB/MB statistics) and click 'Download WebP' to get your lightweight, web-optimized image free without watermarks." }
    ],
    about: [
      { q: "How does WebP achieve 80% smaller file size than PNG while keeping transparency?", a: "Google's WebP format utilizes advanced VP8/VP8L predictive block coding. It predicts pixel colors from neighboring pixels and encodes only the residual difference, allowing full 8-bit alpha transparency at a fraction of PNG's DEFLATE payload." },
      { q: "Is WebP universally supported across all browsers?", a: "Yes! WebP is natively supported in 97%+ of web browsers globally, including Google Chrome, Mozilla Firefox, Apple Safari (iOS 14+ and macOS Big Sur+), Microsoft Edge, and Opera." },
      { q: "How does converting PNG to WebP help Google Core Web Vitals?", a: "Google Core Web Vitals measures Largest Contentful Paint (LCP). Shaving 50% to 80% off your image payloads allows hero images and logos to render in milliseconds, directly boosting your website's search engine ranking position." },
      { q: "Are my files secure during client-side WebP conversion?", a: "100% secure. ConvertGalaxy processes the conversion entirely inside your browser using HTML5 Canvas APIs. Zero bytes are uploaded to remote servers, giving you total confidentiality for sensitive company logos and screenshots." }
    ],
    faqs: [
      { q: "How do I convert PNG to WebP online for free?", a: "To convert PNG to WebP online for free, simply drag and drop your PNG image into our converter, choose your preferred WebP encoding quality (10% to 100%), and click 'Convert PNG to WebP'. Once processing completes, click 'Download WebP' to save your compressed image instantly without any registration, email, or watermark." },
      { q: "Will converting PNG to WebP preserve background transparency (alpha channel)?", a: "Yes, 100%! Unlike standard JPEG format converters that replace transparent backgrounds with solid white fills, the Google WebP format natively supports full 8-bit alpha channel transparency. Our converter keeps transparent PNG backgrounds completely clear, making it ideal for website logos, app icons, digital badges, and UI overlays." },
      { q: "How much file size reduction can I expect when converting PNG to WebP?", a: "Converting PNG to WebP typically reduces image file sizes by 25% to 35% compared to PNG files at equivalent visual quality. For high-resolution screenshot PNGs and digital artwork, file size reductions often exceed 70%, dramatically reducing page payload and boosting your website's Google Core Web Vitals score." },
      { q: "Is WebP supported across all web browsers and devices?", a: "Yes! WebP is fully supported by all modern web browsers, including Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, and Apple Safari (iOS 14+ / macOS Big Sur+). WebP is recommended by Google as a next-generation image format for web publishing." },
      { q: "Are my personal photos and graphics safe on ConvertGalaxy?", a: "Your privacy is 100% guaranteed. All PNG to WebP conversions execute locally inside your own web browser using modern HTML5 Canvas APIs. Your images are never uploaded, stored, or processed on remote cloud servers, ensuring complete document privacy and security." },
      { q: "What is the difference between lossy and lossless PNG to WebP conversion?", a: "Lossy WebP compression discards microscopic pixel variations that are imperceptible to the human eye, yielding maximum file size savings. Lossless WebP compression reorganizes pixel data to reduce file size while maintaining 100% bit-for-bit mathematical visual accuracy." }
    ],
    benefits: [
      { title: "Alpha Transparency Preserved", text: "100% support for transparent PNG backgrounds without adding solid white or color background fills.", icon: "Layers" },
      { title: "Custom WebP Quality Control", text: "Fine-tune output compression slider from 10% to 100% for the exact balance between file size and sharpness.", icon: "Sparkles" },
      { title: "100% Private Browser Encoding", text: "Client-side processing executes in your browser sandbox with zero server uploads or external data leaks.", icon: "Shield" },
      { title: "Core Web Vitals SEO Boost", text: "Shrink heavy PNG image payloads up to 70% to speed up website load times and improve Google search rankings.", icon: "Zap" }
    ],
    comparisonTable: {
      title: "PNG vs. WebP Technical Comparison for Web Optimization",
      headers: ["Key Performance Metric", "Standard PNG Format", "Google WebP Next-Gen Format"],
      rows: [
        ["Compression Technology", "Lossless (DEFLATE / Zip algorithm)", "Lossy & Lossless (VP8 / VP8L predictive block coding)"],
        ["Average File Size", "Large to Very Large (Heavy web payload)", "Up to 35% smaller than PNG at same visual quality"],
        ["Alpha Channel Transparency", "Supported (8-bit alpha channel)", "Supported (8-bit alpha channel with lossy/lossless compression)"],
        ["Page Load Speed Impact", "Slower page render times & higher bandwidth cost", "Faster page loading speed & lower bandwidth consumption"],
        ["Google Core Web Vitals Impact", "Higher LCP (Largest Contentful Paint) score", "Optimized LCP & improved Google search engine rankings"],
        ["Browser Compatibility", "Universal (all systems & legacy browsers)", "Universal in modern browsers (Chrome, Firefox, Edge, Safari 14+)"]
      ]
    },
    technicalDescription: "PNG (Portable Network Graphics) relies on lossless DEFLATE compression to maintain exact pixel fidelity. While PNG is ideal for graphic design master copies, its uncompressed pixel structures generate large file sizes that degrade mobile page load speeds and increase server bandwidth. Developed by Google, WebP leverages advanced predictive coding derived from the VP8 and VP8L keyframe codecs. By predicting pixel color values based on adjacent pixel blocks, WebP compresses spatial image channels while retaining full 8-bit alpha transparency. Converting PNG to WebP using our free online converter reduces total file size by up to 35% to 70% without sacrificing visual quality, giving your website faster page speeds, lower bounce rates, and better Google Core Web Vitals SEO performance."
  },

  "jpg-to-webp": {
    howToUseSteps: [
      { title: "Select JPG/JPEG Image", text: "Drag and drop your JPG, JPEG, or JFIF photos into the upload box or select files from your computer or phone." },
      { title: "Adjust WebP Compression Quality", text: "Set the WebP encoding quality (80-85% recommended for superior image fidelity with maximum bandwidth savings)." },
      { title: "Instant Browser Conversion", text: "Click 'Convert to WebP'. The converter utilizes client-side Canvas APIs to re-encode the image stream into Google WebP format locally." },
      { title: "Download WebP File", text: "Inspect your file size savings percentage and download your optimized WebP image instantly with no watermarks." }
    ],
    about: [
      { q: "Why should I convert JPG to WebP?", a: "WebP lossy images are 25% to 34% smaller than comparable JPEG images at identical visual quality index (SSIM). Converting JPEG photos to WebP slashes server bandwidth, accelerates mobile page rendering, and fulfills Google PageSpeed Insights recommendations." },
      { q: "Will my JPG photos lose sharpness when converted to WebP?", a: "No! WebP's modern macroblock prediction technology minimizes compression artifacts, ringing, and color banding that commonly plague JPEG at high compression ratios, giving you crisp, vibrant images at half the weight." },
      { q: "How do I implement WebP on my website with JPG fallbacks?", a: "You can serve WebP natively using HTML5 <picture> tags with <source srcset='image.webp' type='image/webp'> and <img src='image.jpg'> as a fallback, ensuring compatibility for 100% of website visitors." },
      { q: "Is converting JPG to WebP safe on ConvertGalaxy?", a: "Yes, 100% safe. Processing occurs entirely in your browser sandbox. Your images are never uploaded, stored, or processed on remote cloud servers." }
    ],
    faqs: [
      { q: "How much file size do I save converting JPG to WebP?", a: "On average, converting JPG to WebP yields 25% to 35% file size reduction compared to JPEG at the same visual quality. For high-resolution photography, file size savings frequently reach 50% to 65%." },
      { q: "Does WebP work on iPhone and Mac Safari?", a: "Yes. Apple has natively supported WebP on iOS (version 14+) and macOS (Big Sur and later) in Safari. Modern mobile and desktop browsers support WebP universally." },
      { q: "Can I convert multiple JPG photos to WebP at once?", a: "Yes, ConvertGalaxy supports batch image processing, allowing you to convert and compress multiple JPEG photos to WebP in a single session." },
      { q: "Is this JPG to WebP converter free?", a: "Yes, 100% free with no registration, no subscription, and zero watermarks on your downloaded images." }
    ],
    benefits: [
      { title: "Massive File Size Savings", text: "Cut image weights by up to 35% compared to JPEG while preserving vivid details.", icon: "Zap" },
      { title: "PageSpeed SEO Boost", text: "Meet Google Core Web Vitals criteria to boost organic search rankings.", icon: "Sparkles" },
      { title: "100% Private Processing", text: "All encoding runs locally in your web browser with zero server uploads.", icon: "Shield" },
      { title: "Universal Web Support", text: "WebP is supported in Chrome, Firefox, Safari, Edge, and Opera.", icon: "Layers" }
    ],
    comparisonTable: {
      title: "JPG vs. WebP Performance Comparison",
      headers: ["Metric", "Standard JPG/JPEG", "Google WebP Format"],
      rows: [
        ["Compression Efficiency", "Standard DCT Quantization", "Advanced VP8 Macroblock Prediction (~30% smaller)"],
        ["PageSpeed Performance", "Moderate (heavier payloads)", "Fastest (recommended by Google)"],
        ["Transparency Support", "No (solid background only)", "Yes (lossy & lossless alpha channels)"],
        ["Color Artifacts", "Prone to macroblocking at high compression", "Smoother gradients with less ringing"],
        ["Adoption", "Universal across legacy and modern tech", "Universal across modern web browsers (97%+)"]
      ]
    },
    technicalDescription: "JPEG compression relies on dividing images into 8x8 pixel blocks and computing Discrete Cosine Transforms (DCT), quantizing high-frequency coefficients to shrink file size. While historic, JPEG introduces blocky compression artifacts at lower bitrates. Developed by Google, WebP builds upon the VP8 keyframe compression architecture. It uses predictive coding to anticipate pixel values based on adjacent blocks and only stores the difference vectors. This allows WebP to encode photographic textures with remarkable sharpness at 25% to 34% smaller file sizes than JPEG, making it the preferred standard for modern web performance."
  },

  "webp-converter": {
    howToUseSteps: [
      { title: "Upload Source Image", text: "Add images in standard formats like JPG, PNG, GIF, or WebP to the converter." },
      { title: "Select Target Format", text: "Choose your output format. Select WebP to reduce size, or choose JPG/PNG to export from WebP." },
      { title: "Set Compression Quality", text: "Fine-tune the output compression quality slider to get the exact file size you need." },
      { title: "Execute & Download", text: "Click the conversion button to render the output image, then click download to save it." }
    ],
    about: [
      { q: "What is a WebP converter and what can it do?", a: "A WebP converter is a multi-directional utility that transforms standard images (JPG, PNG, GIF, BMP) into Google's lightweight WebP format, or extracts WebP files back into traditional JPEG and PNG formats for legacy software compatibility." },
      { q: "What is the difference between Lossy WebP and Lossless WebP?", a: "Lossy WebP compresses images based on VP8 keyframe encoding, discarding imperceptible visual data for maximum space savings (~30% smaller than JPG). Lossless WebP mathematically compresses pixels without discarding any data (~26% smaller than PNG), making it ideal for digital illustrations and logos." },
      { q: "Can WebP replace both JPG and PNG on modern websites?", a: "Yes. Because WebP supports both lossy compression (for photographic scenery like JPG) and lossless compression with alpha transparency (like PNG), WebP can serve as a universal, all-in-one replacement format for the web." },
      { q: "Is WebP conversion private on ConvertGalaxy?", a: "Yes! All processing executes inside your browser sandbox. Your images are never sent across the internet to third-party cloud servers." }
    ],
    faqs: [
      { q: "What is WebP and what are its benefits?", a: "WebP is a modern image format developed by Google. It offers superior lossless and lossy compression, resulting in image file sizes that are about 26% smaller than PNGs and 25-34% smaller than JPGs, while keeping the same quality." },
      { q: "Are WebP images supported by all browsers?", a: "Yes, WebP is fully supported by all modern web browsers, including Chrome, Safari, Firefox, and Edge. However, some old applications or offline software may require converting WebP back to JPG/PNG." },
      { q: "Can I convert WebP files back to PNG or JPG?", a: "Yes, our WebP converter is bi-directional. You can convert JPG/PNG to WebP, and you can also convert WebP files back to standard JPG or PNG images." },
      { q: "Is this WebP converter safe?", a: "Absolutely. All transactions are securely encrypted. Your files are processed locally and we do not store your images." }
    ],
    benefits: [
      { title: "Next-Gen Format", text: "Adopt Google's WebP standard to decrease page weight and speed up page load times.", icon: "Sparkles" },
      { title: "Bi-Directional Tools", text: "Convert images to WebP or export WebP back to traditional formats (JPG, PNG).", icon: "Layers" },
      { title: "Real-time Processing", text: "Fast browser-based processing ensures you get your images in seconds.", icon: "Zap" }
    ],
    comparisonTable: {
      title: "WebP vs. JPG vs. PNG Comparison",
      headers: ["Feature", "WebP (Google)", "JPG/JPEG", "PNG"],
      rows: [
        ["Compression Type", "Lossy & Lossless", "Lossy only", "Lossless only"],
        ["Transparency Support", "Yes (Alpha channel)", "No", "Yes"],
        ["Animation Support", "Yes (WebP animations)", "No", "No"],
        ["Average File Size", "Smallest (Highly optimized)", "Small (Standard)", "Large (Uncompressed)"],
        ["Page Load Impact", "Extremely low (fastest loading)", "Low", "Medium to High"]
      ]
    },
    technicalDescription: "WebP was created by Google in 2010 to make internet browsing faster by shrinking image sizes without quality loss. It uses predictive coding technology (derived from VP8 video frame compression) to predict pixel values based on adjacent blocks. This allows WebP to pack lossless and lossy image data much tighter than traditional PNG and JPEG formats. Using a WebP converter helps web developers compress image assets to speed up website load times, improve user experience, and boost Google Search rankings."
  },

  "webp-to-jpg": {
    howToUseSteps: [
      { title: "Choose WebP Images", text: "Drag and drop your Google WebP files into the browser's upload section." },
      { title: "Set Output Properties", text: "Choose your preferred JPG quality (85-90% recommended) and fill transparent pixels with a solid color." },
      { title: "Trigger Conversion", text: "Click the 'Convert to JPG' button. The converter will decode the WebP blocks into JPEG." },
      { title: "Download Files", text: "Save the converted JPG files to your local computer, tablet, or smartphone." }
    ],
    about: [
      { q: "Why do websites save images in WebP format when I download them?", a: "Modern websites use WebP to maximize page speed and Google SEO scores. When you right-click and save an image from the web, your browser saves the original WebP source file." },
      { q: "Why do I need to convert WebP to JPG?", a: "Many legacy desktop software programs, photo editing applications (such as older versions of Adobe Photoshop), Microsoft Office, and upload forms (like Amazon seller listings and passport portals) do not support the .webp extension. Converting to .jpg gives you universal compatibility." },
      { q: "Will converting WebP to JPG degrade image quality?", a: "Because both WebP and JPG use lossy compression, a second compression pass can introduce minor changes. However, ConvertGalaxy utilizes high-fidelity 90%+ quality encoding to ensure the resulting JPG looks identical to the original WebP to the human eye." },
      { q: "Can I convert multiple WebP files to JPG at once?", a: "Yes! ConvertGalaxy supports batch WebP to JPG conversion, allowing you to convert and download multiple files with a single click." }
    ],
    faqs: [
      { q: "Why convert WebP to JPG?", a: "WebP is designed for web browsers, but legacy desktop applications, Microsoft Office, older image editors, and some social media sites still do not support it. Converting WebP to JPG ensures universal compatibility." },
      { q: "Will I lose quality when converting WebP to JPG?", a: "Minor loss of detail occurs because both WebP (when lossy) and JPG are lossy formats. Selecting a high quality value (like 90%) ensures the change in quality is virtually invisible." },
      { q: "How are my files handled?", a: "Your files are processed locally in your browser. We never upload, inspect, or store your personal images." },
      { q: "Can I convert multiple WebP files at once?", a: "Yes, you can upload multiple WebP files and convert them in batch, allowing you to download them all in a single click." }
    ],
    benefits: [
      { title: "High Compatibility", text: "Export WebP images to standard JPEGs that can be opened on any system or website.", icon: "Shield" },
      { title: "Custom Compression", text: "Control output compression quality to fit exact file size constraints.", icon: "Layers" },
      { title: "Instant Conversion", text: "High-performance engines process conversions in seconds with no delays.", icon: "Zap" }
    ],
    comparisonTable: {
      title: "WebP to JPG Conversion Characteristics",
      headers: ["Aspect", "WebP Format", "JPG Format"],
      rows: [
        ["Transparency", "Supported (Alpha layer)", "Unsupported (solid color fill required)"],
        ["Color Profiles", "Supports ICC profiles", "Supports ICC profiles"],
        ["Compatibility", "Modern web browsers, select editors", "Universal (all hardware and software)"],
        ["Compression Efficiency", "Very High (~30% smaller than JPG)", "High (Standard)"],
        ["File Suffix", ".webp", ".jpg / .jpeg"]
      ]
    },
    technicalDescription: "WebP images use predictive encoding from the VP8 video compression standard, making them difficult to open on legacy platforms. Converting WebP to JPG decodes the VP8-compressed bitstream into raw RGB pixels. The converter then applies the Joint Photographic Experts Group standard to encode these pixels into YCbCr color spaces, performing discrete cosine transform quantization. This processes the image into a standard JPG file that can be opened on any software, OS, or legacy browser."
  },

  "image-compressor": {
    howToUseSteps: [
      { title: "Upload Images", text: "Select your JPG, PNG, or WebP images to compress by dragging them into the selector." },
      { title: "Select Compression Level", text: "Adjust the quality slider to find your desired balance between file size and image clarity (80% recommended)." },
      { title: "Compare File Sizes", text: "View the real-time preview showing the original vs. compressed file size and savings percentage." },
      { title: "Save Compressed File", text: "Click the download button to save the newly optimized, lightweight image." }
    ],
    about: [
      { q: "How does image compression reduce file size?", a: "Image compression algorithms analyze redundant pixel patterns. Lossless compression reorganizes and indexes data tables (using algorithms like DEFLATE or Huffman coding) without changing pixels. Lossy compression removes high-frequency color and brightness details that human retinas cannot perceive, drastically reducing file size." },
      { q: "How much can I reduce an image's file size without visible degradation?", a: "For most standard camera photos and screenshots, setting the compression quality to 80%-85% reduces total file size by 60% to 85% with zero visible artifacts or blurriness." },
      { q: "Why is image compression vital for website SEO?", a: "Page speed is an official Google ranking factor. Large, unoptimized images cause slow page rendering, high bounce rates, and poor Google Core Web Vitals scores. Compressing your images ensures your pages load in under 1 second, increasing conversions and organic rankings." },
      { q: "Can I compress images in batch?", a: "Yes, ConvertGalaxy allows you to upload and compress multiple images simultaneously, letting you optimize entire photo galleries or document folders in seconds." }
    ],
    faqs: [
      { q: "How does image compression work?", a: "Image compression works by reducing the digital payload of an image. Lossy compression removes minor visual detail that is hard for the human eye to detect, while lossless compression reorganizes pixel data to save space without any loss in quality." },
      { q: "Will compression ruin my image quality?", a: "No. Our compression tool is designed to compress images efficiently. Setting the quality slider to 80% or above yields significant file size savings with virtually no visible difference in quality." },
      { q: "What formats can I compress?", a: "We support compression for JPG, JPEG, PNG, and WebP formats. Each format uses specialized compression techniques to optimize performance." },
      { q: "Is there a limit on file size or usage?", a: "No, you can compress as many images as you need, completely free of charge. Files are processed locally and never stored." }
    ],
    benefits: [
      { title: "Real-time Statistics", text: "See exactly how many kilobytes you are saving before downloading.", icon: "Sparkles" },
      { title: "Optimized for SEO", text: "Shrink images to improve website loading speeds, reducing bounce rates and boosting SEO rankings.", icon: "Zap" },
      { title: "Privacy First", text: "100% browser-based processing means your files are handled securely on your device.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "Lossless vs. Lossy Compression",
      headers: ["Characteristic", "Lossless Compression (PNG)", "Lossy Compression (JPG/WebP)"],
      rows: [
        ["Quality Retained", "100% (Bit-perfect copy)", "Slightly reduced (removes high-frequency data)"],
        ["File Size Reduction", "Moderate (typically 10-30% smaller)", "Significant (typically 50-80% smaller)"],
        ["Reversibility", "Fully reversible (can reconstruct original)", "Irreversible (discarded visual data cannot be recovered)"],
        ["Best Used For", "Text screenshots, logos, pixel art", "Digital photos, colorful banners, social media posts"]
      ]
    },
    technicalDescription: "Image compression reduces file size to save storage space and decrease network transfer times. This tool applies optimization algorithms depending on the file format: JPEG images are optimized by scaling quantization matrices, PNG images are compressed using color-palette reduction and DEFLATE filtering, and WebP images use predictive coding. This allows you to strip unnecessary metadata and optimize pixel storage to make files much lighter without compromising visual quality."
  },

  "image-resizer": {
    howToUseSteps: [
      { title: "Select Image", text: "Upload the image you want to resize by dragging it into the upload box." },
      { title: "Enter New Dimensions", text: "Type in your target width and height in pixels, or choose a percentage scale (e.g., 50%)." },
      { title: "Toggle Aspect Ratio", text: "Keep the aspect ratio locked to prevent stretching, or unlock it to stretch the image to custom dimensions." },
      { title: "Resize and Download", text: "Click the resize button to process the image, then download the resized image." }
    ],
    about: [
      { q: "What is the difference between resizing and compressing?", a: "Resizing alters the physical dimensions of an image (pixel width and height, e.g. 1920x1080 down to 800x450). Compressing reduces the file size in kilobytes/megabytes while keeping the pixel dimensions identical." },
      { q: "Why should I always lock the aspect ratio when resizing?", a: "Locking the aspect ratio guarantees that when you change the width, the height automatically updates proportionally (and vice versa). This prevents your image from appearing squished, stretched, or distorted." },
      { q: "What resizing interpolation algorithm does ConvertGalaxy use?", a: "ConvertGalaxy utilizes multi-pass bicubic and bilinear resampling algorithms. When scaling images down, it smooths out jagged edges and maintains sharp, legible text and fine textures." },
      { q: "What are the recommended image dimensions for social media?", a: "Common dimensions include Instagram Square (1080x1080px), Instagram Story/Reel (1080x1920px), YouTube Thumbnail (1280x720px), Facebook Banner (820x312px), and LinkedIn Banner (1584x396px)." }
    ],
    faqs: [
      { q: "Why should I keep the aspect ratio locked?", a: "Locking the aspect ratio ensures that when you adjust the width, the height scales proportionally, and vice versa. This keeps the image from looking stretched, distorted, or squished." },
      { q: "Can resizing an image increase its quality?", a: "No. Scaling down an image makes it smaller and sharper. Scaling up an image beyond its original dimensions requires interpolating new pixels, which can make the image look blurry or pixelated." },
      { q: "What file formats does the resizer support?", a: "You can resize images in JPG, PNG, and WebP formats. The output format can be customized to suit your needs." },
      { q: "Are my images safe when resized?", a: "Yes. Your privacy is guaranteed. All files are processed locally in your browser and never leave your computer." }
    ],
    benefits: [
      { title: "Proportional Scaling", text: "Lock the aspect ratio to resize images without distortion or stretching.", icon: "Layers" },
      { title: "Percentage Sizing", text: "Scale images down quickly by percentage (25%, 50%, 75%) for ease of use.", icon: "Sparkles" },
      { title: "High-Fidelity Resampling", text: "Uses high-quality scaling algorithms to keep images looking sharp.", icon: "Zap" }
    ],
    comparisonTable: {
      title: "Resizing vs. Compression",
      headers: ["Action", "Resizing Dimensions", "Compressing File Size"],
      rows: [
        ["What it changes", "Alters physical pixel width & height", "Reduces file size in bytes while keeping dimensions same"],
        ["Impact on Resolution", "Decreases or increases pixel count", "Maintains same resolution but may introduce minor compression artifacts"],
        ["Best Use Case", "Meeting specific dimensions (e.g. 800x600)", "Reducing page weight for faster web loading"],
        ["Visual Effect", "Image becomes physically smaller/larger", "Image remains same size but may lose subtle color details"]
      ]
    },
    technicalDescription: "Resizing changes the resolution of an image by altering its pixel count. Scaling down an image is a great way to reduce file size. The image resizer uses bilinear or bicubic interpolation algorithms to recalculate the colors of pixels in the new grid, ensuring transitions remain smooth. By adjusting width and height dimensions, developers can optimize images for specific layouts, banners, and profile picture slots."
  },

  "crop-image": {
    howToUseSteps: [
      { title: "Upload Image", text: "Drop your image into the crop section or browse files on your device." },
      { title: "Select Aspect Ratio", text: "Choose a preset ratio like 1:1 (Square), 16:9 (Widescreen), or select 'Free' for custom cropping." },
      { title: "Position Crop Box", text: "Drag and resize the crop frame on the canvas overlay to select the area you want to keep." },
      { title: "Apply & Save", text: "Click the crop button to trim the outer pixels, then download your cropped image." }
    ],
    about: [
      { q: "What is the Rule of Thirds in photo cropping?", a: "The Rule of Thirds is a classic visual composition principle where an image is divided into a 3x3 grid by two horizontal and two vertical lines. Placing focal subjects along these grid lines or at their intersections creates more balanced, engaging, and professional imagery." },
      { q: "What preset aspect ratios are available?", a: "ConvertGalaxy offers industry-standard presets: 1:1 Square (Instagram, profile avatars), 16:9 Widescreen (YouTube headers, presentation slides, landscape displays), 4:3 Standard (classic photography and prints), and Freehand crop for customized dimensions." },
      { q: "Does cropping reduce the resolution of the image?", a: "Cropping discards the outer unwanted border pixels, so the total pixel count of the cropped image is smaller than the original canvas. However, the remaining pixels retain 100% of their original sharpness and resolution." },
      { q: "Is cropping safe for sensitive images?", a: "Yes. All cropping is calculated directly on an HTML5 canvas element inside your browser without uploading your image to external servers." }
    ],
    faqs: [
      { q: "What is the difference between cropping and resizing?", a: "Resizing scales the entire image down or up, keeping all content visible. Cropping cuts away the outer borders of the image, discarding unwanted content to focus on a specific subject or fit a specific aspect ratio." },
      { q: "What preset aspect ratios are available?", a: "We provide presets for common web requirements: 1:1 (Square - ideal for profile pictures), 16:9 (Widescreen - perfect for YouTube and video headers), 4:3 (standard photo prints), and 'Free' crop." },
      { q: "Does cropping reduce my image resolution?", a: "Yes, because cropping discards outer pixels, the width and height of the remaining image will be smaller than the original. However, it does not degrade the pixel quality of the remaining portion." },
      { q: "Is my privacy protected?", a: "Absolutely. All image files are processed locally in your browser and are never uploaded to our servers." }
    ],
    benefits: [
      { title: "Preset Ratios", text: "Crop images quickly to fit common social media layouts and video frames.", icon: "Layers" },
      { title: "Precise Control", text: "Drag and resize the crop frame precisely over your image canvas.", icon: "Sparkles" },
      { title: "Safe Processing", text: "100% client-side execution guarantees total file confidentiality.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "Cropping vs. Resizing Comparison",
      headers: ["Feature", "Cropping Image", "Resizing Image"],
      rows: [
        ["Core Action", "Trims/removes outer parts of the image", "Shrinks or expands the entire image canvas"],
        ["Content Retained", "Keeps only selected area; discards the rest", "Retains 100% of original image contents"],
        ["Proportion Change", "Changes aspect ratio to focus on subjects", "Maintains original proportions (unless unlocked)"],
        ["Common Use Case", "Framing a face, removing background clutter", "Fitting an image into a website column width"]
      ]
    },
    technicalDescription: "Cropping is the process of removing unwanted outer areas from an image. This tool renders your image onto an interactive canvas, allowing you to position coordinate pointers. Once you apply the crop, the backend crops the image to the selected area. This is ideal for adjusting photos to fit standard aspect ratios like 1:1 for social media or 16:9 for widescreen headers."
  },

  "image-to-pdf": {
    howToUseSteps: [
      { title: "Upload Images", text: "Select your images (JPG, PNG, or WebP) by dragging them into the converter." },
      { title: "Set Layout Options", text: "Choose PDF settings: Page Size (A4, Letter, Fit Image), orientation, and margin sizes." },
      { title: "Arrange Page Order", text: "If you uploaded multiple images, drag and drop the thumbnails to set their page order in the PDF." },
      { title: "Generate & Download", text: "Click the 'Convert to PDF' button, wait for compilation, and download your PDF document." }
    ],
    about: [
      { q: "How do I combine multiple photos into a single PDF document?", a: "With ConvertGalaxy, simply drag and drop your photos (JPG, PNG, WebP) into the converter. Arrange the page order by dragging the thumbnails, select your preferred page size (A4, US Letter, or Fit to Image), and click 'Convert to PDF' to compile everything into a single document." },
      { q: "Can I adjust PDF page margins and orientation?", a: "Yes! You can choose between Portrait and Landscape orientations, and set custom margin spacing (None, Small, or Standard) to ensure clean framing when printing receipts, assignments, or legal documents." },
      { q: "Are my sensitive scanned documents private?", a: "Yes. Unlike other online converters that upload your PDFs to remote cloud servers, ConvertGalaxy executes client-side PDF compilation inside your browser sandbox. Your personal tax forms, invoices, and IDs never touch any server." },
      { q: "Can I merge different image formats into the same PDF?", a: "Yes! You can upload a mixture of JPG, PNG, and WebP images and merge them seamlessly into a single, cohesive PDF document." }
    ],
    faqs: [
      { q: "Can I convert multiple images into a single PDF?", a: "Yes! You can upload multiple images at once, arrange them in the sequence you want, and compile them into a single, multi-page PDF document." },
      { q: "What image formats can I convert to PDF?", a: "We support converting JPG, JPEG, PNG, and WebP images. You can even mix different formats in the same compilation." },
      { q: "Can I adjust the margins and page sizes?", a: "Yes. Our tool allows you to select A4 or Letter page sizes, choose fit-to-image mode, set margins, and configure page orientation (portrait or landscape)." },
      { q: "Are my sensitive documents secure?", a: "Yes. Files are processed locally in your browser with zero server uploads, keeping your financial records and personal photos completely confidential." }
    ],
    benefits: [
      { title: "Multi-Image Merging", text: "Merge and arrange multiple images into a single PDF document in seconds.", icon: "Layers" },
      { title: "Flexible PDF Layouts", text: "Configure page sizes, margins, and orientation to fit your needs.", icon: "Sparkles" },
      { title: "100% Private Processing", text: "Client-side compilation ensures documents never leave your computer.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "Image Format vs. PDF Document Features",
      headers: ["Property", "Image Formats (JPG/PNG)", "PDF Format (Portable Document)"],
      rows: [
        ["Purpose", "Displaying graphics, photos, web assets", "Archiving, sharing documents, printing"],
        ["Page Support", "Single page only", "Supports multiple pages in a single file"],
        ["Layout Protection", "Can look different depending on screen size", "Keeps layout, fonts, and images fixed on all devices"],
        ["Text Layering", "Rasterized (text cannot be highlighted or searched)", "Vectorized (supports selectable text layers)"]
      ]
    },
    technicalDescription: "Converting images to PDF involves wrapping raw image formats inside a PDF container. The converter reads the uploaded images, maps them to PDF document pages, and sets document structure details like margins, orientation, and resolution metadata. This compiles your images into a single PDF document that preserves its formatting, making it easy to email, print, or submit to online portals."
  },

  "pdf-to-image": {
    howToUseSteps: [
      { title: "Upload PDF File", text: "Drag and drop your PDF document into the uploader zone." },
      { title: "Select Extraction Mode", text: "Choose to convert entire pages to images or extract only the embedded raw images." },
      { title: "Choose Format & Quality", text: "Select your preferred output format (JPG or PNG) and image quality level." },
      { title: "Convert & Download", text: "Click the convert button. Download your images individually or as a single ZIP archive." }
    ],
    about: [
      { q: "What is the difference between converting PDF pages and extracting embedded images?", a: "Converting PDF pages renders every complete page—including text formatting, vector graphics, and headers—as a standalone high-resolution image. Extracting embedded images isolates only the raw photography or graphics saved inside the document, discarding text layouts." },
      { q: "What image resolution does the converter output?", a: "ConvertGalaxy renders PDF pages at customizable high-DPI resolution scales (up to 300 DPI equivalent), ensuring crisp, legible text for presentations, social sharing, and graphic archiving." },
      { q: "Can I download all converted pages in a single ZIP file?", a: "Yes! For multi-page PDF documents, you can download individual page images or click 'Download All as ZIP' to receive an organized archive of all converted files instantly." },
      { q: "Does the PDF to image converter work on mobile devices?", a: "Yes! You can convert PDF documents to JPG and PNG directly on your iPhone, iPad, or Android phone without installing separate apps." }
    ],
    faqs: [
      { q: "What is the difference between converting pages and extracting images?", a: "Converting pages renders each full page of your PDF as a separate image. Extracting images pulls only the raw, embedded graphic files out of the PDF, ignoring text and layout styling." },
      { q: "Can I convert password-protected PDFs?", a: "Currently, you must remove password protection from the PDF before uploading it for conversion." },
      { q: "What output image formats are supported?", a: "You can convert your PDF pages into high-resolution JPG or PNG formats depending on your needs." },
      { q: "Is converting sensitive PDFs safe?", a: "Yes. All processing is executed locally in your browser. No files are uploaded to our servers, keeping your documents confidential." }
    ],
    benefits: [
      { title: "Dual Output Modes", text: "Render complete PDF pages as images or extract only the raw embedded graphics.", icon: "Layers" },
      { title: "ZIP Package Downloads", text: "Convert multi-page PDFs and download all output images at once in a single ZIP file.", icon: "Sparkles" },
      { title: "100% Private Execution", text: "Local browser processing ensures sensitive documents remain secure.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "PDF Page Conversion vs. Image Extraction",
      headers: ["Action", "Convert PDF Pages", "Extract Embedded Images"],
      rows: [
        ["Result", "Renders full pages (including text and styling) as images", "Extracts only raw graphic files embedded inside the PDF"],
        ["Page Layout", "Preserved exactly as seen on screen", "Layout discarded; returns only raw image assets"],
        ["Output Count", "Always equals the total page count of the PDF", "Depends on the number of images embedded in the document"],
        ["Best Used For", "Sharing slides, displaying documents on social media", "Saving original photos from a document"]
      ]
    },
    technicalDescription: "Converting PDF to images involves rasterizing vector and layout instructions into pixel values. The converter decodes page layouts, processes vector objects and text overlays, and renders the result onto a rasterized grid. It then encodes this grid into JPG or PNG formats. This allows users to view, share, or edit PDF pages without requiring a PDF reader."
  },

  "png-to-avif": {
    howToUseSteps: [
      { title: "Upload PNG Files", text: "Drag and drop your PNG image into the upload area or browse from your device." },
      { title: "Choose Compression Mode", text: "Pick lossy (smallest file size) or lossless (pixel-perfect, larger file) depending on your needs." },
      { title: "Adjust Quality", text: "Use the quality slider to balance file size against visual fidelity." },
      { title: "Convert & Download", text: "Click 'Convert to AVIF' and download your optimized image." }
    ],
    about: [
      { q: "Why convert PNG to AVIF?", a: "AVIF (AV1 Image File Format) uses the AV1 video codec to compress images far more efficiently than PNG or even WebP, while still supporting full transparency (alpha channel) and lossless modes. For image-heavy pages, switching from PNG to AVIF is one of the single biggest wins for Core Web Vitals and page load speed." },
      { q: "Is this conversion free?", a: "Yes, completely free. All processing happens in your browser — your images are never uploaded to any server." },
      { q: "Will quality be affected?", a: "AVIF supports both lossy and lossless compression. At default settings you get visually identical results to PNG at a fraction of the file size; you can also choose lossless mode for pixel-perfect output." },
      { q: "Which browsers support AVIF?", a: "Modern versions of Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, and Apple Safari (iOS 16+ / macOS Ventura+) have native support for AVIF images." }
    ],
    benefits: [
      { title: "Next-Gen Compression", text: "AV1-based encoding delivers dramatically smaller files than PNG or JPG at equal visual quality.", icon: "Zap" },
      { title: "Transparency Preserved", text: "Full alpha channel support, unlike JPG.", icon: "Layers" },
      { title: "Lossy or Lossless", text: "Choose pixel-perfect output or maximum compression.", icon: "Sparkles" },
      { title: "Built for Core Web Vitals", text: "Smaller images mean faster LCP and better Google PageSpeed scores.", icon: "Shield" }
    ],
    comparisonTable: {
      title: "PNG vs. AVIF Technical Comparison",
      headers: ["Feature", "PNG Format", "AVIF Format"],
      rows: [
        ["Compression", "Lossless only", "Lossy & Lossless"],
        ["Transparency", "Yes (Alpha channel)", "Yes (Alpha channel)"],
        ["File Size", "Very Large", "Smallest (up to 90% smaller than PNG)"],
        ["Browser Support", "Universal", "Modern browsers (Chrome, Edge, Firefox; Safari 16+)"],
        ["Best Use Case", "Universal fallback, editing", "Web performance, hero images, product photos"]
      ]
    },
    technicalDescription: "AVIF (AV1 Image File Format) is built on the AV1 video codec developed by the Alliance for Open Media. Unlike PNG's DEFLATE compression, AVIF uses block-based predictive coding — the same technology behind modern video compression — allowing it to eliminate far more redundant pixel data while preserving detail. Converting PNG to AVIF re-encodes the lossless pixel grid through AV1's intra-frame compression, producing files that are frequently 80-90% smaller than the source PNG with no perceptible quality loss, which is why AVIF is increasingly recommended for web images by Google's PageSpeed Insights.",
    faqs: [
      { q: "What is AVIF and why should I convert PNG to it?", a: "AVIF (AV1 Image File Format) is an open, royalty-free image format developed by the Alliance for Open Media. It uses advanced AV1 video compression algorithms to deliver images that are up to 90% smaller than PNG and 50% smaller than WebP at equivalent visual fidelity. Converting PNG to AVIF significantly reduces page weight, accelerates load times, and boosts Google Core Web Vitals scores." },
      { q: "Will converting PNG to AVIF reduce image quality?", a: "AVIF supports both lossy and lossless compression. In lossy mode (recommended with quality around 75–85%), visual quality is virtually indistinguishable from the source PNG while cutting file size dramatically. If you require bit-for-bit exact pixel preservation, you can enable Lossless mode for pixel-perfect reproduction." },
      { q: "Do all browsers support AVIF images?", a: "Modern versions of Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, and Safari (iOS 16+ / macOS Ventura+) have full native support for AVIF images. For older browsers, you can use standard HTML5 <picture> tags with a PNG or WebP fallback." },
      { q: "Can I convert AVIF back to PNG or JPG?", a: "Yes! You can easily convert AVIF images back to standard PNG or JPG formats anytime using ConvertGalaxy's WebP and Image Converter tools right in your browser." }
    ]
  }
});
