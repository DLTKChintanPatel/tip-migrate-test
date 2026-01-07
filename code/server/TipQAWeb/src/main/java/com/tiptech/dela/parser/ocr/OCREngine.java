package com.tiptech.dela.parser.ocr;

import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/**
 * OCR engine wrapper using Tesseract.
 *
 * Provides text extraction from images using Tesseract OCR library.
 * Thread-safe and reusable across multiple document parsing operations.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class OCREngine {

    private static final Logger logger = LoggerFactory.getLogger(OCREngine.class);

    private final ITesseract tesseract;
    private final OCRConfiguration config;

    public OCREngine(OCRConfiguration config) {
        this.config = config;
        this.tesseract = new Tesseract();

        // Configure Tesseract
        tesseract.setLanguage(config.getLanguage());

        // Set custom tessdata path if provided
        if (config.getTesseractDataPath() != null) {
            tesseract.setDatapath(config.getTesseractDataPath());
        }

        logger.info("OCR Engine initialized (language: {}, enabled: {})",
            config.getLanguage(), config.isEnabled());
    }

    /**
     * Extract text from image bytes using OCR.
     *
     * @param imageBytes raw image data (PNG, JPEG, TIFF, etc.)
     * @param fileName original filename (for logging)
     * @return extracted text
     * @throws OCRException if OCR processing fails
     */
    public String extractText(byte[] imageBytes, String fileName) throws OCRException {
        if (!config.isEnabled()) {
            throw new OCRException("OCR is disabled in configuration");
        }

        if (imageBytes == null || imageBytes.length == 0) {
            throw new OCRException("Image data is empty");
        }

        // Check file size limit
        int fileSizeMB = imageBytes.length / (1024 * 1024);
        if (fileSizeMB > config.getMaxFileSizeMB()) {
            throw new OCRException("Image exceeds maximum size: " + fileSizeMB +
                "MB (max: " + config.getMaxFileSizeMB() + "MB)");
        }

        try {
            logger.debug("Starting OCR on {} ({} KB)", fileName, imageBytes.length / 1024);

            // Convert bytes to BufferedImage
            BufferedImage image = ImageIO.read(new ByteArrayInputStream(imageBytes));

            if (image == null) {
                throw new OCRException("Failed to decode image: " + fileName);
            }

            // Perform OCR
            String text = tesseract.doOCR(image);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("OCR extracted no text from: {}", fileName);
                return "";
            }

            logger.info("OCR extracted {} chars from: {}", text.length(), fileName);
            return text.trim();

        } catch (TesseractException e) {
            logger.error("Tesseract OCR failed for: {}", fileName, e);
            throw new OCRException("OCR processing failed: " + e.getMessage(), e);
        } catch (IOException e) {
            logger.error("Failed to read image: {}", fileName, e);
            throw new OCRException("Failed to read image data", e);
        }
    }

    /**
     * Extract text from BufferedImage using OCR.
     *
     * @param image BufferedImage to process
     * @param imageName name for logging
     * @return extracted text
     * @throws OCRException if OCR processing fails
     */
    public String extractText(BufferedImage image, String imageName) throws OCRException {
        if (!config.isEnabled()) {
            throw new OCRException("OCR is disabled in configuration");
        }

        if (image == null) {
            throw new OCRException("Image is null");
        }

        try {
            logger.debug("Starting OCR on BufferedImage: {}", imageName);

            String text = tesseract.doOCR(image);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("OCR extracted no text from: {}", imageName);
                return "";
            }

            logger.info("OCR extracted {} chars from: {}", text.length(), imageName);
            return text.trim();

        } catch (TesseractException e) {
            logger.error("Tesseract OCR failed for: {}", imageName, e);
            throw new OCRException("OCR processing failed: " + e.getMessage(), e);
        }
    }

    /**
     * Check if OCR is available and configured correctly.
     *
     * @return true if OCR can be used
     */
    public boolean isAvailable() {
        return config.isEnabled();
    }

    /**
     * Get the current OCR configuration.
     *
     * @return OCR configuration
     */
    public OCRConfiguration getConfig() {
        return config;
    }
}
