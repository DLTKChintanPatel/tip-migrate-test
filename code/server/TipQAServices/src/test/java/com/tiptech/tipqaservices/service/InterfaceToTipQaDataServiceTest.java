package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for processTransactionTypeReceive method in InterfaceToTipQaDataService.
 * This covers PBI-2052789: RI - Processing of ASN Receivers with Partial Shipments.
 * 
 * Tests cover key scenarios including:
 * - New receiver processing
 * - Combined receiver processing (Oracle)
 * - Partial shipment handling
 * - Different MRP types (ORACLE, TIPQA, SAP, D365)
 */
@DisplayName("InterfaceToTipQaDataService - processTransactionTypeReceive Tests")
class InterfaceToTipQaDataServiceTest extends BaseServiceTest {

    @InjectMocks
    private InterfaceToTipQaDataService interfaceToTipQaDataService;

    // Core DAOs needed for testing
    @Mock private BusinessUnitDAO businessUnitDAO;
    @Mock private StgItemMasterDAO stgItemMasterDAO;
    @Mock private StgReceiverDAO stgReceiverDAO;
    @Mock private RiRecordDAO riRecordDAO;
    @Mock private ReceivingDAO receivingDAO;
    @Mock private SrReceiverDAO srReceiverDAO;
    @Mock private RiPoLineShipmentDAO riPoLineShipmentDAO;
    @Mock private WarehouseDAO warehouseDAO;
    @Mock private StgCommCodeDAO stgCommCodeDAO;
    @Mock private GCommCodeDAO gCommCodeDAO;
    @Mock private RiSetupDAO riSetupDAO;

    // Test data
    private StgReceiver testStgReceiver;
    private List<RiRecord> testReceiversToAutomate;
    private String testUniqueIdentifier;
    private InterfaceAgentLogDTO testInterfaceAgentLogDTO;
    private Map<String, Integer> testReceiverDatesCountMap;
    private AgentInfoDTO testAgentInfo;
    private GBusinessUnit testGBusinessUnit;

    @BeforeEach
    void setUp() {
        setupTestData();
        setupCommonMocks();
    }

    private void setupTestData() {
        // Initialize StgReceiver
        testStgReceiver = new StgReceiver();
        testStgReceiver.setReceiverNum("RCV123456");
        testStgReceiver.setPartNumber("PN123456");
        testStgReceiver.setLotQty(new BigDecimal("100.00"));
        testStgReceiver.setBusinessUnit(getTestBusinessUnit());
        testStgReceiver.setHostOrderNumber("HO123456");
        testStgReceiver.setInspRequired("T");
        testStgReceiver.setInspOrigin("R");
        testStgReceiver.setTransType("A");
        testStgReceiver.setPoNumber("PO123456");
        testStgReceiver.setLineNumber(1L);
        testStgReceiver.setShipmentNum(1L);
        testStgReceiver.setSupplier("SUPPLIER001");
        testStgReceiver.setWarehouse("WH001");
        testStgReceiver.setCountry("US");

        // Initialize other test objects
        testReceiversToAutomate = new ArrayList<>();
        testUniqueIdentifier = "UNIQUE123";
        testReceiverDatesCountMap = new HashMap<>();
        testReceiverDatesCountMap.put("RCV123456", 1);

        // Initialize AgentInfo
        testAgentInfo = new AgentInfoDTO();
        testAgentInfo.setBusinessUnit(getTestBusinessUnit());
        testAgentInfo.setMrpType("ORACLE");
        
        InterfaceOptions interfaceOptions = new InterfaceOptions();
        OracleToQAOptions oracleOptions = new OracleToQAOptions();
        oracleOptions.CombineReceivers = false;
        oracleOptions.prefixReceiver = false;
        interfaceOptions.oracleToQAOptions = oracleOptions;
        testAgentInfo.setInterfaceOptions(interfaceOptions);

        // Initialize InterfaceAgentLogDTO
        testInterfaceAgentLogDTO = new InterfaceAgentLogDTO();
        testInterfaceAgentLogDTO.setAgentInfo(testAgentInfo);
        testInterfaceAgentLogDTO.setLogId(1L);
        testInterfaceAgentLogDTO.setLogs(new ArrayList<>());

        // Initialize GBusinessUnit
        testGBusinessUnit = new GBusinessUnit();
        testGBusinessUnit.setBusinessUnit(getTestBusinessUnit());
        testGBusinessUnit.setParentBu("PARENT_BU");
    }

