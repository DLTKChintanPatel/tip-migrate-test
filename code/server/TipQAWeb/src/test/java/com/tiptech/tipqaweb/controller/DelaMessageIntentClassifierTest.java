package com.tiptech.tipqaweb.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.lang.reflect.Method;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for DelaController.classifyMessageIntent() and DelaController.isIdentityQuery()
 *
 * classifyMessageIntent() routes each user message to one of three intents:
 *   DOCUMENT_SEARCH — triggers RAG vector search
 *   SYSTEM_HELP     — answered from system prompt, no RAG, no Sources exposed
 *   GENERAL_CHAT    — light conversational response, no RAG
 *
 * Fix A: Added identity/capability phrases to Step 2 SYSTEM_HELP check so variants
 *        like "what you can do?" are caught before the ? catch-all fires.
 * Fix C: Added isIdentityQuery() guard on Step 4 (? catch-all) so identity questions
 *        like "are you an AI?" don't leak into DOCUMENT_SEARCH.
 *
 * Uses reflection to access private methods and the private MessageIntent enum —
 * no Spring context required.
 *
 * @author Ramesh
 * @version 1.0.0
 */
@DisplayName("DelaController — classifyMessageIntent() & isIdentityQuery() Tests")
class DelaMessageIntentClassifierTest {

    private DelaController controller;
    private Method classifyMessageIntent;
    private Method isIdentityQuery;

    // MessageIntent enum constants resolved via reflection
    private Object DOCUMENT_SEARCH;
    private Object SYSTEM_HELP;
    private Object GENERAL_CHAT;

    @BeforeEach
    void setUp() throws Exception {
        controller = new DelaController();

        classifyMessageIntent = DelaController.class.getDeclaredMethod(
                "classifyMessageIntent", String.class, boolean.class);
        classifyMessageIntent.setAccessible(true);

        isIdentityQuery = DelaController.class.getDeclaredMethod(
                "isIdentityQuery", String.class);
        isIdentityQuery.setAccessible(true);

        // Resolve the private MessageIntent enum constants
        Class<?>[] classes = DelaController.class.getDeclaredClasses();
        Class<?> intentEnum = null;
        for (Class<?> c : classes) {
            if (c.getSimpleName().equals("MessageIntent")) {
                intentEnum = c;
                break;
            }
        }
        assertNotNull(intentEnum, "MessageIntent enum must exist as a private inner class");

        for (Object constant : intentEnum.getEnumConstants()) {
            switch (constant.toString()) {
                case "DOCUMENT_SEARCH": DOCUMENT_SEARCH = constant; break;
                case "SYSTEM_HELP":     SYSTEM_HELP     = constant; break;
                case "GENERAL_CHAT":    GENERAL_CHAT    = constant; break;
            }
        }
    }

    // ============================================================
    // Helper
    // ============================================================

    private Object classify(String message, boolean hasAttachments) throws Exception {
        return classifyMessageIntent.invoke(controller, message, hasAttachments);
    }

    private Object classify(String message) throws Exception {
        return classify(message, false);
    }

    private boolean identityQuery(String lower) throws Exception {
        return (boolean) isIdentityQuery.invoke(controller, lower);
    }

    // ============================================================
    // Step 1 — Greetings → GENERAL_CHAT (regression)
    // ============================================================

    @Nested
    @DisplayName("Step 1 — Greetings")
    class Greetings {

        @Test
        @DisplayName("'good morning' → GENERAL_CHAT")
        void goodMorning() throws Exception {
            assertEquals(GENERAL_CHAT, classify("good morning"));
        }

        @Test
        @DisplayName("'hello' → GENERAL_CHAT")
        void hello() throws Exception {
            assertEquals(GENERAL_CHAT, classify("hello"));
        }

        @Test
        @DisplayName("'thanks' → GENERAL_CHAT")
        void thanks() throws Exception {
            assertEquals(GENERAL_CHAT, classify("thanks"));
        }
    }

    // ============================================================
    // Step 2 — SYSTEM_HELP (Fix A + regression)
    // ============================================================

    @Nested
    @DisplayName("Step 2 — SYSTEM_HELP patterns")
    class SystemHelp {

        // --- Pre-existing patterns (regression) ---

        @Test
        @DisplayName("'what do you do' → SYSTEM_HELP  [pre-existing]")
        void whatDoYouDo_Existing() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what do you do"));
        }

