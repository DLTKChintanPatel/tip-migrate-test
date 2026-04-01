package com.tiptech.tipqaweb.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.lang.reflect.Method;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for DelaController.isNoAnswerResponse()
 *
 * isNoAnswerResponse() is the guard that suppresses Sources disclosure
 * when the LLM signals it could not answer from the document context.
 *
 * The system prompt (Fix 2) forces the LLM to use the exact phrase:
 *   "I don't have any relevant information about this topic in the available documents."
 *
 * This test verifies:
 * - The forced fallback phrase is correctly detected
 * - Variant no-answer phrases are also caught (defensive coverage)
 * - Normal answer responses are NOT falsely flagged
 * - Null / empty input is handled safely
 *
 * Uses reflection to access the private method — no Spring context required.
 *
 * @author Ramesh
 * @version 1.0.0
 */
@DisplayName("DelaController — isNoAnswerResponse() Tests")
class DelaNoAnswerResponseTest {

    private Method isNoAnswerResponse;
    private DelaController controller;

    @BeforeEach
    void setUp() throws Exception {
        controller = new DelaController();
        isNoAnswerResponse = DelaController.class.getDeclaredMethod("isNoAnswerResponse", String.class);
        isNoAnswerResponse.setAccessible(true);
    }

    // ============================================================
    // Primary Fallback Phrase (Fix 2 system prompt enforces this)
    // ============================================================

    @Test
    @DisplayName("Should detect the exact system-prompt-enforced fallback phrase")
    void testExactFallbackPhrase_Detected() throws Exception {
        String llmContent = "I don't have any relevant information about this topic in the available documents.";

        assertTrue(invoke(llmContent), "Exact fallback phrase must be detected");
    }

    @Test
    @DisplayName("Should detect fallback phrase regardless of surrounding text")
    void testFallbackPhrase_WithSurroundingText() throws Exception {
        String llmContent = "Thank you for your question. I don't have any relevant information " +
                "about this topic in the available documents. Please contact your administrator.";

        assertTrue(invoke(llmContent), "Phrase embedded in longer response must still be detected");
    }

    @Test
    @DisplayName("Should detect fallback phrase case-insensitively")
    void testFallbackPhrase_CaseInsensitive() throws Exception {
        String llmContent = "I DON'T HAVE ANY RELEVANT INFORMATION about this topic.";

        assertTrue(invoke(llmContent), "Detection must be case-insensitive");
    }

    // ============================================================
    // Variant No-Answer Phrases (defensive coverage)
    // ============================================================

    @Test
    @DisplayName("Should detect 'do not have any relevant information' variant")
    void testVariant_DoNotHave() throws Exception {
        assertTrue(invoke("I do not have any relevant information on this subject."));
    }

    @Test
    @DisplayName("Should detect 'no relevant information' variant")
    void testVariant_NoRelevantInformation() throws Exception {
        assertTrue(invoke("There is no relevant information in the provided context."));
    }

    @Test
    @DisplayName("Should detect 'cannot find' variant")
    void testVariant_CannotFind() throws Exception {
        assertTrue(invoke("I cannot find any documentation related to your question."));
    }

    @Test
    @DisplayName("Should detect 'not found in' variant")
    void testVariant_NotFoundIn() throws Exception {
        assertTrue(invoke("The requested information is not found in the available documents."));
    }

    @Test
    @DisplayName("Should detect 'no information about' variant")
    void testVariant_NoInformationAbout() throws Exception {
        assertTrue(invoke("I have no information about order management super user."));
    }

    @Test
    @DisplayName("Should detect 'i couldn't find' variant")
    void testVariant_CouldntFind() throws Exception {
        assertTrue(invoke("I couldn't find any relevant documents for your query."));
    }

    // ============================================================
    // Normal Answer Responses — Must NOT be falsely detected
    // ============================================================

    @Test
    @DisplayName("Should NOT flag a normal informative answer")
    void testNormalAnswer_NotFlagged() throws Exception {
        String llmContent = "The order management super user has access to all modules including " +
                "inventory, purchasing, and supplier management as described in DM12345.";

        assertFalse(invoke(llmContent), "Normal answer must not be flagged as no-answer");
    }

    @Test
    @DisplayName("Should NOT flag a partial answer that cites documents")
    void testPartialAnswer_NotFlagged() throws Exception {
        String llmContent = "Based on DM10 - Manufacturing Plan Report, the process involves " +
                "three stages of quality verification.";

        assertFalse(invoke(llmContent), "Answer with citations must not be flagged");
    }

    @Test
    @DisplayName("Should NOT flag response that mentions 'information' in a positive context")
    void testPositiveInformationMention_NotFlagged() throws Exception {
        String llmContent = "The information about the supplier audit process can be found " +
                "in section 3 of the attached document.";

        assertFalse(invoke(llmContent), "Response with useful information must not be flagged");
    }

    // ============================================================
    // Edge Cases
    // ============================================================

    @Test
    @DisplayName("Should return true for null input")
    void testNullInput_ReturnsTrue() throws Exception {
        assertTrue(invoke(null), "Null content must be treated as no-answer");
    }

    @Test
    @DisplayName("Should return false for empty string")
    void testEmptyString_ReturnsFalse() throws Exception {
        assertFalse(invoke(""), "Empty string should not be flagged (LLM returned something)");
    }

    // ============================================================
    // Helper
    // ============================================================

    private boolean invoke(String content) throws Exception {
        return (boolean) isNoAnswerResponse.invoke(controller, content);
    }
}
