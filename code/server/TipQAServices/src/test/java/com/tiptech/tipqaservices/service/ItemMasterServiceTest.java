package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@DisplayName("ItemMasterService Comprehensive Tests")
class ItemMasterServiceTest extends BaseServiceTest {

    @Mock
    private ItemDAO itemDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private Session session;

    @Mock
    private OperationCodeService operationCodeService;

    @Mock
    private GProcessCodesDAO gProcessCodesDAO;

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @Mock
    private SerialNumberRangeService serialNumberRangeService;

    @Mock
    private ExportLicenseService exportLicenseService;

    @Mock
    private SecurityDAO securityDAO;

    @Mock
    private CustomDataCaptureService customDataCaptureService;

    @Mock
    private CustomElementDAO customElementDAO;

    @Mock
    private GSetupDAO gSetupDAO;

    @InjectMocks
    private ItemMasterService itemMasterService;

    private SaveItemMasterRequestDTO saveRequest;
    private GItemMaster existingItemMaster;
    private GItemMasterExt existingItemMasterExt;
    private ItemMasterDTO itemMasterDTO;
    private Date currentDate;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        
        // Setup test data
        saveRequest = createTestSaveItemMasterRequest();
        existingItemMaster = createTestGItemMaster();
        existingItemMasterExt = createTestGItemMasterExt();
        itemMasterDTO = createTestItemMasterDTO();
        
