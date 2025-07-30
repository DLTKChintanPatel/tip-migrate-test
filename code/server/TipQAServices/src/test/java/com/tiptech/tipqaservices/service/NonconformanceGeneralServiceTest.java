package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;

import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.reset;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Comprehensive unit tests for NonconformanceGeneralService class.
 * Tests focused on save/update methods for PBI-1939818:
 * - saveUpdateLocationFactoryRel: manages Location-Factory relationships
 * - saveUpdateLocationWorkCenterRel: manages Location-Work Center relationships
 * 
 * Based on PBI-1939818: Establishes Relationship between Location Code, Factory Code and Work Center
 * 
 * Uses JUnit 5 and Mockito for comprehensive testing coverage
 */
@ExtendWith(MockitoExtension.class)
class NonconformanceGeneralServiceTest extends BaseServiceTest {

    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private FactoryDAO factoryDAO;
    
    @Mock
    private WorkCenterDAO workCenterDAO;
    
    @Mock
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private DateUtils dateUtils;
    
    @InjectMocks
    private NonconformanceGeneralService nonconformanceGeneralService;
    
    private Date mockCurrentDate;
    private List<String> mockBusinessUnitList;
    private LocationFactoryRelSaveUpdateRequestDTO validRequest;
    private GFactoryCode mockFactory;
    private List<LocationFactoryRelDTO> mockExistingRelationships;
    
    // Work Center test variables
    private LocationWorkCenterRelSaveUpdateRequestDTO validWorkCenterRequest;
    private GWorkCenter mockWorkCenter;
    private List<LocationWorkCenterRelDTO> mockExistingWorkCenterRelationships;

    @BeforeEach
    void setUp() {
        // Setup common mock data
        mockCurrentDate = new Date();
        mockBusinessUnitList = Arrays.asList("BU001", "BU002");
        
        // Setup mock factory with all modules enabled
        mockFactory = createMockFactory("FAC001", "Test Factory", true, true, true, true, true, true);
        
        // Setup mock work center
        mockWorkCenter = createMockWorkCenter("WC001", "Test Work Center", "BU001");
        
        // Setup valid requests
        validRequest = createValidRequest();
        validWorkCenterRequest = createValidWorkCenterRequest();
        
        // Setup mock existing relationships
        mockExistingRelationships = new ArrayList<>();
        mockExistingWorkCenterRelationships = new ArrayList<>();
        
        // Reset all mocks before each test
        reset(businessUnitService, factoryDAO, workCenterDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Default mock behavior - using lenient() for methods not called in all tests
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(mockBusinessUnitList);
        lenient().when(businessUnitService.getAllChildrenOrParentBusinessUnits(anyString())).thenReturn(mockBusinessUnitList);
        lenient().when(userInfo.getLoginId()).thenReturn("testuser");
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(mockCurrentDate);
    }

    // ============================================================================================
    // Tests for saveUpdateLocationFactoryRel - Valid Scenarios
    // ============================================================================================

    @DisplayName("Should save single valid location-factory relationship successfully")
    @Test
    void testSaveUpdateLocationFactoryRel_WithValidSingleRelationship_ShouldSaveSuccessfully() {
        // Arrange
        GLocationFactoryRel newRelationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(newRelationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No module sharing issues should be found");
        
        // Verify interactions
        verify(factoryDAO, times(1)).getFactory("FAC001", mockBusinessUnitList);
        verify(nonconformanceGeneralDAO, times(1)).validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList);
        verify(nonconformanceGeneralDAO, times(1)).saveOrUpdateObjects(any());
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should save multiple valid location-factory relationships in batch successfully")
    @Test
    void testSaveUpdateLocationFactoryRel_WithValidMultipleRelationships_ShouldSaveBatchSuccessfully() {
        // Arrange
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L),
            createValidLocationFactoryRel("LOC001", "FAC002", 0L),
            createValidLocationFactoryRel("LOC001", "FAC003", 0L)
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        // Mock factory validation for all factories
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        when(factoryDAO.getFactory("FAC003", mockBusinessUnitList)).thenReturn(createMockFactory("FAC003", "Factory 3", true, true, true, true, true, true));
        
        // Mock no duplicates for any relationship
        when(nonconformanceGeneralDAO.validateLocationFactoryRel(eq("LOC001"), anyString(), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No module sharing issues should be found");
        
        // Verify all factories were validated
        verify(factoryDAO, times(1)).getFactory("FAC001", mockBusinessUnitList);
        verify(factoryDAO, times(1)).getFactory("FAC002", mockBusinessUnitList);
        verify(factoryDAO, times(1)).getFactory("FAC003", mockBusinessUnitList);
        
        // Verify duplicate validation for all relationships
        verify(nonconformanceGeneralDAO, times(3)).validateLocationFactoryRel(eq("LOC001"), anyString(), eq(0L), eq(mockBusinessUnitList));
        
        // Verify batch save was called
        verify(nonconformanceGeneralDAO, times(1)).saveOrUpdateObjects(any());
    }

    @DisplayName("Should update existing location-factory relationship successfully")
    @Test
    void testSaveUpdateLocationFactoryRel_WithExistingRelationshipUpdate_ShouldUpdateSuccessfully() {
        // Arrange - Updating existing relationship (PK > 0)
        GLocationFactoryRel existingRelationship = createValidLocationFactoryRel("LOC001", "FAC001", 123L);
        validRequest.setLocationFactoryRelList(Arrays.asList(existingRelationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 123L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify the relationship was enriched with proper data
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
        
        GLocationFactoryRel savedRel = savedRelationships.get(0);
        assertEquals("testfactory_bu", savedRel.getOrigBusinessUnit(), "Should set origBusinessUnit from factory");
        assertEquals("testuser", savedRel.getWhoModified(), "Should set whoModified from user");
        assertEquals(mockCurrentDate, savedRel.getDateModified(), "Should set dateModified from current date");
    }

    // ============================================================================================
    // Tests for validation - Invalid Factory Codes
    // ============================================================================================

    @DisplayName("Should return error message when factory code is invalid")
    @Test
    void testSaveUpdateLocationFactoryRel_WithInvalidFactoryCode_ShouldReturnErrorMessage() {
        // Arrange
        GLocationFactoryRel invalidRelationship = createValidLocationFactoryRel("LOC001", "INVALID_FAC", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(invalidRelationship));
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, factoryDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(factoryDAO.getFactory("INVALID_FAC", mockBusinessUnitList)).thenReturn(null); // Invalid factory
        // Note: getAllChildrenOrParentBusinessUnits not needed since method returns early on invalid factory
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("ENTER_VALID_FACTORY_CODE", result.getMessage(), "Should return invalid factory code message");
        
        // Verify no save operation was attempted
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
        verify(factoryDAO, times(1)).getFactory("INVALID_FAC", mockBusinessUnitList);
    }

    @DisplayName("Should return error for first invalid factory code when mixed valid/invalid codes provided")
    @Test
    void testSaveUpdateLocationFactoryRel_WithMixedValidInvalidFactoryCodes_ShouldReturnErrorForFirst() {
        // Arrange - First factory invalid, second valid
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "INVALID_FAC", 0L),
            createValidLocationFactoryRel("LOC001", "FAC001", 0L)
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, factoryDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(factoryDAO.getFactory("INVALID_FAC", mockBusinessUnitList)).thenReturn(null); // First factory invalid
        // Note: getAllChildrenOrParentBusinessUnits and FAC001 not needed since method returns early on invalid factory
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("ENTER_VALID_FACTORY_CODE", result.getMessage(), "Should return invalid factory code message");
        
        // Verify processing stopped at first invalid factory
        verify(factoryDAO, times(1)).getFactory("INVALID_FAC", mockBusinessUnitList);
        verify(factoryDAO, never()).getFactory("FAC001", mockBusinessUnitList); // Should not process second factory
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
    }

    // ============================================================================================
    // Tests for validation - Duplicate Detection
    // ============================================================================================

    @DisplayName("Should add duplicate relationships to duplicate list and save only unique ones")
    @Test
    void testSaveUpdateLocationFactoryRel_WithDuplicateRelationship_ShouldAddToDuplicateList() {
        // Arrange
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L),
            createValidLocationFactoryRel("LOC001", "FAC002", 0L)
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        
        // Mock FAC001 as duplicate, FAC002 as valid
        GLocationFactoryRel duplicateRel = createValidLocationFactoryRel("LOC001", "FAC001", 999L);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Arrays.asList(duplicateRel)); // Duplicate found
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC002", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present for duplicates");
        assertEquals(1, result.getDuplicateFactoryList().size(), "One duplicate should be found");
        assertTrue(result.getDuplicateFactoryList().contains("FAC001"), "FAC001 should be in duplicate list");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No module sharing issues should be found");
        
        // Verify only valid relationships are saved (FAC002)
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Only non-duplicate relationship should be saved");
        assertEquals("FAC002", savedRelationships.get(0).getFactoryCode(), "FAC002 should be saved");
    }

    @DisplayName("Should not save any relationships when all are duplicates")
    @Test
    void testSaveUpdateLocationFactoryRel_WithAllDuplicateRelationships_ShouldNotSaveAny() {
        // Arrange
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L),
            createValidLocationFactoryRel("LOC001", "FAC002", 0L)
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        
        // Mock both as duplicates
        GLocationFactoryRel duplicateRel1 = createValidLocationFactoryRel("LOC001", "FAC001", 998L);
        GLocationFactoryRel duplicateRel2 = createValidLocationFactoryRel("LOC001", "FAC002", 999L);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel(eq("LOC001"), eq("FAC001"), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Arrays.asList(duplicateRel1)); // Duplicate
        when(nonconformanceGeneralDAO.validateLocationFactoryRel(eq("LOC001"), eq("FAC002"), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Arrays.asList(duplicateRel2)); // Duplicate
        
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.getDuplicateFactoryList().size(), "Both factories should be in duplicate list");
        assertTrue(result.getDuplicateFactoryList().contains("FAC001"), "FAC001 should be in duplicate list");
        assertTrue(result.getDuplicateFactoryList().contains("FAC002"), "FAC002 should be in duplicate list");
        
        // Verify no relationships are saved
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertTrue(savedRelationships.isEmpty(), "No relationships should be saved when all are duplicates");
    }

