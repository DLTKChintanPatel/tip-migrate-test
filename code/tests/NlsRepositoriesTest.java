package com.tip.test;

import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.entity.NlsSetting;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.repository.NlsSettingRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Comprehensive test suite for NLS JPA repositories
 * Tests repository functionality, custom queries, and business logic
 * 
 * Note: This test class demonstrates the testing approach but requires a full Spring Boot test setup
 * In a real environment, it would need @DataJpaTest, TestEntityManager, and proper test configuration
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@DataJpaTest
@SpringJUnitConfig
class NlsRepositoriesTest {

    @Resource
    private TestEntityManager entityManager;

    @Resource
    private NlsPromptRepository promptRepository;

    @Resource
    private NlsHistoryRepository historyRepository;

    @Resource
    private NlsSettingRepository settingRepository;

    private NlsPrompt testPrompt;
    private NlsHistory testHistory;
    private NlsSetting testSetting;

    @BeforeEach
    void setUp() {
        // Create test data
        testPrompt = new NlsPrompt();
        testPrompt.setModuleType("NC");
        testPrompt.setPromptText("Test prompt for NC module");
        testPrompt.setIsActive(true);
        testPrompt.setCreatedBy(1L);
        testPrompt.setCreatedAt(LocalDateTime.now());
        testPrompt.setModifiedAt(LocalDateTime.now());
        testPrompt.setNlsPromptsPk(1L);

        testHistory = new NlsHistory();
        testHistory.setUserId(100L);
        testHistory.setModuleType("NC");
        testHistory.setQuestion("Show me all high priority NCs");
        testHistory.setQuestionHash("abc123def456");
        testHistory.setQueryParams("{\"ncStatus\":\"NEW\",\"ncPriority\":\"HIGH\"}");
        testHistory.setLogDate(LocalDateTime.now());
        testHistory.setAiModel("gpt-4");
        testHistory.setPromptTokens(150);
        testHistory.setCompletionTokens(75);
        testHistory.setCost(new BigDecimal("0.0045"));
        testHistory.setBusinessUnit("PRD");
        testHistory.setNlsHistoryPk(1L);

        testSetting = new NlsSetting();
        testSetting.setName("ai.max_tokens");
        testSetting.setValue("1000");
        testSetting.setModuleType("NC");
        testSetting.setDescription("Maximum tokens for AI responses");
        testSetting.setModifiedAt(LocalDateTime.now());
        testSetting.setModifiedBy(1L);
        testSetting.setNlsSettingsPk(1L);
    }

    @Test
    @DisplayName("NlsPromptRepository - Basic CRUD operations")
    void testPromptRepositoryBasicOps() {
        // Save
        NlsPrompt saved = promptRepository.save(testPrompt);
        assertNotNull(saved.getPromptId());
        assertEquals("NC", saved.getModuleType());

        // Find by ID
        Optional<NlsPrompt> found = promptRepository.findById(saved.getPromptId());
        assertTrue(found.isPresent());
        assertEquals(testPrompt.getModuleType(), found.get().getModuleType());

        // Update
        found.get().setPromptText("Updated prompt text");
        NlsPrompt updated = promptRepository.save(found.get());
        assertEquals("Updated prompt text", updated.getPromptText());

        // Delete
        promptRepository.delete(updated);
        Optional<NlsPrompt> deleted = promptRepository.findById(saved.getPromptId());
        assertFalse(deleted.isPresent());
    }

    @Test
    @DisplayName("NlsPromptRepository - Find active prompt by module")
    void testFindActivePromptByModule() {
        // Save test data
        promptRepository.save(testPrompt);

        // Create inactive prompt
        NlsPrompt inactivePrompt = new NlsPrompt();
        inactivePrompt.setModuleType("NC");
        inactivePrompt.setPromptText("Inactive prompt");
        inactivePrompt.setIsActive(false);
        inactivePrompt.setCreatedBy(1L);
        inactivePrompt.setCreatedAt(LocalDateTime.now().minusDays(1));
        inactivePrompt.setModifiedAt(LocalDateTime.now().minusDays(1));
        inactivePrompt.setNlsPromptsPk(2L);
        promptRepository.save(inactivePrompt);

        // Test finding active prompt
        Optional<NlsPrompt> activePrompt = promptRepository.findActivePromptByModule("NC");
        assertTrue(activePrompt.isPresent());
        assertTrue(activePrompt.get().getIsActive());
        assertEquals("Test prompt for NC module", activePrompt.get().getPromptText());

        // Test non-existent module
        Optional<NlsPrompt> notFound = promptRepository.findActivePromptByModule("UNKNOWN");
        assertFalse(notFound.isPresent());
    }

