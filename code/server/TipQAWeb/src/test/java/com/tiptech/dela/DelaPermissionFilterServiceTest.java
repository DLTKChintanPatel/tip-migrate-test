package com.tiptech.dela;

import com.tiptech.dela.dto.SearchResult;
import com.tiptech.dela.model.DelaUserContext;
import com.tiptech.dela.service.DelaPermissionFilterService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for DelaPermissionFilterService.filterSearchResults()
 *
 * Verifies the 3-rule permission model applied to the active RAG pipeline:
 * - Rule 1: Business Unit must match user's BU
 * - Rule 2: Department restriction (deptResp null in this deployment — always passes)
 * - Rule 3: Document status must be Released ('R') or Approved ('A')
 *
 * Security context: These rules prevent unauthorized document disclosure
 * in Dela RAG chat responses (Bug fix — RAG source disclosure).
 *
 * @author Ramesh
 * @version 1.0.0
 */
@DisplayName("DelaPermissionFilterService — filterSearchResults() Tests")
class DelaPermissionFilterServiceTest {

    private DelaPermissionFilterService service;
    private DelaUserContext userContext;

    @BeforeEach
    void setUp() {
        service = new DelaPermissionFilterService();

        userContext = DelaUserContext.builder()
                .loginId("testuser@deltek.com")
                .businessUnit("ORA")
                .deptResp(null)  // Always null in this deployment (confirmed via debugger)
                .build();
    }

    // ============================================================
    // Happy Path
    // ============================================================

    @Test
    @DisplayName("Should pass result with matching BU and Released status")
    void testHappyPath_MatchingBU_ReleasedStatus() {
        List<SearchResult> results = Arrays.asList(
                buildResult("10", "ORA", "R"),
                buildResult("11", "ORA", "R")
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(2, authorized.size(), "Both ORA/R results should pass");
    }

    @Test
    @DisplayName("Should pass result with Approved status ('A')")
    void testHappyPath_ApprovedStatus() {
        List<SearchResult> results = Collections.singletonList(
                buildResult("20", "ORA", "A")
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(1, authorized.size(), "ORA/A result should pass");
    }

    // ============================================================
    // Rule 1 — Business Unit
    // ============================================================

    @Test
    @DisplayName("Rule 1: Should deny result with different BU")
    void testRule1_BUMismatch_Denied() {
        List<SearchResult> results = Arrays.asList(
                buildResult("10", "ORA", "R"),   // passes
                buildResult("11", "CP8", "R"),   // denied — wrong BU
                buildResult("12", "PRD", "R")    // denied — wrong BU
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(1, authorized.size(), "Only ORA result should pass");
        assertEquals("10", authorized.get(0).getDmsn());
    }

    @Test
    @DisplayName("Rule 1: Should deny result with null BU")
    void testRule1_NullBU_Denied() {
        List<SearchResult> results = Collections.singletonList(
                buildResult("10", null, "R")
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertTrue(authorized.isEmpty(), "Null BU result should be denied");
    }

    // ============================================================
    // Rule 3 — Document Status
    // ============================================================

    @Test
    @DisplayName("Rule 3: Should deny result with non-Released/Approved status")
    void testRule3_InvalidStatus_Denied() {
        List<SearchResult> results = Arrays.asList(
                buildResult("10", "ORA", "R"),   // passes
                buildResult("11", "ORA", "D"),   // denied — Draft
                buildResult("12", "ORA", "C"),   // denied — Cancelled
                buildResult("13", "ORA", "REL")  // denied — full string not valid
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(1, authorized.size(), "Only R status should pass");
        assertEquals("10", authorized.get(0).getDmsn());
    }

    @Test
    @DisplayName("Rule 3: Should deny result with null dm_status")
    void testRule3_NullStatus_Denied() {
        List<SearchResult> results = Collections.singletonList(
                buildResult("10", "ORA", null)
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertTrue(authorized.isEmpty(), "Null dm_status should be denied");
    }

    // ============================================================
    // Edge Cases
    // ============================================================

    @Test
    @DisplayName("Should return empty list when input is empty")
    void testEmptyInput_ReturnsEmpty() {
        List<SearchResult> authorized = service.filterSearchResults(Collections.emptyList(), userContext);

        assertNotNull(authorized);
        assertTrue(authorized.isEmpty());
    }

    @Test
    @DisplayName("Should return empty list when input is null")
    void testNullInput_ReturnsEmpty() {
        List<SearchResult> authorized = service.filterSearchResults(null, userContext);

        assertNotNull(authorized);
        assertTrue(authorized.isEmpty());
    }

    @Test
    @DisplayName("Should deny all results when userContext is null")
    void testNullUserContext_DeniesAll() {
        List<SearchResult> results = Arrays.asList(
                buildResult("10", "ORA", "R"),
                buildResult("11", "ORA", "R")
        );

        List<SearchResult> authorized = service.filterSearchResults(results, null);

        assertTrue(authorized.isEmpty(), "Null userContext must deny all results");
    }

    @Test
    @DisplayName("Should return all results when permission check is disabled")
    void testPermissionCheckDisabled_ReturnsAll() {
        service.setPermissionCheckEnabled(false);

        List<SearchResult> results = Arrays.asList(
                buildResult("10", "CP8", "R"),  // would normally be denied
                buildResult("11", "PRD", "D")   // would normally be denied
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(2, authorized.size(), "All results should pass when permission check disabled");
    }

    @Test
    @DisplayName("Rule 2: Should pass when deptResp is null (no dept restriction — confirmed deployment behaviour)")
    void testRule2_NullDeptResp_AlwaysPasses() {
        // deptResp = null means no department restriction — Rule 2 always skips
        // This is the confirmed state for all users in this TipQA deployment
        List<SearchResult> results = Collections.singletonList(
                buildResult("10", "ORA", "R", "DEPT-999")  // doc has a dept, user has none
        );

        List<SearchResult> authorized = service.filterSearchResults(results, userContext);

        assertEquals(1, authorized.size(), "Result should pass when user has no dept restriction");
    }

    // ============================================================
    // Helper
    // ============================================================

    private SearchResult buildResult(String dmsn, String businessUnit, String dmStatus) {
        return buildResult(dmsn, businessUnit, dmStatus, null);
    }

    private SearchResult buildResult(String dmsn, String businessUnit, String dmStatus, String deptNumber) {
        SearchResult result = new SearchResult();
        result.setDmsn(dmsn);
        result.setBusinessUnit(businessUnit);
        result.setDmStatus(dmStatus);
        result.setDeptNumber(deptNumber);
        result.setDocumentTitle("Test Document " + dmsn);
        result.setFileName("test_" + dmsn + ".pdf");
        return result;
    }
}
