package com.tiptech.dela.parser.ocr;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.lang.reflect.Method;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for OCREngine.
 *
 * NOTE: These tests require Tesseract to be installed on the system.
 * Tests are conditionally enabled based on TESSERACT_AVAILABLE environment variable.
 *
 * To run these tests:
 * 1. Install Tesseract OCR
 * 2. Set environment variable: TESSERACT_AVAILABLE=true
 * 3. Run: mvn test -Dtest=OCREngineTest
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("OCREngine Tests")
class OCREngineTest {

    private OCRConfiguration config;
    private OCREngine engine;

    @BeforeEach
    void setUp() {
        config = new OCRConfiguration();
        config.setEnabled(true);
        config.setLanguage("eng");
        config.setMinConfidence(60);
        config.setMaxFileSizeMB(20);
    }

    @Test
    @DisplayName("Should initialize with configuration")
    void testInitialization() {
        assertDoesNotThrow(() -> {
            engine = new OCREngine(config);
        }, "Should initialize without errors");
    }

    @Test
    @DisplayName("Should check if OCR is available")
    void testIsAvailable() {
        engine = new OCREngine(config);
        assertTrue(engine.isAvailable(), "OCR should be available when enabled");

        config.setEnabled(false);
        OCREngine disabledEngine = new OCREngine(config);
        assertFalse(disabledEngine.isAvailable(), "OCR should not be available when disabled");
    }

    @Test
    @DisplayName("Should return configuration")
    void testGetConfig() {
        engine = new OCREngine(config);
        OCRConfiguration returnedConfig = engine.getConfig();

        assertEquals("eng", returnedConfig.getLanguage());
        assertEquals(60, returnedConfig.getMinConfidence());
        assertEquals(20, returnedConfig.getMaxFileSizeMB());
    }

    @Test
    @DisplayName("Should throw exception when OCR is disabled")
    void testDisabledOCR() {
        config.setEnabled(false);
        engine = new OCREngine(config);

        byte[] testImage = null;
        try {
            testImage = createSimpleTestImage("Test");
        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        byte[] finalTestImage = testImage;
        assertThrows(OCRException.class, () -> {
            engine.extractText(finalTestImage, "test.png");
        }, "Should throw exception when OCR is disabled");
    }

    @Test
    @DisplayName("Should throw exception for null image data")
    void testNullImageData() {
        engine = new OCREngine(config);

        assertThrows(OCRException.class, () -> {
            engine.extractText((byte[]) null, "test.png");
        }, "Should throw exception for null image data");
    }

    @Test
    @DisplayName("Should throw exception for empty image data")
    void testEmptyImageData() {
        engine = new OCREngine(config);

        assertThrows(OCRException.class, () -> {
            engine.extractText(new byte[0], "test.png");
        }, "Should throw exception for empty image data");
    }

    @Test
    @DisplayName("Should throw exception for null BufferedImage")
    void testNullBufferedImage() {
        engine = new OCREngine(config);

        assertThrows(OCRException.class, () -> {
            engine.extractText((BufferedImage) null, "test.png");
        }, "Should throw exception for null BufferedImage");
    }

    @Test
    @DisplayName("Should throw exception when file exceeds size limit")
    void testFileSizeLimit() {
        config.setMaxFileSizeMB(1); // 1MB limit
        engine = new OCREngine(config);

        // Create 2MB image data
        byte[] largeImage = new byte[2 * 1024 * 1024];

        assertThrows(OCRException.class, () -> {
            engine.extractText(largeImage, "large.png");
        }, "Should throw exception when file exceeds size limit");
    }

    @Test
    @EnabledIfEnvironmentVariable(named = "TESSERACT_AVAILABLE", matches = "true")
    @DisplayName("Should extract text from simple image")
    void testExtractTextFromSimpleImage() throws IOException, OCRException {
        engine = new OCREngine(config);

        // Create image with text
        byte[] imageBytes = createSimpleTestImage("HELLO");

        String text = engine.extractText(imageBytes, "test.png");

        assertNotNull(text, "Should return text");
        assertTrue(text.toUpperCase().contains("HELLO") || text.length() > 0,
            "Should extract 'HELLO' or some text from image");
    }

    @Test
    @EnabledIfEnvironmentVariable(named = "TESSERACT_AVAILABLE", matches = "true")
    @DisplayName("Should extract text from BufferedImage")
    void testExtractTextFromBufferedImage() throws OCRException {
        engine = new OCREngine(config);

        // Create BufferedImage with text
        BufferedImage image = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = image.createGraphics();
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);
        g.setColor(Color.BLACK);
        g.setFont(new Font("Arial", Font.PLAIN, 40));
        g.drawString("TEST", 50, 60);
        g.dispose();

        String text = engine.extractText(image, "test-image");

        assertNotNull(text, "Should return text");
        assertTrue(text.toUpperCase().contains("TEST") || text.length() > 0,
            "Should extract 'TEST' or some text from image");
    }