    private void setupCommonMocks() {
        // Common mock setups
        when(businessUnitDAO.getGBusinessUnit(getTestBusinessUnit())).thenReturn(testGBusinessUnit);
        
        // Mock item master list (empty by default)
        when(stgItemMasterDAO.getItemMasterListFromAllCBUByPn(any(), eq("PN123456")))
            .thenReturn(new ArrayList<>());
        
        // Mock RiSetup
        RiSetup mockRiSetup = new RiSetup();
        mockRiSetup.setDfltKeyRelVal("DEFAULT_KEY");
        mockRiSetup.setCountry("US");
        when(riSetupDAO.getSiConfig(getTestBusinessUnit())).thenReturn(mockRiSetup);

        // Mock warehouse list
        when(warehouseDAO.getWarehouse(eq("WH001"), any())).thenReturn(Arrays.asList(new GWarehouse()));
        
        // Mock commodity code
        GCommCode mockCommCode = new GCommCode();
        mockCommCode.setGCommCodePk(1);
        when(stgCommCodeDAO.getCommodityCode(any(), any())).thenReturn(mockCommCode);
    }

    @Nested
    @DisplayName("New Receiver Processing Tests")
    class NewReceiverProcessingTests {

        @Test
        @DisplayName("Should successfully process new receiver with basic data")
        void shouldSuccessfullyProcessNewReceiverWithBasicData() throws Exception {
            // Arrange
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);
            when(riRecordDAO.receiverPreviouslyCombined("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(false);
            when(srReceiverDAO.getSrReciverRecordbyHostOrderNumber(eq("RCV123456"), eq("HO123456"), any()))
                .thenReturn(null);
            when(srReceiverDAO.getSrReciverRecord(eq("RCV123456"), eq(1L), any()))
                .thenReturn(null);

            // Act
            Boolean result = invokeProcessTransactionTypeReceive();

            // Assert
            assertTrue(result, "Should return true for successful new receiver processing");
            verify(receivingDAO).saveRiRecord(any(RiRecord.class));
            verify(srReceiverDAO).updateSaveSrReceiver(any(SrReceiver.class), eq(true));
            assertThat(testReceiversToAutomate).hasSize(1);
        }

        @Test
        @DisplayName("Should set correct initial values for new receiver")
        void shouldSetCorrectInitialValuesForNewReceiver() throws Exception {
            // Arrange
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);
            when(riRecordDAO.receiverPreviouslyCombined("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(false);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getRStatus()).isEqualTo("A");
                assertThat(riRecord.getInspStatus()).isEqualTo("W");
                assertThat(riRecord.getFromHost()).isEqualTo("T");
                assertThat(riRecord.getStepOrder()).isEqualTo(1L);
                assertThat(riRecord.getRevision()).isEqualTo(1);
                assertThat(riRecord.getLotQty()).isEqualTo(new BigDecimal("100.00"));
                assertThat(riRecord.getQtyOpen()).isEqualTo(new BigDecimal("100.00"));
                assertThat(riRecord.getAutoReceiver()).isEqualTo("F");
                return true;
            }));
        }

