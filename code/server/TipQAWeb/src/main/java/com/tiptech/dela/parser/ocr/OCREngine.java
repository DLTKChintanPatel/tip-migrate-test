package com.tiptech.dela.parser.ocr;

import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.imageio.ImageIO;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.awt.image.RescaleOp;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/**
 * OCR engine wrapper using Tess4j with bundled Tesseract native libraries.
 *
 * Tess4j bundles the Tesseract DLLs/SO files directly in the Maven dependency,
 * so NO external Tesseract installation is required on the server.
 *
 * The native libraries are automatically extracted from the JAR and loaded at runtime.
 *
 * Thread-safe and reusable across multiple document parsing operations.
 *
 * @author Ramesh
 * @version 3.0.0 (Using tess4j with bundled native libraries)
 * @since 2026-01-27
 */
public class OCREngine {

    private static final Logger logger = LoggerFactory.getLogger(OCREngine.class);

    private final OCRConfiguration config;
    private final Tesseract tesseract;
    private boolean ocrAvailable;

    public OCREngine(OCRConfiguration config) {
        this.config = config;
        this.tesseract = new Tesseract();
        this.ocrAvailable = false;

        try {
            logger.info("Initializing Tess4j OCR Engine...");

            // SOLUTION: Extract tessdata from JAR to persistent directory
            // This ensures tessdata is available across server restarts
            String tessdataPath = null;

            // Option 1: Use configured path if available and exists
            String configuredPath = config.getTesseractDataPath();
            if (configuredPath != null && !configuredPath.isEmpty()) {
                java.io.File tessdataDir = new java.io.File(configuredPath);
                if (tessdataDir.exists() && tessdataDir.isDirectory()) {
                    tessdataPath = configuredPath;
                    logger.info("Using configured tessdata path: {}", tessdataPath);
                } else {
                    logger.warn("Configured tessdata path not found: {}", configuredPath);
                }
            }

            // Option 2: Extract tessdata from tess4j JAR to persistent location
            if (tessdataPath == null) {
                logger.info("Extracting tessdata from tess4j JAR...");
                tessdataPath = TessdataExtractor.extractTessdata();

                if (tessdataPath != null) {
                    logger.info("✓ Tessdata extracted to: {}", tessdataPath);
                } else {
                    logger.error("Failed to extract tessdata from JAR");
                    throw new Exception("Cannot extract tessdata files");
                }
            }

            // Set tessdata path for Tesseract
            tesseract.setDatapath(tessdataPath);
            logger.info("Tessdata path set to: {}", tessdataPath);

            // Configure Tesseract for optimal performance
            tesseract.setLanguage(config.getLanguage()); // Default: "eng"
            tesseract.setPageSegMode(3); // Fully automatic page segmentation (no OSD)
            tesseract.setOcrEngineMode(1); // Neural nets LSTM engine

            // Test if OCR is working
            logger.info("✓ Tess4j OCR Engine initialized successfully");
            logger.info("✓ Language: {}, OCR Enabled: {}", config.getLanguage(), config.isEnabled());
            logger.info("✓ Tessdata loaded from: {}", tessdataPath);

            this.ocrAvailable = true;

        } catch (Exception e) {
            logger.error("❌ Failed to initialize Tess4j OCR: {}", e.getMessage());
            logger.error("❌ Stack trace:", e);
            logger.warn("⚠️  OCR will return metadata only - text extraction unavailable");
            this.ocrAvailable = false;
        }
    }