    @Test
    @EnabledIfEnvironmentVariable(named = "TESSERACT_AVAILABLE", matches = "true")
    @DisplayName("Should handle image with no text")
    void testImageWithNoText() throws IOException, OCRException {
        engine = new OCREngine(config);

        // Create blank white image
        byte[] blankImage = createBlankImage();

        String text = engine.extractText(blankImage, "blank.png");

        // Blank image should return empty or minimal text
        assertNotNull(text);
        assertTrue(text.length() < 10, "Blank image should return empty or minimal text");
    }

    @Test
    @DisplayName("Should handle invalid image format")
    void testInvalidImageFormat() {
        engine = new OCREngine(config);

        // Create invalid image data
        byte[] invalidData = "This is not an image".getBytes();

        assertThrows(OCRException.class, () -> {
            engine.extractText(invalidData, "invalid.png");
        }, "Should throw exception for invalid image format");
    }

    @Test
    @DisplayName("Should handle different image formats")
    void testDifferentImageFormats() throws IOException {
        engine = new OCREngine(config);

        String[] formats = {"png", "jpg", "bmp"};

        for (String format : formats) {
            byte[] imageBytes = createSimpleTestImage("TEXT", format);

            // Should not throw exception (actual OCR disabled in non-Tesseract environments)
            if (System.getenv("TESSERACT_AVAILABLE") != null) {
                assertDoesNotThrow(() -> {
                    engine.extractText(imageBytes, "test." + format);
                }, "Should handle " + format + " format");
            }
        }
    }

    // ── preprocessForOCR tests ───────────────────────────────────────────────
    // preprocessForOCR is private; accessed via reflection so no production
    // code changes are needed to enable these tests.

    @Test
    @DisplayName("preprocessForOCR — small image (< 1800px) is scaled up to ≥ 1800px width")
    void testPreprocessSmallImageScaledUp() throws Exception {
        engine = new OCREngine(config);
        // 400x100 is well below the 1800px threshold
        BufferedImage small = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = small.createGraphics();
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);
        g.dispose();

        BufferedImage result = invokePreprocess(engine, small, "small.png");

