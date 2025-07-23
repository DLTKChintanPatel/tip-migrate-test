package com.tiptech.tipqaservices.dto;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@DisplayName("AuditTrailResponseDTO Tests")
class AuditTrailResponseDTOTest {

    private AuditTrailResponseDTO auditTrailResponseDTO;

    @BeforeEach
    void setUp() {
        auditTrailResponseDTO = new AuditTrailResponseDTO();
    }

    @Nested
    @DisplayName("Constructor and Basic Properties")
    class ConstructorAndBasicProperties {

        @Test
        @DisplayName("should create instance with default values")
        void shouldCreateInstanceWithDefaultValues() {
            // When
            AuditTrailResponseDTO dto = new AuditTrailResponseDTO();

            // Then
            assertNotNull(dto);
            assertNull(dto.getAuditTrailRecords());
        }

        @Test
        @DisplayName("should inherit from BaseDTO")
        void shouldInheritFromBaseDTO() {
            // When
            AuditTrailResponseDTO dto = new AuditTrailResponseDTO();

            // Then
            assertNotNull(dto);
            // Verify that it inherits BaseDTO properties like message
            dto.setMessage("Test message");
            assertEquals("Test message", dto.getMessage());
        }
    }

    @Nested
    @DisplayName("Audit Trail Records Tests")
    class AuditTrailRecordsTests {

        @Test
        @DisplayName("should set and get audit trail records")
        void shouldSetAndGetAuditTrailRecords() {
            // Given
            List<AuditTrailRecordDTO> records = createMockAuditTrailRecords();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);

            // Then
            assertEquals(records, auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(2);
        }

        @Test
        @DisplayName("should handle null audit trail records")
        void shouldHandleNullAuditTrailRecords() {
            // When
            auditTrailResponseDTO.setAuditTrailRecords(null);

            // Then
            assertNull(auditTrailResponseDTO.getAuditTrailRecords());
        }

        @Test
        @DisplayName("should handle empty audit trail records list")
        void shouldHandleEmptyAuditTrailRecordsList() {
            // Given
            List<AuditTrailRecordDTO> emptyRecords = new ArrayList<>();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(emptyRecords);

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertTrue(auditTrailResponseDTO.getAuditTrailRecords().isEmpty());
        }

        @Test
        @DisplayName("should handle single audit trail record")
        void shouldHandleSingleAuditTrailRecord() {
            // Given
            AuditTrailRecordDTO record = createMockAuditTrailRecord("GWorkOrdersAudit");
            List<AuditTrailRecordDTO> records = Arrays.asList(record);

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(1);
            assertEquals("GWorkOrdersAudit", auditTrailResponseDTO.getAuditTrailRecords().get(0).getTableName());
        }

        @Test
        @DisplayName("should handle multiple audit trail records")
        void shouldHandleMultipleAuditTrailRecords() {
            // Given
            List<AuditTrailRecordDTO> records = createMockAuditTrailRecords();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(2);
            assertEquals("GWorkOrdersAudit", auditTrailResponseDTO.getAuditTrailRecords().get(0).getTableName());
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", auditTrailResponseDTO.getAuditTrailRecords().get(1).getTableName());
        }
    }

    @Nested
    @DisplayName("Work Order Audit Trail Tests")
    class WorkOrderAuditTrailTests {

        @Test
        @DisplayName("should handle work order audit trail response")
        void shouldHandleWorkOrderAuditTrailResponse() {
            // Given
            AuditTrailRecordDTO workOrderRecord = createMockAuditTrailRecord("GWorkOrdersAudit");
            workOrderRecord.setColumnNames(createWorkOrderColumns());
            workOrderRecord.setRowData(createWorkOrderRowData());
            workOrderRecord.setMemoAttachments(createWorkOrderMemoAttachments());

            List<AuditTrailRecordDTO> records = Arrays.asList(workOrderRecord);

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);
            auditTrailResponseDTO.setMessage("Work Order Audit Trail Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(1);
            assertEquals("Work Order Audit Trail Retrieved Successfully", auditTrailResponseDTO.getMessage());

            AuditTrailRecordDTO record = auditTrailResponseDTO.getAuditTrailRecords().get(0);
            assertEquals("GWorkOrdersAudit", record.getTableName());
            assertNotNull(record.getColumnNames());
            assertNotNull(record.getRowData());
            assertNotNull(record.getMemoAttachments());
        }

