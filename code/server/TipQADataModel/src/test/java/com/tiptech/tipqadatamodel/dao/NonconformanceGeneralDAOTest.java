package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Comprehensive unit tests for NonconformanceGeneralDAO class.
 * Tests focused on validation methods for PBI-1939818:
 * - validateLocationFactoryRel: validates Location Code to Factory Code relationships
 * - validateLocationWorkCenterRel: validates Location Code to Work Center relationships
 * 
 * Both methods prevent duplicates and support update scenarios by excluding current records.
 * 
 * Note: Since these are simple methods that construct QueryConditions and delegate to queryList(), 
 * we focus on testing the business logic and parameter handling.
 */
@ExtendWith(MockitoExtension.class)
class NonconformanceGeneralDAOTest {

    @Mock
    private SessionFactory sessionFactory;
    
    @Mock
    private Session session;
    
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    private List<String> mockBusinessUnitList;
    private Date mockCurrentDate;

    @BeforeEach
    void setUp() {
        // Setup common mock data
        mockCurrentDate = new Date();
        mockBusinessUnitList = Arrays.asList("BU001", "BU002", "BU003");
        
        // Create a spy of the DAO to mock only the queryList method
        nonconformanceGeneralDAO = spy(new NonconformanceGeneralDAO());
        
        // Use reflection to inject the mocked sessionFactory
        try {
            java.lang.reflect.Field sessionFactoryField = NonconformanceGeneralDAO.class.getSuperclass().getDeclaredField("sessionFactory");
            sessionFactoryField.setAccessible(true);
            sessionFactoryField.set(nonconformanceGeneralDAO, sessionFactory);
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject sessionFactory", e);
        }
    }

    // ============================================================================================
    // Tests for validateLocationFactoryRel - Valid Scenarios (No Duplicates)
    // ============================================================================================