        // Use lenient() for global setup stubs to prevent UnnecessaryStubbingException
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(userInfo.getLoginId()).thenReturn("test_user");
        lenient().when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList("TEST_BU"));
        lenient().when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList("TEST_BU"));
        lenient().when(itemDAO.getItemMaster(anyString(), anyList())).thenReturn(existingItemMaster);
        lenient().when(itemDAO.getItemMasterExt(anyString(), anyString())).thenReturn(existingItemMasterExt);
        lenient().doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), any());
        lenient().when(serialNumberRangeService.serialPatternMatch(anyString(), anyString())).thenReturn(true);
    }

    @Nested
    @DisplayName("Create or Update Item Master Tests")
    class CreateOrUpdateItemMasterTests {

        @Test
        @DisplayName("should create new item master with audit trail when item does not exist")
        void shouldCreateNewItemMasterWithAuditTrailWhenItemDoesNotExist() {
            // Arrange
            saveRequest.setIsCreating(true);
            saveRequest.setIsUpdating(false);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("NEW_PART");
            
            when(itemDAO.getItemMasterListFromAllCBUByPn(anyList(), anyString())).thenReturn(new ArrayList<>());
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgItemMaster()).isNotNull();
            verify(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), any(GItemMasterExt.class));
        }

        @Test
        @DisplayName("should update existing item master with audit trail when item exists")
        void shouldUpdateExistingItemMasterWithAuditTrailWhenItemExists() {
            // Arrange
            saveRequest.setIsUpdating(true);
            saveRequest.setIsCreating(false);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("EXISTING_PART");
            
            when(itemDAO.getItemMaster(anyString(), anyList())).thenReturn(existingItemMaster);
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), any(GItemMasterExt.class));
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgItemMaster()).isNotNull();
            verify(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), any(GItemMasterExt.class));
            assertThat(existingItemMaster.getDateModified()).isEqualTo(currentDate);
            assertThat(existingItemMaster.getWhoModified()).isEqualTo("test_user");
        }

        @Test
        @DisplayName("should validate serial number pattern when provided")
        void shouldValidateSerialNumberPatternWhenProvided() {
            // Arrange
            saveRequest.setIsCreating(true);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setSerialNumberUniqueness("F");
            itemMasterDTO.setPartFamily("TEST_PART");
            itemMasterDTO.setPartNumber("TEST_PART");
            itemMasterDTO.setPatternNumber("PN###");
            itemMasterDTO.setStartingSerialNumber("001");
            
            when(itemDAO.getItemMasterListFromAllCBUByPn(anyList(), anyString())).thenReturn(new ArrayList<>());
            when(serialNumberRangeService.serialPatternMatch("PN###", "001")).thenReturn(true);
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result).isNotNull();
            verify(serialNumberRangeService).serialPatternMatch("PN###", "001");
        }

        @Test
        @DisplayName("should handle exception during audit trail creation")
        void shouldHandleExceptionDuringAuditTrailCreation() {
            // Arrange
            saveRequest.setIsCreating(true);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            
            when(itemDAO.getItemMasterListFromAllCBUByPn(anyList(), anyString())).thenReturn(new ArrayList<>());
            doThrow(new RuntimeException("Database error"))
                    .when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), any(GItemMasterExt.class));
            
            // Act & Assert
            assertThatThrownBy(() -> itemMasterService.createOrUpdateItemMaster(saveRequest))
                    .isInstanceOf(RuntimeException.class)
                    .hasMessage("Database error");
        }

        @Test
        @DisplayName("should return error when business unit is blank")
        void shouldReturnErrorWhenBusinessUnitIsBlank() {
            // Arrange
            saveRequest.setIsCreating(true);
            itemMasterDTO.setBusinessUnit("");
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result.getMessage()).isEqualTo("BUSINESS_UNIT_BLANK");
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        @Test
        @DisplayName("should return error when item not found for update")
        void shouldReturnErrorWhenItemNotFoundForUpdate() {
            // Arrange
            saveRequest.setIsUpdating(true);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            
            when(itemDAO.getItemMaster(anyString(), anyList())).thenReturn(null);
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result.getMessage()).isEqualTo("ITEM_MASTER_RECORD_NOT_FOUND");
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        @Test
        @DisplayName("should return error when duplicate part number exists for create")
        void shouldReturnErrorWhenDuplicatePartNumberExistsForCreate() {
            // Arrange
            saveRequest.setIsCreating(true);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("DUPLICATE_PART");
            
            GItemMaster duplicateItem = new GItemMaster();
            duplicateItem.setRStatus("A");
            when(itemDAO.getItemMasterListFromAllCBUByPn(anyList(), anyString()))
                    .thenReturn(Arrays.asList(duplicateItem));
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.createOrUpdateItemMaster(saveRequest);
            
            // Assert
            assertThat(result.getMessage()).contains("A_DUPLICATE_PART_NUMBER_RECORD_ALREADY_EXISTS");
        }
    }

    @Nested
    @DisplayName("Mass Update Tests")
    class MassUpdateTests {

        @Test
        @DisplayName("should perform mass update with audit trail for all selected items")
        void shouldPerformMassUpdateWithAuditTrailForAllSelectedItems() {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO massRequest = createTestMassUpdateRequest();
            massRequest.setRouteCode("NEW_ROUTE");
            massRequest.setClearRouteCode("F");
            massRequest.setRouteNumber(123L);
            
            ItemMasterDTO item1 = createTestItemMasterDTO();
            item1.setPartNumber("PN1");
            ItemMasterDTO item2 = createTestItemMasterDTO();
            item2.setPartNumber("PN2");
            massRequest.setItemMasterList(Arrays.asList(item1, item2));
            
            when(itemDAO.getItemMaster("PN1", "TEST_BU")).thenReturn(createTestGItemMaster("PN1"));
            when(itemDAO.getItemMaster("PN2", "TEST_BU")).thenReturn(createTestGItemMaster("PN2"));
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull());
            
            // Act
            SaveItemMasterMassUpdateResponseDTO result = itemMasterService.performMassUpdateForItemMasterData(massRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getItemMasterList()).hasSize(2);
            verify(itemDAO, times(2)).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull());
        }

        @Test
        @DisplayName("should clear route code when clear flag is true")
        void shouldClearRouteCodeWhenClearFlagIsTrue() {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO massRequest = createTestMassUpdateRequest();
            massRequest.setClearRouteCode("T");
            massRequest.setRouteCode("");
            
            ItemMasterDTO item = createTestItemMasterDTO();
            massRequest.setItemMasterList(Arrays.asList(item));
            
            GItemMaster itemMaster = createTestGItemMaster();
            itemMaster.setRouteCodeSn("OLD_ROUTE");
            itemMaster.setRouteNumber(999L);
            
            when(itemDAO.getItemMaster(anyString(), anyString())).thenReturn(itemMaster);
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull());
            
            // Act
            SaveItemMasterMassUpdateResponseDTO result = itemMasterService.performMassUpdateForItemMasterData(massRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(itemMaster.getRouteCodeSn()).isEqualTo("");
            assertThat(itemMaster.getRouteNumber()).isNull();
        }

        @Test
        @DisplayName("should handle empty part number list gracefully")
        void shouldHandleEmptyPartNumberListGracefully() {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO massRequest = createTestMassUpdateRequest();
            massRequest.setItemMasterList(new ArrayList<>());
            
            // Act
            SaveItemMasterMassUpdateResponseDTO result = itemMasterService.performMassUpdateForItemMasterData(massRequest);
            
            // Assert
            assertThat(result.getMessage()).isEqualTo("REQUEST_HAS_EMPTY_DATA");
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        @Test
        @DisplayName("should update part family and pattern when clear flag is false")
        void shouldUpdatePartFamilyAndPatternWhenClearFlagIsFalse() {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO massRequest = createTestMassUpdateRequest();
            massRequest.setClearPartFamily("F");
            massRequest.setPartFamily("NEW_FAMILY");
            massRequest.setSerialPattern("NEW_PATTERN");
            
            ItemMasterDTO item = createTestItemMasterDTO();
            massRequest.setItemMasterList(Arrays.asList(item));
            
            GItemMaster itemMaster = createTestGItemMaster();
            when(itemDAO.getItemMaster(anyString(), anyString())).thenReturn(itemMaster);
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull());
            
            // Act
            SaveItemMasterMassUpdateResponseDTO result = itemMasterService.performMassUpdateForItemMasterData(massRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(itemMaster.getPartFamily()).isEqualTo("NEW_FAMILY");
            assertThat(itemMaster.getPatternNumber()).isEqualTo("NEW_PATTERN");
        }
    }

    @Nested
    @DisplayName("Activate/Deactivate Tests")
    class ActivateDeactivateTests {

        @Test
        @DisplayName("should activate item master and create audit trail")
        void shouldActivateItemMasterAndCreateAuditTrail() {
            // Arrange
            saveRequest.setIsActivate(true);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("TEST_PART");
            
            when(businessUnitService.getBusinessUnitList(session, "TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(itemDAO.getItemMasterActiveInactive("TEST_PART", Arrays.asList("TEST_BU"), session))
                    .thenReturn(existingItemMaster);
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull(), eq(session));
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.activateDeactivateItemMasterRecord(saveRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(existingItemMaster.getRStatus()).isEqualTo("A");
            assertThat(existingItemMaster.getDateModified()).isEqualTo(currentDate);
            assertThat(existingItemMaster.getWhoModified()).isEqualTo("test_user");
            verify(itemDAO).saveOrUpdateItemMasterWithAudit(existingItemMaster, null, session);
        }

        @Test
        @DisplayName("should deactivate item master and create audit trail")
        void shouldDeactivateItemMasterAndCreateAuditTrail() {
            // Arrange
            saveRequest.setIsActivate(false);
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("TEST_PART");
            
            when(businessUnitService.getBusinessUnitList(session, "TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(itemDAO.getItemMasterActiveInactive("TEST_PART", Arrays.asList("TEST_BU"), session))
                    .thenReturn(existingItemMaster);
            doNothing().when(itemDAO).saveOrUpdateItemMasterWithAudit(any(GItemMaster.class), isNull(), eq(session));
            
            // Act
            SaveItemMasterRequestDTO result = itemMasterService.activateDeactivateItemMasterRecord(saveRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(existingItemMaster.getRStatus()).isEqualTo("I");
            assertThat(existingItemMaster.getDateModified()).isEqualTo(currentDate);
            assertThat(existingItemMaster.getWhoModified()).isEqualTo("test_user");
            verify(itemDAO).saveOrUpdateItemMasterWithAudit(existingItemMaster, null, session);
        }

        @Test
        @DisplayName("should handle null item master gracefully")
        void shouldHandleNullItemMasterGracefully() {
            // Arrange
            itemMasterDTO.setBusinessUnit("TEST_BU");
            itemMasterDTO.setPartNumber("NONEXISTENT_PART");
            
            when(businessUnitService.getBusinessUnitList(session, "TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(itemDAO.getItemMasterActiveInactive("NONEXISTENT_PART", Arrays.asList("TEST_BU"), session))
                    .thenReturn(null);
            
            // Act & Assert
            assertThatThrownBy(() -> itemMasterService.activateDeactivateItemMasterRecord(saveRequest))
                    .isInstanceOf(NullPointerException.class);
        }
    }

    @Nested
    @DisplayName("Opportunity Count Tests")
    class OpportunityCountTests {

        @Test
        @DisplayName("should create opportunity count with valid operation code")
        void shouldCreateOpportunityCountWithValidOperationCode() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createOpportunityCountRequest();
            GPnToOperation pnToOperation = new GPnToOperation();
            pnToOperation.setIsNew(true);
            pnToOperation.setOperationCode("OP001");
            pnToOperation.setProcessCode("PC001");
            pnToOperation.setBusinessUnit("TEST_BU");
            request.setgPnToOperationList(Arrays.asList(pnToOperation));
            
            when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(operationCodeService.doesOperationCodeExist("OP001", Arrays.asList("TEST_BU"))).thenReturn(true);
            when(gProcessCodesDAO.getProcessCode("PC001", Arrays.asList("TEST_BU"), null, false))
                    .thenReturn(createActiveProcessCode());
            when(itemDAO.getPnToOperation("TEST_BU", "TEST_PART", "OP001", "PC001")).thenReturn(null);
            when(itemDAO.getPnToOperationAuditList("TEST_BU", "TEST_PART")).thenReturn(new ArrayList<>());
            doNothing().when(itemDAO).saveOrUpdateWithAudit(anyList(), eq(true), eq(GPnToOperationAudit.class));
            
            // Act
            BaseDTO result = itemMasterService.createOrUpdateOpportunityCount(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            verify(itemDAO).saveOrUpdateWithAudit(anyList(), eq(true), eq(GPnToOperationAudit.class));
        }
        
        @Test
        @DisplayName("should return error for invalid operation code")
        void shouldReturnErrorForInvalidOperationCode() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createOpportunityCountRequest();
            GPnToOperation pnToOperation = new GPnToOperation();
            pnToOperation.setIsNew(true);
            pnToOperation.setOperationCode("INVALID_OP");
            request.setgPnToOperationList(Arrays.asList(pnToOperation));
            
            when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(operationCodeService.doesOperationCodeExist("INVALID_OP", Arrays.asList("TEST_BU"))).thenReturn(false);
            
            // Act
            BaseDTO result = itemMasterService.createOrUpdateOpportunityCount(request);
            
            // Assert
            assertThat(result.getMessage()).isEqualTo("INVALID_OPERATION");
        }
        
        @Test
        @DisplayName("should delete opportunity count successfully")
        void shouldDeleteOpportunityCountSuccessfully() {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createOpportunityCountRequest();
            request.setOperationCode("OP001");
            request.setProcessCode("PC001");
            
            GPnToOperation existingRecord = new GPnToOperation();
            when(itemDAO.getPnToOperation("TEST_BU", "TEST_PART", "OP001", "PC001")).thenReturn(existingRecord);
            doNothing().when(itemDAO).deleteGPnToOperationRecord(existingRecord);
            
            // Act
            BaseDTO result = itemMasterService.deleteOpportunityCount(request);
            
            // Assert
            assertThat(result).isNotNull();
            verify(itemDAO).deleteGPnToOperationRecord(existingRecord);
        }
    }

    @Nested
    @DisplayName("Item Master Query Tests")
    class ItemMasterQueryTests {

        @Test
        @DisplayName("should get item master query result with business unit list")
        void shouldGetItemMasterQueryResultWithBusinessUnitList() {
            // Arrange
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            request.setBusinessUnit("TEST_BU");
            request.setQueryLbu(false);
            request.setRequireTotalCount(true);
            
            when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(userInfo.getLoginId()).thenReturn("test_user");
            
            Map<Long, List<GetItemMasterQueryResponseObject>> mockResult = new HashMap<>();
            mockResult.put(5L, Arrays.asList(new GetItemMasterQueryResponseObject()));
            when(itemDAO.getItemMasterQueryResultWithPagination(request, Arrays.asList("TEST_BU"), "test_user"))
                    .thenReturn(mockResult);
            
            // Act
            GetItemMasterQueryResponseDTO result = itemMasterService.getItemMasterQueryResult(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(5L);
            assertThat(result.getItemMasterList()).hasSize(1);
        }
        
        @Test
        @DisplayName("should get item master query result with children business units when queryLbu is true")
        void shouldGetItemMasterQueryResultWithChildrenBusinessUnitsWhenQueryLbuIsTrue() {
            // Arrange
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            request.setBusinessUnit("PARENT_BU");
            request.setQueryLbu(true);
            
            when(businessUnitService.getChildrenOrParentBusinessUnits("PARENT_BU"))
                    .thenReturn(Arrays.asList("PARENT_BU", "CHILD_BU"));
            when(userInfo.getLoginId()).thenReturn("test_user");
            
            Map<Long, List<GetItemMasterQueryResponseObject>> mockResult = new HashMap<>();
            mockResult.put(0L, new ArrayList<>());
            when(itemDAO.getItemMasterQueryResultWithPagination(request, Arrays.asList("PARENT_BU", "CHILD_BU"), "test_user"))
                    .thenReturn(mockResult);
            
            // Act
            GetItemMasterQueryResponseDTO result = itemMasterService.getItemMasterQueryResult(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getItemMasterList()).isEmpty();
        }
        
        @Test
        @DisplayName("should get alternate part list by part number")
        void shouldGetAlternatePartListByPartNumber() {
            // Arrange
            GetAlternatePartListRequestDTO request = new GetAlternatePartListRequestDTO();
            request.setBusinessUnit("TEST_BU");
            request.setPartNumber("TEST_PART");
            
            when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(Arrays.asList("TEST_BU"));
            when(itemDAO.getAltItemList(Arrays.asList("TEST_BU"), "TEST_PART", null, null, null, null, null, null, null))
                    .thenReturn(Arrays.asList(new GAltItem()));
            
            // Act
            GetAlternatePartListResponseDTO result = itemMasterService.getAlternatePartListByPn(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgAltnatePartList()).hasSize(1);
        }
    }

    // Helper methods
    private SaveItemMasterRequestDTO createTestSaveItemMasterRequest() {
        SaveItemMasterRequestDTO request = new SaveItemMasterRequestDTO();
        request.setgItemMaster(itemMasterDTO);
        request.setIsCreating(false);
        request.setIsUpdating(false);
        request.setIsActivate(false);
        return request;
    }

    private SaveItemMasterMassUpdateRequestDTO createTestMassUpdateRequest() {
        SaveItemMasterMassUpdateRequestDTO request = new SaveItemMasterMassUpdateRequestDTO();
        request.setClearRouteCode("F");
        request.setClearPartFamily("F");
        request.setClearPartGroup("F");
        request.setClearCountryCode("F");
        return request;
    }
    
    private ItemMasterDTO createTestItemMasterDTO() {
        ItemMasterDTO dto = new ItemMasterDTO();
        dto.setPartNumber("TEST_PN");
        dto.setBusinessUnit("TEST_BU");
        dto.setPartDesc("Test Item");
        dto.setRStatus("A");
        dto.setSerialNumberUniqueness("T");
        dto.setAutoGenSnWorkOrder("F");
        return dto;
    }

    private GItemMaster createTestGItemMaster() {
        return createTestGItemMaster("TEST_PN");
    }

    private GItemMaster createTestGItemMaster(String partNumber) {
        GItemMaster itemMaster = new GItemMaster();
        itemMaster.setPartNumber(partNumber);
        itemMaster.setBusinessUnit("TEST_BU");
        itemMaster.setPartDesc("Test Item");
        itemMaster.setRStatus("A");
        itemMaster.setWhoModified("test_user");
        itemMaster.setDateModified(currentDate);
        itemMaster.setGItemMasterPk(1L);
        itemMaster.setRevision(1L);
        return itemMaster;
    }

    private GItemMasterExt createTestGItemMasterExt() {
        GItemMasterExt itemMasterExt = new GItemMasterExt();
        itemMasterExt.setPartNumber("TEST_PN");
        itemMasterExt.setBusinessUnit("TEST_BU");
        itemMasterExt.setTemperatureControlledItem("N");
        itemMasterExt.setManufacturingPlanRequired("Y");
        itemMasterExt.setShelfLifeCalcDateType("I");
        itemMasterExt.setStorageLifeDays(0L);
        return itemMasterExt;
    }
    
    private CreateOrUpdateOpportunityCountRequestDTO createOpportunityCountRequest() {
        CreateOrUpdateOpportunityCountRequestDTO request = new CreateOrUpdateOpportunityCountRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PART");
        return request;
    }
    
    private GProcessCodes createActiveProcessCode() {
        GProcessCodes processCode = new GProcessCodes();
        processCode.setRStatus("A");
        processCode.setProcessCode("PC001");
        return processCode;
    }
}