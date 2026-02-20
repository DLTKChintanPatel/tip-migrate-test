package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DmNotificationDAO;
import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.DmSupplierDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestFromSmDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Unit tests for GDmVendorRelService covering PBI #2007929 - 
 * "Ability to have DM documents 'auto associated' to a supplier"
 * 
 * Tests cover the core auto-association business logic, supplier validation,
 * duplicate handling, and integration with SM Part Status functionality.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GDmVendorRelService Tests - PBI #2007929")
class GDmVendorRelServiceTest extends BaseServiceTest {

    @Mock
    private GDmVendorRelDAO gDmVendorRelDAO;
    
    @Mock
    private GVendorDAO gVendorDAO;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private BusinessUnitDAO businessUnitDAO;
    
    @Mock
    private UtilService utilService;
    
    @Mock
    private DMDocumentDAO dmDocumentDAO;
    
    @Mock
    private DMDocumentService dmDocumentService;
    
    @Mock
    private DmNotificationDAO dmNotificationsDAO;
    
    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private NotificationTemplateService notificationTemplateService;
    
    @Mock
    private SrSetupDAO srSetupDAO;
    
    @InjectMocks
    private GDmVendorRelService gDmVendorRelService;
    
    // Test data objects
    private GDmVendorRelRequestDTO validRequest;
    private GDmVendorRelRequestFromSmDTO validSmRequest;
    private GBusinessUnit mockBusinessUnit;
    private GVendor mockVendor;
    private SrSetup mockSrSetup;
    private GDmVendorRel mockGDmVendorRel;
    private DmDocument mockDmDocument;
    private DmType mockDmType;
    private List<DmSupplierDTO> mockSuppliers;
    private List<DmNotifications> mockNotifications;
    private Date mockCurrentDate;

    @BeforeEach
    void setUp() {
        setupMockData();
        setupCommonMocks();
    }

    private void setupMockData() {
        mockCurrentDate = new Date();
        
        // Setup business unit
        mockBusinessUnit = new GBusinessUnit();
        mockBusinessUnit.setBusinessUnit("BU001");
        mockBusinessUnit.setActivateSupplierBySiteCode("F");
        
        // Setup vendor
        mockVendor = new GVendor();
        mockVendor.setVNumber("V001");
        mockVendor.setSrCategory("CAT001");
        mockVendor.setBusinessUnit("BU001");
        
        // Setup supplier setup with integration enabled
        mockSrSetup = new SrSetup();
        mockSrSetup.setSrCategory("CAT001");
        mockSrSetup.setBusinessUnit("BU001");
        mockSrSetup.setIntegrateSmPartStatusDm("T"); // Integration enabled
        
        // Setup DM vendor relationship
        mockGDmVendorRel = new GDmVendorRel();
        mockGDmVendorRel.setGDmVendorRelPk(0L); // 0 for new records
        mockGDmVendorRel.setDmsn(12345L);
        mockGDmVendorRel.setSupplier("V001");
        mockGDmVendorRel.setSiteCode("SITE001");
        mockGDmVendorRel.setBusinessUnit("BU001");
        
        // Setup request with auto-association enabled
        validRequest = new GDmVendorRelRequestDTO();
        validRequest.setDmsn(12345L);
        validRequest.setBusinessUnit("BU001");
        validRequest.setDmsnBusinessUnit("BU001");
        validRequest.setAutoAssociateSuppliers(true); // Key flag for auto-association
        validRequest.setIgnoreDuplicate(false);
        
        List<GDmVendorRel> dmVendorRelList = new ArrayList<>();
        dmVendorRelList.add(mockGDmVendorRel);
        validRequest.setDmVendorRelList(dmVendorRelList);
        
        // Setup SM request
        validSmRequest = new GDmVendorRelRequestFromSmDTO();
        validSmRequest.setSupplier("V001");
        validSmRequest.setBusinessUnit("BU001");
        validSmRequest.setDmVendorRelList(dmVendorRelList);
        
        // Setup DM document 
        mockDmDocument = new DmDocument();
        mockDmDocument.setDmsn(12345L);
        mockDmDocument.setDmTypeCode("DOCTYPE001");
        mockDmDocument.setDmStatus("WA");
        mockDmDocument.setDocRev("1");
        mockDmDocument.setBusinessUnit("BU001");
        
        // Setup DM type
        mockDmType = new DmType();
        mockDmType.setDmTypeCode("DOCTYPE001");
        mockDmType.setBusinessUnit("BU001");
        
        // Setup mock lists
        mockSuppliers = new ArrayList<>();
        mockNotifications = new ArrayList<>();
    }

