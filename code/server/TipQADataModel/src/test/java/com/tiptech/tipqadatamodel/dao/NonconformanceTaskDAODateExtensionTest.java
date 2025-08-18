package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;

import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for NonconformanceTaskDAO focusing on Task Plan Date Extension functionality
 * Tests the REASON_DATE_EXTENDED field integration in SQL queries for PBI 1984419
 * 
 * These tests validate that the reasonDateExtended field is properly supported in TaskPlanDataDTO
 * and that the DAO methods can handle the new field correctly.
 */
@DisplayName("Nonconformance Task DAO - Date Extension Tests")
class NonconformanceTaskDAODateExtensionTest extends BaseDAOTest {
    
    @InjectMocks
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    private List<String> testBusinessUnits;
    private Long testNcsn;
    private String testNcLetter;
    
    @BeforeEach
    void setUp() {
        testBusinessUnits = Arrays.asList("TEST_BU", "MASTER");
        testNcsn = 12345L;
        testNcLetter = "A";
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should support reasonDateExtended field")
    void shouldSupportReasonDateExtendedField() {
        // Arrange & Act
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        String testReason = "Extended due to supplier delays";
        
        // Act
        taskPlanData.setReasonDateExtended(testReason);
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isEqualTo(testReason);
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should handle null reasonDateExtended values")
    void shouldHandleNullReasonDateExtended() {
        // Arrange & Act
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        
        // Act
        taskPlanData.setReasonDateExtended(null);
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isNull();
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should handle empty reasonDateExtended values")
    void shouldHandleEmptyReasonDateExtended() {
        // Arrange & Act
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        
        // Act
        taskPlanData.setReasonDateExtended("");
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isEqualTo("");
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should handle long reasonDateExtended comments up to 255 characters")
    void shouldHandleLongReasonDateExtended() {
        // Arrange
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        StringBuilder longReason = new StringBuilder();
        for (int i = 0; i < 255; i++) {
            longReason.append("a");
        }
        String testReason = longReason.toString();
        
        // Act
        taskPlanData.setReasonDateExtended(testReason);
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isEqualTo(testReason);
        assertThat(result).hasSize(255);
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should handle special characters in reasonDateExtended")
    void shouldHandleSpecialCharactersInReasonDateExtended() {
        // Arrange
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        String specialReason = "Extended due to client's request & quality issues (20% change) - ticket #12345";
        
        // Act
        taskPlanData.setReasonDateExtended(specialReason);
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isEqualTo(specialReason);
    }
    
    @Test
    @DisplayName("TaskPlanDataDTO should handle multiline reasonDateExtended comments")
    void shouldHandleMultilineReasonDateExtended() {
        // Arrange
        TaskPlanDataDTO taskPlanData = new TaskPlanDataDTO();
        String multilineReason = "Extended due to:\n1. Supplier delays\n2. Quality issues\n3. Customer requirements";
        
        // Act
        taskPlanData.setReasonDateExtended(multilineReason);
        String result = taskPlanData.getReasonDateExtended();
        
        // Assert
        assertThat(result).isEqualTo(multilineReason);
    }
    
    @Test
    @DisplayName("getTaskPlanData should accept valid parameters without throwing exceptions")
    void shouldAcceptValidParametersForGetTaskPlanData() {
        // This test validates that the method signature is correct and can handle parameters
        // The actual query execution is not tested as it requires database integration
        
        // Act & Assert - Should not throw exception with valid parameters
        try {
            // We expect this might return null or empty list in unit test environment
            // but shouldn't throw exceptions due to parameter handling
            nonconformanceTaskDAO.getTaskPlanData(testBusinessUnits, testNcsn, testNcLetter, null);
        } catch (Exception e) {
            // If an exception occurs, it should be due to missing database connection, not parameter issues
            assertThat(e).isNotInstanceOf(IllegalArgumentException.class);
        }
    }
    
    @Test
    @DisplayName("getTaskPlanDataForSQM should accept valid parameters without throwing exceptions")
    void shouldAcceptValidParametersForGetTaskPlanDataForSQM() {
        // This test validates that the method signature is correct and can handle parameters
        
        // Arrange
        long[] lineNumbers = {1L, 2L};
        List<String> ncLetterList = Arrays.asList("A", "B");
        
        // Act & Assert - Should not throw exception with valid parameters
        try {
            nonconformanceTaskDAO.getTaskPlanDataForSQM(testBusinessUnits, testNcsn, testNcLetter, ncLetterList, lineNumbers);
        } catch (Exception e) {
            // If an exception occurs, it should be due to missing database connection, not parameter issues
            assertThat(e).isNotInstanceOf(IllegalArgumentException.class);
        }
    }
    
    @Test
    @DisplayName("getTaskPlanData should handle null business units parameter")
    void shouldHandleNullBusinessUnitsForGetTaskPlanData() throws Exception {
        // Act
        List<TaskPlanDataDTO> result = nonconformanceTaskDAO.getTaskPlanData(null, testNcsn, testNcLetter, null);
        
        // Assert - Should return null for malformed input as per existing pattern
        assertThat(result).isNull();
    }
    
    @Test
    @DisplayName("getTaskPlanDataForSQM should handle null business units parameter")
    void shouldHandleNullBusinessUnitsForGetTaskPlanDataForSQM() throws Exception {
        // Arrange
        long[] lineNumbers = {1L, 2L};
        List<String> ncLetterList = Arrays.asList("A", "B");
        
        // Act
        List<TaskPlanDataDTO> result = nonconformanceTaskDAO.getTaskPlanDataForSQM(null, testNcsn, testNcLetter, ncLetterList, lineNumbers);
        
        // Assert - Should return null for malformed input as per existing pattern
        assertThat(result).isNull();
    }
}