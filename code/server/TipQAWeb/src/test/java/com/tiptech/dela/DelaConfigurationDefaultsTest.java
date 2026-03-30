package com.tiptech.dela;

import com.tiptech.dela.config.DelaConfiguration;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Regression tests for DelaConfiguration default values.
 *
 * Root cause of PR 187529 (Bug 2623572): Providers used outdated/mismatched
 * configuration field names (e.g. openaiModel instead of openaiModelCompletion),
 * causing AI calls to fail or use wrong models at runtime.
 *
 * PR 187529 restructured DelaConfiguration with proper BYOK multi-provider fields.
 * These tests guard against future field name drift or incorrect default values
 * by verifying:
 *
 * - All 4 providers have correct default field values
 * - Separate completion/embedding model fields exist per provider
 * - Temperature is fixed at 0.0 across all providers
 * - maxTokens defaults are correct (4096 for Bedrock and Anthropic)
 * - Security and permission checks are enabled by default
 *
 * @author Ramesh
 * @version 1.0.0
 */
@DisplayName("DelaConfiguration — BYOK Field Defaults Regression Tests")
class DelaConfigurationDefaultsTest {

    private DelaConfiguration config;

    @BeforeEach
    void setUp() {
        config = new DelaConfiguration();
    }

    // ============================================================
    // Fixed Temperature Policy (all providers must be 0.0)
    // ============================================================

    @Test
    @DisplayName("OpenAI temperature must default to 0.0")
    void testOpenAITemperature_Fixed() {
        assertEquals(0.0, config.getOpenaiTemperature(),
            "OpenAI temperature must be fixed at 0.0 — non-zero causes non-deterministic responses");
    }

    @Test
    @DisplayName("Azure temperature must default to 0.0")
    void testAzureTemperature_Fixed() {
        assertEquals(0.0, config.getAzureTemperature(),
            "Azure temperature must be fixed at 0.0");
    }

    @Test
    @DisplayName("Bedrock temperature must default to 0.0")
    void testBedrockTemperature_Fixed() {
        assertEquals(0.0, config.getBedrockTemperature(),
            "Bedrock temperature must be fixed at 0.0");
    }

    @Test
    @DisplayName("Anthropic temperature must default to 0.0")
    void testAnthropicTemperature_Fixed() {
        assertEquals(0.0, config.getAnthropicTemperature(),
            "Anthropic temperature must be fixed at 0.0");
    }

    // ============================================================
    // MaxTokens defaults (Bedrock + Anthropic fixed to 4096 in PR 187529)
    // ============================================================

    @Test
    @DisplayName("Bedrock maxTokens must default to 4096")
    void testBedrockMaxTokens_Default() {
        assertEquals(4096L, config.getBedrockMaxTokens(),
            "Bedrock maxTokens must default to 4096 (set in PR 187529)");
    }

    @Test
    @DisplayName("Anthropic maxTokens must default to 4096")
    void testAnthropicMaxTokens_Default() {
        assertEquals(4096L, config.getAnthropicMaxTokens(),
            "Anthropic maxTokens must default to 4096 (set in PR 187529)");
    }

    @Test
    @DisplayName("Azure maxTokens must default to 4096")
    void testAzureMaxTokens_Default() {
        assertEquals(4096L, config.getAzureMaxTokens(),
            "Azure maxTokens must default to 4096");
    }

    // ============================================================
    // BYOK — Separate completion vs embedding model fields
    // (root cause of PR 187529: using openaiModel instead of openaiModelCompletion)
    // ============================================================

    @Test
    @DisplayName("OpenAI completion model field must exist and have a default")
    void testOpenAI_CompletionModelField_Exists() {
        assertNotNull(config.getOpenaiModelCompletion(),
            "getOpenaiModelCompletion() must exist — PR 187529 renamed from getOpenaiModel()");
    }

    @Test
    @DisplayName("OpenAI embedding model field must exist and have a default")
    void testOpenAI_EmbeddingModelField_Exists() {
        assertNotNull(config.getOpenaiModelEmbedding(),
            "getOpenaiModelEmbedding() must exist as a separate field from completion model");
    }