    private void setupCommonMocks() {
        lenient().when(userInfo.getLoginId()).thenReturn("TESTUSER");
        lenient().when(userInfo.getDefaultSiteCode()).thenReturn("SITE001");
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(mockCurrentDate);
        lenient().when(utilService.getCurrentLoginId()).thenReturn("TESTUSER");
        lenient().when(dmDocumentDAO.getDmDocument(anyString(), anyLong())).thenReturn(mockDmDocument);
        lenient().when(dmDocumentDAO.getDmType(anyString(), anyList())).thenReturn(mockDmType);
        lenient().when(dmNotificationsDAO.getExistingDmNotifications(anyLong(), anyString(), anyList(), anyString(), anyString(), anyString(), anyString())).thenReturn(null);
        lenient().when(dmDocumentService.getDmWrNotificationList(anyString(), anyLong(), anyString(), anyString(), anyString(), any(), any())).thenReturn(mockNotifications);
    }

    @Test
    @DisplayName("Save/Update with auto-association enabled - Success case")
    void testSaveOrUpdateGDmVendorRel_AutoAssociationEnabled_Success() throws Throwable {
        // Arrange
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(null);
        when(gVendorDAO.getMaxSupplierRevision("V001", "BU001")).thenReturn(1L);
        when(dmDocumentDAO.getDmSupplierList(12345L, "BU001", List.of("BU001"))).thenReturn(mockSuppliers);

        when(gDmVendorRelDAO.saveGDmVendorRel(any(GDmVendorRel.class), anyLong())).thenReturn(true);

        // Mock the notification update method to return empty list
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001"))
            .thenReturn(null)  // First call - doesn't exist
            .thenReturn(mockGDmVendorRel); // Second call - after save

        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("RECORD_SAVE", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType());
        assertNotNull(result.getSuppliers());
        
        // Verify auto-association logic was processed
        verify(srSetupDAO).getActiveCategory("CAT001", "BU001");
        verify(gDmVendorRelDAO).saveGDmVendorRel(any(GDmVendorRel.class), eq(1L));
        verify(businessUnitService).getChildrenOrParentBusinessUnits("BU001");
    }

    @Test
    @DisplayName("Auto-association skipped when integration disabled")
    void testSaveOrUpdateGDmVendorRel_AutoAssociationDisabled_SkipsSupplier() throws Throwable {
        // Arrange - Setup supplier category without SM Part Status integration
        SrSetup nonIntegratedSrSetup = new SrSetup();
        nonIntegratedSrSetup.setSrCategory("CAT001");
        nonIntegratedSrSetup.setBusinessUnit("BU001");
        nonIntegratedSrSetup.setIntegrateSmPartStatusDm("F"); // Integration disabled
        
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(nonIntegratedSrSetup);

        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("DEFAULT_MESSAGE", result.getMessage()); // No processing occurred
        
        // Verify supplier was skipped due to disabled integration
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
        verify(srSetupDAO).getActiveCategory("CAT001", "BU001");
    }

    @Test
    @DisplayName("Auto-association without flag processes all suppliers")
    void testSaveOrUpdateGDmVendorRel_NoAutoAssociationFlag_ProcessesAll() throws Throwable {
        // Arrange
        validRequest.setAutoAssociateSuppliers(null); // No auto-association flag

        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(null);
        when(gVendorDAO.getMaxSupplierRevision("V001", "BU001")).thenReturn(1L);
        when(dmDocumentDAO.getDmSupplierList(12345L, "BU001", List.of("BU001"))).thenReturn(mockSuppliers);
        
        when(gDmVendorRelDAO.saveGDmVendorRel(any(GDmVendorRel.class), anyLong())).thenReturn(true);
        
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001"))
            .thenReturn(null)
            .thenReturn(mockGDmVendorRel);
        
        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("RECORD_SAVE", result.getMessage());
        
        // Verify supplier was processed even without auto-association flag
        verify(gDmVendorRelDAO).saveGDmVendorRel(any(GDmVendorRel.class), eq(1L));
        verify(srSetupDAO).getActiveCategory("CAT001", "BU001");
    }

    @Test
    @DisplayName("Invalid supplier returns error message")
    void testSaveOrUpdateGDmVendorRel_InvalidSupplier_ReturnsError() throws Throwable {
        // Arrange
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(null); // Invalid supplier
        
        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("SUPPLIER_IS_NOT_VALID", result.getMessage());
        
        // Verify no further processing occurred
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
        verify(srSetupDAO, never()).getActiveCategory(anyString(), anyString());
    }

    @Test
    @DisplayName("Duplicate supplier with ignore flag continues processing")
    void testSaveOrUpdateGDmVendorRel_DuplicateSupplier_IgnoreFlag_Success() throws Throwable {
        // Arrange
        validRequest.setIgnoreDuplicate(true);
        
        // Set up a mock with non-zero PK to simulate existing record
        GDmVendorRel existingGDmVendorRel = new GDmVendorRel();
        existingGDmVendorRel.setGDmVendorRelPk(1L); // Existing record
        existingGDmVendorRel.setDmsn(12345L);
        existingGDmVendorRel.setSupplier("V001");
        existingGDmVendorRel.setSiteCode("SITE001");
        existingGDmVendorRel.setBusinessUnit("BU001");
        
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(existingGDmVendorRel); // Existing record

        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);