        @Test
        @DisplayName("'what can you do' → SYSTEM_HELP  [pre-existing]")
        void whatCanYouDo_Existing() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what can you do"));
        }

        @Test
        @DisplayName("'help me' → SYSTEM_HELP  [pre-existing]")
        void helpMe_Existing() throws Exception {
            assertEquals(SYSTEM_HELP, classify("help me"));
        }

        @Test
        @DisplayName("'show me how' → SYSTEM_HELP  [pre-existing]")
        void showMeHow_Existing() throws Exception {
            assertEquals(SYSTEM_HELP, classify("show me how to index documents"));
        }

        // --- Fix A: new patterns ---

        @Test
        @DisplayName("'what you can do' → SYSTEM_HELP  [Fix A]")
        void whatYouCanDo_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what you can do"));
        }

        @Test
        @DisplayName("'what you can do?' → SYSTEM_HELP  [Fix A — was misrouted to DOCUMENT_SEARCH before fix]")
        void whatYouCanDoQuestion_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what you can do?"));
        }

        @Test
        @DisplayName("'who are you' → SYSTEM_HELP  [Fix A]")
        void whoAreYou_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("who are you"));
        }

        @Test
        @DisplayName("'who are you?' → SYSTEM_HELP  [Fix A]")
        void whoAreYouQuestion_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("who are you?"));
        }

        @Test
        @DisplayName("'what are you' → SYSTEM_HELP  [Fix A]")
        void whatAreYou_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what are you"));
        }

        @Test
        @DisplayName("'what are you?' → SYSTEM_HELP  [Fix A]")
        void whatAreYouQuestion_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what are you?"));
        }

        @Test
        @DisplayName("'your capabilities' → SYSTEM_HELP  [Fix A]")
        void yourCapabilities_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("your capabilities"));
        }

        @Test
        @DisplayName("'tell me about yourself' → SYSTEM_HELP  [Fix A — shields from Step 3 'tell me about' keyword]")
        void tellMeAboutYourself_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("tell me about yourself"));
        }

        @Test
        @DisplayName("'what is dela' → SYSTEM_HELP  [regex match — no trailing content]")
        void whatIsDela_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what is dela"));
        }

        @Test
        @DisplayName("'what is dela?' → SYSTEM_HELP  [regex match with ?]")
        void whatIsDelaQuestion_FixA() throws Exception {
            assertEquals(SYSTEM_HELP, classify("what is dela?"));
        }

        @Test
        @DisplayName("'what is dela's indexing process?' → DOCUMENT_SEARCH  [regex does NOT match — content follows 'dela']")
        void whatIsDelaIndexing_StillDocSearch() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("what is dela's indexing process?"));
        }

        @Test
        @DisplayName("'what is dela configuration?' → DOCUMENT_SEARCH  [regex does NOT match — content follows 'dela']")
        void whatIsDelaConfiguration_StillDocSearch() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("what is dela configuration?"));
        }
    }

    // ============================================================
    // Step 3 — Document keywords → DOCUMENT_SEARCH (regression)
    // ============================================================

    @Nested
    @DisplayName("Step 3 — Document keyword routing")
    class DocumentKeywords {

        @Test
        @DisplayName("'what is the NCR process?' → DOCUMENT_SEARCH")
        void whatIsNcr() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("what is the NCR process?"));
        }

        @Test
        @DisplayName("'explain the supplier audit procedure' → DOCUMENT_SEARCH")
        void explainAudit() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("explain the supplier audit procedure"));
        }

        @Test
        @DisplayName("'find documents about corrective action' → DOCUMENT_SEARCH")
        void findDocuments() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("find documents about corrective action"));
        }

        @Test
        @DisplayName("'tell me about the manufacturing plan' → DOCUMENT_SEARCH  [Step 3 'tell me about' keyword — NOT shielded by Fix A]")
        void tellMeAboutPlan() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("tell me about the manufacturing plan"));
        }
    }

    // ============================================================
    // Step 4 — ? catch-all with Fix C guard
    // ============================================================

    @Nested
    @DisplayName("Step 4 — ? catch-all (Fix C guard)")
    class QuestionCatchAll {

        @Test
        @DisplayName("'who approved this?' → DOCUMENT_SEARCH  [short doc query must NOT be broken by Fix C]")
        void whoApprovedThis_StillDocSearch() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("who approved this?"));
        }

        @Test
        @DisplayName("'when was the audit?' → DOCUMENT_SEARCH  [short doc query must NOT be broken by Fix C]")
        void whenWasAudit_StillDocSearch() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify("when was the audit?"));
        }

        @Test
        @DisplayName("'is the report ready?' → DOCUMENT_SEARCH  [21 chars — falls to Step 7 default after Fix C skips Step 4]")
        void isReportReady() throws Exception {
            // "is the report ready?" — isIdentityQuery=false → Step 4 still fires → DOCUMENT_SEARCH
            assertEquals(DOCUMENT_SEARCH, classify("is the report ready?"));
        }

        @Test
        @DisplayName("'are you an AI?' → GENERAL_CHAT  [Fix C: identity excluded from Step 4, 14 chars → Step 6]")
        void areYouAnAi_FixC() throws Exception {
            assertEquals(GENERAL_CHAT, classify("are you an ai?"));
        }

        @Test
        @DisplayName("'what's your purpose?' → GENERAL_CHAT  [Fix C: identity excluded from Step 4, 20 chars → Step 6]")
        void whatsYourPurpose_FixC() throws Exception {
            assertEquals(GENERAL_CHAT, classify("what's your purpose?"));
        }

        @Test
        @DisplayName("'describe yourself?' → GENERAL_CHAT  [Fix C: identity excluded from Step 4]")
        void describeYourself_FixC() throws Exception {
            assertEquals(GENERAL_CHAT, classify("describe yourself?"));
        }
    }

    // ============================================================
    // Step 5 — hasDocumentAttachments → DOCUMENT_SEARCH (regression)
    // ============================================================

    @Nested
    @DisplayName("Step 5 — Document attachments")
    class DocumentAttachments {

        @Test
        @DisplayName("Null message + attachment → DOCUMENT_SEARCH")
        void nullMessageWithAttachment() throws Exception {
            assertEquals(DOCUMENT_SEARCH, classify(null, true));
        }

        @Test
        @DisplayName("Null message + no attachment → GENERAL_CHAT")
        void nullMessageNoAttachment() throws Exception {
            assertEquals(GENERAL_CHAT, classify(null, false));
        }

        @Test
        @DisplayName("Ambiguous message + attachment → DOCUMENT_SEARCH")
        void ambiguousMessageWithAttachment() throws Exception {
            // "summary" alone has no Step 3 keywords, no ?, short → would be GENERAL_CHAT without attachment
            assertEquals(DOCUMENT_SEARCH, classify("summary", true));
        }
    }

    // ============================================================
    // Step 6 — Short messages → GENERAL_CHAT (regression)
    // ============================================================

    @Nested
    @DisplayName("Step 6 — Short message fallback")
    class ShortMessages {

        @Test
        @DisplayName("Message ≤ 20 chars with no keywords → GENERAL_CHAT")
        void shortMessageNoKeywords() throws Exception {
            assertEquals(GENERAL_CHAT, classify("what now"));
        }
    }

    // ============================================================
    // isIdentityQuery() — unit tests
    // ============================================================

    @Nested
    @DisplayName("isIdentityQuery() — helper method")
    class IsIdentityQuery {

        @Test
        @DisplayName("'are you an ai?' → true")
        void areYouAnAi() throws Exception {
            assertTrue(identityQuery("are you an ai?"));
        }

        @Test
        @DisplayName("'is this system available?' → true")
        void isThisSystem() throws Exception {
            assertTrue(identityQuery("is this system available?"));
        }

        @Test
        @DisplayName("'your purpose?' → true")
        void yourPurpose() throws Exception {
            assertTrue(identityQuery("your purpose?"));
        }

        @Test
        @DisplayName("'describe yourself?' → true")
        void describeYourself() throws Exception {
            assertTrue(identityQuery("describe yourself?"));
        }

        @Test
        @DisplayName("'what's your role?' → true")
        void whatsYourRole() throws Exception {
            assertTrue(identityQuery("what's your role?"));
        }

        @Test
        @DisplayName("'whats your source?' → true  [no apostrophe variant]")
        void whatsYourSource() throws Exception {
            assertTrue(identityQuery("whats your source?"));
        }

        @Test
        @DisplayName("'who approved this?' → false  [must NOT be treated as identity]")
        void whoApprovedThis_NotIdentity() throws Exception {
            assertFalse(identityQuery("who approved this?"));
        }

        @Test
        @DisplayName("'when was the audit?' → false")
        void whenWasAudit_NotIdentity() throws Exception {
            assertFalse(identityQuery("when was the audit?"));
        }

        @Test
        @DisplayName("'is it available?' → false  [short doc query — 'is this' not present]")
        void isItAvailable_NotIdentity() throws Exception {
            assertFalse(identityQuery("is it available?"));
        }
    }
}