    @Test
    @DisplayName("NlsPromptRepository - Custom queries")
    void testPromptRepositoryCustomQueries() {
        // Save test data
        promptRepository.save(testPrompt);

        // Test existence check
        assertTrue(promptRepository.existsByModuleTypeAndIsActiveTrue("NC"));
        assertFalse(promptRepository.existsByModuleTypeAndIsActiveTrue("IP"));

        // Test count
        long count = promptRepository.countByModuleTypeAndIsActiveTrue("NC");
        assertEquals(1, count);

        // Test find by business PK
        Optional<NlsPrompt> foundByPk = promptRepository.findByNlsPromptsPk(1L);
        assertTrue(foundByPk.isPresent());
        assertEquals("NC", foundByPk.get().getModuleType());

        // Test distinct module types
        List<String> moduleTypes = promptRepository.findDistinctModuleTypes();
        assertTrue(moduleTypes.contains("NC"));
    }

    @Test
    @DisplayName("NlsHistoryRepository - Basic CRUD operations")
    void testHistoryRepositoryBasicOps() {
        // Save
        NlsHistory saved = historyRepository.save(testHistory);
        assertNotNull(saved.getHistoryId());
        assertEquals(100L, saved.getUserId());

        // Find by ID
        Optional<NlsHistory> found = historyRepository.findById(saved.getHistoryId());
        assertTrue(found.isPresent());
        assertEquals(testHistory.getQuestion(), found.get().getQuestion());

        // Update
        found.get().setQuestion("Updated question");
        NlsHistory updated = historyRepository.save(found.get());
        assertEquals("Updated question", updated.getQuestion());

        // Delete
        historyRepository.delete(updated);
        Optional<NlsHistory> deleted = historyRepository.findById(saved.getHistoryId());
        assertFalse(deleted.isPresent());
    }

    @Test
    @DisplayName("NlsHistoryRepository - Caching functionality")
    void testHistoryCaching() {
        // Save test data
        historyRepository.save(testHistory);

        // Test cache lookup
        Optional<NlsHistory> cached = historyRepository.findByQuestionHashAndUserIdAndModuleType(
            "abc123def456", 100L, "NC");
        assertTrue(cached.isPresent());
        assertEquals("Show me all high priority NCs", cached.get().getQuestion());

        // Test cache miss
        Optional<NlsHistory> notCached = historyRepository.findByQuestionHashAndUserIdAndModuleType(
            "different_hash", 100L, "NC");
        assertFalse(notCached.isPresent());

        // Test default method for cache check
        assertTrue(historyRepository.isQueryCached("abc123def456", 100L, "NC"));
        assertFalse(historyRepository.isQueryCached("different_hash", 100L, "NC"));
    }

    @Test
    @DisplayName("NlsHistoryRepository - User history with pagination")
    void testUserHistoryPagination() {
        // Create multiple history entries
        for (int i = 0; i < 5; i++) {
            NlsHistory history = new NlsHistory();
            history.setUserId(100L);
            history.setModuleType("NC");
            history.setQuestion("Question " + i);
            history.setQuestionHash("hash" + i);
            history.setLogDate(LocalDateTime.now().minusMinutes(i));
            history.setNlsHistoryPk((long) (i + 2));
            historyRepository.save(history);
        }

        // Test pagination
        Pageable pageable = PageRequest.of(0, 3);
        Page<NlsHistory> page = historyRepository.findByUserIdAndModuleTypeOrderByLogDateDesc(
            100L, "NC", pageable);

        assertEquals(3, page.getContent().size());
        assertTrue(page.getTotalElements() >= 5);

        // Test ordering (most recent first)
        List<NlsHistory> content = page.getContent();
        for (int i = 0; i < content.size() - 1; i++) {
            assertTrue(content.get(i).getLogDate().isAfter(content.get(i + 1).getLogDate()) ||
                      content.get(i).getLogDate().equals(content.get(i + 1).getLogDate()));
        }
    }