        @Test
        @DisplayName("should handle work order with operation steps audit trail response")
        void shouldHandleWorkOrderWithOperationStepsAuditTrailResponse() {
            // Given
            AuditTrailRecordDTO workOrderRecord = createMockAuditTrailRecord("GWorkOrdersAudit");
            AuditTrailRecordDTO operationStepsRecord = createMockAuditTrailRecord("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL");

            List<AuditTrailRecordDTO> records = Arrays.asList(workOrderRecord, operationStepsRecord);

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);
            auditTrailResponseDTO.setMessage("Combined Audit Trail Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(2);
            assertEquals("Combined Audit Trail Retrieved Successfully", auditTrailResponseDTO.getMessage());

            assertEquals("GWorkOrdersAudit", auditTrailResponseDTO.getAuditTrailRecords().get(0).getTableName());
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", auditTrailResponseDTO.getAuditTrailRecords().get(1).getTableName());
        }
    }

    @Nested
    @DisplayName("Operation Steps Audit Trail Tests")
    class OperationStepsAuditTrailTests {

        @Test
        @DisplayName("should handle operation steps audit trail response")
        void shouldHandleOperationStepsAuditTrailResponse() {
            // Given
            AuditTrailRecordDTO operationStepsRecord = createMockAuditTrailRecord("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL");
            operationStepsRecord.setColumnNames(createOperationStepsColumns());
            operationStepsRecord.setRowData(createOperationStepsRowData());
            operationStepsRecord.setMemoAttachments(createOperationStepsMemoAttachments());

            List<AuditTrailRecordDTO> records = Arrays.asList(operationStepsRecord);

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);
            auditTrailResponseDTO.setMessage("Operation Steps Audit Trail Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(1);
            assertEquals("Operation Steps Audit Trail Retrieved Successfully", auditTrailResponseDTO.getMessage());

            AuditTrailRecordDTO record = auditTrailResponseDTO.getAuditTrailRecords().get(0);
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", record.getTableName());
            assertNotNull(record.getColumnNames());
            assertNotNull(record.getRowData());
            assertNotNull(record.getMemoAttachments());
        }

        @Test
        @DisplayName("should handle multiple operation steps audit trail response")
        void shouldHandleMultipleOperationStepsAuditTrailResponse() {
            // Given
            AuditTrailRecordDTO record = createMockAuditTrailRecord("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL");
            record.setRowData(createMultipleOperationStepsRowData());

            List<AuditTrailRecordDTO> records = Arrays.asList(record);

            // When
            auditTrailResponseDTO.setAuditTrailRecords(records);

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(1);

            AuditTrailRecordDTO auditRecord = auditTrailResponseDTO.getAuditTrailRecords().get(0);
            assertNotNull(auditRecord.getRowData());
            assertThat(auditRecord.getRowData()).hasSize(3); // Multiple operation steps
        }
    }

    @Nested
    @DisplayName("Other Module Audit Trail Tests")
    class OtherModuleAuditTrailTests {