        // Assert
        assertNotNull(result);
        assertEquals("DEFAULT_MESSAGE", result.getMessage()); // Processing continues
        
        // Verify duplicate was ignored and no save attempted
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
    }

    @Test
    @DisplayName("Duplicate supplier without ignore flag returns error")
    void testSaveOrUpdateGDmVendorRel_DuplicateSupplier_NoIgnoreFlag_ReturnsError() throws Throwable {
        // Arrange
        validRequest.setIgnoreDuplicate(false);
        // Create existing record with non-zero PK
        GDmVendorRel existingRecord = new GDmVendorRel();
        existingRecord.setGDmVendorRelPk(1L); // Existing record
        existingRecord.setDmsn(12345L);
        existingRecord.setSupplier("V001");
        existingRecord.setSiteCode("SITE001");
        existingRecord.setBusinessUnit("BU001");
        
        // But the request list still contains a record with PK=0 (indicating new record attempt)
        mockGDmVendorRel.setGDmVendorRelPk(0); // New record with existing supplier
        
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(existingRecord);
        
        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("DUPLICATE_SUPPLIER", result.getMessage());
        
        // Verify no save occurred
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
    }

    @Test
    @DisplayName("Site code validation when required by business unit")
    void testSaveOrUpdateGDmVendorRel_SiteCodeRequired_InvalidSiteCode_ReturnsError() throws Throwable {
        // Arrange
        mockBusinessUnit.setActivateSupplierBySiteCode("T"); // Site code required
        mockGDmVendorRel.setSiteCode(""); // Empty site code
        
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);

        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);

        // Assert
        assertNotNull(result);
        assertEquals("SITE_CODE_IS_NOT_VALID", result.getMessage());
        
        // Verify no save occurred
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
    }

    @Test
    @DisplayName("Delete DM vendor relationships - Success case")
    void testDeleteGDmVendorRel_Success() {
        // Arrange
        List<GDmVendorRel> vendorRelList = new ArrayList<>();
        vendorRelList.add(mockGDmVendorRel);
        
        GDmVendorRelRequestDTO deleteRequest = new GDmVendorRelRequestDTO();
        deleteRequest.setBusinessUnit("BU001");
        deleteRequest.setDmVendorRelList(vendorRelList);
        
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(mockGDmVendorRel);
        when(gVendorDAO.getMaxSupplierRevision("V001", "BU001")).thenReturn(1L);
        doNothing().when(gDmVendorRelDAO).deleteGDmVendorRelList(anyList(), anyString(), any());
        
        // Act
        ResultDTO result = gDmVendorRelService.deleteGDmVendorRel(deleteRequest);
        
        // Assert
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals("RECORD_DELETED", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType());
        
        // Verify deletion was performed
        verify(gDmVendorRelDAO).deleteGDmVendorRelList(anyList(), eq("TESTUSER"), any());
    }

    @Test
    @DisplayName("Delete DM vendor relationships - Exception handling")
    void testDeleteGDmVendorRel_ExceptionThrown_ReturnsError() {
        // Arrange
        List<GDmVendorRel> vendorRelList = new ArrayList<>();
        vendorRelList.add(mockGDmVendorRel);
        
        GDmVendorRelRequestDTO deleteRequest = new GDmVendorRelRequestDTO();
        deleteRequest.setBusinessUnit("BU001");
        deleteRequest.setDmVendorRelList(vendorRelList);
        
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001"))
            .thenThrow(new RuntimeException("Database error"));
        
        // Act
        ResultDTO result = gDmVendorRelService.deleteGDmVendorRel(deleteRequest);
        
        // Assert
        assertNotNull(result);
        assertFalse(result.isSuccess());
        assertEquals("ERROR_ENCOUNTERED", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType());
    }

    @Test
    @DisplayName("Save from SM - Success case")
    void testSaveGDmVendorRelFromSm_Success() throws Throwable {
        // Arrange
        when(gVendorDAO.getGVendor("V001", "BU001")).thenReturn(mockVendor);
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(null); // Doesn't exist
        when(gVendorDAO.getMaxSupplierRevision("V001", "BU001")).thenReturn(1L);
        when(gDmVendorRelDAO.saveGDmVendorRel(any(GDmVendorRel.class), anyLong())).thenReturn(true);
        
        // Act
        com.tiptech.tipqadatamodel.dto.BaseDTO result = gDmVendorRelService.saveGDmVendorRelFromSm(validSmRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("RECORD_SAVE", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType());
        
        // Verify save was performed
        verify(gDmVendorRelDAO).saveGDmVendorRel(any(GDmVendorRel.class), eq(1L));
    }

    @Test
    @DisplayName("Save from SM - Skip existing relationship")
    void testSaveGDmVendorRelFromSm_ExistingRelationship_Skipped() throws Throwable {
        // Arrange
        when(gVendorDAO.getGVendor("V001", "BU001")).thenReturn(mockVendor);
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(mockGDmVendorRel); // Already exists
        
        // Act
        com.tiptech.tipqadatamodel.dto.BaseDTO result = gDmVendorRelService.saveGDmVendorRelFromSm(validSmRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("RECORD_SAVE", result.getMessage());
        
        // Verify no save was attempted for existing relationship
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
    }

    @Test
    @DisplayName("Save from SM - Site code validation required")
    void testSaveGDmVendorRelFromSm_SiteCodeRequired_InvalidSiteCode_ReturnsError() throws Throwable {
        // Arrange
        mockBusinessUnit.setActivateSupplierBySiteCode("T"); // Site code required
        mockGDmVendorRel.setSiteCode(""); // Empty site code
        
        when(gVendorDAO.getGVendor("V001", "BU001")).thenReturn(mockVendor);
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        
        // Act
        com.tiptech.tipqadatamodel.dto.BaseDTO result = gDmVendorRelService.saveGDmVendorRelFromSm(validSmRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("SITE_CODE_IS_NOT_VALID", result.getMessage());
        
        // Verify no save was attempted
        verify(gDmVendorRelDAO, never()).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
    }

    @Test
    @DisplayName("Multiple suppliers processing with mixed conditions")
    void testSaveOrUpdateGDmVendorRel_MultipleSuppliers_MixedConditions() throws Throwable {
        // Arrange
        GDmVendorRel supplier2 = new GDmVendorRel();
        supplier2.setGDmVendorRelPk(0);
        supplier2.setDmsn(12345L);
        supplier2.setSupplier("V002");
        supplier2.setSiteCode("SITE001");
        supplier2.setBusinessUnit("BU001");
        
        List<GDmVendorRel> multipleSuppliers = new ArrayList<>();
        multipleSuppliers.add(mockGDmVendorRel); // Valid supplier with integration
        multipleSuppliers.add(supplier2); // Supplier without integration
        validRequest.setDmVendorRelList(multipleSuppliers);
        
        // Setup vendor 2 without integration
        GVendor vendor2 = new GVendor();
        vendor2.setVNumber("V002");
        vendor2.setSrCategory("CAT002");
        vendor2.setBusinessUnit("BU001");
        
        SrSetup srSetup2 = new SrSetup();
        srSetup2.setSrCategory("CAT002");
        srSetup2.setBusinessUnit("BU001");
        srSetup2.setIntegrateSmPartStatusDm("F"); // No integration
        
        when(businessUnitDAO.getGBusinessUnit("BU001")).thenReturn(mockBusinessUnit);
        when(businessUnitService.getChildrenOrParentBusinessUnits("BU001")).thenReturn(List.of("BU001"));
        when(gVendorDAO.getGVendor("V001", List.of("BU001"))).thenReturn(mockVendor);
        when(gVendorDAO.getGVendor("V002", List.of("BU001"))).thenReturn(vendor2);
        when(srSetupDAO.getActiveCategory("CAT001", "BU001")).thenReturn(mockSrSetup);
        when(srSetupDAO.getActiveCategory("CAT002", "BU001")).thenReturn(srSetup2);
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001")).thenReturn(null);
        when(gVendorDAO.getMaxSupplierRevision("V001", "BU001")).thenReturn(1L);
        when(dmDocumentDAO.getDmSupplierList(12345L, "BU001", List.of("BU001"))).thenReturn(mockSuppliers);
        
        when(gDmVendorRelDAO.saveGDmVendorRel(any(GDmVendorRel.class), anyLong())).thenReturn(true);
        
        when(gDmVendorRelDAO.getGDmVendorRel(12345L, "V001", "SITE001", "BU001"))
            .thenReturn(null)
            .thenReturn(mockGDmVendorRel);
        
        // Act
        GDmVendorRelResponseDTO result = gDmVendorRelService.saveOrUpdateGDmVendorRel(validRequest);
        
        // Assert
        assertNotNull(result);
        assertEquals("RECORD_SAVE", result.getMessage());
        
        // Verify only first supplier was processed (has integration)
        verify(gDmVendorRelDAO, times(1)).saveGDmVendorRel(any(GDmVendorRel.class), anyLong());
        verify(srSetupDAO).getActiveCategory("CAT001", "BU001");
        verify(srSetupDAO).getActiveCategory("CAT002", "BU001");
    }
}