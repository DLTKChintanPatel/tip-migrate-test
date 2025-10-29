package com.tiptech.tipqaservices.service;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.dto.GItemMasterAuditDTO;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.AuditTrailColumnDTO;
import com.tiptech.tipqaservices.dto.AuditTrailMemoAttachDTO;
import com.tiptech.tipqaservices.dto.AuditTrailRecordDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("AuditTrailService Tests")
@SuppressWarnings("unchecked")
class AuditTrailServiceTest extends BaseServiceTest {

    @Mock
    private AuditTrailDAO auditTrailDao;

    @Mock
    private ChangeManagementDAO changeManagementDAO;

    @Mock
    private CmTypeDAO cmTypeDAO;

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private ItemDAO itemDAO;

    @InjectMocks
    private AuditTrailService auditTrailService;

    private List<Object> mockRowData;
    private GWorkOrdersAudit mockWorkOrderAudit;

    @BeforeEach
    void setUp() throws Exception {
        // Setup mock data
        mockRowData = new ArrayList<>();
        mockWorkOrderAudit = new GWorkOrdersAudit();
        mockWorkOrderAudit.setWorkOrder("WO123456");
        mockWorkOrderAudit.setWorkOrderRevision(1);
        mockRowData.add(mockWorkOrderAudit);

        // Setup lenient mocks for global behavior
        lenient().when(auditTrailDao.getAuditTrail(any(), any(Map.class), anyString(), any()))
                .thenReturn(mockRowData);
        lenient().when(auditTrailDao.getAuditTrail(any(), any(Map.class), anyString()))
                .thenReturn(mockRowData);
        lenient().when(workOrderDAO.getWoOpStepRel(anyString(), anyString(), anyLong(), anyLong()))
                .thenReturn(mockRowData);
        lenient().when(itemDAO.getGItemMasterAuditList(anyString(), anyString()))
                .thenReturn(new ArrayList<GItemMasterAuditDTO>());
        lenient().when(changeManagementDAO.getCmRecordByCmsn(anyLong(), anyString()))
                .thenReturn(new CmRecord());
        lenient().when(cmTypeDAO.getCmTypeHistByRevision(anyString(), anyLong(), any(List.class)))
                .thenReturn(new CmTypeHist());
    }

    @Nested
    @DisplayName("getAuditTrailRecords Tests")
    class GetAuditTrailRecords {

        @Test
        @DisplayName("should return audit trail records for valid Work Order module")
        void shouldReturnAuditTrailRecordsForValidWorkOrderModule() throws Exception {
            // Given
            String moduleParam = "WO123456";
            String moduleName = "G";
            String businessUnit = getTestBusinessUnit();

            when(auditTrailDao.getAuditTrail(eq(GWorkOrdersAudit.class), any(Map.class), eq(businessUnit), any()))
                    .thenReturn(mockRowData);

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(1);
            
            AuditTrailRecordDTO record = response.getAuditTrailRecords().get(0);
            assertEquals("GWorkOrdersAudit", record.getTableName());
            assertNotNull(record.getColumnNames());
            assertNotNull(record.getRowData());
            assertNotNull(record.getMemoAttachments());

            verify(auditTrailDao, times(1)).getAuditTrail(eq(GWorkOrdersAudit.class), any(Map.class), eq(businessUnit), any());
        }

        @Test
        @DisplayName("should return audit trail records for WO_OP module with step parameters")
        void shouldReturnAuditTrailRecordsForWOOPModuleWithStepParameters() throws Exception {
            // Given
            String moduleParam = "{\"workOrder\":\"WO123456\",\"businessUnit\":\"TEST_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"},{\"stepOrder\":\"2\",\"stepOrderSub\":\"1\"}]}";
            String moduleName = "WO_OP";
            String businessUnit = getTestBusinessUnit();

            when(workOrderDAO.getWoOpStepRel(eq("WO123456"), eq("TEST_BU"), eq(1L), eq(1L)))
                    .thenReturn(mockRowData);
            when(workOrderDAO.getWoOpStepRel(eq("WO123456"), eq("TEST_BU"), eq(2L), eq(1L)))
                    .thenReturn(mockRowData);

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(1);
            
            AuditTrailRecordDTO record = response.getAuditTrailRecords().get(0);
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", record.getTableName());
            assertNotNull(record.getColumnNames());
            assertNotNull(record.getRowData());
            assertNotNull(record.getMemoAttachments());

            verify(workOrderDAO, times(1)).getWoOpStepRel(eq("WO123456"), eq("TEST_BU"), eq(1L), eq(1L));
            verify(workOrderDAO, times(1)).getWoOpStepRel(eq("WO123456"), eq("TEST_BU"), eq(2L), eq(1L));
        }