        @Test
        @DisplayName("should handle APQ module audit trail response")
        void shouldHandleAPQModuleAuditTrailResponse() {
            // Given
            List<AuditTrailRecordDTO> apqRecords = createAPQAuditTrailRecords();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(apqRecords);
            auditTrailResponseDTO.setMessage("APQ Audit Trail Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(4);
            assertEquals("APQ Audit Trail Retrieved Successfully", auditTrailResponseDTO.getMessage());

            List<String> expectedTableNames = Arrays.asList("ADV_PRODUCT_QUALITY", "PROCESSING", "TASK_PLANNING", "CLOSURE");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), auditTrailResponseDTO.getAuditTrailRecords().get(i).getTableName());
            }
        }

        @Test
        @DisplayName("should handle Item Master module audit trail response")
        void shouldHandleItemMasterModuleAuditTrailResponse() {
            // Given
            List<AuditTrailRecordDTO> itemMasterRecords = createItemMasterAuditTrailRecords();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(itemMasterRecords);
            auditTrailResponseDTO.setMessage("Item Master Audit Trail Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(3);
            assertEquals("Item Master Audit Trail Retrieved Successfully", auditTrailResponseDTO.getMessage());

            List<String> expectedTableNames = Arrays.asList("PART_NUMBER", "SERIAL_NUMBER_CONTROL", "INTEGRATION");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), auditTrailResponseDTO.getAuditTrailRecords().get(i).getTableName());
            }
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should handle error response with message")
        void shouldHandleErrorResponseWithMessage() {
            // Given
            String errorMessage = "REQUEST_PARAMS_INVALID";

            // When
            auditTrailResponseDTO.setMessage(errorMessage);
            auditTrailResponseDTO.setAuditTrailRecords(new ArrayList<>());

            // Then
            assertEquals(errorMessage, auditTrailResponseDTO.getMessage());
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertTrue(auditTrailResponseDTO.getAuditTrailRecords().isEmpty());
        }

        @Test
        @DisplayName("should handle database error response")
        void shouldHandleDatabaseErrorResponse() {
            // Given
            String errorMessage = "Database connection failed";

            // When
            auditTrailResponseDTO.setMessage(errorMessage);
            auditTrailResponseDTO.setAuditTrailRecords(null);

            // Then
            assertEquals(errorMessage, auditTrailResponseDTO.getMessage());
            assertNull(auditTrailResponseDTO.getAuditTrailRecords());
        }

        @Test
        @DisplayName("should handle service unavailable error response")
        void shouldHandleServiceUnavailableErrorResponse() {
            // Given
            String errorMessage = "Service temporarily unavailable";

            // When
            auditTrailResponseDTO.setMessage(errorMessage);

            // Then
            assertEquals(errorMessage, auditTrailResponseDTO.getMessage());
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should handle complete audit trail workflow response")
        void shouldHandleCompleteAuditTrailWorkflowResponse() {
            // Given
            List<AuditTrailRecordDTO> completeRecords = new ArrayList<>();
            completeRecords.addAll(createMockAuditTrailRecords());
            completeRecords.addAll(createAPQAuditTrailRecords());

            // When
            auditTrailResponseDTO.setAuditTrailRecords(completeRecords);
            auditTrailResponseDTO.setMessage("Complete Audit Trail Workflow Retrieved Successfully");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertThat(auditTrailResponseDTO.getAuditTrailRecords()).hasSize(6);
            assertEquals("Complete Audit Trail Workflow Retrieved Successfully", auditTrailResponseDTO.getMessage());

            // Verify mixed record types
            boolean hasWorkOrderRecord = auditTrailResponseDTO.getAuditTrailRecords().stream()
                    .anyMatch(record -> "GWorkOrdersAudit".equals(record.getTableName()));
            boolean hasOperationStepsRecord = auditTrailResponseDTO.getAuditTrailRecords().stream()
                    .anyMatch(record -> "STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL".equals(record.getTableName()));
            boolean hasAPQRecord = auditTrailResponseDTO.getAuditTrailRecords().stream()
                    .anyMatch(record -> "ADV_PRODUCT_QUALITY".equals(record.getTableName()));

            assertTrue(hasWorkOrderRecord);
            assertTrue(hasOperationStepsRecord);
            assertTrue(hasAPQRecord);
        }

        @Test
        @DisplayName("should handle empty successful response")
        void shouldHandleEmptySuccessfulResponse() {
            // Given
            List<AuditTrailRecordDTO> emptyRecords = new ArrayList<>();

            // When
            auditTrailResponseDTO.setAuditTrailRecords(emptyRecords);
            auditTrailResponseDTO.setMessage("No audit trail records found");

            // Then
            assertNotNull(auditTrailResponseDTO.getAuditTrailRecords());
            assertTrue(auditTrailResponseDTO.getAuditTrailRecords().isEmpty());
            assertEquals("No audit trail records found", auditTrailResponseDTO.getMessage());
        }
    }

    // Helper methods to create mock data
    private List<AuditTrailRecordDTO> createMockAuditTrailRecords() {
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        records.add(createMockAuditTrailRecord("GWorkOrdersAudit"));
        records.add(createMockAuditTrailRecord("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL"));
        return records;
    }

    private AuditTrailRecordDTO createMockAuditTrailRecord(String tableName) {
        AuditTrailRecordDTO record = new AuditTrailRecordDTO();
        record.setTableName(tableName);
        record.setColumnNames(new ArrayList<>());
        record.setRowData(new ArrayList<>());
        record.setMemoAttachments(new ArrayList<>());
        return record;
    }

    private List<AuditTrailColumnDTO> createWorkOrderColumns() {
        List<AuditTrailColumnDTO> columns = new ArrayList<>();
        AuditTrailColumnDTO workOrderColumn = new AuditTrailColumnDTO();
        workOrderColumn.setDataField("workOrder");
        columns.add(workOrderColumn);

        AuditTrailColumnDTO revisionColumn = new AuditTrailColumnDTO();
        revisionColumn.setDataField("workOrderRevision");
        columns.add(revisionColumn);

        return columns;
    }

    private List<Object> createWorkOrderRowData() {
        List<Object> rowData = new ArrayList<>();
        rowData.add("WO123456");
        rowData.add(1);
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> createWorkOrderMemoAttachments() {
        List<AuditTrailMemoAttachDTO> memoAttachments = new ArrayList<>();
        memoAttachments.add(new AuditTrailMemoAttachDTO("WORK_ORDER_NOTES", "workOrderNoteMtsn", "attachmentGrp"));
        return memoAttachments;
    }

    private List<AuditTrailColumnDTO> createOperationStepsColumns() {
        List<AuditTrailColumnDTO> columns = new ArrayList<>();
        AuditTrailColumnDTO stepOrderColumn = new AuditTrailColumnDTO();
        stepOrderColumn.setDataField("stepOrder");
        columns.add(stepOrderColumn);

        AuditTrailColumnDTO stepOrderSubColumn = new AuditTrailColumnDTO();
        stepOrderSubColumn.setDataField("stepOrderSub");
        columns.add(stepOrderSubColumn);

        return columns;
    }

    private List<Object> createOperationStepsRowData() {
        List<Object> rowData = new ArrayList<>();
        rowData.add(1);
        rowData.add(1);
        return rowData;
    }

    private List<Object> createMultipleOperationStepsRowData() {
        List<Object> rowData = new ArrayList<>();
        rowData.add(1);
        rowData.add(2);
        rowData.add(3);
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> createOperationStepsMemoAttachments() {
        List<AuditTrailMemoAttachDTO> memoAttachments = new ArrayList<>();
        memoAttachments.add(new AuditTrailMemoAttachDTO("STEP_ORDER_NOTES", "stepOrderMtsn", "stepOrderAttachmentGrp"));
        return memoAttachments;
    }

    private List<AuditTrailRecordDTO> createAPQAuditTrailRecords() {
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        records.add(createMockAuditTrailRecord("ADV_PRODUCT_QUALITY"));
        records.add(createMockAuditTrailRecord("PROCESSING"));
        records.add(createMockAuditTrailRecord("TASK_PLANNING"));
        records.add(createMockAuditTrailRecord("CLOSURE"));
        return records;
    }

    private List<AuditTrailRecordDTO> createItemMasterAuditTrailRecords() {
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        records.add(createMockAuditTrailRecord("PART_NUMBER"));
        records.add(createMockAuditTrailRecord("SERIAL_NUMBER_CONTROL"));
        records.add(createMockAuditTrailRecord("INTEGRATION"));
        return records;
    }
}