    @Test
    @DisplayName("NlsHistoryRepository - Rate limiting queries")
    void testRateLimitingQueries() {
        // Create queries within the last hour
        LocalDateTime now = LocalDateTime.now();
        for (int i = 0; i < 3; i++) {
            NlsHistory history = new NlsHistory();
            history.setUserId(100L);
            history.setModuleType("NC");
            history.setQuestion("Rate limit test " + i);
            history.setQuestionHash("rate_hash_" + i);
            history.setLogDate(now.minusMinutes(i * 10));
            history.setNlsHistoryPk((long) (i + 10));
            historyRepository.save(history);
        }

        // Test count since timestamp
        long count = historyRepository.countUserQueriesSince(100L, now.minusHours(1));
        assertEquals(3, count);

        // Test default method for rate limiting
        long hourlyCount = historyRepository.getUserQueryCount(100L, 1);
        assertEquals(3, hourlyCount);

        // Test recent history
        List<NlsHistory> recent = historyRepository.getRecentQueriesForUser(100L, "NC", 1);
        assertEquals(3, recent.size());
    }

    @Test
    @DisplayName("NlsSettingRepository - Basic CRUD operations")
    void testSettingRepositoryBasicOps() {
        // Save
        NlsSetting saved = settingRepository.save(testSetting);
        assertNotNull(saved.getSettingId());
        assertEquals("ai.max_tokens", saved.getName());

        // Find by ID
        Optional<NlsSetting> found = settingRepository.findById(saved.getSettingId());
        assertTrue(found.isPresent());
        assertEquals(testSetting.getValue(), found.get().getValue());

        // Update
        found.get().setValue("2000");
        NlsSetting updated = settingRepository.save(found.get());
        assertEquals("2000", updated.getValue());

        // Delete
        settingRepository.delete(updated);
        Optional<NlsSetting> deleted = settingRepository.findById(saved.getSettingId());
        assertFalse(deleted.isPresent());
    }

    @Test
    @DisplayName("NlsSettingRepository - Module fallback functionality")
    void testSettingModuleFallback() {
        // Save module-specific setting
        settingRepository.save(testSetting);

        // Save global setting
        NlsSetting globalSetting = new NlsSetting();
        globalSetting.setName("ai.temperature");
        globalSetting.setValue("0.7");
        globalSetting.setModuleType(null); // Global setting
        globalSetting.setDescription("Global AI temperature");
        globalSetting.setModifiedAt(LocalDateTime.now());
        globalSetting.setModifiedBy(1L);
        globalSetting.setNlsSettingsPk(2L);
        settingRepository.save(globalSetting);

        // Test finding module-specific setting
        Optional<NlsSetting> moduleSetting = settingRepository.findSetting("ai.max_tokens", "NC");
        assertTrue(moduleSetting.isPresent());
        assertEquals("1000", moduleSetting.get().getValue());
        assertEquals("NC", moduleSetting.get().getModuleType());

        // Test fallback to global setting
        Optional<NlsSetting> fallbackSetting = settingRepository.findSetting("ai.temperature", "NC");
        assertTrue(fallbackSetting.isPresent());
        assertEquals("0.7", fallbackSetting.get().getValue());
        assertNull(fallbackSetting.get().getModuleType());

        // Test non-existent setting
        Optional<NlsSetting> notFound = settingRepository.findSetting("non.existent", "NC");
        assertFalse(notFound.isPresent());
    }

    @Test
    @DisplayName("NlsSettingRepository - Type-safe getters")
    void testSettingTypeSafeGetters() {
        // Save various setting types
        NlsSetting intSetting = new NlsSetting();
        intSetting.setName("int.setting");
        intSetting.setValue("123");
        intSetting.setModuleType("NC");
        intSetting.setModifiedAt(LocalDateTime.now());
        intSetting.setNlsSettingsPk(10L);
        settingRepository.save(intSetting);

        NlsSetting boolSetting = new NlsSetting();
        boolSetting.setName("bool.setting");
        boolSetting.setValue("true");
        boolSetting.setModuleType("NC");
        boolSetting.setModifiedAt(LocalDateTime.now());
        boolSetting.setNlsSettingsPk(11L);
        settingRepository.save(boolSetting);

        NlsSetting doubleSetting = new NlsSetting();
        doubleSetting.setName("double.setting");
        doubleSetting.setValue("3.14");
        doubleSetting.setModuleType("NC");
        doubleSetting.setModifiedAt(LocalDateTime.now());
        doubleSetting.setNlsSettingsPk(12L);
        settingRepository.save(doubleSetting);

        // Test type-safe getters with defaults
        assertEquals(Integer.valueOf(123), settingRepository.getIntegerSetting("int.setting", "NC", 0));
        assertEquals(Integer.valueOf(999), settingRepository.getIntegerSetting("nonexistent", "NC", 999));

        assertEquals(Boolean.TRUE, settingRepository.getBooleanSetting("bool.setting", "NC", false));
        assertEquals(Boolean.FALSE, settingRepository.getBooleanSetting("nonexistent", "NC", false));

        assertEquals(Double.valueOf(3.14), settingRepository.getDoubleSetting("double.setting", "NC", 0.0));
        assertEquals(Double.valueOf(1.0), settingRepository.getDoubleSetting("nonexistent", "NC", 1.0));

        assertEquals("123", settingRepository.getSettingValue("int.setting", "NC", "default"));
        assertEquals("default", settingRepository.getSettingValue("nonexistent", "NC", "default"));
    }