        @Test
        @DisplayName("should return audit trail records for APQ module")
        void shouldReturnAuditTrailRecordsForAPQModule() throws Exception {
            // Given
            String moduleParam = "123456";
            String moduleName = "APQ";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4); // ADV_PRODUCT_QUALITY, PROCESSING, TASK_PLANNING, CLOSURE

            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should return audit trail records for RSK module")
        void shouldReturnAuditTrailRecordsForRSKModule() throws Exception {
            // Given
            String moduleParam = "123456";
            String moduleName = "RSK";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4); // RISK_MANAGEMENT, PROCESSING, TASK_PLANNING, CLOSURE

            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should return audit trail records for FME module")
        void shouldReturnAuditTrailRecordsForFMEModule() throws Exception {
            // Given
            String moduleParam = "123456";
            String moduleName = "FME";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(5); // FAILURE_MODE_EFFECTS, PROCESSING, TASK_PLANNING, APPROVALS, CLOSURE

            verify(auditTrailDao, times(3)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should return audit trail records for CM module")
        void shouldReturnAuditTrailRecordsForCMModule() throws Exception {
            // Given
            String moduleParam = "123456";
            String moduleName = "CM";
            String businessUnit = getTestBusinessUnit();

            CmRecord cmRecord = new CmRecord();
            cmRecord.setCmType("standardChange");
            cmRecord.setTypeRev(1L);

            CmTypeHist cmTypeHist = new CmTypeHist();
            cmTypeHist.setCmStyle("standard");

            when(changeManagementDAO.getCmRecordByCmsn(eq(123456L), eq(businessUnit)))
                    .thenReturn(cmRecord);
            when(cmTypeDAO.getCmTypeHistByRevision(eq("standardChange"), eq(1L), any(List.class)))
                    .thenReturn(cmTypeHist);

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4); // CHANGE_MANAGEMENT, PROCESSING, TASK_PLANNING, CLOSURE

            verify(changeManagementDAO, times(1)).getCmRecordByCmsn(eq(123456L), eq(businessUnit));
            verify(cmTypeDAO, times(1)).getCmTypeHistByRevision(eq("standardChange"), eq(1L), any(List.class));
            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should return audit trail records for IM module")
        void shouldReturnAuditTrailRecordsForIMModule() throws Exception {
            // Given
            String moduleParam = getTestPartNumber();
            String moduleName = "IM";
            String businessUnit = getTestBusinessUnit();

            List<GItemMasterAuditDTO> mockItemAuditList = new ArrayList<>();
            GItemMasterAuditDTO mockItemAudit = new GItemMasterAuditDTO();
            mockItemAuditList.add(mockItemAudit);

            when(itemDAO.getGItemMasterAuditList(eq(moduleParam), eq(businessUnit)))
                    .thenReturn(mockItemAuditList);

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(8); // 3 from getItemMasterAuditTrailRecords + 5 from generic processing

            verify(itemDAO, times(1)).getGItemMasterAuditList(eq(moduleParam), eq(businessUnit));
        }

        @Test
        @DisplayName("should return error message for invalid request parameters")
        void shouldReturnErrorMessageForInvalidRequestParameters() throws Exception {
            // Given
            String moduleParam = null;
            String moduleName = "INVALID_MODULE";
            String businessUnit = null;

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertEquals("REQUEST_PARAMS_INVALID", response.getMessage());

            verify(auditTrailDao, never()).getAuditTrail(any(), any(Map.class), anyString(), any());
        }

        @Test
        @DisplayName("should return error message for empty module parameter")
        void shouldReturnErrorMessageForEmptyModuleParameter() throws Exception {
            // Given
            String moduleParam = "";
            String moduleName = "G";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertEquals("REQUEST_PARAMS_INVALID", response.getMessage());

            verify(auditTrailDao, never()).getAuditTrail(any(), any(Map.class), anyString(), any());
        }

        @Test
        @DisplayName("should return error message for empty business unit")
        void shouldReturnErrorMessageForEmptyBusinessUnit() throws Exception {
            // Given
            String moduleParam = "WO123456";
            String moduleName = "G";
            String businessUnit = "";

            // When
            AuditTrailResponseDTO response = auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);

            // Then
            assertNotNull(response);
            assertEquals("REQUEST_PARAMS_INVALID", response.getMessage());

            verify(auditTrailDao, never()).getAuditTrail(any(), any(Map.class), anyString(), any());
        }

        @Test
        @DisplayName("should handle exception during audit trail retrieval")
        void shouldHandleExceptionDuringAuditTrailRetrieval() throws Exception {
            // Given
            String moduleParam = "WO123456";
            String moduleName = "G";
            String businessUnit = getTestBusinessUnit();

            when(auditTrailDao.getAuditTrail(any(), any(Map.class), anyString(), any()))
                    .thenThrow(new RuntimeException("Database connection failed"));

            // When & Then
            Exception exception = assertThrows(RuntimeException.class, () -> {
                auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);
            });

            assertEquals("Database connection failed", exception.getMessage());
            verify(auditTrailDao, times(1)).getAuditTrail(any(), any(Map.class), eq(businessUnit), any());
        }
    }

