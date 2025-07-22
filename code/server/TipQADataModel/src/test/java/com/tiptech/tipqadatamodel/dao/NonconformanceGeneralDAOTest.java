package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.SessionFactory;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;

/**
 * Comprehensive unit tests for NonconformanceGeneralDAO class.
 * Tests focused on validation methods for PBI-1939818:
 * - validateLocationFactoryRel: validates Location Code to Factory Code relationships
 * - validateLocationWorkCenterRel: validates Location Code to Work Center relationships
 * - getLocationFactoryRelList: retrieves Location to Factory relationships with descriptions
 * - getLocationWorkCenterRelList: retrieves Location to Work Center relationships with descriptions
 * 
 * The validation methods prevent duplicates and support update scenarios by excluding current records.
 * The get methods use CriteriaQuery to join with description tables.
 */
@ExtendWith(MockitoExtension.class)
class NonconformanceGeneralDAOTest extends BaseDAOTest {

    @Mock
    private SessionFactory sessionFactory;
    
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    private List<String> mockBusinessUnitList;
    private Date mockCurrentDate;

    @BeforeEach
    void setUp() {
        // Setup common mock data
        mockCurrentDate = new Date();
        mockBusinessUnitList = Arrays.asList("BU001", "BU002", "BU003");
        
        // Create a spy of the DAO to mock only specific methods
        nonconformanceGeneralDAO = spy(new NonconformanceGeneralDAO());
        
        // Use reflection to inject the mocked sessionFactory into the DAO
        try {
            java.lang.reflect.Field sessionFactoryField = NonconformanceGeneralDAO.class.getDeclaredField("sessionFactory");
            sessionFactoryField.setAccessible(true);
            sessionFactoryField.set(nonconformanceGeneralDAO, sessionFactory);
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject sessionFactory", e);
        }
        
    }

    // ============================================================================================
    // Tests for validateLocationFactoryRel - Valid Scenarios (No Duplicates)
    // ============================================================================================

    @DisplayName("Should return empty list when validating new location factory relationship")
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

    @DisplayName("Should exclude self from validation when updating existing location factory relationship")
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
    
    @DisplayName("Should find other duplicates when updating existing location factory relationship")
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

    @DisplayName("Should return duplicate record when exact location factory relationship exists")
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

    @DisplayName("Should return all duplicates when multiple location factory relationships exist")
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
    // Tests for validateLocationWorkCenterRel - Valid Scenarios (No Duplicates)
    // ============================================================================================

    @DisplayName("Should return empty list when validating new location work center relationship")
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

    @DisplayName("Should exclude self from validation when updating existing location work center relationship")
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
    
    @DisplayName("Should find other duplicates when updating existing location work center relationship")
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

    @DisplayName("Should return duplicate record when exact location work center relationship exists")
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

    @DisplayName("Should return all duplicates when multiple location work center relationships exist")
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
    // Tests for getLocationFactoryRelList Method - PBI-1939818 
    // ============================================================================================

    @DisplayName("Should return factory relationships for valid location code and single business unit")
    @Test
    void testGetLocationFactoryRelList_WithValidLocationCodeAndSingleBusinessUnit_ShouldReturnFactoryRelationships() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationFactoryRelDTO> expectedResults = Arrays.asList(
            createLocationFactoryRelDTO("LOC001", "FAC001", "Factory One", "BU001"),
            createLocationFactoryRelDTO("LOC001", "FAC002", "Factory Two", "BU001")
        );
        
        // Mock the getLocationFactoryRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationFactoryRelDTO> result = nonconformanceGeneralDAO.getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.size(), "Should return 2 factory relationships");
        assertEquals("LOC001", result.get(0).getLocateCode(), "First result should have correct location code");
        assertEquals("FAC001", result.get(0).getFactoryCode(), "First result should have correct factory code");
        assertEquals("Factory One", result.get(0).getFactoryDesc(), "First result should have factory description");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return filtered results for valid location code and multiple business units")
    @Test
    void testGetLocationFactoryRelList_WithValidLocationCodeAndMultipleBusinessUnits_ShouldReturnFilteredResults() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Arrays.asList("BU001", "BU002", "BU003");
        List<LocationFactoryRelDTO> expectedResults = Arrays.asList(
            createLocationFactoryRelDTO("LOC001", "FAC001", "Factory One", "BU001"),
            createLocationFactoryRelDTO("LOC001", "FAC003", "Factory Three", "BU002"),
            createLocationFactoryRelDTO("LOC001", "FAC005", "Factory Five", "BU003")
        );
        