    @Test
    @DisplayName("Azure deployment completion field must exist separately from embedding")
    void testAzure_SeparateCompletionEmbeddingFields() {
        // Both fields must exist — they can be null at startup (configured via G_SETUP)
        // but the getter methods must be present (verifies field name correctness)
        assertDoesNotThrow(() -> config.getAzureDeploymentCompletion(),
            "getAzureDeploymentCompletion() must exist");
        assertDoesNotThrow(() -> config.getAzureDeploymentEmbedding(),
            "getAzureDeploymentEmbedding() must exist");
    }

    @Test
    @DisplayName("Bedrock model fields must default to null (must be configured in G_SETUP)")
    void testBedrock_ModelDefaults_Null() {
        assertNull(config.getBedrockModelCompletion(),
            "Bedrock completion model must not have a hardcoded default — must come from G_SETUP");
        assertNull(config.getBedrockModelEmbedding(),
            "Bedrock embedding model must not have a hardcoded default — must come from G_SETUP");
    }

    @Test
    @DisplayName("Anthropic API version must have a default value")
    void testAnthropic_APIVersion_Default() {
        assertNotNull(config.getAnthropicApiVersion(),
            "Anthropic API version must have a default");
        assertFalse(config.getAnthropicApiVersion().isEmpty(),
            "Anthropic API version must not be empty");
    }

    // ============================================================
    // Provider auto-detection fields (must default to null — set at runtime)
    // ============================================================

    @Test
    @DisplayName("aiProviderCompletion must default to null (auto-detected from URL at runtime)")
    void testAIProviderCompletion_DefaultNull() {
        assertNull(config.getAiProviderCompletion(),
            "Completion provider must be auto-detected from URL — not hardcoded");
    }

    @Test
    @DisplayName("aiProviderEmbedding must default to null (auto-detected from URL at runtime)")
    void testAIProviderEmbedding_DefaultNull() {
        assertNull(config.getAiProviderEmbedding(),
            "Embedding provider must be auto-detected from URL — not hardcoded");
    }

    // ============================================================
    // Security defaults — must be enabled
    // ============================================================

    @Test
    @DisplayName("Security permission check must be enabled by default")
    void testSecurityPermissionCheck_EnabledByDefault() {
        assertTrue(config.getSecurityPermissionCheckEnabled(),
            "Permission check must be enabled by default — disabling is a security risk");
    }

    @Test
    @DisplayName("Security audit logging must be enabled by default")
    void testSecurityAuditEnabled_EnabledByDefault() {
        assertTrue(config.getSecurityAuditEnabled(),
            "Audit logging must be enabled by default");
    }

    // ============================================================
    // Feature flags
    // ============================================================

    @Test
    @DisplayName("Dela must be enabled by default")
    void testDelaEnabled_Default() {
        assertTrue(config.getDelaEnabled(), "Dela must be enabled by default");
    }

    @Test
    @DisplayName("Provider fallback must be disabled by default (test connection required)")
    void testAIProviderFallback_DisabledByDefault() {
        assertFalse(config.getAiProviderFallbackEnabled(),
            "Fallback must be disabled — users must configure and test connection explicitly");
    }

    // ============================================================
    // Setters work correctly (regression: verifies field wiring)
    // ============================================================

    @Test
    @DisplayName("setOpenaiModelCompletion should update getOpenaiModelCompletion")
    void testOpenAI_CompletionModelSetter() {
        config.setOpenaiModelCompletion("gpt-4o-mini");
        assertEquals("gpt-4o-mini", config.getOpenaiModelCompletion(),
            "Setter/getter pair for openaiModelCompletion must be wired correctly");
    }

    @Test
    @DisplayName("setBedrockModelCompletion should update getBedrockModelCompletion")
    void testBedrock_CompletionModelSetter() {
        config.setBedrockModelCompletion("anthropic.claude-3-5-sonnet-20241022-v2:0");
        assertEquals("anthropic.claude-3-5-sonnet-20241022-v2:0", config.getBedrockModelCompletion(),
            "Setter/getter pair for bedrockModelCompletion must be wired correctly");
    }
}