    @Nested
    @DisplayName("getWoOpStepRelAuditTrailRecords Tests")
    class GetWoOpStepRelAuditTrailRecords {

        @Test
        @DisplayName("should return operation steps audit trail records")
        void shouldReturnOperationStepsAuditTrailRecords() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = Arrays.asList(
                    new Pair<>(1L, 1L),
                    new Pair<>(2L, 1L)
            );

            when(workOrderDAO.getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(1L), eq(1L)))
                    .thenReturn(mockRowData);
            when(workOrderDAO.getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(2L), eq(1L)))
                    .thenReturn(mockRowData);

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(1);

            AuditTrailRecordDTO record = response.getAuditTrailRecords().get(0);
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", record.getTableName());
            assertNotNull(record.getColumnNames());
            assertNotNull(record.getRowData());
            assertNotNull(record.getMemoAttachments());

            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(1L), eq(1L));
            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(2L), eq(1L));
        }

        @Test
        @DisplayName("should handle empty steps list")
        void shouldHandleEmptyStepsList() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = new ArrayList<>();

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(1);

            AuditTrailRecordDTO record = response.getAuditTrailRecords().get(0);
            assertEquals("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", record.getTableName());
            assertNotNull(record.getRowData());

            verify(workOrderDAO, never()).getWoOpStepRel(anyString(), anyString(), anyLong(), anyLong());
        }

        @Test
        @DisplayName("should handle single step")
        void shouldHandleSingleStep() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = Arrays.asList(new Pair<>(1L, 1L));

            when(workOrderDAO.getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(1L), eq(1L)))
                    .thenReturn(mockRowData);

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(1);

            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(1L), eq(1L));
        }

        @Test
        @DisplayName("should handle exception during operation steps retrieval")
        void shouldHandleExceptionDuringOperationStepsRetrieval() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = Arrays.asList(new Pair<>(1L, 1L));

            when(workOrderDAO.getWoOpStepRel(anyString(), anyString(), anyLong(), anyLong()))
                    .thenThrow(new RuntimeException("Database connection failed"));

            // When & Then
            Exception exception = assertThrows(RuntimeException.class, () -> {
                auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);
            });

            assertEquals("Database connection failed", exception.getMessage());
            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(workOrder), eq(businessUnit), eq(1L), eq(1L));
        }
    }

    @Nested
    @DisplayName("APQ Module Tests")
    class APQModuleTests {

        @Test
        @DisplayName("should return APQ audit trail records for all table names")
        void shouldReturnAPQAuditTrailRecordsForAllTableNames() throws Exception {
            // Given
            String apqsn = "123456";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getApqAuditTrailRecords(apqsn, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4);

            List<String> expectedTableNames = Arrays.asList("ADV_PRODUCT_QUALITY", "PROCESSING", "TASK_PLANNING", "CLOSURE");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), response.getAuditTrailRecords().get(i).getTableName());
            }

            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should handle invalid APQ serial number")
        void shouldHandleInvalidAPQSerialNumber() throws Exception {
            // Given
            String apqsn = "invalid";
            String businessUnit = getTestBusinessUnit();

            // When & Then
            Exception exception = assertThrows(NumberFormatException.class, () -> {
                auditTrailService.getApqAuditTrailRecords(apqsn, businessUnit);
            });

            assertNotNull(exception);
        }
    }

    @Nested
    @DisplayName("Risk Management Module Tests")
    class RiskManagementModuleTests {

        @Test
        @DisplayName("should return RSK audit trail records for all table names")
        void shouldReturnRSKAuditTrailRecordsForAllTableNames() throws Exception {
            // Given
            String rsksn = "123456";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getRskAuditTrailRecords(rsksn, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4);

            List<String> expectedTableNames = Arrays.asList("RISK_MANAGEMENT", "PROCESSING", "TASK_PLANNING", "CLOSURE");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), response.getAuditTrailRecords().get(i).getTableName());
            }

            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }
    }

    @Nested
    @DisplayName("Failure Mode Effects Module Tests")
    class FailureModeEffectsModuleTests {

        @Test
        @DisplayName("should return FME audit trail records for all table names")
        void shouldReturnFMEAuditTrailRecordsForAllTableNames() throws Exception {
            // Given
            String fmesn = "123456";
            String businessUnit = getTestBusinessUnit();

            // When
            AuditTrailResponseDTO response = auditTrailService.getFmeAuditTrailRecords(fmesn, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(5);

            List<String> expectedTableNames = Arrays.asList("FAILURE_MODE_EFFECTS", "PROCESSING", "TASK_PLANNING", "APPROVALS", "CLOSURE");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), response.getAuditTrailRecords().get(i).getTableName());
            }

            verify(auditTrailDao, times(3)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }
    }

    @Nested
    @DisplayName("Change Management Module Tests")
    class ChangeManagementModuleTests {

        @Test
        @DisplayName("should return CM audit trail records for engineering change request")
        void shouldReturnCMAuditTrailRecordsForEngineeringChangeRequest() throws Exception {
            // Given
            String cmsn = "123456";
            String businessUnit = getTestBusinessUnit();

            CmRecord cmRecord = new CmRecord();
            cmRecord.setCmType("engineeringChange");
            cmRecord.setTypeRev(1L);

            CmTypeHist cmTypeHist = new CmTypeHist();
            cmTypeHist.setCmStyle("engineeringChangeRequest");

            when(changeManagementDAO.getCmRecordByCmsn(eq(123456L), eq(businessUnit)))
                    .thenReturn(cmRecord);
            when(cmTypeDAO.getCmTypeHistByRevision(eq("engineeringChange"), eq(1L), any(List.class)))
                    .thenReturn(cmTypeHist);

            // When
            AuditTrailResponseDTO response = auditTrailService.getCmAuditTrailRecords(cmsn, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(5); // CHANGE_MANAGEMENT, PROCESSING, TASK_PLANNING, ENGINEERING_CHANGE_REQUEST_RELATION, CLOSURE

            verify(changeManagementDAO, times(1)).getCmRecordByCmsn(eq(123456L), eq(businessUnit));
            verify(cmTypeDAO, times(1)).getCmTypeHistByRevision(eq("engineeringChange"), eq(1L), any(List.class));
            verify(auditTrailDao, times(3)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }

        @Test
        @DisplayName("should return CM audit trail records for standard change")
        void shouldReturnCMAuditTrailRecordsForStandardChange() throws Exception {
            // Given
            String cmsn = "123456";
            String businessUnit = getTestBusinessUnit();

            CmRecord cmRecord = new CmRecord();
            cmRecord.setCmType("standardChange");
            cmRecord.setTypeRev(1L);

            CmTypeHist cmTypeHist = new CmTypeHist();
            cmTypeHist.setCmStyle("standard");

            when(changeManagementDAO.getCmRecordByCmsn(eq(123456L), eq(businessUnit)))
                    .thenReturn(cmRecord);
            when(cmTypeDAO.getCmTypeHistByRevision(eq("standardChange"), eq(1L), any(List.class)))
                    .thenReturn(cmTypeHist);

            // When
            AuditTrailResponseDTO response = auditTrailService.getCmAuditTrailRecords(cmsn, businessUnit);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());
            assertThat(response.getAuditTrailRecords()).hasSize(4); // CHANGE_MANAGEMENT, PROCESSING, TASK_PLANNING, CLOSURE

            verify(changeManagementDAO, times(1)).getCmRecordByCmsn(eq(123456L), eq(businessUnit));
            verify(cmTypeDAO, times(1)).getCmTypeHistByRevision(eq("standardChange"), eq(1L), any(List.class));
            verify(auditTrailDao, times(2)).getAuditTrail(any(), any(Map.class), eq(businessUnit));
        }
    }

    @Nested
    @DisplayName("Item Master Module Tests")
    class ItemMasterModuleTests {

        @Test
        @DisplayName("should return item master audit trail records for all table names")
        void shouldReturnItemMasterAuditTrailRecordsForAllTableNames() throws Exception {
            // Given
            String partNumber = getTestPartNumber();
            String businessUnit = getTestBusinessUnit();

            List<GItemMasterAuditDTO> mockItemAuditList = new ArrayList<>();
            GItemMasterAuditDTO mockItemAudit = new GItemMasterAuditDTO();
            mockItemAuditList.add(mockItemAudit);

            when(itemDAO.getGItemMasterAuditList(eq(partNumber), eq(businessUnit)))
                    .thenReturn(mockItemAuditList);

            // When
            List<AuditTrailRecordDTO> records = auditTrailService.getItemMasterAuditTrailRecords(partNumber, businessUnit);

            // Then
            assertNotNull(records);
            assertThat(records).hasSize(3);

            List<String> expectedTableNames = Arrays.asList("PART_NUMBER", "SERIAL_NUMBER_CONTROL", "INTEGRATION");
            for (int i = 0; i < expectedTableNames.size(); i++) {
                assertEquals(expectedTableNames.get(i), records.get(i).getTableName());
                assertNotNull(records.get(i).getColumnNames());
                assertNotNull(records.get(i).getRowData());
                assertTrue(records.get(i).getMemoAttachments().isEmpty());
            }

            verify(itemDAO, times(1)).getGItemMasterAuditList(eq(partNumber), eq(businessUnit));
        }

        @Test
        @DisplayName("should handle empty item master audit list")
        void shouldHandleEmptyItemMasterAuditList() throws Exception {
            // Given
            String partNumber = getTestPartNumber();
            String businessUnit = getTestBusinessUnit();

            when(itemDAO.getGItemMasterAuditList(eq(partNumber), eq(businessUnit)))
                    .thenReturn(new ArrayList<>());

            // When
            List<AuditTrailRecordDTO> records = auditTrailService.getItemMasterAuditTrailRecords(partNumber, businessUnit);

            // Then
            assertNotNull(records);
            assertThat(records).hasSize(3);

            for (AuditTrailRecordDTO record : records) {
                assertNotNull(record.getTableName());
                assertNotNull(record.getColumnNames());
                assertNotNull(record.getRowData());
                assertTrue(record.getRowData().isEmpty());
                assertTrue(record.getMemoAttachments().isEmpty());
            }

            verify(itemDAO, times(1)).getGItemMasterAuditList(eq(partNumber), eq(businessUnit));
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling")
    class EdgeCasesAndErrorHandling {

        @Test
        @DisplayName("should handle null work order in operation steps")
        void shouldHandleNullWorkOrderInOperationSteps() throws Exception {
            // Given
            String workOrder = null;
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = Arrays.asList(new Pair<>(1L, 1L));

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());

            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(null), eq(businessUnit), eq(1L), eq(1L));
        }

        @Test
        @DisplayName("should handle null business unit in operation steps")
        void shouldHandleNullBusinessUnitInOperationSteps() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = null;
            List<Pair<Long, Long>> steps = Arrays.asList(new Pair<>(1L, 1L));

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());

            verify(workOrderDAO, times(1)).getWoOpStepRel(eq(workOrder), eq(null), eq(1L), eq(1L));
        }

        @Test
        @DisplayName("should handle large number of operation steps")
        void shouldHandleLargeNumberOfOperationSteps() throws Exception {
            // Given
            String workOrder = "WO123456";
            String businessUnit = getTestBusinessUnit();
            List<Pair<Long, Long>> steps = new ArrayList<>();
            for (long i = 1; i <= 100; i++) {
                steps.add(new Pair<>(i, 1L));
            }

            // When
            AuditTrailResponseDTO response = auditTrailService.getWoOpStepRelAuditTrailRecords(workOrder, businessUnit, steps);

            // Then
            assertNotNull(response);
            assertNotNull(response.getAuditTrailRecords());

            verify(workOrderDAO, times(100)).getWoOpStepRel(eq(workOrder), eq(businessUnit), anyLong(), eq(1L));
        }

        @Test
        @DisplayName("should handle invalid JSON in WO_OP module parameter")
        void shouldHandleInvalidJSONInWOOPModuleParameter() throws Exception {
            // Given
            String moduleParam = "invalid json";
            String moduleName = "WO_OP";
            String businessUnit = getTestBusinessUnit();

            // When & Then
            Exception exception = assertThrows(Exception.class, () -> {
                auditTrailService.getAuditTrailRecords(moduleParam, moduleName, businessUnit);
            });

            assertNotNull(exception);
        }
    }
}