        assertNotNull(result, "Preprocessed image should not be null");
        assertTrue(result.getWidth() >= 1800,
                "Small image should be scaled up to at least 1800px width; got " + result.getWidth());
    }

    @Test
    @DisplayName("preprocessForOCR — large image (≥ 1800px) is NOT scaled up")
    void testPreprocessLargeImageNotScaled() throws Exception {
        engine = new OCREngine(config);
        // 2400x600 is already above the 1800px threshold
        BufferedImage large = new BufferedImage(2400, 600, BufferedImage.TYPE_INT_RGB);

        BufferedImage result = invokePreprocess(engine, large, "large.png");

        assertNotNull(result, "Preprocessed image should not be null");
        assertEquals(2400, result.getWidth(), "Large image width should remain unchanged");
    }

    @Test
    @DisplayName("preprocessForOCR — exact threshold boundary (1800px wide) is NOT scaled")
    void testPreprocessExactThresholdImageNotScaled() throws Exception {
        engine = new OCREngine(config);
        // Exactly 1800px — condition is strict '<', so no scaling should occur
        BufferedImage atThreshold = new BufferedImage(1800, 300, BufferedImage.TYPE_INT_RGB);

        BufferedImage result = invokePreprocess(engine, atThreshold, "threshold.png");

        assertNotNull(result, "Preprocessed image should not be null");
        assertEquals(1800, result.getWidth(), "Image at exactly 1800px should not be scaled");
    }

    @Test
    @DisplayName("preprocessForOCR — output is always grayscale (TYPE_BYTE_GRAY)")
    void testPreprocessOutputIsGrayscale() throws Exception {
        engine = new OCREngine(config);
        // Colored image (RGB blue/red) — must be converted to grayscale
        BufferedImage colorImage = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = colorImage.createGraphics();
        g.setColor(Color.BLUE);
        g.fillRect(0, 0, 400, 100);
        g.setColor(Color.RED);
        g.setFont(new Font("Arial", Font.BOLD, 30));
        g.drawString("TEXT", 10, 60);
        g.dispose();

        BufferedImage result = invokePreprocess(engine, colorImage, "colored.png");

        assertNotNull(result, "Preprocessed image should not be null");
        assertEquals(BufferedImage.TYPE_BYTE_GRAY, result.getType(),
                "Preprocessed image should be grayscale (TYPE_BYTE_GRAY) regardless of input color space");
    }

    @Test
    @DisplayName("preprocessForOCR — aspect ratio is preserved when scaling")
    void testPreprocessAspectRatioPreserved() throws Exception {
        engine = new OCREngine(config);
        // 600x200 → scale = 1800/600 = 3.0 → expected 1800x600
        BufferedImage img = new BufferedImage(600, 200, BufferedImage.TYPE_INT_RGB);

        BufferedImage result = invokePreprocess(engine, img, "aspect.png");

        int expectedHeight = (int)(200 * (1800.0 / 600));
        assertEquals(1800, result.getWidth(), "Width should be scaled to 1800");
        assertEquals(expectedHeight, result.getHeight(), "Height should maintain aspect ratio");
    }

    @Test
    @DisplayName("preprocessForOCR — grayscale input still produces grayscale output without NPE")
    void testPreprocessGrayscaleInputHandled() throws Exception {
        engine = new OCREngine(config);
        // Input is already TYPE_BYTE_GRAY — preprocessing should not throw
        BufferedImage grayInput = new BufferedImage(400, 100, BufferedImage.TYPE_BYTE_GRAY);

        BufferedImage result = invokePreprocess(engine, grayInput, "gray_input.png");

        assertNotNull(result, "Should return a non-null result for grayscale input");
        assertEquals(BufferedImage.TYPE_BYTE_GRAY, result.getType(),
                "Result should remain grayscale");
    }

    /**
     * Invokes the private preprocessForOCR method via reflection.
     * Avoids changing production visibility just for tests.
     */
    private BufferedImage invokePreprocess(OCREngine ocrEngine, BufferedImage image, String fileName)
            throws Exception {
        Method method = OCREngine.class.getDeclaredMethod("preprocessForOCR", BufferedImage.class, String.class);
        method.setAccessible(true);
        return (BufferedImage) method.invoke(ocrEngine, image, fileName);
    }

    // Helper methods

    /**
     * Create a simple test image with text.
     */
    private byte[] createSimpleTestImage(String text) throws IOException {
        return createSimpleTestImage(text, "png");
    }

    /**
     * Create a simple test image with text in specified format.
     */
    private byte[] createSimpleTestImage(String text, String format) throws IOException {
        BufferedImage image = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = image.createGraphics();

        // White background
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);

        // Black text
        g.setColor(Color.BLACK);
        g.setFont(new Font("Arial", Font.BOLD, 40));
        g.drawString(text, 50, 60);
        g.dispose();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(image, format, baos);
        return baos.toByteArray();
    }

    /**
     * Create a blank white image.
     */
    private byte[] createBlankImage() throws IOException {
        BufferedImage image = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = image.createGraphics();
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);
        g.dispose();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(image, "png", baos);
        return baos.toByteArray();
    }
}
