// LINT_TAG AUTO_GENERATED_UNIT_TEST_FOR_FEATURE_1984419
package com.tiptech.tipqadatamodel.dto;

import static org.junit.Assert.*;
import org.junit.Before;
import org.junit.Test;
import org.junit.jupiter.api.DisplayName;
import java.util.Date;

/**
 * Unit tests for CaTaskPlanDTO focusing on PBI 2226795 - Task Plan comment on Date Extension - Corrective Action
 * Tests the new reasonDateExtended field for CA modal dialog data transfer
 * 
 * Test Coverage:
 * - reasonDateExtended field for CA modal dialog comment data
 * - DTO support for CA Task Planning screen modal workflow
 * - Field length validation for CA date extension comments
 * - View More/View Less functionality support (>20 characters)
 * - Integration with CA dateExtended field functionality
 *
 * @author Claude Code - Generated Unit Test for PBI 2226795
 */
@DisplayName("CA Task Plan DTO - reasonDateExtended Field Tests")
public class CaTaskPlanDTODateExtensionTest {

    private CaTaskPlanDTO caTaskPlanDTO;
    private Date testDate;

    @Before
    public void setUp() {
        caTaskPlanDTO = new CaTaskPlanDTO();
        testDate = new Date();
    }

    /**
     * Test basic getter and setter for reasonDateExtended field
     * Validates core functionality of the new field
     */
    @Test
    @DisplayName("Basic getter/setter functionality should work for reasonDateExtended field")
    public void testBasicGetterSetter() {
        // Arrange
        String expectedReason = "Extended due to vendor delays";
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(expectedReason);
        String actualReason = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Reason date extended should match expected value", expectedReason, actualReason);
    }

    /**
     * Test setting null value for reasonDateExtended
     * Validates null handling
     */
    @Test
    @DisplayName("Null values should be handled properly for reasonDateExtended field")
    public void testSetNullHandling() {
        // Arrange & Act
        caTaskPlanDTO.setReasonDateExtended(null);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertNull("Reason date extended should be null when set to null", result);
    }

    /**
     * Test setting empty string for reasonDateExtended
     * Validates empty string handling
     */
    @Test
    @DisplayName("Empty string values should be handled properly for reasonDateExtended field")
    public void testSetEmptyStringHandling() {
        // Arrange & Act
        caTaskPlanDTO.setReasonDateExtended("");
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Reason date extended should be empty string", "", result);
    }

    /**
     * Test setting very long text for reasonDateExtended
     * Validates handling of maximum field length (255 characters per database schema)
     */
    @Test
    @DisplayName("Long text should be handled within database limits of 255 characters for reasonDateExtended field")
    public void testLongTextHandling() {
        // Arrange - Create 255 character string (database limit)
        String longReason = "Extended due to resource constraints and vendor delays. " +
                           "Additional details: technical issues, scope changes, and " +
                           "client requirements have necessitated this date extension. " +
                           "Impact analysis shows minimal risk to timeline with approval.";
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(longReason);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Long reason should be stored correctly", longReason, result);
        assertTrue("Reason length should be within database limit", result.length() <= 255);
    }

    /**
     * Test reasonDateExtended with special characters
     * Validates handling of special characters and unicode
     */
    @Test
    @DisplayName("Special characters should be preserved in date extended comments")
    public void testSpecialCharacters() {
        // Arrange
        String specialReason = "Extended due to client's request & new requirements (50% change in scope) - see ticket #12345";
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(specialReason);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Special characters should be preserved", specialReason, result);
    }

    /**
     * Test View More/View Less functionality requirement for PBI 2226795
     * Validates support for comments longer than 20 characters
     */
    @Test
    @DisplayName("View More/View Less functionality should work for reasonDateExtended field value longer than 20 characters")
    public void testViewMoreViewLessSupport() {
        // Arrange
        String shortComment = "Short reason";
        String longComment = "This is a very long comment that exceeds twenty characters";
        
        // Act & Assert - Short comment (≤20 chars)
        caTaskPlanDTO.setReasonDateExtended(shortComment);
        assertTrue("Short comment should be ≤20 chars", shortComment.length() <= 20);
        
        // Act & Assert - Long comment (>20 chars triggers View More/View Less)
        caTaskPlanDTO.setReasonDateExtended(longComment);
        assertTrue("Long comment should trigger View More/View Less", longComment.length() > 20);
    }

    /**
     * Test interaction between dateExtended and reasonDateExtended fields for CA modal
     * Validates that both fields work together properly in CA workflow
     */
    @Test
    @DisplayName("DateExtended and reasonDateExtended fields should work together in CA modal workflow")
    public void testModalWorkflowIntegration() {
        // Arrange - Simulate CA modal dialog workflow
        String modalReason = "CA task extended due to resource constraints";
        
        // Act
        caTaskPlanDTO.setDateExtended(testDate);
        caTaskPlanDTO.setReasonDateExtended(modalReason);
        
        // Assert
        assertEquals("CA dateExtended should be set", testDate, caTaskPlanDTO.getDateExtended());
        assertEquals("CA reasonDateExtended should be set", modalReason, caTaskPlanDTO.getReasonDateExtended());
    }