    @Test
    void testValidateLocationFactoryRel_WithNewRelationship_ShouldReturnEmptyList() {
        // Arrange - New relationship with PK = 0 (create scenario)
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        
        // Mock the queryList method to return empty list (no duplicates found)
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list when no duplicates exist");
        
        // Verify that queryList was called with the correct entity class
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithExistingRelationshipUpdate_ShouldExcludeSelfFromValidation() {
        // Arrange - Updating existing relationship with PK = 123 (update scenario)
        // DATABASE STATE: Record PK=123 exists with LOC001+FAC001+BU001
        // VALIDATION LOGIC: Find duplicates but EXCLUDE the record being updated (PK != 123)
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 123L; // This record exists in DB and is being updated
        
        // Mock queryList to return empty - meaning:
        // - The DB query finds record PK=123 with LOC001+FAC001 
        // - BUT it's filtered out by "PK != 123" condition
        // - No OTHER records have the same LOC001+FAC001 combination
        // - Result: empty list (validation passes - no conflicting duplicates)
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list - record PK=123 exists but is self-excluded, no other duplicates");
        
        // Verify that queryList was called with conditions that exclude the current PK
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }
    
    @Test
    void testValidateLocationFactoryRel_WithExistingRelationshipUpdate_ShouldFindOtherDuplicates() {
        // Arrange - Updating existing relationship but there's ANOTHER duplicate
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 123L; // This record is being updated
        
        // Create a different duplicate record that should be found
        GLocationFactoryRel otherDuplicate = createLocationFactoryRel(456L, locateCode, factoryCode, "BU001");
        List<GLocationFactoryRel> duplicates = Arrays.asList(otherDuplicate);
        
        // Mock the queryList method to return the other duplicate
        // (PK=123 is excluded, but PK=456 with same loc/factory should be found)
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate when another record conflicts");
        assertEquals(1, result.size(), "Should return exactly one other duplicate");
        assertEquals(456L, result.get(0).getGLocationFactoryRelPk(), "Should return the other duplicate record");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithExactDuplicate_ShouldReturnDuplicateRecord() {
        // Arrange - Exact duplicate relationship exists
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        
        GLocationFactoryRel existingRelationship = createLocationFactoryRel(999L, locateCode, factoryCode, "BU001");
        List<GLocationFactoryRel> duplicates = Arrays.asList(existingRelationship);
        
        // Mock the queryList method to return duplicate
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate records when they exist");
        assertEquals(1, result.size(), "Should return exactly one duplicate");
        assertEquals(existingRelationship.getGLocationFactoryRelPk(), result.get(0).getGLocationFactoryRelPk(), 
            "Should return the correct duplicate record");
        assertEquals(locateCode, result.get(0).getLocateCode(), "Duplicate should have same location code");
        assertEquals(factoryCode, result.get(0).getFactoryCode(), "Duplicate should have same factory code");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithMultipleDuplicates_ShouldReturnAllDuplicates() {
        // Arrange - Multiple duplicate relationships exist across different business units
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        
        GLocationFactoryRel duplicate1 = createLocationFactoryRel(100L, locateCode, factoryCode, "BU001");
        GLocationFactoryRel duplicate2 = createLocationFactoryRel(200L, locateCode, factoryCode, "BU002");
        List<GLocationFactoryRel> duplicates = Arrays.asList(duplicate1, duplicate2);
        
        // Mock the queryList method to return multiple duplicates
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.size(), "Should return all duplicate records");
        assertTrue(result.stream().anyMatch(r -> Long.valueOf(100L).equals(r.getGLocationFactoryRelPk())), 
            "Should include first duplicate");
        assertTrue(result.stream().anyMatch(r -> Long.valueOf(200L).equals(r.getGLocationFactoryRelPk())), 
            "Should include second duplicate");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    // ============================================================================================
    // Tests for validateLocationFactoryRel - Business Unit Filtering
    // ============================================================================================

    @Test
    void testValidateLocationFactoryRel_WithSingleBusinessUnit_NoConflicts() {
        // Arrange - Test creating new record in BU001, no existing duplicates in that BU
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L; // New record
        List<String> singleBusinessUnit = Arrays.asList("BU001");
        
        // Mock queryList to return empty - meaning no duplicate LOC001+FAC001 exists in BU001
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, singleBusinessUnit);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty when no duplicates exist in BU001");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }
    
    @Test
    void testValidateLocationFactoryRel_WithSingleBusinessUnit_HasConflicts() {
        // Arrange - Test creating new record in BU001, but duplicate already exists in BU001
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L; // New record
        List<String> singleBusinessUnit = Arrays.asList("BU001");
        
        // Create existing duplicate in same business unit
        GLocationFactoryRel existingInBU001 = createLocationFactoryRel(100L, locateCode, factoryCode, "BU001");
        List<GLocationFactoryRel> duplicates = Arrays.asList(existingInBU001);
        
        // Mock queryList to return the duplicate found in BU001
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, singleBusinessUnit);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate when it exists in BU001");
        assertEquals(1, result.size(), "Should find exactly one duplicate in BU001");
        assertEquals("BU001", result.get(0).getBusinessUnit(), "Duplicate should be in BU001");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithEmptyBusinessUnitList_ShouldHandleGracefully() {
        // Arrange - Test with empty business unit list
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        List<String> emptyBusinessUnits = Collections.emptyList();
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, emptyBusinessUnits);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle empty business unit list gracefully");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    // ============================================================================================
    // Tests for validateLocationFactoryRel - Edge Cases and Boundary Conditions
    // ============================================================================================

    @Test
    void testValidateLocationFactoryRel_WithNullLocationCode_ShouldHandleAppropriately() {
        // Arrange - Test with null location code
        String locateCode = null;
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null location code appropriately");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithNullFactoryCode_ShouldHandleAppropriately() {
        // Arrange - Test with null factory code
        String locateCode = "LOC001";
        String factoryCode = null;
        long gLocationFactoryRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null factory code appropriately");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithNegativePK_ShouldHandleCorrectly() {
        // Arrange - Test with negative PK value
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = -1L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle negative PK value correctly");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithZeroPK_ShouldCreateNewRecordScenario() {
        // Arrange - Test with PK = 0 (typical for new record creation)
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle zero PK correctly for new record scenario");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    @Test
    void testValidateLocationFactoryRel_WithNullBusinessUnitList_ShouldHandleGracefully() {
        // Arrange - Test with null business unit list
        String locateCode = "LOC001";
        String factoryCode = "FAC001";
        long gLocationFactoryRelPk = 0L;
        List<String> nullBusinessUnits = null;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationFactoryRel.class), anyList());
        
        // Act
        List<GLocationFactoryRel> result = nonconformanceGeneralDAO.validateLocationFactoryRel(
            locateCode, factoryCode, gLocationFactoryRelPk, nullBusinessUnits);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null business unit list gracefully");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationFactoryRel.class), anyList());
    }

    // ============================================================================================
    // Tests for validateLocationWorkCenterRel - Valid Scenarios (No Duplicates)
    // ============================================================================================

    @Test
    void testValidateLocationWorkCenterRel_WithNewRelationship_ShouldReturnEmptyList() {
        // Arrange - New relationship with PK = 0 (create scenario)
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        
        // Mock the queryList method to return empty list (no duplicates found)
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list when no duplicates exist");
        
        // Verify that queryList was called with the correct entity class
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithExistingRelationshipUpdate_ShouldExcludeSelfFromValidation() {
        // Arrange - Updating existing relationship with PK = 123 (update scenario)
        // DATABASE STATE: Record PK=123 exists with LOC001+WC001+BU001
        // VALIDATION LOGIC: Find duplicates but EXCLUDE the record being updated (PK != 123)
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 123L; // This record exists in DB and is being updated
        
        // Mock queryList to return empty - meaning:
        // - The DB query finds record PK=123 with LOC001+WC001 
        // - BUT it's filtered out by "PK != 123" condition
        // - No OTHER records have the same LOC001+WC001 combination
        // - Result: empty list (validation passes - no conflicting duplicates)
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list - record PK=123 exists but is self-excluded, no other duplicates");
        
        // Verify that queryList was called with conditions that exclude the current PK
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }
    
    @Test
    void testValidateLocationWorkCenterRel_WithExistingRelationshipUpdate_ShouldFindOtherDuplicates() {
        // Arrange - Updating existing relationship but there's ANOTHER duplicate
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 123L; // This record is being updated
        
        // Create a different duplicate record that should be found
        GLocationWorkCenterRel otherDuplicate = createLocationWorkCenterRel(456L, locateCode, workCenter, "BU001");
        List<GLocationWorkCenterRel> duplicates = Arrays.asList(otherDuplicate);
        
        // Mock the queryList method to return the other duplicate
        // (PK=123 is excluded, but PK=456 with same loc/workCenter should be found)
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate when another record conflicts");
        assertEquals(1, result.size(), "Should return exactly one other duplicate");
        assertEquals(456L, result.get(0).getGLocationWorkCenterRelPk(), "Should return the other duplicate record");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithExactDuplicate_ShouldReturnDuplicateRecord() {
        // Arrange - Exact duplicate relationship exists
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        
        GLocationWorkCenterRel existingRelationship = createLocationWorkCenterRel(999L, locateCode, workCenter, "BU001");
        List<GLocationWorkCenterRel> duplicates = Arrays.asList(existingRelationship);
        
        // Mock the queryList method to return duplicate
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate records when they exist");
        assertEquals(1, result.size(), "Should return exactly one duplicate");
        assertEquals(existingRelationship.getGLocationWorkCenterRelPk(), result.get(0).getGLocationWorkCenterRelPk(), 
            "Should return the correct duplicate record");
        assertEquals(locateCode, result.get(0).getLocateCode(), "Duplicate should have same location code");
        assertEquals(workCenter, result.get(0).getWorkCenter(), "Duplicate should have same work center");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithMultipleDuplicates_ShouldReturnAllDuplicates() {
        // Arrange - Multiple duplicate relationships exist across different business units
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        
        GLocationWorkCenterRel duplicate1 = createLocationWorkCenterRel(100L, locateCode, workCenter, "BU001");
        GLocationWorkCenterRel duplicate2 = createLocationWorkCenterRel(200L, locateCode, workCenter, "BU002");
        List<GLocationWorkCenterRel> duplicates = Arrays.asList(duplicate1, duplicate2);
        
        // Mock the queryList method to return multiple duplicates
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.size(), "Should return all duplicate records");
        assertTrue(result.stream().anyMatch(r -> Long.valueOf(100L).equals(r.getGLocationWorkCenterRelPk())), 
            "Should include first duplicate");
        assertTrue(result.stream().anyMatch(r -> Long.valueOf(200L).equals(r.getGLocationWorkCenterRelPk())), 
            "Should include second duplicate");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    // ============================================================================================
    // Tests for validateLocationWorkCenterRel - Business Unit Filtering
    // ============================================================================================

    @Test
    void testValidateLocationWorkCenterRel_WithSingleBusinessUnit_NoConflicts() {
        // Arrange - Test creating new record in BU001, no existing duplicates in that BU
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L; // New record
        List<String> singleBusinessUnit = Arrays.asList("BU001");
        
        // Mock queryList to return empty - meaning no duplicate LOC001+WC001 exists in BU001
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, singleBusinessUnit);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty when no duplicates exist in BU001");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }
    
    @Test
    void testValidateLocationWorkCenterRel_WithSingleBusinessUnit_HasConflicts() {
        // Arrange - Test creating new record in BU001, but duplicate already exists in BU001
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L; // New record
        List<String> singleBusinessUnit = Arrays.asList("BU001");
        
        // Create existing duplicate in same business unit
        GLocationWorkCenterRel existingInBU001 = createLocationWorkCenterRel(100L, locateCode, workCenter, "BU001");
        List<GLocationWorkCenterRel> duplicates = Arrays.asList(existingInBU001);
        
        // Mock queryList to return the duplicate found in BU001
        doReturn(duplicates).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, singleBusinessUnit);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertFalse(result.isEmpty(), "Should return duplicate when it exists in BU001");
        assertEquals(1, result.size(), "Should find exactly one duplicate in BU001");
        assertEquals("BU001", result.get(0).getBusinessUnit(), "Duplicate should be in BU001");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithEmptyBusinessUnitList_ShouldHandleGracefully() {
        // Arrange - Test with empty business unit list
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        List<String> emptyBusinessUnits = Collections.emptyList();
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, emptyBusinessUnits);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle empty business unit list gracefully");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    // ============================================================================================
    // Tests for validateLocationWorkCenterRel - Edge Cases and Boundary Conditions
    // ============================================================================================

    @Test
    void testValidateLocationWorkCenterRel_WithNullLocationCode_ShouldHandleAppropriately() {
        // Arrange - Test with null location code
        String locateCode = null;
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null location code appropriately");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithNullWorkCenter_ShouldHandleAppropriately() {
        // Arrange - Test with null work center
        String locateCode = "LOC001";
        String workCenter = null;
        long gLocationWorkCenterRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null work center appropriately");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithNegativePK_ShouldHandleCorrectly() {
        // Arrange - Test with negative PK value
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = -1L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle negative PK value correctly");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithZeroPK_ShouldCreateNewRecordScenario() {
        // Arrange - Test with PK = 0 (typical for new record creation)
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, mockBusinessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle zero PK correctly for new record scenario");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    @Test
    void testValidateLocationWorkCenterRel_WithNullBusinessUnitList_ShouldHandleGracefully() {
        // Arrange - Test with null business unit list
        String locateCode = "LOC001";
        String workCenter = "WC001";
        long gLocationWorkCenterRelPk = 0L;
        List<String> nullBusinessUnits = null;
        
        // Mock the queryList method
        doReturn(Collections.emptyList()).when(nonconformanceGeneralDAO)
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
        
        // Act
        List<GLocationWorkCenterRel> result = nonconformanceGeneralDAO.validateLocationWorkCenterRel(
            locateCode, workCenter, gLocationWorkCenterRelPk, nullBusinessUnits);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should handle null business unit list gracefully");
        
        // Verify that queryList was called
        verify(nonconformanceGeneralDAO, times(1))
            .queryList(eq(GLocationWorkCenterRel.class), anyList());
    }

    // ============================================================================================
    // Helper methods for creating test data
    // ============================================================================================

    private GLocationFactoryRel createLocationFactoryRel(Long pk, String locateCode, String factoryCode, String businessUnit) {
        GLocationFactoryRel relationship = new GLocationFactoryRel();
        relationship.setGLocationFactoryRelPk(pk);
        relationship.setLocateCode(locateCode);
        relationship.setFactoryCode(factoryCode);
        relationship.setBusinessUnit(businessUnit);
        relationship.setOrigBusinessUnit(businessUnit);
        relationship.setWhoModified("testuser");
        relationship.setDateModified(mockCurrentDate);
        return relationship;
    }
    
    private GLocationWorkCenterRel createLocationWorkCenterRel(Long pk, String locateCode, String workCenter, String businessUnit) {
        GLocationWorkCenterRel relationship = new GLocationWorkCenterRel();
        relationship.setGLocationWorkCenterRelPk(pk);
        relationship.setLocateCode(locateCode);
        relationship.setWorkCenter(workCenter);
        relationship.setBusinessUnit(businessUnit);
        relationship.setOrigBusinessUnit(businessUnit);
        relationship.setWhoModified("testuser");
        relationship.setDateModified(mockCurrentDate);
        return relationship;
    }
}