package com.tiptech.dela.parser.ocr;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

/**
 * Extracts tessdata files from tess4j JAR to a persistent directory.
 *
 * Tess4j bundles tessdata files inside the JAR, but Tesseract needs them
 * in a filesystem directory. This class extracts them to:
 * - TipQA data directory: ${TIPQA_DATA}/dela/tessdata/
 * - Or fallback to: ${user.home}/.tipqa/dela/tessdata/
 *
 * This ensures tessdata is available across server restarts and works
 * in TIP build integration.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2026-01-27
 */
public class TessdataExtractor {

    private static final Logger logger = LoggerFactory.getLogger(TessdataExtractor.class);

    // Tessdata files bundled in tess4j JAR
    private static final String[] TESSDATA_FILES = {
        "eng.traineddata",  // English
        "osd.traineddata"   // Orientation and script detection
    };

    // Resource path in tess4j JAR
    private static final String TESSDATA_RESOURCE_PATH = "/tessdata/";

    /**
     * Extract tessdata files from JAR to persistent directory.
     *
     * @return Path to tessdata directory, or null if extraction failed
     */
    public static String extractTessdata() {
        try {
            // Determine tessdata extraction directory
            Path tessdataDir = getTessdataDirectory();

            logger.info("Extracting tessdata to: {}", tessdataDir);

            // Create directory if it doesn't exist
            if (!Files.exists(tessdataDir)) {
                Files.createDirectories(tessdataDir);
                logger.info("Created tessdata directory: {}", tessdataDir);
            }

            // Extract each tessdata file
            for (String filename : TESSDATA_FILES) {
                extractFile(filename, tessdataDir);
            }

            logger.info("✓ Successfully extracted {} tessdata files", TESSDATA_FILES.length);
            return tessdataDir.toString();

        } catch (Exception e) {
            logger.error("Failed to extract tessdata: {}", e.getMessage(), e);
            return null;
        }
    }

    /**
     * Extract a single tessdata file from JAR to filesystem.
     */
    private static void extractFile(String filename, Path targetDir) throws IOException {
        String resourcePath = TESSDATA_RESOURCE_PATH + filename;
        Path targetFile = targetDir.resolve(filename);

        // Skip if file already exists and is not empty
        if (Files.exists(targetFile) && Files.size(targetFile) > 0) {
            logger.debug("Tessdata file already exists: {}", targetFile);
            return;
        }

        // Load resource from tess4j JAR
        InputStream inputStream = TessdataExtractor.class.getResourceAsStream(resourcePath);

        if (inputStream == null) {
            logger.warn("Tessdata resource not found in JAR: {}", resourcePath);
            return;
        }

        try {
            // Copy from JAR to filesystem
            Files.copy(inputStream, targetFile, StandardCopyOption.REPLACE_EXISTING);
            logger.info("Extracted tessdata file: {} ({} bytes)",
                filename, Files.size(targetFile));
        } finally {
            inputStream.close();
        }
    }

    /**
     * Determine tessdata directory path.
     *
     * Priority:
     * 1. C:/Program Files/TIP Technologies, Inc/TIPWEB/dela/tessdata/ (production install, if parent exists)
     * 2. ${user.home}/.tipqa/dela/tessdata/ (fallback)
     */
    private static Path getTessdataDirectory() {
        // Option 1: Production install path
        Path prodDir = Paths.get("C:/Program Files/TIP Technologies, Inc/TIPWEB/dela/tessdata");
        if (prodDir.getParent() != null && Files.exists(prodDir.getParent())) {
            return prodDir;
        }

        // Option 2: User home directory fallback
        String userHome = System.getProperty("user.home");
        return Paths.get(userHome, ".tipqa", "dela", "tessdata");
    }

    /**
     * Get tessdata directory path (for configuration).
     */
    public static String getTessdataPath() {
        Path tessdataDir = getTessdataDirectory();
        return tessdataDir.toString();
    }
}