        @Test
        @DisplayName("Should handle inspection not required scenario")
        void shouldHandleInspectionNotRequiredScenario() throws Exception {
            // Arrange
            testStgReceiver.setInspRequired("F");
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getInspStatus()).isEqualTo("C");
                assertThat(riRecord.getInspBy()).isEqualTo("SYSTEM");
                assertThat(riRecord.getQtyOpen()).isEqualTo(BigDecimal.ZERO);
                assertThat(riRecord.getQtyAccepted()).isEqualTo(new BigDecimal("100.00"));
                return true;
            }));
        }
    }

    @Nested
    @DisplayName("Combined Receiver Processing Tests")
    class CombinedReceiverProcessingTests {

        @BeforeEach
        void setupCombinedReceiverTest() {
            // Enable combined receiver processing for Oracle
            testAgentInfo.getInterfaceOptions().oracleToQAOptions.CombineReceivers = true;
            testStgReceiver.setInspOrigin("R"); // Not "I"
            testStgReceiver.setInspRequired("T"); // Required for combination
        }

        @Test
        @DisplayName("Should successfully combine receivers when conditions are met")
        void shouldSuccessfullyCombineReceiversWhenConditionsMet() throws Exception {
            // Arrange
            RiRecord existingRiRecord = createExistingRiRecord();
            existingRiRecord.setReceiverNum("RCV000001"); // Different receiver number
            existingRiRecord.setLotQty(new BigDecimal("50.00"));

            when(stgReceiverDAO.getCombineRecord(eq(testStgReceiver), eq(false), any()))
                .thenReturn(existingRiRecord);
            when(riRecordDAO.receiverPreviouslyCombined("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(false);

            // Act
            Boolean result = invokeProcessTransactionTypeReceive();

            // Assert
            assertTrue(result, "Should return true for successful combined receiver processing");
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getHostOrderNumber()).isEqualTo("MULTIPLE");
                assertThat(riRecord.getLotQty()).isEqualTo(new BigDecimal("150.00")); // 50 + 100
                return true;
            }));
        }

        @Test
        @DisplayName("Should not combine when receiver has same number as existing")
        void shouldNotCombineWhenReceiverHasSameNumberAsExisting() throws Exception {
            // Arrange
            RiRecord existingRiRecord = createExistingRiRecord();
            existingRiRecord.setReceiverNum("RCV123456"); // Same receiver number

            when(stgReceiverDAO.getCombineRecord(eq(testStgReceiver), eq(false), any()))
                .thenReturn(existingRiRecord);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getHostOrderNumber()).isNotEqualTo("MULTIPLE");
                return true;
            }));
        }
    }

    @Nested
    @DisplayName("Existing Receiver Update Tests")
    class ExistingReceiverUpdateTests {

        @Test
        @DisplayName("Should update existing receiver with waiting status")
        void shouldUpdateExistingReceiverWithWaitingStatus() throws Exception {
            // Arrange
            RiRecord existingRiRecord = createExistingRiRecord();
            existingRiRecord.setInspStatus("W");
            existingRiRecord.setLotQty(new BigDecimal("50.00"));
            existingRiRecord.setQtyAccepted(BigDecimal.ZERO);
            existingRiRecord.setQtyRejected(BigDecimal.ZERO);
            existingRiRecord.setQtyScrap(BigDecimal.ZERO);
            existingRiRecord.setQtyMrb(BigDecimal.ZERO);
            existingRiRecord.setQtyDestroyed(BigDecimal.ZERO);

            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(existingRiRecord);
            when(riRecordDAO.receiverPreviouslyCombined("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(false);

            // Act
            Boolean result = invokeProcessTransactionTypeReceive();

            // Assert
            assertTrue(result, "Should return true for successful existing receiver update");
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getLotQty()).isEqualTo(new BigDecimal("100.00"));
                assertThat(riRecord.getQtyOpen()).isEqualTo(new BigDecimal("100.00"));
                return true;
            }));
        }

        @Test
        @DisplayName("Should mark receiver as inactive when transaction type is delete")
        void shouldMarkReceiverAsInactiveWhenTransactionTypeIsDelete() throws Exception {
            // Arrange
            testStgReceiver.setTransType("D");
            RiRecord existingRiRecord = createExistingRiRecord();
            existingRiRecord.setInspStatus("W");

            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(existingRiRecord);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                assertThat(riRecord.getRStatus()).isEqualTo("I");
                return true;
            }));
        }
    }

    @Nested
    @DisplayName("MRP Type Specific Tests")
    class MrpTypeSpecificTests {

        @ParameterizedTest
        @ValueSource(strings = {"TIPQA", "SAP", "D365"})
        @DisplayName("Should not process SR receiver for TIPQA, SAP, and D365 MRP types")
        void shouldNotProcessSrReceiverForSpecificMrpTypes(String mrpType) throws Exception {
            // Arrange
            testAgentInfo.setMrpType(mrpType);
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(srReceiverDAO, never()).updateSaveSrReceiver(any(SrReceiver.class), anyBoolean());
        }

        @Test
        @DisplayName("Should process SR receiver for Oracle MRP type")
        void shouldProcessSrReceiverForOracleMrpType() throws Exception {
            // Arrange
            testAgentInfo.setMrpType("ORACLE");
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);
            when(srReceiverDAO.getSrReciverRecord(eq("RCV123456"), eq(1L), any()))
                .thenReturn(null);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(srReceiverDAO).updateSaveSrReceiver(any(SrReceiver.class), eq(true));
        }
    }

    @Nested
    @DisplayName("Partial Shipment Handling Tests")
    class PartialShipmentHandlingTests {

        @Test
        @DisplayName("Should handle partial shipment with SR receiver record")
        void shouldHandlePartialShipmentWithSrReceiverRecord() throws Exception {
            // Arrange
            SrReceiver existingSrReceiver = new SrReceiver();
            existingSrReceiver.setLotQty(new BigDecimal("30.00")); // Partial shipment quantity
            
            when(riRecordDAO.getRiRecordByReceiverNum("RCV123456", getTestBusinessUnit(), "HO123456"))
                .thenReturn(null);
            when(srReceiverDAO.getSrReciverRecordbyHostOrderNumber(eq("RCV123456"), eq("HO123456"), any()))
                .thenReturn(existingSrReceiver);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                // Should subtract SR receiver quantity from lot quantity: 100 - 30 = 70
                assertThat(riRecord.getLotQty()).isEqualTo(new BigDecimal("70.00"));
                return true;
            }));
        }

        @Test
        @DisplayName("Should handle partial shipment in combined receiver scenario")
        void shouldHandlePartialShipmentInCombinedReceiverScenario() throws Exception {
            // Arrange
            testAgentInfo.getInterfaceOptions().oracleToQAOptions.CombineReceivers = true;
            
            RiRecord existingRiRecord = createExistingRiRecord();
            existingRiRecord.setReceiverNum("RCV000001");
            existingRiRecord.setLotQty(new BigDecimal("50.00"));
            
            SrReceiver existingSrReceiver = new SrReceiver();
            existingSrReceiver.setLotQty(new BigDecimal("20.00"));

            when(stgReceiverDAO.getCombineRecord(eq(testStgReceiver), eq(false), any()))
                .thenReturn(existingRiRecord);
            when(srReceiverDAO.getSrReciverRecordbyHostOrderNumber(eq("RCV123456"), eq("HO123456"), any()))
                .thenReturn(existingSrReceiver);

            // Act
            invokeProcessTransactionTypeReceive();

            // Assert
            verify(receivingDAO).saveRiRecord(argThat(riRecord -> {
                // Combined quantity (50 + 100) minus SR receiver quantity (20) = 130
                assertThat(riRecord.getLotQty()).isEqualTo(new BigDecimal("130.00"));
                return true;
            }));
        }
    }

    // Helper methods

    private Boolean invokeProcessTransactionTypeReceive() throws Exception {
        // Use reflection to call the private method
        Method method = InterfaceToTipQaDataService.class
            .getDeclaredMethod("processTransactionTypeReceive", 
                StgReceiver.class, List.class, String.class, 
                InterfaceAgentLogDTO.class, Map.class);
        method.setAccessible(true);
        return (Boolean) method.invoke(interfaceToTipQaDataService, 
            testStgReceiver, testReceiversToAutomate, testUniqueIdentifier, 
            testInterfaceAgentLogDTO, testReceiverDatesCountMap);
    }

    private RiRecord createExistingRiRecord() {
        RiRecord riRecord = new RiRecord();
        riRecord.setReceiverNum("RCV123456");
        riRecord.setBusinessUnit(getTestBusinessUnit());
        riRecord.setHostOrderNumber("HO123456");
        riRecord.setRStatus("A");
        riRecord.setInspStatus("W");
        riRecord.setLotQty(new BigDecimal("50.00"));
        riRecord.setQtyOpen(new BigDecimal("50.00"));
        riRecord.setQtyAccepted(BigDecimal.ZERO);
        riRecord.setQtyRejected(BigDecimal.ZERO);
        riRecord.setQtyScrap(BigDecimal.ZERO);
        riRecord.setQtyMrb(BigDecimal.ZERO);
        riRecord.setQtyDestroyed(BigDecimal.ZERO);
        riRecord.setCountry("US");
        riRecord.setPoNumber("PO123456");
        riRecord.setLineNumber(1L);
        riRecord.setPartNumber("PN123456");
        return riRecord;
    }
}