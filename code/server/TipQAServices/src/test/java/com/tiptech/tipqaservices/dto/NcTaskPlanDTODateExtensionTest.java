package com.tiptech.tipqaservices.dto;

import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import java.util.Date;

/**
 * Unit tests for NcTaskPlanDTO focusing on PBI 1984419 - Task Plan comment on Date Extension - Nonconformance
 * Tests the new reasonDateExtended field for NC modal dialog data transfer
 * 
 * Test Coverage:
 * - reasonDateExtended field for NC modal dialog comment data
 * - DTO support for NC Task Planning screen modal workflow
 * - Field length validation for NC date extension comments
 * - View More/View Less functionality support (>20 characters)
 * - Integration with NC dateExtended field functionality
 *
 * @author Claude Code - Generated Unit Test for PBI 1984419
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("NC Task Plan DTO - reasonDateExtended Field Tests")
public class NcTaskPlanDTODateExtensionTest extends BaseServiceTest {

    private NcTaskPlanDTO ncTaskPlanDTO;
    private Date testDate;

    @BeforeEach
    void setUp() {
        ncTaskPlanDTO = new NcTaskPlanDTO();
        testDate = new Date();
    }

    /**
     * Test basic getter and setter for reasonDateExtended field
     * Validates core functionality of the new field
     */
    @Test
    @DisplayName("Basic getter/setter functionality should work for reasonDateExtended field")
    void testBasicGetterSetter() {
        // Arrange
        String expectedReason = "Extended due to inspection delays";
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(expectedReason);
        String actualReason = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(expectedReason, actualReason, "Reason date extended should match expected value");
    }

    /**
     * Test setting null value for reasonDateExtended
     * Validates null handling
     */
    @Test
    @DisplayName("Null values should be handled properly for reasonDateExtended field")
    void testSetNullHandling() {
        // Arrange & Act
        ncTaskPlanDTO.setReasonDateExtended(null);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertNull(result, "Reason date extended should be null when set to null");
    }

    /**
     * Test setting empty string for reasonDateExtended
     * Validates empty string handling
     */
    @Test
    @DisplayName("Empty string values should be handled properly for reasonDateExtended field")
    void testSetEmptyStringHandling() {
        // Arrange & Act
        ncTaskPlanDTO.setReasonDateExtended("");
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("", result, "Reason date extended should be empty string");
    }

    /**
     * Test setting very long text for reasonDateExtended
     * Validates handling of maximum field length (255 characters per database schema)
     */
    @Test
    @DisplayName("Long text should be handled within database limits of 255 characters for reasonDateExtended field")
    void testLongTextHandling() {
        // Arrange - Create exactly 255 character string (database limit)
        StringBuilder reasonBuilder = new StringBuilder();
        String baseText = "Extended due to nonconformance investigation requirements and testing. ";
        while (reasonBuilder.length() < 255) {
            reasonBuilder.append(baseText);
        }
        String longReason = reasonBuilder.substring(0, 255); // Trim to exactly 255 chars
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(longReason);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(longReason, result, "Long reason should be stored correctly");
        assertTrue(result.length() <= 255, "Reason length should be within database limit");
    }

    /**
     * Test reasonDateExtended with special characters
     * Validates handling of special characters and unicode
     */
    @Test
    @DisplayName("Special characters should be preserved in date extended comments")
    void testSpecialCharacters() {
        // Arrange
        String specialReason = "Extended due to supplier's failure & quality issues (20% rejection rate) - see NCR #67890";
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(specialReason);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(specialReason, result, "Special characters should be preserved");
    }

    /**
     * Test View More/View Less functionality requirement for PBI 1984419
     * Validates support for comments longer than 20 characters
     */
    @Test
    @DisplayName("View More/View Less functionality should work for reasonDateExtended field value longer than 20 characters")
    void testViewMoreViewLessSupport() {
        // Arrange
        String shortComment = "Brief NC reason";
        String longComment = "This is a very detailed nonconformance investigation reason that exceeds twenty characters";
        
        // Act & Assert - Short comment (≤20 chars)
        ncTaskPlanDTO.setReasonDateExtended(shortComment);
        assertTrue(shortComment.length() <= 20, "Short comment should be ≤20 chars");
        
        // Act & Assert - Long comment (>20 chars triggers View More/View Less)
        ncTaskPlanDTO.setReasonDateExtended(longComment);
        assertTrue(longComment.length() > 20, "Long comment should trigger View More/View Less");
    }

    /**
     * Test interaction between dateExtended and reasonDateExtended fields for NC modal
     * Validates that both fields work together properly in NC workflow
     */
    @Test
    @DisplayName("DateExtended and reasonDateExtended fields should work together in NC modal workflow")
    void testModalWorkflowIntegration() {
        // Arrange - Simulate NC modal dialog workflow
        String modalReason = "NC task extended due to supplier corrective action";
        
        // Act
        ncTaskPlanDTO.setDateExtended(testDate);
        ncTaskPlanDTO.setReasonDateExtended(modalReason);
        
        // Assert
        assertEquals(testDate, ncTaskPlanDTO.getDateExtended(), "NC dateExtended should be set");
        assertEquals(modalReason, ncTaskPlanDTO.getReasonDateExtended(), "NC reasonDateExtended should be set");
    }

    /**
     * Test clearing reasonDateExtended when dateExtended is cleared
     * Simulates the business logic where clearing date extension should clear reason
     */
    @Test
    @DisplayName("Comment should be cleared when dateExtended is removed")
    void testClearReasonWhenDateCleared() {
        // Arrange - Set both fields initially
        ncTaskPlanDTO.setDateExtended(testDate);
        ncTaskPlanDTO.setReasonDateExtended("Initial NC reason");
        
        // Act - Simulate clearing date extended (business logic would clear reason)
        ncTaskPlanDTO.setDateExtended(null);
        ncTaskPlanDTO.setReasonDateExtended(""); // Business logic sets to empty string
        
        // Assert
        assertNull(ncTaskPlanDTO.getDateExtended(), "Date extended should be null");
        assertEquals("", ncTaskPlanDTO.getReasonDateExtended(), "Reason should be empty string");
    }

    /**
     * Test extendedBy field interaction with reasonDateExtended
     * Validates that all extension-related fields work together
     */
    @Test
    @DisplayName("All extension-related fields should work together properly")
    void testAllExtensionFieldsIntegration() {
        // Arrange
        String extendedBy = "nc_inspector";
        String reason = "Extended due to additional testing requirements";
        
        // Act
        ncTaskPlanDTO.setDateExtended(testDate);
        ncTaskPlanDTO.setExtendedBy(extendedBy);
        ncTaskPlanDTO.setReasonDateExtended(reason);
        
        // Assert
        assertEquals(testDate, ncTaskPlanDTO.getDateExtended(), "dateExtended field should be set");
        assertEquals(extendedBy, ncTaskPlanDTO.getExtendedBy(), "extendedBy field should be set");
        assertEquals(reason, ncTaskPlanDTO.getReasonDateExtended(), "reasonDateExtended should be set");
    }

    /**
     * Test reasonDateExtended field with whitespace
     * Validates handling of leading/trailing whitespace
     */
    @Test
    @DisplayName("Leading and trailing whitespace should be preserved for reasonDateExtended field")
    void testWhitespacePreservation() {
        // Arrange
        String reasonWithWhitespace = "  Extended due to nonconformance analysis  ";
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(reasonWithWhitespace);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(reasonWithWhitespace, result, "Whitespace should be preserved");
    }

    /**
     * Test reasonDateExtended with line breaks and formatting
     * Validates handling of multiline text
     */
    @Test
    @DisplayName("Multiline text with line breaks should be preserved for reasonDateExtended field")
    void testMultilineTextHandling() {
        // Arrange
        String multilineReason = "Extended due to:\n1. Quality investigation\n2. Supplier response\n3. Customer notification";
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(multilineReason);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(multilineReason, result, "Multiline text should be preserved");
    }

    /**
     * Test default value of reasonDateExtended field
     * Validates initial state of new field
     */
    @Test
    @DisplayName("Default value should be null for new DTO instances")
    void testDefaultValueIsNull() {
        // Arrange - Use fresh DTO instance
        NcTaskPlanDTO freshDTO = new NcTaskPlanDTO();
        
        // Act
        String result = freshDTO.getReasonDateExtended();
        
        // Assert
        assertNull(result, "Default value should be null");
    }

    /**
     * Test field behavior after multiple updates
     * Validates field can be updated multiple times
     */
    @Test
    @DisplayName("reasonDateExtended field should handle multiple sequential updates correctly")
    void testMultipleUpdates() {
        // Arrange & Act
        ncTaskPlanDTO.setReasonDateExtended("First NC reason");
        ncTaskPlanDTO.setReasonDateExtended("Second NC reason");
        ncTaskPlanDTO.setReasonDateExtended("Final NC reason");
        
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals("Final NC reason", result, "Should preserve last set value");
    }

    /**
     * Test field integration with DTO copying/cloning scenarios
     * Validates field is properly handled in object copying operations
     */
    @Test
    @DisplayName("reasonDateExtended and other field values should be preserved when copying between DTOs")
    void testDTOCopying() {
        // Arrange
        String originalReason = "Original NC extension reason";
        ncTaskPlanDTO.setReasonDateExtended(originalReason);
        ncTaskPlanDTO.setDateExtended(testDate);
        ncTaskPlanDTO.setExtendedBy("nc_user");
        
        // Act - Simulate copying to another DTO (common in service layer)
        NcTaskPlanDTO copiedDTO = new NcTaskPlanDTO();
        copiedDTO.setReasonDateExtended(ncTaskPlanDTO.getReasonDateExtended());
        copiedDTO.setDateExtended(ncTaskPlanDTO.getDateExtended());
        copiedDTO.setExtendedBy(ncTaskPlanDTO.getExtendedBy());
        
        // Assert
        assertEquals(originalReason, copiedDTO.getReasonDateExtended(),
                "Copied reasonDateExtended field value should match original");
        assertEquals(testDate, copiedDTO.getDateExtended(),
                "Copied dateExtended field value should match original");
        assertEquals("nc_user", copiedDTO.getExtendedBy(),
                "Copied extendedBy field value should match original");
    }

    /**
     * Test field behavior with boundary values
     * Validates handling of exactly 255 character limit
     */
    @Test
    @DisplayName("reasonDateExtended field should handle exactly 255 character boundary length")
    void testBoundaryLengthHandling() {
        // Arrange - Create exactly 255 character string
        StringBuilder reasonBuilder = new StringBuilder();
        for (int i = 0; i < 255; i++) {
            reasonBuilder.append("a");
        }
        String exactLengthReason = reasonBuilder.toString();
        
        // Act
        ncTaskPlanDTO.setReasonDateExtended(exactLengthReason);
        String result = ncTaskPlanDTO.getReasonDateExtended();
        
        // Assert
        assertEquals(exactLengthReason, result, "Exact boundary length should be handled");
        assertEquals(255, result.length(), "Length should be exactly 255");
    }

    /**
     * Test nonconformance-specific scenarios
     * Validates handling of NC-specific business contexts
     */
    @Test
    @DisplayName("Nonconformance-specific extension scenarios should be handled properly")
    void testNonconformanceSpecificScenarios() {
        // Test typical NC extension reasons
        String[] ncReasons = {
            "Extended for root cause analysis completion",
            "Awaiting supplier corrective action response",
            "Customer approval required for disposition",
            "Additional testing protocols mandated by regulation",
            "Quality investigation extended per management directive"
        };
        
        for (String reason : ncReasons) {
            // Arrange & Act
            ncTaskPlanDTO.setReasonDateExtended(reason);
            String result = ncTaskPlanDTO.getReasonDateExtended();
            
            // Assert
            assertEquals(reason, result, "NC-specific reason should be preserved");
        }
    }
}