    @Test
    @DisplayName("NlsSettingRepository - Configuration queries")
    void testSettingConfigurationQueries() {
        // Save test settings
        settingRepository.save(testSetting);

        // Create global setting
        NlsSetting globalSetting = new NlsSetting();
        globalSetting.setName("global.setting");
        globalSetting.setValue("global_value");
        globalSetting.setModuleType(null);
        globalSetting.setDescription("Global setting");
        globalSetting.setModifiedAt(LocalDateTime.now());
        globalSetting.setModifiedBy(1L);
        globalSetting.setNlsSettingsPk(20L);
        settingRepository.save(globalSetting);

        // Test finding by module type
        List<NlsSetting> ncSettings = settingRepository.findByModuleTypeOrderByNameAsc("NC");
        assertEquals(1, ncSettings.size());
        assertEquals("ai.max_tokens", ncSettings.get(0).getName());

        // Test finding global settings
        List<NlsSetting> globalSettings = settingRepository.findByModuleTypeIsNullOrderByNameAsc();
        assertEquals(1, globalSettings.size());
        assertEquals("global.setting", globalSettings.get(0).getName());

        // Test effective configuration for module
        List<NlsSetting> effectiveConfig = settingRepository.getEffectiveConfigurationForModule("NC");
        assertEquals(2, effectiveConfig.size()); // Module-specific + global fallback

        // Test distinct setting names
        List<String> settingNames = settingRepository.findDistinctSettingNames();
        assertTrue(settingNames.contains("ai.max_tokens"));
        assertTrue(settingNames.contains("global.setting"));

        // Test setting existence
        assertTrue(settingRepository.settingExists("ai.max_tokens", "NC"));
        assertTrue(settingRepository.settingExists("global.setting", "NC")); // Should find global
        assertFalse(settingRepository.settingExists("nonexistent", "NC"));
    }

    @Test
    @DisplayName("NlsSettingRepository - Search functionality")
    void testSettingSearch() {
        // Save test data
        settingRepository.save(testSetting);

        // Test search by name pattern
        List<NlsSetting> aiSettings = settingRepository.findByNameLikeIgnoreCase("%ai%");
        assertEquals(1, aiSettings.size());
        assertEquals("ai.max_tokens", aiSettings.get(0).getName());

        // Test search by description
        List<NlsSetting> tokenSettings = settingRepository.searchByDescription("tokens");
        assertEquals(1, tokenSettings.size());
        assertEquals("ai.max_tokens", tokenSettings.get(0).getName());

        // Test search by value
        List<NlsSetting> thousandSettings = settingRepository.findByValueLike("1000");
        assertEquals(1, thousandSettings.size());
        assertEquals("ai.max_tokens", thousandSettings.get(0).getName());
    }

    @Test
    @DisplayName("Repository performance and statistics")
    void testRepositoryStatistics() {
        // This would test various statistical and performance queries
        // In a real test environment, you would:
        
        // 1. Create a larger dataset
        // 2. Test query performance with timing
        // 3. Verify statistical aggregations
        // 4. Test bulk operations
        
        // Example for prompt statistics:
        promptRepository.save(testPrompt);
        List<Object[]> stats = promptRepository.getPromptStatsByModule();
        assertNotNull(stats);
        // Verify statistics format and content
        
        // Example for history metrics:
        historyRepository.save(testHistory);
        List<Object[]> metrics = historyRepository.getPerformanceMetrics("NC", LocalDateTime.now().minusDays(1));
        assertNotNull(metrics);
        // Verify metrics format and content
    }
}