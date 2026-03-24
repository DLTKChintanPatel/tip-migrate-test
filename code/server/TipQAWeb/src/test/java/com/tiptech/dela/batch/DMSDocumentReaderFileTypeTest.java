package com.tiptech.dela.batch;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.lang.reflect.Method;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

/**
 * Unit tests for DMSDocumentReader.parseDocumentTypesToExtensions()
 *
 * Covers the file type expansion introduced in PR 187671 (Bug 2623651 & 2621519):
 *
 * - New file extensions added to "word":        .odt, .rtf, .txt
 * - New file extensions added to "spreadsheets": .ods, .csv
 * - New file extension added to "presentations": .odp
 * - Backward-compat aliases preserved:
 *     "excel"      → resolves as "spreadsheets"
 *     "powerpoint" → resolves as "presentations"
 *     "text"       → resolves as word-processing text files
 *
 * parseDocumentTypesToExtensions() is the file type filter that gates which
 * documents enter the batch indexing pipeline. A bug here silently excludes
 * documents from indexing with no error shown to the user.
 *
 * Uses reflection to access the private method — no Spring context required.
 *
 * @author Ramesh
 * @version 1.0.0
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("DMSDocumentReader — parseDocumentTypesToExtensions() Tests")
class DMSDocumentReaderFileTypeTest {

    private Method parseDocumentTypesToExtensions;
    private DMSDocumentReader reader;

    @BeforeEach
    void setUp() throws Exception {
        // Mock avoids Spring context — method is pure logic with no instance field access
        reader = mock(DMSDocumentReader.class);
        parseDocumentTypesToExtensions = DMSDocumentReader.class
            .getDeclaredMethod("parseDocumentTypesToExtensions", String.class);
        parseDocumentTypesToExtensions.setAccessible(true);
    }

    // ============================================================
    // Null / Empty input — no filter (index all types)
    // ============================================================

    @Test
    @DisplayName("Null input should return null (no type filter applied)")
    void testNull_ReturnsNull() throws Exception {
        assertNull(invoke(null), "Null input must return null — no filter applied");
    }

    @Test
    @DisplayName("Empty string should return null (no type filter applied)")
    void testEmpty_ReturnsNull() throws Exception {
        assertNull(invoke(""), "Empty string must return null — no filter applied");
    }

    @Test
    @DisplayName("String 'null' should return null (no type filter applied)")
    void testStringNull_ReturnsNull() throws Exception {
        assertNull(invoke("null"), "'null' string must return null — no filter applied");
    }

    @Test
    @DisplayName("Whitespace-only string should return null")
    void testWhitespace_ReturnsNull() throws Exception {
        assertNull(invoke("   "), "Whitespace input must return null — no filter applied");
    }

    // ============================================================
    // PDF
    // ============================================================

    @Test
    @DisplayName("'pdf' should map to [%.pdf]")
    void testPDF() throws Exception {
        List<String> result = invoke("[\"pdf\"]");
        assertNotNull(result);
        assertTrue(result.contains("%.pdf"), "Must include %.pdf");
        assertEquals(1, result.size());
    }

    // ============================================================
    // Word — includes new PR 2 extensions: .odt, .rtf, .txt
    // ============================================================

    @Test
    @DisplayName("'word' should include .doc and .docx (original)")
    void testWord_OriginalExtensions() throws Exception {
        List<String> result = invoke("[\"word\"]");
        assertTrue(result.contains("%.doc"), "Must include %.doc");
        assertTrue(result.contains("%.docx"), "Must include %.docx");
    }

    @Test
    @DisplayName("'word' should include .odt (new in PR 187671)")
    void testWord_ODT_NewExtension() throws Exception {
        List<String> result = invoke("[\"word\"]");
        assertTrue(result.contains("%.odt"), "%.odt must be included (added in PR 187671)");
    }

    @Test
    @DisplayName("'word' should include .rtf (new in PR 187671)")
    void testWord_RTF_NewExtension() throws Exception {
        List<String> result = invoke("[\"word\"]");
        assertTrue(result.contains("%.rtf"), "%.rtf must be included (added in PR 187671)");
    }

    @Test
    @DisplayName("'word' should include .txt (new in PR 187671)")
    void testWord_TXT_NewExtension() throws Exception {
        List<String> result = invoke("[\"word\"]");
        assertTrue(result.contains("%.txt"), "%.txt must be included (added in PR 187671)");
    }

    // ============================================================
    // Spreadsheets — includes new PR 2 extensions: .ods, .csv
    // ============================================================

    @Test
    @DisplayName("'spreadsheets' should include .xls and .xlsx (original)")
    void testSpreadsheets_OriginalExtensions() throws Exception {
        List<String> result = invoke("[\"spreadsheets\"]");
        assertTrue(result.contains("%.xls"), "Must include %.xls");
        assertTrue(result.contains("%.xlsx"), "Must include %.xlsx");
    }

    @Test
    @DisplayName("'spreadsheets' should include .ods (new in PR 187671)")
    void testSpreadsheets_ODS_NewExtension() throws Exception {
        List<String> result = invoke("[\"spreadsheets\"]");
        assertTrue(result.contains("%.ods"), "%.ods must be included (added in PR 187671)");
    }

    @Test
    @DisplayName("'spreadsheets' should include .csv (new in PR 187671)")
    void testSpreadsheets_CSV_NewExtension() throws Exception {
        List<String> result = invoke("[\"spreadsheets\"]");
        assertTrue(result.contains("%.csv"), "%.csv must be included (added in PR 187671)");
    }

    // ============================================================
    // Presentations — includes new PR 2 extension: .odp
    // ============================================================

    @Test
    @DisplayName("'presentations' should include .ppt and .pptx (original)")
    void testPresentations_OriginalExtensions() throws Exception {
        List<String> result = invoke("[\"presentations\"]");
        assertTrue(result.contains("%.ppt"), "Must include %.ppt");
        assertTrue(result.contains("%.pptx"), "Must include %.pptx");
    }

    @Test
    @DisplayName("'presentations' should include .odp (new in PR 187671)")
    void testPresentations_ODP_NewExtension() throws Exception {
        List<String> result = invoke("[\"presentations\"]");
        assertTrue(result.contains("%.odp"), "%.odp must be included (added in PR 187671)");
    }

    // ============================================================
    // Images
    // ============================================================

    @Test
    @DisplayName("'images' should map to all image extensions")
    void testImages() throws Exception {
        List<String> result = invoke("[\"images\"]");
        assertTrue(result.contains("%.jpg"));
        assertTrue(result.contains("%.jpeg"));
        assertTrue(result.contains("%.png"));
        assertTrue(result.contains("%.gif"));
        assertTrue(result.contains("%.bmp"));
        assertTrue(result.contains("%.tif"));
        assertTrue(result.contains("%.tiff"));
    }

    // ============================================================
    // Backward-compatibility aliases (PR 187671)
    // ============================================================

    @Test
    @DisplayName("'excel' (legacy DB value) should resolve same as 'spreadsheets'")
    void testBackwardCompat_Excel_ResolvesAsSpreadsheets() throws Exception {
        List<String> excel = invoke("[\"excel\"]");
        List<String> spreadsheets = invoke("[\"spreadsheets\"]");
        assertEquals(spreadsheets, excel,
            "'excel' alias must produce identical extensions to 'spreadsheets'");
    }

    @Test
    @DisplayName("'powerpoint' (legacy DB value) should resolve same as 'presentations'")
    void testBackwardCompat_PowerPoint_ResolvesAsPresentations() throws Exception {
        List<String> powerpoint = invoke("[\"powerpoint\"]");
        List<String> presentations = invoke("[\"presentations\"]");
        assertEquals(presentations, powerpoint,
            "'powerpoint' alias must produce identical extensions to 'presentations'");
    }

    @Test
    @DisplayName("'text' (legacy DB value) should resolve to .txt and .csv")
    void testBackwardCompat_Text() throws Exception {
        List<String> result = invoke("[\"text\"]");
        assertTrue(result.contains("%.txt"), "Legacy 'text' must include %.txt");
        assertTrue(result.contains("%.csv"), "Legacy 'text' must include %.csv");
    }

    // ============================================================
    // Multiple types combined
    // ============================================================

    @Test
    @DisplayName("Multiple types should return combined extension list")
    void testMultipleTypes_Combined() throws Exception {
        List<String> result = invoke("[\"pdf\",\"word\"]");
        assertTrue(result.contains("%.pdf"), "Must include PDF extension");
        assertTrue(result.contains("%.doc"), "Must include Word extensions");
        assertTrue(result.contains("%.docx"));
        assertTrue(result.contains("%.odt"));
    }

    @Test
    @DisplayName("JSON array format with all types should return all extensions")
    void testAllTypes_JSONFormat() throws Exception {
        List<String> result = invoke("[\"pdf\",\"word\",\"spreadsheets\",\"presentations\",\"images\"]");
        assertNotNull(result);
        assertFalse(result.isEmpty(), "All types combined must return non-empty list");
        // Spot checks
        assertTrue(result.contains("%.pdf"));
        assertTrue(result.contains("%.docx"));
        assertTrue(result.contains("%.xlsx"));
        assertTrue(result.contains("%.pptx"));
        assertTrue(result.contains("%.png"));
    }

    // ============================================================
    // Unknown type — silently ignored
    // ============================================================

    @Test
    @DisplayName("Unknown type should be ignored and not cause failure")
    void testUnknownType_Ignored() throws Exception {
        List<String> result = invoke("[\"pdf\",\"unknown_type_xyz\"]");
        // pdf still processed, unknown type skipped
        assertNotNull(result);
        assertTrue(result.contains("%.pdf"), "Known type must still be processed");
        assertFalse(result.stream().anyMatch(e -> e.contains("unknown")),
            "Unknown type must not produce any extension");
    }

    @Test
    @DisplayName("All unknown types should return null (no filter)")
    void testAllUnknown_ReturnsNull() throws Exception {
        assertNull(invoke("[\"unknown1\",\"unknown2\"]"),
            "All-unknown input must return null — no filter applied");
    }

    // ============================================================
    // Helper
    // ============================================================

    @SuppressWarnings("unchecked")
    private List<String> invoke(String input) throws Exception {
        return (List<String>) parseDocumentTypesToExtensions.invoke(reader, input);
    }
}