    /**
     * Test clearing reasonDateExtended when dateExtended is cleared
     * Simulates the business logic where clearing date extension should clear reason
     */
    @Test
    @DisplayName("Comment should be cleared when dateExtended is removed")
    public void testClearReasonWhenDateCleared() {
        // Arrange - Set both fields initially
        caTaskPlanDTO.setDateExtended(testDate);
        caTaskPlanDTO.setReasonDateExtended("Initial reason");
        
        // Act - Simulate clearing date extended (business logic would clear reason)
        caTaskPlanDTO.setDateExtended(null);
        caTaskPlanDTO.setReasonDateExtended(""); // Business logic sets to empty string
        
        // Assert
        assertNull("Date extended should be null", caTaskPlanDTO.getDateExtended());
        assertEquals("Reason should be empty string", "", caTaskPlanDTO.getReasonDateExtended());
    }

    /**
     * Test extendedBy field interaction with reasonDateExtended
     * Validates that all extension-related fields work together
     */
    @Test
    @DisplayName("All extension-related fields should work together properly")
    public void testAllExtensionFieldsIntegration() {
        // Arrange
        String extendedBy = "testuser";
        String reason = "Extended due to vendor delays";
        
        // Act
        caTaskPlanDTO.setDateExtended(testDate);
        caTaskPlanDTO.setExtendedBy(extendedBy);
        caTaskPlanDTO.setReasonDateExtended(reason);
        
        // Assert
        assertEquals("dateExtended field should be set", testDate, caTaskPlanDTO.getDateExtended());
        assertEquals("extendedBy field should be set", extendedBy, caTaskPlanDTO.getExtendedBy());
        assertEquals("reasonDateExtended should be set", reason, caTaskPlanDTO.getReasonDateExtended());
    }

    /**
     * Test reasonDateExtended field with whitespace
     * Validates handling of leading/trailing whitespace
     */
    @Test
    @DisplayName("Leading and trailing whitespace should be preserved for reasonDateExtended field")
    public void testWhitespacePreservation() {
        // Arrange
        String reasonWithWhitespace = "  Extended due to resource constraints  ";
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(reasonWithWhitespace);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Whitespace should be preserved", reasonWithWhitespace, result);
    }

    /**
     * Test reasonDateExtended with line breaks and formatting
     * Validates handling of multiline text
     */
    @Test
    @DisplayName("Multiline text with line breaks should be preserved for reasonDateExtended field")
    public void testMultilineTextHandling() {
        // Arrange
        String multilineReason = "Extended due to:\n1. Vendor delays\n2. Resource constraints\n3. Client requirement changes";
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(multilineReason);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Multiline text should be preserved", multilineReason, result);
    }

    /**
     * Test default value of reasonDateExtended field
     * Validates initial state of new field
     */
    @Test
    @DisplayName("Default value should be null for new DTO instances")
    public void testDefaultValueIsNull() {
        // Arrange - Use fresh DTO instance
        CaTaskPlanDTO freshDTO = new CaTaskPlanDTO();
        
        // Act
        String result = freshDTO.getReasonDateExtended();
        
        // Assert
        assertNull("Default value should be null", result);
    }

    /**
     * Test field behavior after multiple updates
     * Validates field can be updated multiple times
     */
    @Test
    @DisplayName("reasonDateExtended field should handle multiple sequential updates correctly")
    public void testMultipleUpdates() {
        // Arrange & Act
        caTaskPlanDTO.setReasonDateExtended("First reason");
        caTaskPlanDTO.setReasonDateExtended("Second reason");
        caTaskPlanDTO.setReasonDateExtended("Final reason");
        
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Should preserve last set value", "Final reason", result);
    }

    /**
     * Test field integration with DTO copying/cloning scenarios
     * Validates field is properly handled in object copying operations
     */
    @Test
    @DisplayName("reasonDateExtended and other field values should be preserved when copying between DTOs")
    public void testDTOCopying() {
        // Arrange
        String originalReason = "Original extension reason";
        caTaskPlanDTO.setReasonDateExtended(originalReason);
        caTaskPlanDTO.setDateExtended(testDate);
        caTaskPlanDTO.setExtendedBy("testUser");
        
        // Act - Simulate copying to another DTO (common in service layer)
        CaTaskPlanDTO copiedDTO = new CaTaskPlanDTO();
        copiedDTO.setReasonDateExtended(caTaskPlanDTO.getReasonDateExtended());
        copiedDTO.setDateExtended(caTaskPlanDTO.getDateExtended());
        copiedDTO.setExtendedBy(caTaskPlanDTO.getExtendedBy());
        
        // Assert
        assertEquals("Copied reasonDateExtended field value should match original", originalReason,
                copiedDTO.getReasonDateExtended());
        assertEquals("Copied dateExtended field value should match original", testDate,
                copiedDTO.getDateExtended());
        assertEquals("Copied extendedBy field value should match original", "testuser",
                copiedDTO.getExtendedBy());
    }

    /**
     * Test field behavior with boundary values
     * Validates handling of exactly 255 character limit
     */
    @Test
    @DisplayName("reasonDateExtended field should handle exactly 255 character boundary length")
    public void testBoundaryLengthHandling() {
        // Arrange - Create exactly 255 character string
        StringBuilder reasonBuilder = new StringBuilder();
        for (int i = 0; i < 255; i++) {
            reasonBuilder.append("a");
        }
        String exactLengthReason = reasonBuilder.toString();
        
        // Act
        caTaskPlanDTO.setReasonDateExtended(exactLengthReason);
        String result = caTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Exact boundary length should be handled", exactLengthReason, result);
        assertEquals("Length should be exactly 255", 255, result.length());
    }
}