package com.tiptech.dela.parser.ocr;

/**
 * Configuration for OCR (Optical Character Recognition) functionality.
 *
 * Controls OCR behavior for scanned PDFs and image files.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class OCRConfiguration {

    private boolean enabled = true;
    private String language = "eng"; // Tesseract language code
    private int minConfidence = 60; // Minimum confidence score (0-100)
    private int maxFileSizeMB = 20; // Maximum file size for OCR processing
    private String tesseractDataPath = null; // Optional custom tessdata path

    public OCRConfiguration() {
        // Default configuration
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public int getMinConfidence() {
        return minConfidence;
    }

    public void setMinConfidence(int minConfidence) {
        this.minConfidence = minConfidence;
    }

    public int getMaxFileSizeMB() {
        return maxFileSizeMB;
    }

    public void setMaxFileSizeMB(int maxFileSizeMB) {
        this.maxFileSizeMB = maxFileSizeMB;
    }

    public String getTesseractDataPath() {
        return tesseractDataPath;
    }

    public void setTesseractDataPath(String tesseractDataPath) {
        this.tesseractDataPath = tesseractDataPath;
    }
}