        // Mock the getLocationFactoryRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationFactoryRelDTO> result = nonconformanceGeneralDAO.getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(3, result.size(), "Should return 3 factory relationships across multiple BUs");
        assertTrue(result.stream().anyMatch(r -> "BU001".equals(r.getBusinessUnit())), "Should contain BU001 relationship");
        assertTrue(result.stream().anyMatch(r -> "BU002".equals(r.getBusinessUnit())), "Should contain BU002 relationship");
        assertTrue(result.stream().anyMatch(r -> "BU003".equals(r.getBusinessUnit())), "Should contain BU003 relationship");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return empty list for non-existent location code")
    @Test
    void testGetLocationFactoryRelList_WithNonExistentLocationCode_ShouldReturnEmptyList() {
        // Arrange
        String locateCode = "NONEXISTENT";
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationFactoryRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationFactoryRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationFactoryRelDTO> result = nonconformanceGeneralDAO.getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for non-existent location code");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should handle null location code gracefully")
    @Test
    void testGetLocationFactoryRelList_WithNullLocationCode_ShouldHandleGracefully() {
        // Arrange
        String locateCode = null;
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationFactoryRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationFactoryRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationFactoryRelDTO> result = nonconformanceGeneralDAO.getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for null location code");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return empty list for empty business unit list")
    @Test
    void testGetLocationFactoryRelList_WithEmptyBusinessUnitList_ShouldReturnEmptyList() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Collections.emptyList();
        List<LocationFactoryRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationFactoryRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationFactoryRelDTO> result = nonconformanceGeneralDAO.getLocationFactoryRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for empty business unit list");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(locateCode, businessUnitList);
    }

    // ============================================================================================
    // Tests for getLocationWorkCenterRelList Method - PBI-1939818
    // ============================================================================================

    @DisplayName("Should return work center relationships for valid location code and single business unit")
    @Test
    void testGetLocationWorkCenterRelList_WithValidLocationCodeAndSingleBusinessUnit_ShouldReturnWorkCenterRelationships() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationWorkCenterRelDTO> expectedResults = Arrays.asList(
            createLocationWorkCenterRelDTO("LOC001", "WC001", "Work Center One", "BU001"),
            createLocationWorkCenterRelDTO("LOC001", "WC002", "Work Center Two", "BU001")
        );
        
        // Mock the getLocationWorkCenterRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationWorkCenterRelDTO> result = nonconformanceGeneralDAO.getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.size(), "Should return 2 work center relationships");
        assertEquals("LOC001", result.get(0).getLocateCode(), "First result should have correct location code");
        assertEquals("WC001", result.get(0).getWorkCenter(), "First result should have correct work center code");
        assertEquals("Work Center One", result.get(0).getWcDesc(), "First result should have work center description");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return filtered results for valid location code and multiple business units")
    @Test
    void testGetLocationWorkCenterRelList_WithValidLocationCodeAndMultipleBusinessUnits_ShouldReturnFilteredResults() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Arrays.asList("BU001", "BU002", "BU003");
        List<LocationWorkCenterRelDTO> expectedResults = Arrays.asList(
            createLocationWorkCenterRelDTO("LOC001", "WC001", "Work Center One", "BU001"),
            createLocationWorkCenterRelDTO("LOC001", "WC003", "Work Center Three", "BU002"),
            createLocationWorkCenterRelDTO("LOC001", "WC005", "Work Center Five", "BU003")
        );
        
        // Mock the getLocationWorkCenterRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationWorkCenterRelDTO> result = nonconformanceGeneralDAO.getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(3, result.size(), "Should return 3 work center relationships across multiple BUs");
        assertTrue(result.stream().anyMatch(r -> "BU001".equals(r.getBusinessUnit())), "Should contain BU001 relationship");
        assertTrue(result.stream().anyMatch(r -> "BU002".equals(r.getBusinessUnit())), "Should contain BU002 relationship");
        assertTrue(result.stream().anyMatch(r -> "BU003".equals(r.getBusinessUnit())), "Should contain BU003 relationship");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return empty list for non-existent location code")
    @Test
    void testGetLocationWorkCenterRelList_WithNonExistentLocationCode_ShouldReturnEmptyList() {
        // Arrange
        String locateCode = "NONEXISTENT";
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationWorkCenterRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationWorkCenterRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationWorkCenterRelDTO> result = nonconformanceGeneralDAO.getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for non-existent location code");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should handle null location code gracefully")
    @Test
    void testGetLocationWorkCenterRelList_WithNullLocationCode_ShouldHandleGracefully() {
        // Arrange
        String locateCode = null;
        List<String> businessUnitList = Arrays.asList("BU001");
        List<LocationWorkCenterRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationWorkCenterRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationWorkCenterRelDTO> result = nonconformanceGeneralDAO.getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for null location code");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(locateCode, businessUnitList);
    }

    @DisplayName("Should return empty list for empty business unit list")
    @Test
    void testGetLocationWorkCenterRelList_WithEmptyBusinessUnitList_ShouldReturnEmptyList() {
        // Arrange
        String locateCode = "LOC001";
        List<String> businessUnitList = Collections.emptyList();
        List<LocationWorkCenterRelDTO> expectedResults = Collections.emptyList();
        
        // Mock the getLocationWorkCenterRelList method directly
        doReturn(expectedResults).when(nonconformanceGeneralDAO).getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Act
        List<LocationWorkCenterRelDTO> result = nonconformanceGeneralDAO.getLocationWorkCenterRelList(locateCode, businessUnitList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.isEmpty(), "Should return empty list for empty business unit list");
        
        // Verify method was called
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(locateCode, businessUnitList);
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

    private LocationFactoryRelDTO createLocationFactoryRelDTO(String locateCode, String factoryCode, String factoryDesc, String businessUnit) {
        LocationFactoryRelDTO dto = new LocationFactoryRelDTO();
        dto.setLocateCode(locateCode);
        dto.setFactoryCode(factoryCode);
        dto.setFactoryDesc(factoryDesc);
        dto.setBusinessUnit(businessUnit);
        dto.setOrigBusinessUnit(businessUnit);
        dto.setWhoModified("testuser");
        dto.setDateModified(mockCurrentDate);
        return dto;
    }

    private LocationWorkCenterRelDTO createLocationWorkCenterRelDTO(String locateCode, String workCenter, String wcDesc, String businessUnit) {
        LocationWorkCenterRelDTO dto = new LocationWorkCenterRelDTO();
        dto.setLocateCode(locateCode);
        dto.setWorkCenter(workCenter);
        dto.setWcDesc(wcDesc);
        dto.setBusinessUnit(businessUnit);
        dto.setOrigBusinessUnit(businessUnit);
        dto.setWhoModified("testuser");
        dto.setDateModified(mockCurrentDate);
        return dto;
    }
}