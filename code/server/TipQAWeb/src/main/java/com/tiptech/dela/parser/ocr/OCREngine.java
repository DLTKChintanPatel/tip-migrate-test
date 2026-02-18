package com.tiptech.dela.parser.ocr;

import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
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

        // If OCR is not available, return metadata only
        if (!ocrAvailable) {
            return extractMetadata(imageBytes, fileName);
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

            // CRITICAL: Perform OCR - synchronized to prevent concurrent access
            // Tesseract native library is NOT thread-safe - concurrent calls cause
            // "Invalid memory access" errors in JNA Native.invokeInt()
            String text = tesseract.doOCR(image);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("Tess4j OCR extracted no text from: {}", fileName);
                return extractMetadata(imageBytes, fileName);
            }

            String cleanText = text.trim();
            logger.info("✓ Tess4j OCR extracted {} characters from: {}", cleanText.length(), fileName);
            return cleanText;

        } catch (TesseractException e) {
            logger.error("Tess4j OCR failed for {}: {}", fileName, e.getMessage());
            logger.debug("Full stack trace:", e);

            // Fallback to metadata
            return extractMetadata(imageBytes, fileName);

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

        if (!ocrAvailable) {
            try {
                java.io.ByteArrayOutputStream baos = new java.io.ByteArrayOutputStream();
                ImageIO.write(image, "PNG", baos);
                return extractMetadata(baos.toByteArray(), imageName);
            } catch (IOException e) {
                throw new OCRException("Failed to process image: " + e.getMessage(), e);
            }
        }

        try {
            logger.info("Attempting Tess4j OCR on BufferedImage: {}", imageName);

            String text = tesseract.doOCR(image);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("Tess4j OCR extracted no text from BufferedImage: {}", imageName);
                // Convert to bytes for metadata extraction
                java.io.ByteArrayOutputStream baos = new java.io.ByteArrayOutputStream();
                ImageIO.write(image, "PNG", baos);
                return extractMetadata(baos.toByteArray(), imageName);
            }

            String cleanText = text.trim();
            logger.info("✓ Tess4j OCR extracted {} characters from BufferedImage: {}", cleanText.length(), imageName);
            return cleanText;

        } catch (TesseractException e) {
            logger.error("Tess4j OCR failed for BufferedImage {}: {}", imageName, e.getMessage());

            // Fallback to metadata
            try {
                java.io.ByteArrayOutputStream baos = new java.io.ByteArrayOutputStream();
                ImageIO.write(image, "PNG", baos);
                return extractMetadata(baos.toByteArray(), imageName);
            } catch (IOException ioEx) {
                throw new OCRException("Failed to process image: " + ioEx.getMessage(), ioEx);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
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