    /**
     * Extract text from image bytes using Tesseract OCR.
     *
     * CRITICAL FIX: Tesseract is NOT thread-safe!
     * When used in multi-threaded DMS batch processing, concurrent calls to tesseract.doOCR()
     * cause "Invalid memory access" errors in the native library (JNA).
     *
     * Solution: Synchronize all OCR operations to ensure only ONE thread uses Tesseract at a time.
     * This prevents native memory corruption in multi-threaded environments.
     *
     * Performance impact: OCR operations now run sequentially, but this is acceptable
     * because the alternative is crashing all threads.
     *
     * @param imageBytes raw image data (PNG, JPEG, TIFF, etc.)
     * @param fileName original filename (for logging)
     * @return extracted text or metadata if OCR fails
     * @throws OCRException if image processing fails completely
     */
    public synchronized String extractText(byte[] imageBytes, String fileName) throws OCRException {
        if (!config.isEnabled()) {
            throw new OCRException("OCR is disabled in configuration");
        }

        if (imageBytes == null || imageBytes.length == 0) {
            throw new OCRException("Image bytes are null or empty");
        }

        // If OCR is not available (Tesseract not initialized), throw exception
        // This indicates a configuration problem that should be fixed
        if (!ocrAvailable) {
            throw new OCRException("OCR engine is not available - Tesseract initialization failed");
        }

        try {
            logger.info("Attempting Tess4j OCR extraction for: {} ({} bytes)", fileName, imageBytes.length);

            // Convert bytes to BufferedImage
            ByteArrayInputStream inputStream = new ByteArrayInputStream(imageBytes);
            BufferedImage image = ImageIO.read(inputStream);

            if (image == null) {
                logger.error("Failed to read image: {} - unsupported format", fileName);
                throw new OCRException("Cannot read image file - unsupported format");
            }

            // Preprocess image for better OCR accuracy on complex/colored backgrounds
            BufferedImage processedImage = preprocessForOCR(image, fileName);

            // CRITICAL: Perform OCR - synchronized to prevent concurrent access
            // Tesseract native library is NOT thread-safe - concurrent calls cause
            // "Invalid memory access" errors in JNA Native.invokeInt()
            String text = tesseract.doOCR(processedImage);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("Tess4j OCR extracted no text from: {} - falling back to metadata", fileName);
                return extractMetadata(imageBytes, fileName);
            }

            String cleanText = text.trim();
            logger.info("✓ Tess4j OCR extracted {} characters from: {}", cleanText.length(), fileName);
            return cleanText;

        } catch (TesseractException e) {
            logger.error("Tess4j OCR failed for {}: {}", fileName, e.getMessage());
            logger.debug("Full stack trace:", e);
            throw new OCRException("Tesseract OCR failed: " + e.getMessage(), e);

        } catch (IOException e) {
            logger.error("Failed to process image {}: {}", fileName, e.getMessage(), e);
            throw new OCRException("Failed to process image: " + e.getMessage(), e);
        }
    }

    /**
     * Extract text from BufferedImage using OCR.
     *
     * CRITICAL FIX: Synchronized to prevent concurrent Tesseract access (NOT thread-safe).
     *
     * @param image BufferedImage to process
     * @param imageName name for logging
     * @return extracted text
     * @throws OCRException if OCR processing fails
     */
    public synchronized String extractText(BufferedImage image, String imageName) throws OCRException {
        if (!config.isEnabled()) {
            throw new OCRException("OCR is disabled in configuration");
        }

        if (image == null) {
            throw new OCRException("BufferedImage is null");
        }

        // If OCR is not available (Tesseract not initialized), throw exception
        if (!ocrAvailable) {
            throw new OCRException("OCR engine is not available - Tesseract initialization failed");
        }

        try {
            logger.info("Attempting Tess4j OCR on BufferedImage: {}", imageName);

            String text = tesseract.doOCR(image);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("Tess4j OCR extracted no text from BufferedImage: {}", imageName);
                throw new OCRException("No text found in BufferedImage: " + imageName);
            }

            String cleanText = text.trim();
            logger.info("✓ Tess4j OCR extracted {} characters from BufferedImage: {}", cleanText.length(), imageName);
            return cleanText;

        } catch (TesseractException e) {
            logger.error("Tess4j OCR failed for BufferedImage {}: {}", imageName, e.getMessage());
            throw new OCRException("Tesseract OCR failed: " + e.getMessage(), e);
        }
    }

    /**
     * Check if OCR is available and configured correctly.
     *
     * @return true if OCR is enabled and working
     */
    public boolean isAvailable() {
        return config.isEnabled() && ocrAvailable;
    }

    /**
     * Get the current OCR configuration.
     *
     * @return OCR configuration
     */
    public OCRConfiguration getConfig() {
        return config;
    }

    /**
     * Extract image metadata when OCR fails or is unavailable.
     * Returns formatted text with image properties for indexing.
     */
    private String extractMetadata(byte[] imageBytes, String fileName) {
        try {
            ByteArrayInputStream inputStream = new ByteArrayInputStream(imageBytes);
            BufferedImage image = ImageIO.read(inputStream);

            if (image == null) {
                return "Image File: " + fileName + " (unable to read image data)";
            }

            StringBuilder metadata = new StringBuilder();
            metadata.append("Image File: ").append(fileName).append("\n");
            metadata.append("Format: ").append(detectFormat(fileName)).append("\n");
            metadata.append("Dimensions: ").append(image.getWidth()).append(" x ").append(image.getHeight()).append(" pixels\n");
            metadata.append("Size: ").append(String.format("%.2f KB", imageBytes.length / 1024.0)).append("\n");
            metadata.append("\nNote: OCR text extraction not available for this image.");

            return metadata.toString();

        } catch (Exception e) {
            logger.error("Failed to extract metadata from {}: {}", fileName, e.getMessage());
            return "Image File: " + fileName + " (metadata extraction failed)";
        }
    }

    /**
     * Preprocess a standalone image before OCR to improve Tesseract accuracy.
     *
     * Steps:
     *   1. Scale up if width < 1800px — Tesseract works best at ~300 DPI equivalent.
     *      Screen-resolution images (72–96 DPI) produce garbled output without scaling.
     *   2. Convert to grayscale — removes colored background interference (blue maps,
     *      branded backgrounds, etc.) that confuses Tesseract's text/background separation.
     *   3. Boost contrast — spreads pixel intensity so text stands out sharply.
     *
     * NOTE: This method is intentionally NOT called from extractText(BufferedImage, String).
     * That overload is used by ScannedPDFParser which already renders pages at 300 DPI.
     */
    private BufferedImage preprocessForOCR(BufferedImage original, String fileName) {
        try {
            // Step 1: Scale up if image is too small for reliable OCR
            BufferedImage scaled = original;
            final int TARGET_MIN_WIDTH = 1800;
            if (original.getWidth() < TARGET_MIN_WIDTH) {
                double scale = (double) TARGET_MIN_WIDTH / original.getWidth();
                int newWidth  = (int)(original.getWidth()  * scale);
                int newHeight = (int)(original.getHeight() * scale);
                BufferedImage scaledImage = new BufferedImage(newWidth, newHeight, BufferedImage.TYPE_INT_RGB);
                Graphics2D g = scaledImage.createGraphics();
                g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC);
                g.setRenderingHint(RenderingHints.KEY_RENDERING,     RenderingHints.VALUE_RENDER_QUALITY);
                g.setRenderingHint(RenderingHints.KEY_ANTIALIASING,  RenderingHints.VALUE_ANTIALIAS_ON);
                g.drawImage(original, 0, 0, newWidth, newHeight, null);
                g.dispose();
                scaled = scaledImage;
                logger.debug("  OCR preprocess: scaled {}x{} → {}x{} for {}",
                    original.getWidth(), original.getHeight(), newWidth, newHeight, fileName);
            }

            // Step 2: Convert to grayscale
            BufferedImage grayscale = new BufferedImage(scaled.getWidth(), scaled.getHeight(), BufferedImage.TYPE_BYTE_GRAY);
            Graphics2D g2 = grayscale.createGraphics();
            g2.drawImage(scaled, 0, 0, null);
            g2.dispose();

            // Step 3: Boost contrast — output = pixel * 1.5 - 20
            // Spreads intensity range so text (dark) separates cleanly from background (light)
            RescaleOp contrastOp = new RescaleOp(1.5f, -20f, null);
            contrastOp.filter(grayscale, grayscale);

            logger.debug("  OCR preprocess: grayscale + contrast applied for {}", fileName);
            return grayscale;

        } catch (Exception e) {
            logger.warn("OCR preprocessing failed for {}, using original image: {}", fileName, e.getMessage());
            return original;
        }
    }

    /**
     * Detect image format from filename.
     */
    private String detectFormat(String fileName) {
        if (fileName == null) return "UNKNOWN";

        String lower = fileName.toLowerCase();
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "JPEG";
        if (lower.endsWith(".png")) return "PNG";
        if (lower.endsWith(".gif")) return "GIF";
        if (lower.endsWith(".bmp")) return "BMP";
        if (lower.endsWith(".tiff") || lower.endsWith(".tif")) return "TIFF";

        return "UNKNOWN";
    }
}