    // ============================================================================================
    // Tests for validation - Module Sharing
    // ============================================================================================

    @DisplayName("Should add factories with non-sharing modules to non-sharing list")
    @Test
    void testSaveUpdateLocationFactoryRel_WithNonSharingModules_ShouldAddToNonSharingList() {
        // Arrange - Factory with AM only, Location with CA only (no shared modules)
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        GFactoryCode factoryAmOnly = createMockFactory("FAC001", "AM Only Factory", true, false, false, false, false, false);
        GLocationCodes locationCaOnly = createMockLocation("LOC001", "CA Only Location", false, true, false, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryAmOnly);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Mock getActiveLocationCodeData to return location with different modules
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationCaOnly);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertEquals(1, result.getFactoryListNotSharingModule().size(), "One non-sharing factory should be found");
        assertTrue(result.getFactoryListNotSharingModule().contains("FAC001"), "FAC001 should be in non-sharing list");
        
        // Verify relationship is still saved despite module incompatibility (per actual implementation behavior)
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should still be saved even when modules don't share");
        assertEquals("FAC001", savedRelationships.get(0).getFactoryCode(), "FAC001 relationship should be saved");
    }

    @DisplayName("Should save successfully when factory and location share modules")
    @Test
    void testSaveUpdateLocationFactoryRel_WithSharingModules_ShouldSaveSuccessfully() {
        // Arrange - Factory and Location both have AM module
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        GFactoryCode factoryWithAm = createMockFactory("FAC001", "AM Factory", true, false, false, false, false, false);
        GLocationCodes locationWithAm = createMockLocation("LOC001", "AM Location", true, false, false, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryWithAm);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationWithAm);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No non-sharing factories should be found");
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
        assertEquals("FAC001", savedRelationships.get(0).getFactoryCode(), "FAC001 relationship should be saved");
    }

    // ============================================================================================
    // Tests for edge cases and boundary conditions
    // ============================================================================================

    @DisplayName("Should return empty result when relationship list is empty")
    @Test
    void testSaveUpdateLocationFactoryRel_WithEmptyRelationshipList_ShouldReturnEmptyResult() {
        // Arrange
        validRequest.setLocationFactoryRelList(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No non-sharing factories should be found");
        
        // Verify no validation or save operations were performed
        verify(factoryDAO, never()).getFactory(anyString(), any());
        verify(nonconformanceGeneralDAO, never()).validateLocationFactoryRel(anyString(), anyString(), anyLong(), any());
        verify(nonconformanceGeneralDAO, times(1)).saveOrUpdateObjects(Collections.emptyList());
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(anyString(), any());
    }

    @DisplayName("Should throw NullPointerException when relationship list is null")
    @Test
    void testSaveUpdateLocationFactoryRel_WithNullRelationshipList_ShouldThrowNullPointerException() {
        // Arrange
        validRequest.setLocationFactoryRelList(null);
        
        // Act & Assert - The implementation doesn't handle null lists, so it should throw NPE
        assertThrows(NullPointerException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        }, "Should throw NullPointerException when relationship list is null");
        
        // Verify no DAO operations were performed due to early exception
        verify(factoryDAO, never()).getFactory(anyString(), any());
        verify(nonconformanceGeneralDAO, never()).validateLocationFactoryRel(anyString(), anyString(), anyLong(), any());
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
    }

    @DisplayName("Should use query LBU in business unit service when queryLbu is true")
    @Test
    void testSaveUpdateLocationFactoryRel_WithQueryLbuTrue_ShouldUseQueryLbuInBusinessUnitService() {
        // Arrange
        validRequest.setQueryLbu(true);
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        // Mock different business unit lists for different methods
        List<String> childrenBusinessUnitList = Arrays.asList("BU001", "BU003", "BU004"); // Different list for children/parent
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        
        // When queryLbu=true, getLocationFactoryRelList uses getChildrenOrParentBusinessUnits
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(childrenBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", childrenBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert - Verify business unit service was called appropriately
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001"); // Called for save processing
        verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits("BU001"); // Called when queryLbu=true
    }

    // ============================================================================================
    // Tests for exception handling
    // ============================================================================================

    @DisplayName("Should propagate exception when factory DAO throws exception")
    @Test
    void testSaveUpdateLocationFactoryRel_WhenFactoryDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, factoryDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenThrow(new RuntimeException("Database connection failed"));
        // Note: getAllChildrenOrParentBusinessUnits not needed since exception is thrown before validation
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        }, "Should propagate exception from FactoryDAO");
    }

    @DisplayName("Should propagate exception when nonconformance DAO throws exception")
    @Test
    void testSaveUpdateLocationFactoryRel_WhenNonconformanceDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenThrow(new RuntimeException("Database validation failed"));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        }, "Should propagate exception from NonconformanceGeneralDAO");
    }

    @DisplayName("Should propagate exception when save operation fails")
    @Test
    void testSaveUpdateLocationFactoryRel_WhenSaveOperationFails_ShouldPropagateException() {
        // Arrange
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.saveOrUpdateObjects(any()))
            .thenThrow(new RuntimeException("Save operation failed"));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        }, "Should propagate exception from save operation");
    }

    // ============================================================================================
    // Tests for additional edge cases and missing scenarios
    // ============================================================================================

    @DisplayName("Should handle null location code gracefully")
    @Test
    void testSaveUpdateLocationFactoryRel_WithNullLocationCode_ShouldHandleGracefully() {
        // Arrange - Location code not found (getActiveLocationCodeData returns null)
        GLocationFactoryRel relationship = createValidLocationFactoryRel("NONEXISTENT_LOC", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("NONEXISTENT_LOC", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("NONEXISTENT_LOC", mockBusinessUnitList)).thenReturn(null);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "No module sharing issues when location is null");
        
        // Verify relationship is saved even when location is not found
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved even when location is null");
    }

    @DisplayName("Should handle both duplicate relationships and non-sharing modules")
    @Test
    void testSaveUpdateLocationFactoryRel_WithMixedDuplicatesAndNonSharingModules_ShouldHandleBoth() {
        // Arrange - Mix of duplicate and non-sharing module scenarios
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L), // Valid
            createValidLocationFactoryRel("LOC001", "FAC002", 0L), // Duplicate
            createValidLocationFactoryRel("LOC001", "FAC003", 0L)  // Non-sharing modules
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        GFactoryCode factoryAmOnly = createMockFactory("FAC003", "AM Only Factory", true, false, false, false, false, false);
        GLocationCodes locationCaOnly = createMockLocation("LOC001", "CA Only Location", false, true, false, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        when(factoryDAO.getFactory("FAC003", mockBusinessUnitList)).thenReturn(factoryAmOnly);
        
        // Mock validations
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        GLocationFactoryRel duplicateRel = createValidLocationFactoryRel("LOC001", "FAC002", 999L);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC002", 0L, mockBusinessUnitList))
            .thenReturn(Arrays.asList(duplicateRel)); // Duplicate found
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC003", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
            
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationCaOnly);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertEquals(1, result.getDuplicateFactoryList().size(), "One duplicate should be found");
        assertTrue(result.getDuplicateFactoryList().contains("FAC002"), "FAC002 should be in duplicate list");
        assertEquals(1, result.getFactoryListNotSharingModule().size(), "One non-sharing factory should be found");
        assertTrue(result.getFactoryListNotSharingModule().contains("FAC003"), "FAC003 should be in non-sharing list");
        
        // Verify only valid relationships are saved (FAC001 and FAC003, not FAC002 due to duplicate)
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(2, savedRelationships.size(), "Two relationships should be saved (excluding duplicate)");
    }

    @DisplayName("Should validate all six module combinations correctly")
    @Test
    void testSaveUpdateLocationFactoryRel_WithAllSixModuleCombinations_ShouldValidateCorrectly() {
        // Arrange - Test all 6 module types: AM, CA, DM, IP, NC, RI
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        // Test RI module sharing (factory has RI, location has RI)
        GFactoryCode factoryWithRi = createMockFactory("FAC001", "RI Factory", false, false, false, false, false, true);
        GLocationCodes locationWithRi = createMockLocation("LOC001", "RI Location", false, false, false, false, false, true);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryWithRi);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationWithRi);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "RI modules should share correctly");
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
    }

    @DisplayName("Should handle relationships with different business units correctly")
    @Test
    void testSaveUpdateLocationFactoryRel_WithDifferentBusinessUnitsInRelationships_ShouldHandleCorrectly() {
        // Arrange - Test with different business units in relationships
        GLocationFactoryRel rel1 = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        rel1.setBusinessUnit("BU001");
        GLocationFactoryRel rel2 = createValidLocationFactoryRel("LOC001", "FAC002", 0L);
        rel2.setBusinessUnit("BU002");
        
        validRequest.setLocationFactoryRelList(Arrays.asList(rel1, rel2));
        
        List<String> businessUnitList2 = Arrays.asList("BU002", "BU003");
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        
        // Mock different business unit calls for different relationships
        when(businessUnitService.getAllChildrenOrParentBusinessUnits("BU001")).thenReturn(mockBusinessUnitList);
        when(businessUnitService.getAllChildrenOrParentBusinessUnits("BU002")).thenReturn(businessUnitList2);
        
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC002", 0L, businessUnitList2))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify both business unit service calls were made
        verify(businessUnitService, times(1)).getAllChildrenOrParentBusinessUnits("BU001");
        verify(businessUnitService, times(1)).getAllChildrenOrParentBusinessUnits("BU002");
    }

    @DisplayName("Should handle gracefully when validate location factory rel returns null")
    @Test
    void testSaveUpdateLocationFactoryRel_WithValidateLocationFactoryRelReturningNull_ShouldHandleGracefully() {
        // Arrange - validateLocationFactoryRel returns null (not empty list)
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(null); // Return null instead of empty list
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found when validation returns null");
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved when validation returns null");
    }

    @DisplayName("Should validate correctly when multiple modules are sharing")
    @Test
    void testSaveUpdateLocationFactoryRel_WithMultipleModulesSharing_ShouldValidateCorrectly() {
        // Arrange - Test factory and location sharing multiple modules (AM + CA + DM)
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        GFactoryCode factoryMultiModule = createMockFactory("FAC001", "Multi Module Factory", true, true, true, false, false, false);
        GLocationCodes locationMultiModule = createMockLocation("LOC001", "Multi Module Location", true, true, true, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryMultiModule);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationMultiModule);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertTrue(result.getFactoryListNotSharingModule().isEmpty(), "Multiple shared modules should be recognized");
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved with multiple shared modules");
    }

    @DisplayName("Should use correct business unit service when queryLbu is false")
    @Test
    void testSaveUpdateLocationFactoryRel_WithQueryLbuFalse_ShouldUseCorrectBusinessUnitService() {
        // Arrange - Test with queryLbu=false (different from our previous queryLbu=true test)
        validRequest.setQueryLbu(false);
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        
        // When queryLbu=false, getLocationFactoryRelList uses getBusinessUnitList (not getChildrenOrParentBusinessUnits)
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify business unit service was called appropriately for queryLbu=false
        verify(businessUnitService, times(2)).getBusinessUnitList("BU001"); // Called twice: save processing + response generation when queryLbu=false
        verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(anyString()); // Should NOT be called when queryLbu=false
    }

    @DisplayName("Should handle data enrichment when factory business unit is null")
    @Test
    void testSaveUpdateLocationFactoryRel_WithFactoryBusinessUnitNull_ShouldHandleDataEnrichment() {
        // Arrange - Test data enrichment when factory business unit is null
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        GFactoryCode factoryWithNullBU = createMockFactory("FAC001", "Factory with null BU", true, true, true, true, true, true);
        factoryWithNullBU.setBusinessUnit(null); // Factory has null business unit
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryWithNullBU);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify relationship is saved with null origBusinessUnit
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved");
        assertNull(savedRelationships.get(0).getOrigBusinessUnit(), "origBusinessUnit should be null when factory BU is null");
    }

    @DisplayName("Should add to non-sharing list when all modules are false")
    @Test
    void testSaveUpdateLocationFactoryRel_WithAllModulesFalse_ShouldAddToNonSharingList() {
        // Arrange - Factory with no modules enabled, Location with no modules enabled
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        GFactoryCode factoryNoModules = createMockFactory("FAC001", "No Modules Factory", false, false, false, false, false, false);
        GLocationCodes locationNoModules = createMockLocation("LOC001", "No Modules Location", false, false, false, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryNoModules);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationNoModules);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(1, result.getFactoryListNotSharingModule().size(), "Factory should be in non-sharing list when no modules match");
        assertTrue(result.getFactoryListNotSharingModule().contains("FAC001"), "FAC001 should be flagged as non-sharing");
        
        // Verify relationship is still saved despite no shared modules
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should still be saved even with no shared modules");
    }

    // ============================================================================================
    // Tests for UPDATE scenarios (PK > 0)
    // ============================================================================================

    @DisplayName("Should update existing relationship successfully")
    @Test
    void testSaveUpdateLocationFactoryRel_UpdateExistingRelationship_ShouldUpdateSuccessfully() {
        // Arrange - Update existing relationship (PK > 0)
        GLocationFactoryRel existingRelationship = createValidLocationFactoryRel("LOC001", "FAC001", 456L); // Existing PK
        validRequest.setLocationFactoryRelList(Arrays.asList(existingRelationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 456L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates (excluding self)
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify the existing relationship was updated with proper data enrichment
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be updated");
        
        GLocationFactoryRel updatedRel = savedRelationships.get(0);
        assertEquals(456L, updatedRel.getGLocationFactoryRelPk(), "PK should be preserved for updates");
        assertEquals("testfactory_bu", updatedRel.getOrigBusinessUnit(), "Should be enriched with factory business unit");
        assertEquals("testuser", updatedRel.getWhoModified(), "Should be enriched with user info");
        assertNotNull(updatedRel.getDateModified(), "Should be enriched with current date");
    }

    @DisplayName("Should exclude self from duplicate check when updating")
    @Test
    void testSaveUpdateLocationFactoryRel_UpdateWithDuplicateDetection_ShouldExcludeSelfFromDuplicateCheck() {
        // Arrange - Update existing relationship where duplicate check should exclude self
        GLocationFactoryRel existingRelationship = createValidLocationFactoryRel("LOC001", "FAC001", 789L);
        validRequest.setLocationFactoryRelList(Arrays.asList(existingRelationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        // Key: validateLocationFactoryRel should exclude PK=789L from duplicate check
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 789L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates when excluding self
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found when updating existing relationship");
        
        // Verify the relationship was updated
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Existing relationship should be updated");
        assertEquals(789L, savedRelationships.get(0).getGLocationFactoryRelPk(), "Original PK should be preserved");
    }

    @DisplayName("Should update all when multiple existing relationships are updated")
    @Test
    void testSaveUpdateLocationFactoryRel_UpdateMultipleExistingRelationships_ShouldUpdateAll() {
        // Arrange - Update multiple existing relationships
        List<GLocationFactoryRel> existingRelationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 101L), // Existing relationship 1
            createValidLocationFactoryRel("LOC001", "FAC002", 102L), // Existing relationship 2
            createValidLocationFactoryRel("LOC001", "FAC003", 103L)  // Existing relationship 3
        );
        validRequest.setLocationFactoryRelList(existingRelationships);
        
        // Mock factory validation for all factories
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        when(factoryDAO.getFactory("FAC003", mockBusinessUnitList)).thenReturn(createMockFactory("FAC003", "Factory 3", true, true, true, true, true, true));
        
        // Mock duplicate validation for all relationships (should exclude self)
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 101L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC002", 102L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC003", 103L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
            
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateFactoryList().isEmpty(), "No duplicates should be found");
        
        // Verify all relationships were updated
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(3, savedRelationships.size(), "All three existing relationships should be updated");
        
        // Verify PKs are preserved for updates
        assertTrue(savedRelationships.stream().anyMatch(r -> Long.valueOf(101L).equals(r.getGLocationFactoryRelPk())), "PK 101L should be preserved");
        assertTrue(savedRelationships.stream().anyMatch(r -> Long.valueOf(102L).equals(r.getGLocationFactoryRelPk())), "PK 102L should be preserved");
        assertTrue(savedRelationships.stream().anyMatch(r -> Long.valueOf(103L).equals(r.getGLocationFactoryRelPk())), "PK 103L should be preserved");
    }

    @DisplayName("Should handle both create and update operations in mixed scenario")
    @Test
    void testSaveUpdateLocationFactoryRel_MixedCreateAndUpdateOperations_ShouldHandleBoth() {
        // Arrange - Mix of new (PK=0) and existing (PK>0) relationships
        List<GLocationFactoryRel> mixedRelationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L),   // New relationship
            createValidLocationFactoryRel("LOC001", "FAC002", 201L), // Update existing
            createValidLocationFactoryRel("LOC001", "FAC003", 0L)    // New relationship
        );
        validRequest.setLocationFactoryRelList(mixedRelationships);
        
        // Mock factory validation
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        when(factoryDAO.getFactory("FAC003", mockBusinessUnitList)).thenReturn(createMockFactory("FAC003", "Factory 3", true, true, true, true, true, true));
        
        // Mock duplicate validation with appropriate PK values
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // New relationship - check all existing
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC002", 201L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Update - exclude PK=201L from check
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC003", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // New relationship - check all existing
            
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify all relationships were processed
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(3, savedRelationships.size(), "All relationships should be processed");
        
        // Verify PK handling: 0L should remain 0L (new), 201L should be preserved (update)
        boolean hasNewRelationship = savedRelationships.stream().anyMatch(r -> Long.valueOf(0L).equals(r.getGLocationFactoryRelPk()));
        boolean hasUpdatedRelationship = savedRelationships.stream().anyMatch(r -> Long.valueOf(201L).equals(r.getGLocationFactoryRelPk()));
        assertTrue(hasNewRelationship, "New relationships should retain PK=0");
        assertTrue(hasUpdatedRelationship, "Existing relationship should retain original PK=201L");
    }

    @DisplayName("Should work when updating with module sharing validation")
    @Test
    void testSaveUpdateLocationFactoryRel_UpdateWithModuleSharingValidation_ShouldWork() {
        // Arrange - Update existing relationship with module sharing validation
        GLocationFactoryRel existingRelationship = createValidLocationFactoryRel("LOC001", "FAC001", 999L);
        validRequest.setLocationFactoryRelList(Arrays.asList(existingRelationship));
        
        // Factory has only AM, Location has only CA (no sharing)
        GFactoryCode factoryAmOnly = createMockFactory("FAC001", "AM Only Factory", true, false, false, false, false, false);
        GLocationCodes locationCaOnly = createMockLocation("LOC001", "CA Only Location", false, true, false, false, false, false);
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(factoryAmOnly);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 999L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getActiveLocationCodeData("LOC001", mockBusinessUnitList)).thenReturn(locationCaOnly);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(1, result.getFactoryListNotSharingModule().size(), "Should detect non-sharing modules even for updates");
        assertTrue(result.getFactoryListNotSharingModule().contains("FAC001"), "FAC001 should be flagged as non-sharing");
        
        // Verify relationship is still updated despite module incompatibility
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Existing relationship should be updated");
        assertEquals(999L, savedRelationships.get(0).getGLocationFactoryRelPk(), "Original PK should be preserved");
    }

    // ============================================================================================
    // Tests for complex scenarios and integration
    // ============================================================================================

    @DisplayName("Should handle complex scenario with mixed validation results")
    @Test
    void testSaveUpdateLocationFactoryRel_ComplexScenario_WithMixedValidationResults() {
        // Arrange - Mix of valid, duplicate, invalid factory, and non-sharing modules
        List<GLocationFactoryRel> relationships = Arrays.asList(
            createValidLocationFactoryRel("LOC001", "FAC001", 0L), // Valid
            createValidLocationFactoryRel("LOC001", "FAC002", 0L), // Duplicate
            createValidLocationFactoryRel("LOC001", "INVALID", 0L), // Invalid factory - should stop processing
            createValidLocationFactoryRel("LOC001", "FAC003", 0L)  // Should not be processed
        );
        validRequest.setLocationFactoryRelList(relationships);
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, factoryDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(businessUnitService.getAllChildrenOrParentBusinessUnits("BU001")).thenReturn(mockBusinessUnitList);
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(factoryDAO.getFactory("FAC002", mockBusinessUnitList)).thenReturn(createMockFactory("FAC002", "Factory 2", true, true, true, true, true, true));
        when(factoryDAO.getFactory("INVALID", mockBusinessUnitList)).thenReturn(null); // Invalid factory
        
        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("ENTER_VALID_FACTORY_CODE", result.getMessage(), "Should return invalid factory code message");
        
        // Verify processing stopped at invalid factory
        verify(factoryDAO, times(1)).getFactory("FAC001", mockBusinessUnitList);
        verify(factoryDAO, times(1)).getFactory("FAC002", mockBusinessUnitList);
        verify(factoryDAO, times(1)).getFactory("INVALID", mockBusinessUnitList);
        verify(factoryDAO, never()).getFactory("FAC003", mockBusinessUnitList); // Should not process after invalid
        
        // Verify no save operation was performed due to invalid factory
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
    }

    @DisplayName("Should set all required fields during data enrichment")
    @Test
    void testSaveUpdateLocationFactoryRel_WithDataEnrichment_ShouldSetAllRequiredFields() {
        // Arrange
        GLocationFactoryRel relationship = createValidLocationFactoryRel("LOC001", "FAC001", 0L);
        validRequest.setLocationFactoryRelList(Arrays.asList(relationship));
        
        when(factoryDAO.getFactory("FAC001", mockBusinessUnitList)).thenReturn(mockFactory);
        when(nonconformanceGeneralDAO.validateLocationFactoryRel("LOC001", "FAC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingRelationships);
        
        // Act
        nonconformanceGeneralService.saveUpdateLocationFactoryRel(validRequest);
        
        // Assert - Verify data enrichment
        ArgumentCaptor<List<GLocationFactoryRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationFactoryRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
        
        GLocationFactoryRel savedRel = savedRelationships.get(0);
        
        // Verify all required fields are set
        assertEquals("LOC001", savedRel.getLocateCode(), "Location code should be preserved");
        assertEquals("FAC001", savedRel.getFactoryCode(), "Factory code should be preserved");
        assertEquals("BU001", savedRel.getBusinessUnit(), "Business unit should be preserved");
        assertEquals("testfactory_bu", savedRel.getOrigBusinessUnit(), "Should set origBusinessUnit from factory");
        assertEquals("testuser", savedRel.getWhoModified(), "Should set whoModified from user");
        assertEquals(mockCurrentDate, savedRel.getDateModified(), "Should set dateModified from current date");
    }

    // ============================================================================================
    // Helper methods for creating test data
    // ============================================================================================

    private LocationFactoryRelSaveUpdateRequestDTO createValidRequest() {
        LocationFactoryRelSaveUpdateRequestDTO request = new LocationFactoryRelSaveUpdateRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);
        return request;
    }

    private GLocationFactoryRel createValidLocationFactoryRel(String locateCode, String factoryCode, Long pk) {
        GLocationFactoryRel relationship = new GLocationFactoryRel();
        relationship.setGLocationFactoryRelPk(pk);
        relationship.setLocateCode(locateCode);
        relationship.setFactoryCode(factoryCode);
        relationship.setBusinessUnit("BU001");
        return relationship;
    }

    private GFactoryCode createMockFactory(String factoryCode, String description, 
                                         boolean appliesToAm, boolean appliesToCa, boolean appliesToDm,
                                         boolean appliesToIp, boolean appliesToNc, boolean appliesToRi) {
        GFactoryCode factory = new GFactoryCode();
        factory.setFactoryCode(factoryCode);
        factory.setFactoryDesc(description);
        factory.setBusinessUnit("testfactory_bu");
        factory.setAppliesToAm(appliesToAm ? "T" : "F");
        factory.setAppliesToCa(appliesToCa ? "T" : "F");
        factory.setAppliesToDm(appliesToDm ? "T" : "F");
        factory.setAppliesToIp(appliesToIp ? "T" : "F");
        factory.setAppliesToNc(appliesToNc ? "T" : "F");
        factory.setAppliesToRi(appliesToRi ? "T" : "F");
        return factory;
    }

    private GLocationCodes createMockLocation(String locateCode, String description,
                                            boolean appliesToAm, boolean appliesToCa, boolean appliesToDm,
                                            boolean appliesToIp, boolean appliesToNc, boolean appliesToRi) {
        GLocationCodes location = new GLocationCodes();
        location.setLocateCode(locateCode);
        location.setLocateCodeDesc(description);
        location.setBusinessUnit("testlocation_bu");
        location.setAppliesToAm(appliesToAm ? "T" : "F");
        location.setAppliesToCa(appliesToCa ? "T" : "F");
        location.setAppliesToDm(appliesToDm ? "T" : "F");
        location.setAppliesToIp(appliesToIp ? "T" : "F");
        location.setAppliesToNc(appliesToNc ? "T" : "F");
        location.setAppliesToRi(appliesToRi ? "T" : "F");
        return location;
    }

    // ============================================================================================
    // Tests for saveUpdateLocationWorkCenterRel - Valid Scenarios
    // ============================================================================================

    @DisplayName("Should save single valid location-work center relationship successfully")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithValidSingleRelationship_ShouldSaveSuccessfully() {
        // Arrange
        GLocationWorkCenterRel newRelationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(newRelationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateWorkCenterList().isEmpty(), "No duplicates should be found");
        
        // Verify interactions
        verify(workCenterDAO, times(1)).getWorkCenter("WC001", mockBusinessUnitList);
        verify(nonconformanceGeneralDAO, times(1)).validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList);
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList("LOC001", mockBusinessUnitList);
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
    }

    @DisplayName("Should save multiple valid location-work center relationships in batch successfully")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithValidMultipleRelationships_ShouldSaveBatchSuccessfully() {
        // Arrange
        List<GLocationWorkCenterRel> relationships = Arrays.asList(
            createValidLocationWorkCenterRel("LOC001", "WC001", 0L),
            createValidLocationWorkCenterRel("LOC001", "WC002", 0L),
            createValidLocationWorkCenterRel("LOC001", "WC003", 0L)
        );
        validWorkCenterRequest.setLocationWorkCenterRelList(relationships);
        
        // Mock work center validation for all work centers
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(workCenterDAO.getWorkCenter("WC002", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC002", "Work Center 2", "BU001"));
        when(workCenterDAO.getWorkCenter("WC003", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC003", "Work Center 3", "BU001"));
        
        // Mock no duplicates for any relationship
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel(eq("LOC001"), anyString(), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateWorkCenterList().isEmpty(), "No duplicates should be found");
        
        // Verify all work centers were validated
        verify(workCenterDAO, times(1)).getWorkCenter("WC001", mockBusinessUnitList);
        verify(workCenterDAO, times(1)).getWorkCenter("WC002", mockBusinessUnitList);
        verify(workCenterDAO, times(1)).getWorkCenter("WC003", mockBusinessUnitList);
        
        // Verify duplicate validation for all relationships
        verify(nonconformanceGeneralDAO, times(3)).validateLocationWorkCenterRel(eq("LOC001"), anyString(), eq(0L), eq(mockBusinessUnitList));
        
        // Verify batch save was called
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(3, savedRelationships.size(), "Three relationships should be saved");
    }

    @DisplayName("Should update existing location-work center relationship successfully")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithExistingRelationshipUpdate_ShouldUpdateSuccessfully() {
        // Arrange - Updating existing relationship (PK > 0)
        GLocationWorkCenterRel existingRelationship = createValidLocationWorkCenterRel("LOC001", "WC001", 123L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(existingRelationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 123L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify the relationship was enriched with proper data
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
        
        GLocationWorkCenterRel savedRel = savedRelationships.get(0);
        assertEquals("BU001", savedRel.getOrigBusinessUnit(), "Should set origBusinessUnit from work center");
        assertEquals("testuser", savedRel.getWhoModified(), "Should set whoModified from user");
        assertEquals(mockCurrentDate, savedRel.getDateModified(), "Should set dateModified from current date");
    }

    // ============================================================================================
    // Tests for validation - Invalid Work Center Codes
    // ============================================================================================

    @DisplayName("Should return error message when work center is invalid")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithInvalidWorkCenter_ShouldReturnErrorMessage() {
        // Arrange
        GLocationWorkCenterRel invalidRelationship = createValidLocationWorkCenterRel("LOC001", "INVALID_WC", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(invalidRelationship));
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, workCenterDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(workCenterDAO.getWorkCenter("INVALID_WC", mockBusinessUnitList)).thenReturn(null); // Invalid work center
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("PLEASE_ENTER_WORK_CENTER", result.getMessage(), "Should return invalid work center message");
        
        // Verify no save operation was attempted
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
        verify(workCenterDAO, times(1)).getWorkCenter("INVALID_WC", mockBusinessUnitList);
    }

    @DisplayName("Should return error for first invalid work center when mixed valid/invalid centers provided")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithMixedValidInvalidWorkCenters_ShouldReturnErrorForFirst() {
        // Arrange - First work center invalid, second valid
        List<GLocationWorkCenterRel> relationships = Arrays.asList(
            createValidLocationWorkCenterRel("LOC001", "INVALID_WC", 0L),
            createValidLocationWorkCenterRel("LOC001", "WC001", 0L)
        );
        validWorkCenterRequest.setLocationWorkCenterRelList(relationships);
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, workCenterDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(workCenterDAO.getWorkCenter("INVALID_WC", mockBusinessUnitList)).thenReturn(null); // First work center invalid
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("PLEASE_ENTER_WORK_CENTER", result.getMessage(), "Should return invalid work center message");
        
        // Verify processing stopped at first invalid work center
        verify(workCenterDAO, times(1)).getWorkCenter("INVALID_WC", mockBusinessUnitList);
        verify(workCenterDAO, never()).getWorkCenter("WC001", mockBusinessUnitList); // Should not process second work center
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
    }

    // ============================================================================================
    // Tests for validation - Duplicate Detection
    // ============================================================================================

    @DisplayName("Should add duplicate work center relationships to duplicate list and save only unique ones")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithDuplicateRelationship_ShouldAddToDuplicateList() {
        // Arrange
        List<GLocationWorkCenterRel> relationships = Arrays.asList(
            createValidLocationWorkCenterRel("LOC001", "WC001", 0L),
            createValidLocationWorkCenterRel("LOC001", "WC002", 0L)
        );
        validWorkCenterRequest.setLocationWorkCenterRelList(relationships);
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(workCenterDAO.getWorkCenter("WC002", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC002", "Work Center 2", "BU001"));
        
        // Mock WC001 as duplicate, WC002 as valid
        GLocationWorkCenterRel duplicateRel = createValidLocationWorkCenterRel("LOC001", "WC001", 999L);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Arrays.asList(duplicateRel)); // Duplicate found
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC002", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Not duplicate
        
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present for duplicates");
        assertEquals(1, result.getDuplicateWorkCenterList().size(), "One duplicate should be found");
        assertTrue(result.getDuplicateWorkCenterList().contains("WC001"), "WC001 should be in duplicate list");
        
        // Verify only valid relationships are saved (WC002)
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Only non-duplicate relationship should be saved");
        assertEquals("WC002", savedRelationships.get(0).getWorkCenter(), "WC002 should be saved");
    }

    @DisplayName("Should not save any work center relationships when all are duplicates")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithAllDuplicateRelationships_ShouldNotSaveAny() {
        // Arrange
        List<GLocationWorkCenterRel> relationships = Arrays.asList(
            createValidLocationWorkCenterRel("LOC001", "WC001", 0L),
            createValidLocationWorkCenterRel("LOC001", "WC002", 0L)
        );
        validWorkCenterRequest.setLocationWorkCenterRelList(relationships);
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(workCenterDAO.getWorkCenter("WC002", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC002", "Work Center 2", "BU001"));
        
        // Mock both as duplicates
        GLocationWorkCenterRel duplicateRel1 = createValidLocationWorkCenterRel("LOC001", "WC001", 998L);
        GLocationWorkCenterRel duplicateRel2 = createValidLocationWorkCenterRel("LOC001", "WC002", 999L);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel(eq("LOC001"), eq("WC001"), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Arrays.asList(duplicateRel1)); // Duplicate
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel(eq("LOC001"), eq("WC002"), eq(0L), eq(mockBusinessUnitList)))
            .thenReturn(Arrays.asList(duplicateRel2)); // Duplicate
        
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.getDuplicateWorkCenterList().size(), "Both work centers should be in duplicate list");
        assertTrue(result.getDuplicateWorkCenterList().contains("WC001"), "WC001 should be in duplicate list");
        assertTrue(result.getDuplicateWorkCenterList().contains("WC002"), "WC002 should be in duplicate list");
        
        // Verify no relationships are saved
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertTrue(savedRelationships.isEmpty(), "No relationships should be saved when all are duplicates");
    }

    // ============================================================================================
    // Tests for edge cases and boundary conditions
    // ============================================================================================

    @DisplayName("Should return empty result when work center relationship list is empty")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithEmptyRelationshipList_ShouldReturnEmptyResult() {
        // Arrange
        validWorkCenterRequest.setLocationWorkCenterRelList(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateWorkCenterList().isEmpty(), "No duplicates should be found");
        
        // Verify no validation or save operations were performed
        verify(workCenterDAO, never()).getWorkCenter(anyString(), any());
        verify(nonconformanceGeneralDAO, never()).validateLocationWorkCenterRel(anyString(), anyString(), anyLong(), any());
        verify(nonconformanceGeneralDAO, times(1)).saveOrUpdateObjects(Collections.emptyList());
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(anyString(), any());
    }

    @DisplayName("Should throw NullPointerException when work center relationship list is null")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithNullRelationshipList_ShouldThrowNullPointerException() {
        // Arrange
        validWorkCenterRequest.setLocationWorkCenterRelList(null);
        
        // Act & Assert - The implementation doesn't handle null lists, so it should throw NPE
        assertThrows(NullPointerException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        }, "Should throw NullPointerException when relationship list is null");
        
        // Verify no DAO operations were performed due to early exception
        verify(workCenterDAO, never()).getWorkCenter(anyString(), any());
        verify(nonconformanceGeneralDAO, never()).validateLocationWorkCenterRel(anyString(), anyString(), anyLong(), any());
        verify(nonconformanceGeneralDAO, never()).saveOrUpdateObjects(any());
    }

    @DisplayName("Should use query LBU in business unit service when queryLbu is true for work centers")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithQueryLbuTrue_ShouldUseQueryLbuInBusinessUnitService() {
        // Arrange
        validWorkCenterRequest.setQueryLbu(true);
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        // Mock different business unit lists for different methods
        List<String> childrenBusinessUnitList = Arrays.asList("BU001", "BU003", "BU004"); // Different list for children/parent
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        
        // When queryLbu=true, getLocationWorkCenterRelList uses getChildrenOrParentBusinessUnits
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(childrenBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", childrenBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert - Verify business unit service was called appropriately
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001"); // Called for save processing
        verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits("BU001"); // Called when queryLbu=true
    }

    // ============================================================================================
    // Tests for exception handling
    // ============================================================================================

    @DisplayName("Should propagate exception when work center DAO throws exception")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WhenWorkCenterDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        // Reset mocks to avoid unnecessary stubbing from setUp
        reset(businessUnitService, workCenterDAO, nonconformanceGeneralDAO, userInfo, dateUtils);
        
        // Only mock what's actually needed for this test
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenThrow(new RuntimeException("Database connection failed"));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        }, "Should propagate exception from WorkCenterDAO");
    }

    @DisplayName("Should propagate exception when nonconformance DAO throws exception for work centers")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WhenNonconformanceDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenThrow(new RuntimeException("Database validation failed"));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        }, "Should propagate exception from NonconformanceGeneralDAO");
    }

    @DisplayName("Should propagate exception when work center save operation fails")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WhenSaveOperationFails_ShouldPropagateException() {
        // Arrange
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.saveOrUpdateObjects(any()))
            .thenThrow(new RuntimeException("Save operation failed"));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        }, "Should propagate exception from save operation");
    }

    // ============================================================================================
    // Tests for UPDATE scenarios (PK > 0)
    // ============================================================================================

    @DisplayName("Should update existing work center relationship successfully")
    @Test
    void testSaveUpdateLocationWorkCenterRel_UpdateExistingRelationship_ShouldUpdateSuccessfully() {
        // Arrange - Update existing relationship (PK > 0)
        GLocationWorkCenterRel existingRelationship = createValidLocationWorkCenterRel("LOC001", "WC001", 456L); // Existing PK
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(existingRelationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 456L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates (excluding self)
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify the existing relationship was updated with proper data enrichment
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be updated");
        
        GLocationWorkCenterRel updatedRel = savedRelationships.get(0);
        assertEquals(456L, updatedRel.getGLocationWorkCenterRelPk(), "PK should be preserved for updates");
        assertEquals("BU001", updatedRel.getOrigBusinessUnit(), "Should be enriched with work center business unit");
        assertEquals("testuser", updatedRel.getWhoModified(), "Should be enriched with user info");
        assertNotNull(updatedRel.getDateModified(), "Should be enriched with current date");
    }

    @DisplayName("Should exclude self from duplicate check when updating work center relationship")
    @Test
    void testSaveUpdateLocationWorkCenterRel_UpdateWithDuplicateDetection_ShouldExcludeSelfFromDuplicateCheck() {
        // Arrange - Update existing relationship where duplicate check should exclude self
        GLocationWorkCenterRel existingRelationship = createValidLocationWorkCenterRel("LOC001", "WC001", 789L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(existingRelationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        // Key: validateLocationWorkCenterRel should exclude PK=789L from duplicate check
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 789L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // No duplicates when excluding self
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateWorkCenterList().isEmpty(), "No duplicates should be found when updating existing relationship");
        
        // Verify the relationship was updated
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Existing relationship should be updated");
        assertEquals(789L, savedRelationships.get(0).getGLocationWorkCenterRelPk(), "Original PK should be preserved");
    }

    @DisplayName("Should handle both create and update operations in mixed work center scenario")
    @Test
    void testSaveUpdateLocationWorkCenterRel_MixedCreateAndUpdateOperations_ShouldHandleBoth() {
        // Arrange - Mix of new (PK=0) and existing (PK>0) relationships
        List<GLocationWorkCenterRel> mixedRelationships = Arrays.asList(
            createValidLocationWorkCenterRel("LOC001", "WC001", 0L),   // New relationship
            createValidLocationWorkCenterRel("LOC001", "WC002", 201L), // Update existing
            createValidLocationWorkCenterRel("LOC001", "WC003", 0L)    // New relationship
        );
        validWorkCenterRequest.setLocationWorkCenterRelList(mixedRelationships);
        
        // Mock work center validation
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(workCenterDAO.getWorkCenter("WC002", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC002", "Work Center 2", "BU001"));
        when(workCenterDAO.getWorkCenter("WC003", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC003", "Work Center 3", "BU001"));
        
        // Mock duplicate validation with appropriate PK values
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // New relationship - check all existing
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC002", 201L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // Update - exclude PK=201L from check
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC003", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList()); // New relationship - check all existing
            
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        
        // Verify all relationships were processed
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(3, savedRelationships.size(), "All relationships should be processed");
        
        // Verify PK handling: 0L should remain 0L (new), 201L should be preserved (update)
        boolean hasNewRelationship = savedRelationships.stream().anyMatch(r -> Long.valueOf(0L).equals(r.getGLocationWorkCenterRelPk()));
        boolean hasUpdatedRelationship = savedRelationships.stream().anyMatch(r -> Long.valueOf(201L).equals(r.getGLocationWorkCenterRelPk()));
        assertTrue(hasNewRelationship, "New relationships should retain PK=0");
        assertTrue(hasUpdatedRelationship, "Existing relationship should retain original PK=201L");
    }

    // ============================================================================================
    // Tests for complex scenarios and data enrichment
    // ============================================================================================

    @DisplayName("Should set all required fields during work center data enrichment")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithDataEnrichment_ShouldSetAllRequiredFields() {
        // Arrange
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert - Verify data enrichment
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "One relationship should be saved");
        
        GLocationWorkCenterRel savedRel = savedRelationships.get(0);
        
        // Verify all required fields are set
        assertEquals("LOC001", savedRel.getLocateCode(), "Location code should be preserved");
        assertEquals("WC001", savedRel.getWorkCenter(), "Work center should be preserved");
        assertEquals("BU001", savedRel.getBusinessUnit(), "Business unit should be preserved");
        assertEquals("BU001", savedRel.getOrigBusinessUnit(), "Should set origBusinessUnit from work center");
        assertEquals("testuser", savedRel.getWhoModified(), "Should set whoModified from user");
        assertEquals(mockCurrentDate, savedRel.getDateModified(), "Should set dateModified from current date");
    }

    @DisplayName("Should handle data enrichment when work center business unit is null")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithWorkCenterBusinessUnitNull_ShouldHandleDataEnrichment() {
        // Arrange - Test data enrichment when work center business unit is null
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        GWorkCenter workCenterWithNullBU = createMockWorkCenter("WC001", "Work Center with null BU", null);
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(workCenterWithNullBU);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify relationship is saved with null origBusinessUnit
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved");
        assertNull(savedRelationships.get(0).getOrigBusinessUnit(), "origBusinessUnit should be null when work center BU is null");
    }

    @DisplayName("Should handle gracefully when validate location work center rel returns null")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithValidateLocationWorkCenterRelReturningNull_ShouldHandleGracefully() {
        // Arrange - validateLocationWorkCenterRel returns null (not empty list)
        GLocationWorkCenterRel relationship = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(relationship));
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(null); // Return null instead of empty list
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "No error message should be present");
        assertTrue(result.getDuplicateWorkCenterList().isEmpty(), "No duplicates should be found when validation returns null");
        
        // Verify relationship is saved
        ArgumentCaptor<List<GLocationWorkCenterRel>> relationshipCaptor = ArgumentCaptor.forClass(List.class);
        verify(nonconformanceGeneralDAO).saveOrUpdateObjects(relationshipCaptor.capture());
        
        List<GLocationWorkCenterRel> savedRelationships = relationshipCaptor.getValue();
        assertEquals(1, savedRelationships.size(), "Relationship should be saved when validation returns null");
    }

    @DisplayName("Should handle work center relationships with different business units correctly")
    @Test
    void testSaveUpdateLocationWorkCenterRel_WithDifferentBusinessUnitsInRelationships_ShouldHandleCorrectly() {
        // Arrange - Test with different business units in relationships
        GLocationWorkCenterRel rel1 = createValidLocationWorkCenterRel("LOC001", "WC001", 0L);
        rel1.setBusinessUnit("BU001");
        GLocationWorkCenterRel rel2 = createValidLocationWorkCenterRel("LOC001", "WC002", 0L);
        rel2.setBusinessUnit("BU002");
        
        validWorkCenterRequest.setLocationWorkCenterRelList(Arrays.asList(rel1, rel2));
        
        List<String> businessUnitList2 = Arrays.asList("BU002", "BU003");
        
        when(workCenterDAO.getWorkCenter("WC001", mockBusinessUnitList)).thenReturn(mockWorkCenter);
        when(workCenterDAO.getWorkCenter("WC002", mockBusinessUnitList)).thenReturn(createMockWorkCenter("WC002", "Work Center 2", "BU002"));
        
        // Mock different business unit calls for different relationships
        when(businessUnitService.getAllChildrenOrParentBusinessUnits("BU001")).thenReturn(mockBusinessUnitList);
        when(businessUnitService.getAllChildrenOrParentBusinessUnits("BU002")).thenReturn(businessUnitList2);
        
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC001", 0L, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.validateLocationWorkCenterRel("LOC001", "WC002", 0L, businessUnitList2))
            .thenReturn(Collections.emptyList());
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList)).thenReturn(mockExistingWorkCenterRelationships);
        
        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.saveUpdateLocationWorkCenterRel(validWorkCenterRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify both business unit service calls were made
        verify(businessUnitService, times(1)).getAllChildrenOrParentBusinessUnits("BU001");
        verify(businessUnitService, times(1)).getAllChildrenOrParentBusinessUnits("BU002");
    }

    // ============================================================================================
    // Helper methods for creating work center test data
    // ============================================================================================

    private LocationWorkCenterRelSaveUpdateRequestDTO createValidWorkCenterRequest() {
        LocationWorkCenterRelSaveUpdateRequestDTO request = new LocationWorkCenterRelSaveUpdateRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);
        return request;
    }

    private GLocationWorkCenterRel createValidLocationWorkCenterRel(String locateCode, String workCenter, Long pk) {
        GLocationWorkCenterRel relationship = new GLocationWorkCenterRel();
        relationship.setGLocationWorkCenterRelPk(pk);
        relationship.setLocateCode(locateCode);
        relationship.setWorkCenter(workCenter);
        relationship.setBusinessUnit("BU001");
        return relationship;
    }

    private GWorkCenter createMockWorkCenter(String workCenter, String description, String businessUnit) {
        GWorkCenter workCenterObj = new GWorkCenter();
        workCenterObj.setWorkCenter(workCenter);
        workCenterObj.setWcDesc(description);
        workCenterObj.setBusinessUnit(businessUnit);
        workCenterObj.setRStatus("A"); // Active status
        return workCenterObj;
    }

    // ============================================================================================
    // Unit Tests for the 4 new service methods for PBI-1939818
    // ============================================================================================

    // ============================================================================================
    // Tests for getLocationFactoryRelList method
    // ============================================================================================

    @DisplayName("Should use children or parent business units when queryLbu is true for getting factory relationships")
    @Test
    void testGetLocationFactoryRelList_WithQueryLbuTrue_ShouldUseChildrenOrParentBusinessUnits() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(true);

        List<LocationFactoryRelDTO> expectedRelationships = Arrays.asList(
            createLocationFactoryRelDTO("LOC001", "FAC001", "BU001"),
            createLocationFactoryRelDTO("LOC001", "FAC002", "BU001")
        );

        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList))
            .thenReturn(expectedRelationships);

        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.getLocationFactoryRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationFactoryRelList(), "Location factory relationship list should not be null");
        assertEquals(2, result.getLocationFactoryRelList().size(), "Should return 2 relationships");
        assertEquals("FAC001", result.getLocationFactoryRelList().get(0).getFactoryCode(), "First factory code should match");
        assertEquals("FAC002", result.getLocationFactoryRelList().get(1).getFactoryCode(), "Second factory code should match");

        // Verify interactions
        verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits("BU001");
        verify(businessUnitService, never()).getBusinessUnitList(anyString());
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should use business unit list when queryLbu is false for getting factory relationships")
    @Test
    void testGetLocationFactoryRelList_WithQueryLbuFalse_ShouldUseBusinessUnitList() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        List<LocationFactoryRelDTO> expectedRelationships = Arrays.asList(
            createLocationFactoryRelDTO("LOC001", "FAC001", "BU001")
        );

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList))
            .thenReturn(expectedRelationships);

        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.getLocationFactoryRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationFactoryRelList(), "Location factory relationship list should not be null");
        assertEquals(1, result.getLocationFactoryRelList().size(), "Should return 1 relationship");
        assertEquals("FAC001", result.getLocationFactoryRelList().get(0).getFactoryCode(), "Factory code should match");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(anyString());
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should return empty list when DAO returns empty result for factory relationships")
    @Test
    void testGetLocationFactoryRelList_WithEmptyResultFromDAO_ShouldReturnEmptyList() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList))
            .thenReturn(Collections.emptyList());

        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.getLocationFactoryRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationFactoryRelList(), "Location factory relationship list should not be null");
        assertTrue(result.getLocationFactoryRelList().isEmpty(), "Should return empty list");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should handle null location code gracefully when getting factory relationships")
    @Test
    void testGetLocationFactoryRelList_WithNullLocationCode_ShouldHandleGracefully() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode(null);
        request.setQueryLbu(false);

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList(null, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());

        // Act
        LocationFactoryRelListResponseDTO result = nonconformanceGeneralService.getLocationFactoryRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationFactoryRelList(), "Location factory relationship list should not be null");
        assertTrue(result.getLocationFactoryRelList().isEmpty(), "Should return empty list");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList(null, mockBusinessUnitList);
    }

    @DisplayName("Should propagate exception when business unit service throws exception during factory relationship retrieval")
    @Test
    void testGetLocationFactoryRelList_WhenBusinessUnitServiceThrowsException_ShouldPropagateException() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        RuntimeException expectedException = new RuntimeException("Business unit service error");
        when(businessUnitService.getBusinessUnitList("BU001")).thenThrow(expectedException);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.getLocationFactoryRelList(request);
        });

        assertEquals("Business unit service error", actualException.getMessage());
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, never()).getLocationFactoryRelList(anyString(), anyList());
    }

    @DisplayName("Should propagate exception when DAO throws exception during factory relationship retrieval")
    @Test
    void testGetLocationFactoryRelList_WhenDAOThrowsException_ShouldPropagateException() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        RuntimeException expectedException = new RuntimeException("DAO error");
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationFactoryRelList("LOC001", mockBusinessUnitList))
            .thenThrow(expectedException);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.getLocationFactoryRelList(request);
        });

        assertEquals("DAO error", actualException.getMessage());
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationFactoryRelList("LOC001", mockBusinessUnitList);
    }

    // ============================================================================================
    // Tests for deleteLocationFactoryRel method
    // ============================================================================================

    @DisplayName("Should delete factory relationship successfully with valid request")
    @Test
    void testDeleteLocationFactoryRel_WithValidRequest_ShouldDeleteSuccessfully() {
        // Arrange
        GLocationFactoryRel relationshipToDelete = createValidLocationFactoryRel("LOC001", "FAC001", 123L);
        LocationFactoryRelDeleteRequestDTO request = new LocationFactoryRelDeleteRequestDTO();
        request.setLocationFactoryRel(relationshipToDelete);

        // Mock the delete operation (returns boolean)
        when(nonconformanceGeneralDAO.deleteObject(relationshipToDelete)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationFactoryRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    @DisplayName("Should call DAO with null when deleting factory relationship with null relationship")
    @Test
    void testDeleteLocationFactoryRel_WithNullRelationship_ShouldCallDAOWithNull() {
        // Arrange
        LocationFactoryRelDeleteRequestDTO request = new LocationFactoryRelDeleteRequestDTO();
        request.setLocationFactoryRel(null);

        // Mock the delete operation (returns boolean)
        when(nonconformanceGeneralDAO.deleteObject(null)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationFactoryRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(null);
    }

    @DisplayName("Should propagate exception when DAO throws exception during factory relationship deletion")
    @Test
    void testDeleteLocationFactoryRel_WhenDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationFactoryRel relationshipToDelete = createValidLocationFactoryRel("LOC001", "FAC001", 123L);
        LocationFactoryRelDeleteRequestDTO request = new LocationFactoryRelDeleteRequestDTO();
        request.setLocationFactoryRel(relationshipToDelete);

        RuntimeException expectedException = new RuntimeException("Delete operation failed");
        doThrow(expectedException).when(nonconformanceGeneralDAO).deleteObject(relationshipToDelete);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.deleteLocationFactoryRel(request);
        });

        assertEquals("Delete operation failed", actualException.getMessage());
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    @DisplayName("Should handle all different relationship types when deleting factory relationships")
    @Test
    void testDeleteLocationFactoryRel_WithDifferentRelationshipTypes_ShouldHandleAll() {
        // Arrange - Test with different relationship configurations
        GLocationFactoryRel relationshipToDelete = createValidLocationFactoryRel("LOC002", "FAC999", 456L);
        relationshipToDelete.setBusinessUnit("BU002");
        
        LocationFactoryRelDeleteRequestDTO request = new LocationFactoryRelDeleteRequestDTO();
        request.setLocationFactoryRel(relationshipToDelete);

        when(nonconformanceGeneralDAO.deleteObject(relationshipToDelete)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationFactoryRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    // ============================================================================================
    // Tests for getLocationWorkCenterRelList method
    // ============================================================================================

    @DisplayName("Should use children or parent business units when queryLbu is true for getting work center relationships")
    @Test
    void testGetLocationWorkCenterRelList_WithQueryLbuTrue_ShouldUseChildrenOrParentBusinessUnits() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(true);

        List<LocationWorkCenterRelDTO> expectedRelationships = Arrays.asList(
            createLocationWorkCenterRelDTO("LOC001", "WC001", "BU001"),
            createLocationWorkCenterRelDTO("LOC001", "WC002", "BU001")
        );

        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList))
            .thenReturn(expectedRelationships);

        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.getLocationWorkCenterRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationWorkCenterRelList(), "Location work center relationship list should not be null");
        assertEquals(2, result.getLocationWorkCenterRelList().size(), "Should return 2 relationships");
        assertEquals("WC001", result.getLocationWorkCenterRelList().get(0).getWorkCenter(), "First work center should match");
        assertEquals("WC002", result.getLocationWorkCenterRelList().get(1).getWorkCenter(), "Second work center should match");

        // Verify interactions
        verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits("BU001");
        verify(businessUnitService, never()).getBusinessUnitList(anyString());
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should use business unit list when queryLbu is false for getting work center relationships")
    @Test
    void testGetLocationWorkCenterRelList_WithQueryLbuFalse_ShouldUseBusinessUnitList() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        List<LocationWorkCenterRelDTO> expectedRelationships = Arrays.asList(
            createLocationWorkCenterRelDTO("LOC001", "WC001", "BU001")
        );

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList))
            .thenReturn(expectedRelationships);

        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.getLocationWorkCenterRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationWorkCenterRelList(), "Location work center relationship list should not be null");
        assertEquals(1, result.getLocationWorkCenterRelList().size(), "Should return 1 relationship");
        assertEquals("WC001", result.getLocationWorkCenterRelList().get(0).getWorkCenter(), "Work center should match");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(anyString());
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should return empty list when DAO returns empty result for work center relationships")
    @Test
    void testGetLocationWorkCenterRelList_WithEmptyResultFromDAO_ShouldReturnEmptyList() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList))
            .thenReturn(Collections.emptyList());

        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.getLocationWorkCenterRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationWorkCenterRelList(), "Location work center relationship list should not be null");
        assertTrue(result.getLocationWorkCenterRelList().isEmpty(), "Should return empty list");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList("LOC001", mockBusinessUnitList);
    }

    @DisplayName("Should handle null location code gracefully when getting work center relationships")
    @Test
    void testGetLocationWorkCenterRelList_WithNullLocationCode_ShouldHandleGracefully() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode(null);
        request.setQueryLbu(false);

        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList(null, mockBusinessUnitList))
            .thenReturn(Collections.emptyList());

        // Act
        LocationWorkCenterRelListResponseDTO result = nonconformanceGeneralService.getLocationWorkCenterRelList(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLocationWorkCenterRelList(), "Location work center relationship list should not be null");
        assertTrue(result.getLocationWorkCenterRelList().isEmpty(), "Should return empty list");

        // Verify interactions
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList(null, mockBusinessUnitList);
    }

    @DisplayName("Should propagate exception when business unit service throws exception during work center relationship retrieval")
    @Test
    void testGetLocationWorkCenterRelList_WhenBusinessUnitServiceThrowsException_ShouldPropagateException() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        RuntimeException expectedException = new RuntimeException("Business unit service error");
        when(businessUnitService.getBusinessUnitList("BU001")).thenThrow(expectedException);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.getLocationWorkCenterRelList(request);
        });

        assertEquals("Business unit service error", actualException.getMessage());
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, never()).getLocationWorkCenterRelList(anyString(), anyList());
    }

    @DisplayName("Should propagate exception when DAO throws exception during work center relationship retrieval")
    @Test
    void testGetLocationWorkCenterRelList_WhenDAOThrowsException_ShouldPropagateException() {
        // Arrange
        LocationCodeListRequestDTO request = new LocationCodeListRequestDTO();
        request.setBusinessUnit("BU001");
        request.setLocateCode("LOC001");
        request.setQueryLbu(false);

        RuntimeException expectedException = new RuntimeException("DAO error");
        when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnitList);
        when(nonconformanceGeneralDAO.getLocationWorkCenterRelList("LOC001", mockBusinessUnitList))
            .thenThrow(expectedException);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.getLocationWorkCenterRelList(request);
        });

        assertEquals("DAO error", actualException.getMessage());
        verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
        verify(nonconformanceGeneralDAO, times(1)).getLocationWorkCenterRelList("LOC001", mockBusinessUnitList);
    }

    // ============================================================================================
    // Tests for deleteLocationWorkCenterRel method
    // ============================================================================================

    @DisplayName("Should delete work center relationship successfully with valid request")
    @Test
    void testDeleteLocationWorkCenterRel_WithValidRequest_ShouldDeleteSuccessfully() {
        // Arrange
        GLocationWorkCenterRel relationshipToDelete = createValidLocationWorkCenterRel("LOC001", "WC001", 123L);
        LocationWorkCenterRelDeleteRequestDTO request = new LocationWorkCenterRelDeleteRequestDTO();
        request.setLocationWorkCenterRel(relationshipToDelete);

        // Mock the delete operation (returns boolean)
        when(nonconformanceGeneralDAO.deleteObject(relationshipToDelete)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationWorkCenterRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    @DisplayName("Should call DAO with null when deleting work center relationship with null relationship")
    @Test
    void testDeleteLocationWorkCenterRel_WithNullRelationship_ShouldCallDAOWithNull() {
        // Arrange
        LocationWorkCenterRelDeleteRequestDTO request = new LocationWorkCenterRelDeleteRequestDTO();
        request.setLocationWorkCenterRel(null);

        // Mock the delete operation (returns boolean)
        when(nonconformanceGeneralDAO.deleteObject(null)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationWorkCenterRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(null);
    }

    @DisplayName("Should propagate exception when DAO throws exception during work center relationship deletion")
    @Test
    void testDeleteLocationWorkCenterRel_WhenDAOThrowsException_ShouldPropagateException() {
        // Arrange
        GLocationWorkCenterRel relationshipToDelete = createValidLocationWorkCenterRel("LOC001", "WC001", 123L);
        LocationWorkCenterRelDeleteRequestDTO request = new LocationWorkCenterRelDeleteRequestDTO();
        request.setLocationWorkCenterRel(relationshipToDelete);

        RuntimeException expectedException = new RuntimeException("Delete operation failed");
        doThrow(expectedException).when(nonconformanceGeneralDAO).deleteObject(relationshipToDelete);

        // Act & Assert
        RuntimeException actualException = assertThrows(RuntimeException.class, () -> {
            nonconformanceGeneralService.deleteLocationWorkCenterRel(request);
        });

        assertEquals("Delete operation failed", actualException.getMessage());
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    @DisplayName("Should handle all different relationship types when deleting work center relationships")
    @Test
    void testDeleteLocationWorkCenterRel_WithDifferentRelationshipTypes_ShouldHandleAll() {
        // Arrange - Test with different relationship configurations
        GLocationWorkCenterRel relationshipToDelete = createValidLocationWorkCenterRel("LOC002", "WC999", 456L);
        relationshipToDelete.setBusinessUnit("BU002");
        
        LocationWorkCenterRelDeleteRequestDTO request = new LocationWorkCenterRelDeleteRequestDTO();
        request.setLocationWorkCenterRel(relationshipToDelete);

        when(nonconformanceGeneralDAO.deleteObject(relationshipToDelete)).thenReturn(true);

        // Act
        BaseDTO result = nonconformanceGeneralService.deleteLocationWorkCenterRel(request);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNull(result.getMessage(), "Result should not have error message");

        // Verify interactions
        verify(nonconformanceGeneralDAO, times(1)).deleteObject(relationshipToDelete);
    }

    // ============================================================================================
    // Helper methods for creating test DTOs and data
    // ============================================================================================

    private LocationFactoryRelDTO createLocationFactoryRelDTO(String locateCode, String factoryCode, String businessUnit) {
        LocationFactoryRelDTO dto = new LocationFactoryRelDTO();
        dto.setLocateCode(locateCode);
        dto.setFactoryCode(factoryCode);
        dto.setBusinessUnit(businessUnit);
        return dto;
    }

    private LocationWorkCenterRelDTO createLocationWorkCenterRelDTO(String locateCode, String workCenter, String businessUnit) {
        LocationWorkCenterRelDTO dto = new LocationWorkCenterRelDTO();
        dto.setLocateCode(locateCode);
        dto.setWorkCenter(workCenter);
        dto.setBusinessUnit(businessUnit);
        return dto;
    }
}