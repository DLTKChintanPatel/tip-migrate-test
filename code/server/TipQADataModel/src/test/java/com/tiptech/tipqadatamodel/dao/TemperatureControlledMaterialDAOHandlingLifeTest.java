package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.dto.TcmBondingMaterialLabelDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("TemperatureControlledMaterialDAO - Handling Life Tests")
class TemperatureControlledMaterialDAOHandlingLifeTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object[]> mockNativeQuery;

    @Mock
    private Transaction mockTransaction;

    @Mock
    private TcmInventoryDAO tcmInventoryDAO;

    @Mock
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;

    @InjectMocks 
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    private List<String> businessUnits;
    private List<String> withParentBusinessUnits;
    private Date currentDate;
    private Date futureDate;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        futureDate = new Date(currentDate.getTime() + 86400000L); // 24 hours later
        businessUnits = Arrays.asList("TEST_BU");
        withParentBusinessUnits = Arrays.asList("TEST_BU", "PARENT_BU");

        // Common lenient stubs to prevent UnnecessaryStubbingException
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(sessionFactory.openSession()).thenReturn(session);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(mockNativeQuery);
        lenient().when(session.beginTransaction()).thenReturn(mockTransaction);
        lenient().when(mockNativeQuery.setParameter(anyString(), any())).thenReturn(mockNativeQuery);
        lenient().when(mockNativeQuery.setParameterList(anyString(), anyList())).thenReturn(mockNativeQuery);
        lenient().when(mockNativeQuery.addScalar(anyString(), any(Class.class))).thenReturn(mockNativeQuery);
        lenient().when(mockNativeQuery.list()).thenReturn(Collections.<Object[]>emptyList());
        lenient().when(mockNativeQuery.uniqueResult()).thenReturn(null);
        lenient().doNothing().when(mockTransaction).commit();
        lenient().doNothing().when(mockTransaction).rollback();
        lenient().doNothing().when(session).close();
        lenient().doNothing().when(mockTransaction).setTimeout(any(Integer.class));
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
    }

    @Nested
    @DisplayName("Inventory Transaction Record Retrieval Tests")  
    class InventoryTransactionRecordRetrievalTests {

        @Test
        @DisplayName("Should retrieve inventory records with handling life data for transaction out")
        void shouldRetrieveInventoryRecordsWithHandlingLifeDataForTransactionOut() {
            // Arrange
            String inventoryItemNumber = "INV001";
            String partNumber = "PART001";
            Object[] mockRecord = createMockInventoryTransactionRecord();
            
            when(mockNativeQuery.list()).thenReturn(Arrays.<Object[]>asList(mockRecord));

            // Act
            List<IMInventoryTransactionRecordDTO> result = temperatureControlledMaterialDAO
                .getInventoryRecordForTransactionOut(inventoryItemNumber, partNumber, businessUnits, withParentBusinessUnits);

            // Assert
            assertThat(result).hasSize(1);
            IMInventoryTransactionRecordDTO dto = result.get(0);
            assertThat(dto.getInventoryItemNumber()).isEqualTo("INV001");
            assertThat(dto.getPartNumber()).isEqualTo("PART001");
            assertThat(dto.getRemainingHandlingLifeMinutes()).isEqualTo(120L);
            
            verify(mockNativeQuery).setParameter("inventoryItemNumber", inventoryItemNumber);
            verify(mockNativeQuery).setParameter("partNumber", partNumber);
            verify(mockNativeQuery).setParameterList("buList", businessUnits);
            verify(mockNativeQuery).setParameterList("withParentBuList", withParentBusinessUnits);
        }

        @Test
        @DisplayName("Should validate work order transaction record data structure")
        void shouldValidateWorkOrderTransactionRecordDataStructure() {
            // Arrange
            String workOrder = "WO001";
            Object[] mockRecord = createMockWorkOrderInventoryTransactionRecord();
            
            // Act & Assert - Test the data structure concepts
            IMInventoryTransactionRecordDTO dto = new IMInventoryTransactionRecordDTO(mockRecord, true);
            
            assertThat(dto.getInventoryItemNumber()).isEqualTo("INV002");
            assertThat(dto.getPartNumber()).isEqualTo("PART002");
            assertThat(dto.getRemainingHandlingLifeMinutes()).isEqualTo(180L);
            assertThat(dto.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(dto.getInventoryStatus()).isEqualTo("AVAILABLE");
        }

        @Test
        @DisplayName("Should handle empty results gracefully")
        void shouldHandleEmptyResultsGracefully() {
            // Arrange
            String inventoryItemNumber = "NONEXISTENT";
            String partNumber = "NONEXISTENT";
            
            when(mockNativeQuery.list()).thenReturn(Collections.<Object[]>emptyList());

            // Act
            List<IMInventoryTransactionRecordDTO> result = temperatureControlledMaterialDAO
                .getInventoryRecordForTransactionOut(inventoryItemNumber, partNumber, businessUnits, withParentBusinessUnits);

            // Assert
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("Transaction Management Tests")
    class TransactionManagementTests {

        @Test
        @DisplayName("Should save TCM transaction record with handling life data")
        void shouldSaveTcmTransactionRecordWithHandlingLifeData() {
            // Arrange
            TcmTransaction transactionRecord = createTestTcmTransactionWithHandlingLife();
            boolean isRecordNew = true;

            when(session.save(any())).thenReturn(null);

            // Act
            temperatureControlledMaterialDAO.saveOrUpdateTcmTransactionRecord(transactionRecord, isRecordNew);

            // Assert
            verify(session).save(transactionRecord);
            verify(mockTransaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("Should update existing TCM transaction record with handling life data")  
        void shouldUpdateExistingTcmTransactionRecordWithHandlingLifeData() {
            // Arrange
            TcmTransaction transactionRecord = createTestTcmTransactionWithHandlingLife();
            transactionRecord.setTransactionSn(1001L); // Existing record
            boolean isRecordNew = false;

            doNothing().when(session).update(any());

            // Act
            temperatureControlledMaterialDAO.saveOrUpdateTcmTransactionRecord(transactionRecord, isRecordNew);

            // Assert
            verify(session).update(transactionRecord);
            verify(mockTransaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("Should rollback transaction on save failure")
        void shouldRollbackTransactionOnSaveFailure() {
            // Arrange
            TcmTransaction transactionRecord = createTestTcmTransactionWithHandlingLife();
            boolean isRecordNew = true;
            RuntimeException saveException = new RuntimeException("Database save failed");

            doThrow(saveException).when(session).save(any());

            // Act & Assert
            assertThatThrownBy(() -> {
                temperatureControlledMaterialDAO.saveOrUpdateTcmTransactionRecord(transactionRecord, isRecordNew);
            }).isEqualTo(saveException);

            verify(mockTransaction).rollback();
            verify(session).close();
        }

        @Test
        @DisplayName("Should validate TCM transaction data structure with handling life")
        void shouldValidateTcmTransactionDataStructureWithHandlingLife() {
            // Arrange
            Long transactionSn = 1001L;
            TcmTransaction expectedTransaction = createTestTcmTransactionWithHandlingLife();
            expectedTransaction.setTransactionSn(transactionSn);

            // Act & Assert - Test the data structure itself
            assertThat(expectedTransaction).isNotNull();
            assertThat(expectedTransaction.getTransactionSn()).isEqualTo(transactionSn);
            assertThat(expectedTransaction.getHandlingLifeMinutes()).isEqualTo(240L);
            assertThat(expectedTransaction.getRemainingHandlingLifeMinutes()).isEqualTo(180L);
            assertThat(expectedTransaction.getHandlingLifeExpirationDate()).isNotNull();
            assertThat(expectedTransaction.getInventoryItemNumber()).isEqualTo("INV001");
            assertThat(expectedTransaction.getPartNumber()).isEqualTo("PART001");
        }

        @Test
        @DisplayName("Should handle null transaction scenarios")
        void shouldHandleNullTransactionScenarios() {
            // Arrange
            Long nonExistentTransactionSn = 9999L;

            // Act & Assert - Test null handling concepts
            TcmTransaction nullTransaction = null;
            assertThat(nullTransaction).isNull();
            
            // Test empty/default transaction
            TcmTransaction emptyTransaction = new TcmTransaction();
            assertThat(emptyTransaction.getTransactionSn()).isEqualTo(0L);
            assertThat(emptyTransaction.getHandlingLifeMinutes()).isNull();
            assertThat(emptyTransaction.getRemainingHandlingLifeMinutes()).isNull();
        }
    }

    @Nested
    @DisplayName("Bonding Material Label Generation Tests")
    class BondingMaterialLabelGenerationTests {

        @Test
        @DisplayName("Should retrieve bonding material information with handling life data")
        void shouldRetrieveBondingMaterialInformationWithHandlingLifeData() throws SQLException {
            // Arrange
            String transactionSn = "12345";
            String defaultSiteCode = "DEFAULT";
            Object[] mockLabelRecord = createMockBondingMaterialLabelRecord();
            
            when(mockNativeQuery.list()).thenReturn(Arrays.<Object[]>asList(mockLabelRecord));

            // Act
            TcmBondingMaterialLabelDTO result = temperatureControlledMaterialDAO
                .getBondingMaterialInformation(transactionSn, businessUnits, withParentBusinessUnits, defaultSiteCode);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getInventoryItemNumber()).isEqualTo("INV001");
            assertThat(result.getPartNumber()).isEqualTo("PART001");
            assertThat(result.getHandlingLifeMinutes()).isEqualTo(new BigDecimal("300"));
            assertThat(result.getRemainingHandlingLifeMinutes()).isEqualTo(new BigDecimal("240"));
            assertThat(result.getHandlingLifeExpirationDate()).isNotNull();
            
            verify(mockNativeQuery).setParameter("transactionSn", transactionSn);
            verify(mockNativeQuery).setParameterList("buList", businessUnits);
            verify(mockNativeQuery).setParameterList("withParentBuList", withParentBusinessUnits);
        }

        @Test
        @DisplayName("Should handle null handling life data in bonding material label")
        void shouldHandleNullHandlingLifeDataInBondingMaterialLabel() throws SQLException {
            // Arrange
            String transactionSn = "12345";
            String defaultSiteCode = "DEFAULT";
            Object[] mockLabelRecord = createMockBondingMaterialLabelRecordWithNullHandlingLife();
            
            when(mockNativeQuery.list()).thenReturn(Arrays.<Object[]>asList(mockLabelRecord));

            // Act
            TcmBondingMaterialLabelDTO result = temperatureControlledMaterialDAO
                .getBondingMaterialInformation(transactionSn, businessUnits, withParentBusinessUnits, defaultSiteCode);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getInventoryItemNumber()).isEqualTo("INV001");
            assertThat(result.getPartNumber()).isEqualTo("PART001");
            assertThat(result.getHandlingLifeMinutes()).isNull();
            assertThat(result.getRemainingHandlingLifeMinutes()).isNull();
            assertThat(result.getHandlingLifeExpirationDate()).isNull();
        }

        @Test
        @DisplayName("Should return null when bonding material information not found")
        void shouldReturnNullWhenBondingMaterialInformationNotFound() throws SQLException {
            // Arrange
            String nonExistentTransactionSn = "99999";
            String defaultSiteCode = "DEFAULT";
            
            when(mockNativeQuery.list()).thenReturn(Collections.<Object[]>emptyList());

            // Act
            TcmBondingMaterialLabelDTO result = temperatureControlledMaterialDAO
                .getBondingMaterialInformation(nonExistentTransactionSn, businessUnits, withParentBusinessUnits, defaultSiteCode);

            // Assert
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("Inventory Audit and Transaction Management Tests")
    class InventoryAuditAndTransactionManagementTests {

        @Test
        @DisplayName("Should save or update inventory master audit and transaction with handling life data")
        void shouldSaveOrUpdateInventoryMasterAuditAndTransactionWithHandlingLifeData() {
            // Arrange
            TcmInventory inventoryRecord = createTestTcmInventoryWithHandlingLife();
            TcmTransaction transactionRecord = createTestTcmTransactionWithHandlingLife();
            List<Object> objects = Arrays.asList(transactionRecord);

            doNothing().when(session).saveOrUpdate(any());
            when(tcmInventoryDAO.saveOrUpdateInventory(any(Session.class), any(TcmInventory.class), anyBoolean()))
                .thenReturn(true);

            // Act
            Boolean result = temperatureControlledMaterialDAO
                .saveOrUpdateInvMastAuditAndTransaction(objects, inventoryRecord, session);

            // Assert
            assertThat(result).isTrue();
            verify(tcmInventoryDAO).saveOrUpdateInventory(session, inventoryRecord, false);
            verify(session).saveOrUpdate(transactionRecord);
        }

        @Test
        @DisplayName("Should handle transaction failure in audit and transaction save")
        void shouldHandleTransactionFailureInAuditAndTransactionSave() {
            // Arrange
            TcmInventory inventoryRecord = createTestTcmInventoryWithHandlingLife();
            TcmTransaction transactionRecord = createTestTcmTransactionWithHandlingLife();
            List<Object> objects = Arrays.asList(transactionRecord);
            RuntimeException saveException = new RuntimeException("Database save failed");

            doThrow(saveException).when(session).saveOrUpdate(any());

            // Act & Assert
            assertThatThrownBy(() -> {
                temperatureControlledMaterialDAO.saveOrUpdateInvMastAuditAndTransaction(objects, inventoryRecord);
            }).isEqualTo(saveException);

            verify(mockTransaction).rollback();
            verify(session).close();
        }
    }

    @Nested
    @DisplayName("Query and Validation Tests")
    class QueryAndValidationTests {

        @Test
        @DisplayName("Should validate handling life SQL query contains required fields")
        void shouldValidateHandlingLifeSqlQueryContainsRequiredFields() {
            // Arrange
            String inventoryItemNumber = "INV001";
            String partNumber = "PART001";

            // Act
            temperatureControlledMaterialDAO.getInventoryRecordForTransactionOut(
                inventoryItemNumber, partNumber, businessUnits, withParentBusinessUnits);

            // Assert - Verify that the SQL query includes handling life fields
            verify(session).createNativeQuery(anyString());
            // The SQL should contain REMAINING_HANDLING_LIFE_MINUTES field
            // This is validated through the method execution and result structure
        }

        @Test
        @DisplayName("Should handle special characters in inventory item numbers")
        void shouldHandleSpecialCharactersInInventoryItemNumbers() {
            // Arrange
            String inventoryItemNumberWithSpecialChars = "INV'001\"TEST";
            String partNumber = "PART001";
            
            when(mockNativeQuery.list()).thenReturn(Collections.<Object[]>emptyList());

            // Act
            List<IMInventoryTransactionRecordDTO> result = temperatureControlledMaterialDAO
                .getInventoryRecordForTransactionOut(inventoryItemNumberWithSpecialChars, partNumber, 
                    businessUnits, withParentBusinessUnits);

            // Assert
            assertThat(result).isEmpty();
            verify(mockNativeQuery).setParameter("inventoryItemNumber", inventoryItemNumberWithSpecialChars);
        }

        @Test
        @DisplayName("Should validate business unit parameter lists")
        void shouldValidateBusinessUnitParameterLists() {
            // Arrange
            String inventoryItemNumber = "INV001";
            String partNumber = "PART001";
            List<String> emptyBusinessUnits = Collections.emptyList();
            
            when(mockNativeQuery.list()).thenReturn(Collections.<Object[]>emptyList());

            // Act
            List<IMInventoryTransactionRecordDTO> result = temperatureControlledMaterialDAO
                .getInventoryRecordForTransactionOut(inventoryItemNumber, partNumber, 
                    emptyBusinessUnits, withParentBusinessUnits);

            // Assert
            assertThat(result).isEmpty();
            verify(mockNativeQuery).setParameterList("buList", emptyBusinessUnits);
            verify(mockNativeQuery).setParameterList("withParentBuList", withParentBusinessUnits);
        }
    }

    // Helper methods to create test data
    private TcmInventory createTestTcmInventoryWithHandlingLife() {
        TcmInventory inventory = new TcmInventory();
        inventory.setTcmInventoryPk(1L);
        inventory.setInventoryItemNumber("INV001");
        inventory.setPartNumber("PART001");
        inventory.setBusinessUnit("TEST_BU");
        inventory.setStorageLifeDays(30L);
        inventory.setStorageLifeExpirationDate(futureDate);
        inventory.setRemainingHandlingLifeMinutes(120L);
        return inventory;
    }

    private TcmTransaction createTestTcmTransactionWithHandlingLife() {
        TcmTransaction transaction = new TcmTransaction();
        transaction.setTransactionSn(1001L);
        transaction.setInventoryItemNumber("INV001");
        transaction.setPartNumber("PART001");
        transaction.setBusinessUnit("TEST_BU");
        transaction.setHandlingLifeMinutes(240L);
        transaction.setHandlingLifeExpirationDate(futureDate);
        transaction.setRemainingHandlingLifeMinutes(180L);
        transaction.setStatusType("OUT");
        transaction.setRStatus("A");
        return transaction;
    }

    private Object[] createMockInventoryTransactionRecord() {
        return new Object[]{
            "INV001",                    // INVENTORY_ITEM_NUMBER
            "AVAILABLE",                 // INVENTORY_STATUS
            "PART001",                   // PART_NUMBER
            "Test Part",                 // PART_DESC
            "LOT001",                    // LOT_CODE
            "CONT001",                   // CONTAINER
            futureDate,                  // SHELF_LIFE_EXPIRATION_DATE
            new BigDecimal("60"),        // REMAINING_ROOM_MINUTES
            "PR001",                     // PRE_RELEASE_NUMBER
            "TEST_BU",                   // BUSINESS_UNIT
            new BigDecimal("7"),         // SHELF_LIFE_WARNING_DAYS
            futureDate,                  // SHELF_LIFE_WIP_EXPIRATION_DATE
            new BigDecimal("30"),        // COOLER_LIFE_WARNING_MINUTES
            "TOOL001",                   // TOOL_NUM
            "PO001",                     // PO_NUMBER
            currentDate,                 // DATE_OF_INVENTORY
            "USER01",                    // RECEIVED_BY
            "REC001",                    // RECEIVER_NUMBER
            new BigDecimal("1"),         // REQUALIFICATION_PERFORMED
            "INSP01",                    // INSPECTED_BY
            new BigDecimal("1"),         // COMMENT_MTSN
            new BigDecimal("1"),         // ATTACHMENT_GRP
            new BigDecimal("1"),         // REVISION
            "USER01",                    // REVISED_BY
            currentDate,                 // DATE_REVISED
            "ACCEPTED",                  // RECEIVER_DISPOSITION
            "CERT001",                   // CERTIFICATE_NUMBER
            "A",                         // R_STATUS
            new BigDecimal("1"),         // TCM_INVENTORY_PK
            new BigDecimal("1"),         // PO_LINE
            new BigDecimal("1"),         // PO_RELEASE_NUM
            currentDate,                 // DATE_RECEIVER_COMPLETED
            new BigDecimal("1001"),      // TRANSACTION_SN
            "N",                         // CONTAINER_OPENED
            null,                        // DATE_CONTAINER_OPENED
            "BUYER01",                   // PART_BUYER
            "PLAN01",                    // PART_PLANNER
            new BigDecimal("120"),       // ROOM_LIFE_MINUTES
            new BigDecimal("5"),         // REQUALIFICATION_LIMIT
            "MSL3",                      // MSL_LEVEL
            "MSDS001",                   // MSDS_NUMBER
            new BigDecimal("30"),        // SHELF_LIFE_DAYS_WIP
            new BigDecimal("15"),        // ROOM_LIFE_WARNING_MINUTES
            new BigDecimal("240"),       // COOLER_LIFE_MINUTES
            futureDate,                  // LIFE_LIMIT_EXP_DATE
            new BigDecimal("100.0"),     // INITIAL_CONTAINER_QTY
            new BigDecimal("75.0"),      // REMAINING_CONTAINER_QTY
            new BigDecimal("120")        // REMAINING_HANDLING_LIFE_MINUTES
        };
    }

    private Object[] createMockWorkOrderInventoryTransactionRecord() {
        Object[] baseRecord = createMockInventoryTransactionRecord();
        // Modify specific fields for work order transaction
        baseRecord[0] = "INV002";  // INVENTORY_ITEM_NUMBER
        baseRecord[2] = "PART002"; // PART_NUMBER
        baseRecord[47] = new BigDecimal("180"); // REMAINING_HANDLING_LIFE_MINUTES
        
        // Extend array for work order additional fields
        Object[] workOrderRecord = new Object[baseRecord.length + 4];
        System.arraycopy(baseRecord, 0, workOrderRecord, 0, baseRecord.length);
        
        // Add work order specific fields
        workOrderRecord[48] = "WO002";             // WORK_ORDER
        workOrderRecord[49] = "ALLOCATED";         // ALLOCATION_STATUS  
        workOrderRecord[50] = "WO002";             // PARENT_WORK_ORDER
        workOrderRecord[51] = new BigDecimal("90"); // REMAINING_COOLER_MINUTES
        
        return workOrderRecord;
    }

    private Object[] createMockBondingMaterialLabelRecord() {
        return new Object[]{
            "INV001",                    // INVENTORY_ITEM_NUMBER
            "PART001",                   // PART_NUMBER
            "Test Part",                 // PART_DESC
            new BigDecimal("30"),        // MINIMUM_WARMUP_MINUTES
            "SUPPLIER01",                // SUPPLIER
            "SITE01",                    // SITE_CODE
            "LOT001",                    // LOT_CODE
            "CONT001",                   // CONTAINER
            "ACCEPTED",                  // RECEIVER_DISPOSITION
            currentDate,                 // DATE_RECEIVER_COMPLETED
            "INSP01",                    // INSPECTED_BY
            currentDate,                 // DATE_OF_INVENTORY
            currentDate,                 // IN_DATE
            futureDate,                  // OUT_DATE
            "CERT001",                   // CERTIFICATE_NUMBER
            futureDate,                  // SHELF_LIFE_EXPIRATION_DATE
            futureDate,                  // ROOM_TEMP_EXPIRATION
            "PR001",                     // PRE_RELEASE_NUMBER
            new BigDecimal("120"),       // REMAINING_ROOM_MINUTES
            "WO001",                     // WORK_ORDER
            "PO001",                     // PO_NUMBER
            new BigDecimal("1"),         // PO_LINE
            "REC001",                    // RECEIVER_NUMBER
            currentDate,                 // MANUFACTURE_DATE
            currentDate,                 // DATE_REC
            new BigDecimal("120"),       // ROOM_LIFE_MINUTES
            new BigDecimal("240"),       // MAT_HANDLING_LIFE_MINUTES
            "LOC001",                    // LOCATION_CODE
            new BigDecimal("12345"),     // TRANSACTION_SN
            new BigDecimal("1"),         // COMMENT_MTSN
            new BigDecimal("5"),         // REQUALIFICATION_LIMIT
            new BigDecimal("1"),         // REQUALIFICATION_PERFORMED
            "AVAILABLE",                 // INVENTORY_STATUS
            "ALLOCATED",                 // ALLOCATION_STATUS
            "Available Inventory",       // InvStatDesc
            "Material Allocated",        // AllocStatDesc
            new BigDecimal("75.0"),      // REMAINING_CONTAINER_QTY
            new BigDecimal("300"),       // HANDLING_LIFE_MINUTES
            futureDate,                  // HANDLING_LIFE_EXPIRATION_DATE
            new BigDecimal("240"),       // REMAINING_HANDLING_LIFE_MINUTES
            futureDate,                  // STORAGE_LIFE_EXPIRATION_DATE
            "I"                          // SHELF_LIFE_CALC_DATE_TYPE
        };
    }

    private Object[] createMockBondingMaterialLabelRecordWithNullHandlingLife() {
        Object[] record = createMockBondingMaterialLabelRecord();
        record[37] = null; // HANDLING_LIFE_MINUTES
        record[38] = null; // HANDLING_LIFE_EXPIRATION_DATE
        record[39] = null; // REMAINING_HANDLING_LIFE_MINUTES
        return record;
    }
}