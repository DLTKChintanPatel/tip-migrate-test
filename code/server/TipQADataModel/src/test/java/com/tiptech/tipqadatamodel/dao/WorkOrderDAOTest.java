package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@DisplayName("WorkOrderDAO Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class WorkOrderDAOTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object> nativeQuery;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @InjectMocks
    private WorkOrderDAO workOrderDAO;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        
        // Inject dependencies using ReflectionTestUtils
        ReflectionTestUtils.setField(workOrderDAO, "dateUtils", dateUtils);
        ReflectionTestUtils.setField(workOrderDAO, "codeMaintenanceUtilDAO", codeMaintenanceUtilDAO);
        
        lenient().when(session.createNativeQuery(anyString())).thenReturn((NativeQuery) nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.addEntity(any(Class.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.uniqueResult()).thenReturn(null);
        lenient().when(nativeQuery.list()).thenReturn(Arrays.asList());
        
        // Mock common dependencies
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
        lenient().when(codeMaintenanceUtilDAO.getNcCountsSubQuerySql(anyBoolean(), anyString())).thenReturn("SUBQUERY");
    }

    @Nested
    @DisplayName("Route Revision Tests")
    class RouteRevisionTests {

        @Test
        @DisplayName("should get maximum route revision for work order")
        void shouldGetMaxGWoOpStepsRouteRev() {
            // Arrange
            String workOrder = "WO123";
            String businessUnit = "TEST_BU";
            BigDecimal expectedRouteRev = new BigDecimal(5);
            
            // Reset the mock for this specific test
            reset(nativeQuery);
            when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
            when(nativeQuery.uniqueResult()).thenReturn(expectedRouteRev);

            // Act
            Long result = workOrderDAO.getMaxGWoOpStepsRouteRev(session, workOrder, businessUnit);

            // Assert
            assertThat(result).isEqualTo(5L);
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("select max(AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS") &&
                       sqlStr.contains("WORK_ORDER = :WORK_ORDER") &&
                       sqlStr.contains("BUSINESS_UNIT = :BUSINESS_UNIT");
            }));
            verify(nativeQuery).setParameter("WORK_ORDER", workOrder);
            verify(nativeQuery).setParameter("BUSINESS_UNIT", businessUnit);
        }

        @Test
        @DisplayName("should return null when no route revision found")
        void shouldReturnNullWhenNoRouteRevisionFound() {
            // Arrange
            String workOrder = "NONEXISTENT_WO";
            String businessUnit = "TEST_BU";
            when(nativeQuery.uniqueResult()).thenReturn(null);

            // Act
            Long result = workOrderDAO.getMaxGWoOpStepsRouteRev(session, workOrder, businessUnit);

            // Assert
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("Work Order Operation Step Tests")
    class WorkOrderOperationStepTests {

        @Test
        @DisplayName("should get work order operation step with session parameter")
        void shouldGetGWorkOrderOperationStepWithSession() {
            // Arrange
            String workOrder = "WO123";
            String operationCode = "OP001";
            String stepOrder = "1";
            String stepOrderSub = "1";
            String businessUnit = "TEST_BU";
            String masterBusinessUnit = "MASTER_BU";

            when(nativeQuery.uniqueResult()).thenReturn(null);

            // Act
            GWorkOrderOperationSteps result = workOrderDAO.getGWorkOrderOperationStep(
                workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit, session);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("from G_WORK_ORDER_OPERATION_STEPS") &&
                       sqlStr.contains("where STEP_SN = (") &&
                       sqlStr.contains("Select Max(STEP_SN)") &&
                       sqlStr.contains("WORK_ORDER = :workOrder") &&
                       sqlStr.contains("OPERATION_CODE = :operation") &&
                       sqlStr.contains("STEP_ORDER = :stepOrder") &&
                       sqlStr.contains("STEP_ORDER_SUB = :stepOrderSub");
            }));
        }

        @Test
        @DisplayName("should get work order operation step without session parameter")
        void shouldGetGWorkOrderOperationStepWithoutSession() {
            // Arrange
            String workOrder = "WO123";
            String operationCode = "OP001";
            String stepOrder = "1";
            String stepOrderSub = "1";
            String businessUnit = "TEST_BU";
            String masterBusinessUnit = "MASTER_BU";

            when(nativeQuery.uniqueResult()).thenReturn(null);

            // Act
            GWorkOrderOperationSteps result = workOrderDAO.getGWorkOrderOperationStep(
                workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit);

            // Assert
            verify(sessionFactory).getCurrentSession();
        }

        @Test
        @DisplayName("should handle null step order in query")
        void shouldHandleNullStepOrder() {
            // Arrange
            String workOrder = "WO123";
            String operationCode = "OP001";
            String stepOrder = null;
            String stepOrderSub = "1";
            String businessUnit = "TEST_BU";
            String masterBusinessUnit = "MASTER_BU";

            // Act
            workOrderDAO.getGWorkOrderOperationStep(
                workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit, session);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("STEP_ORDER IS NULL");
            }));
        }
    }

    @Nested
    @DisplayName("Ordered Work Order Operation Steps Tests")
    class OrderedWorkOrderOperationStepsTests {

        @Test
        @DisplayName("should get ordered work order operation steps with session")
        void shouldGetOrderedGWorkOrderOperationStepsWithSession() {
            // Arrange
            String workOrder = "WO123";
            String operationCode = "OP001";
            Long stepOrder = 1L;
            Long stepOrderSub = 2L;
            String businessUnit = "TEST_BU";
            String masterBusinessUnit = "MASTER_BU";

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<GWorkOrderOperationSteps> result = workOrderDAO.getOrderedGWorkOrderOperationSteps(
                session, workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("from G_WORK_ORDER_OPERATION_STEPS") &&
                       sqlStr.contains("order by STEP_ORDER, STEP_ORDER_SUB");
            }));
        }

        @Test
        @DisplayName("should get ordered work order operation steps without session")
        void shouldGetOrderedGWorkOrderOperationStepsWithoutSession() {
            // Arrange
            String workOrder = "WO123";
            String operationCode = "OP001";
            Long stepOrder = 1L;
            Long stepOrderSub = 2L;
            String businessUnit = "TEST_BU";
            String masterBusinessUnit = "MASTER_BU";

            // Act
            List<GWorkOrderOperationSteps> result = workOrderDAO.getOrderedGWorkOrderOperationSteps(
                workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit);

            // Assert
            verify(sessionFactory).getCurrentSession();
        }
    }

    @Nested
    @DisplayName("Work Order List Tests")
    class WorkOrderListTests {

        @Test
        @DisplayName("should get work order list with all parameters")
        void shouldGetWoList() throws Exception {
            // Arrange
            String partNumber = "PN123";
            String workOrder = "WO123";
            String workCenter = "WC001";
            String factoryCode = "FC001";
            String currentOperation = "OP001";
            String warehouse = "WH001";
            String lastOperation = "OP002";
            String serialNumber = "SN123";
            String dateReleased = "01/01/2024";
            String workOrderStatus = "ACTIVE";
            List<String> businessUnitList = Arrays.asList("TEST_BU", "OTHER_BU");
            long maxRecordCount = 100L;
            String projectAccess = "PROJECT1";
            String activateProjAccs = "Y";
            Long sigNumOfPrjCh = 1L;
            String inclNullProjects = "N";
            String loginId = "testuser";

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkListResults> result = workOrderDAO.getWoList(
                partNumber, workOrder, workCenter, factoryCode, currentOperation,
                warehouse, lastOperation, serialNumber, dateReleased, workOrderStatus,
                businessUnitList, maxRecordCount, projectAccess, activateProjAccs,
                sigNumOfPrjCh, inclNullProjects, loginId);

            // Assert
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery, atLeastOnce()).setParameter(anyString(), any());
        }

        @Test
        @DisplayName("should handle null parameters in work order list query")
        void shouldHandleNullParametersInWoList() throws Exception {
            // Arrange
            List<String> businessUnitList = Arrays.asList("TEST_BU");
            long maxRecordCount = 50L;

            // Act
            List<WorkListResults> result = workOrderDAO.getWoList(
                null, null, null, null, null, null, null, 
                null, null, null, businessUnitList, maxRecordCount, 
                null, null, 1L, null, "testuser");

            // Assert
            verify(session).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("Work Order Operations List Tests")
    class WorkOrderOperationsListTests {

        @Test
        @DisplayName("should get work order operations list with response DTO")
        void shouldGetWorkOrderOperationsList() {
            // Arrange
            String workOrder = "WO123";
            String businessUnit = "TEST_BU";
            List<String> businessUnitList = Arrays.asList("TEST_BU", "OTHER_BU");
            long routeRev = 1L;
            boolean allowQueryLbu = true;

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            WorkOrderOperationsListResponseDTO result = workOrderDAO.getWorkOrderOperationsList(
                workOrder, businessUnit, businessUnitList, routeRev, allowQueryLbu);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should get work order operations list with route revision")
        void shouldGetWorkOrderOperationsListWithRouteRev() {
            // Arrange
            String workOrder = "WO123";
            long routeRev = 2L;
            List<String> buList = Arrays.asList("TEST_BU");

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderOperationStepDTO> result = workOrderDAO.getWorkOrderOperationsList(
                workOrder, routeRev, buList);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should get work order operations list with business unit list only")
        void shouldGetWorkOrderOperationsListWithBusinessUnitList() {
            // Arrange
            String workOrder = "WO123";
            List<String> businessUnitList = Arrays.asList("TEST_BU", "OTHER_BU");

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderOperationStepDTO> result = workOrderDAO.getWorkOrderOperationsList(
                workOrder, businessUnitList);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("Update Work Order Operation Step Tests")
    class UpdateWorkOrderOperationStepTests {

        @Test
        @DisplayName("should update work order operation step successfully")
        void shouldUpdateGWorkOrderOperationStep() throws Exception {
            // Arrange
            String updateField = "OPERATION_STATUS";
            UpdateWorkOrderOperationStepsRequestDTO request = createMockUpdateRequest();
            when(nativeQuery.executeUpdate()).thenReturn(1);

            // Act
            boolean result = workOrderDAO.updateGWorkOrderOperationStep(updateField, request, session);

            // Assert
            assertThat(result).isTrue();
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery).executeUpdate();
        }

        @Test
        @DisplayName("should handle update failure")
        void shouldHandleUpdateFailure() throws Exception {
            // Arrange
            String updateField = "OPERATION_STATUS";
            UpdateWorkOrderOperationStepsRequestDTO request = createMockUpdateRequest();
            when(nativeQuery.executeUpdate()).thenReturn(0);

            // Act
            boolean result = workOrderDAO.updateGWorkOrderOperationStep(updateField, request, session);

            // Assert
            assertThat(result).isFalse();
        }
    }

    @Nested
    @DisplayName("Work Order Query Tests")
    class WorkOrderQueryTests {

        @Test
        @DisplayName("should get work order query list with all parameters")
        void shouldGetWorkOrderQueryList() {
            // Arrange
            WorkOrderQueryRequestDTO req = createMockWorkOrderQueryRequest();
            List<String> buList = Arrays.asList("TEST_BU");
            List<String> approvalGroup = Arrays.asList("GROUP1");
            boolean ignorWildCard = false;
            int limit = 100;

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderQueryResult> result = workOrderDAO.getWorkOrderQueryList(
                req, buList, approvalGroup, ignorWildCard, limit);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should get work order query list with project access condition")
        void shouldGetWorkOrderQueryListWithProjectAccess() {
            // Arrange
            WorkOrderQueryRequestDTO req = createMockWorkOrderQueryRequest();
            List<String> buList = Arrays.asList("TEST_BU");
            List<String> approvalGroup = Arrays.asList("GROUP1");
            boolean ignorWildCard = false;
            int limit = 100;
            String projectAccessCondition = "PROJECT_ACCESS = 'Y'";

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderQueryResult> result = workOrderDAO.getWorkOrderQueryList(
                req, buList, approvalGroup, ignorWildCard, limit, projectAccessCondition);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("Work Order Traveler Detail Report Tests")
    class WorkOrderTravelerDetailReportTests {

        @Test
        @DisplayName("should get work order traveler detail report")
        void shouldGetWorkOrderTravelerDetailRepor() {
            // Arrange
            String workOrder = "WO123";
            String businessUnit = "TEST_BU";
            String serialNumber = "SN123";
            String workCenter = "WC001";
            long routeRev = 1L;
            List<String> buList = Arrays.asList("TEST_BU", "OTHER_BU");

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderTravelerDetailReportDTO> result = workOrderDAO.getWorkOrderTravelerDetailRepor(
                workOrder, businessUnit, serialNumber, workCenter, routeRev, buList);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("FROM G_WORK_ORDER_OPERATION_STEPS GWOPS") &&
                       sqlStr.contains("LEFT JOIN G_OPERATION_HIST GP") &&
                       sqlStr.contains("INNER JOIN G_WORK_ORDERS") &&
                       sqlStr.contains("GWOPS.WORK_ORDER = :workOrder") &&
                       sqlStr.contains("GWOPS.BUSINESS_UNIT = :businessUnit");
            }));
        }

        @Test
        @DisplayName("should handle null parameters in traveler detail report")
        void shouldHandleNullParametersInTravelerDetailReport() {
            // Arrange
            String workOrder = "WO123";
            String businessUnit = "TEST_BU";
            List<String> buList = Arrays.asList("TEST_BU");

            // Act
            List<WorkOrderTravelerDetailReportDTO> result = workOrderDAO.getWorkOrderTravelerDetailRepor(
                workOrder, businessUnit, null, null, 1L, buList);

            // Assert
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("Bug 2643516: should apply WORK_CENTER filter only when a work center is provided")
        void shouldApplyWorkCenterFilterWhenProvided() {
            // Arrange
            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            workOrderDAO.getWorkOrderTravelerDetailRepor("WO123", "TEST_BU", null, "WC001", 1L,
                Arrays.asList("TEST_BU"));

            // Assert - a non-empty work center must add the GWOPS.WORK_CENTER predicate
            verify(session).createNativeQuery(argThat(sql ->
                sql.toString().contains("GWOPS.WORK_CENTER")));
        }

        @Test
        @DisplayName("Bug 2643516: should NOT filter the traveler report by WORK_CENTER when work center is null")
        void shouldNotApplyWorkCenterFilterWhenNull() {
            // Arrange - the Work Order Traveler Report is work-order-level. WorkOrderService passes a null
            // work center so the report is never scoped to a single operation step's work center (which used
            // to collapse the result to zero rows -> "No Routing exists for this Work Order").
            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            workOrderDAO.getWorkOrderTravelerDetailRepor("WO123", "TEST_BU", null, null, 1L,
                Arrays.asList("TEST_BU"));

            // Assert - no WORK_CENTER predicate, so all of the work order's latest steps are returned
            verify(session).createNativeQuery(argThat(sql ->
                !sql.toString().contains("GWOPS.WORK_CENTER")));
        }
    }

    @Nested
    @DisplayName("Steps at Change Event Tests")
    class StepsAtChangeEventTests {

        @Test
        @DisplayName("should get steps at change event number with details")
        void shouldGetStepsAtChangeEventNumWithDetails() {
            // Arrange
            String workOrder = "WO123";
            String businessUnit = "TEST_BU";
            long changeEventNum = 1L;

            when(nativeQuery.list()).thenReturn(Arrays.asList());

            // Act
            List<WorkOrderOperationStepModifiedResponseDTO> result = workOrderDAO.getStepsAtChangeEventNumWithDetails(
                session, workOrder, businessUnit, changeEventNum);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("G_WORK_ORDER_OPERATION_STEPS") &&
                       sqlStr.contains("WORK_ORDER = :workOrder") &&
                       sqlStr.contains("BUSINESS_UNIT = :businessUnit") &&
                       sqlStr.contains("CHANGE_EVENT_NUM = :changeEventNum");
            }));
            verify(nativeQuery).setParameter("workOrder", workOrder);
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameter("changeEventNum", changeEventNum);
        }
    }

    // Helper methods for creating mock data
    private Object[] createMockGWorkOrderOperationStepsData() {
        Object[] data = new Object[30];
        data[0] = "WO123"; // WORK_ORDER
        data[1] = 1L; // STEP_SN
        data[2] = 1L; // GROUP_ID
        data[3] = 1L; // ROUTE_REV
        data[4] = "OP001"; // OPERATION_CODE
        data[5] = 1L; // STEP_ORDER
        data[6] = "N"; // ALT_OPERATION
        data[7] = 8.0; // OPERATION_HOURS
        data[8] = "TEST_BU"; // BUSINESS_UNIT
        data[9] = "WC001"; // WORK_CENTER
        data[10] = "ACTIVE"; // OPERATION_STATUS
        // Add remaining fields as needed
        return data;
    }

    private Object[] createMockWorkListResultsData() {
        Object[] data = new Object[15];
        data[0] = "WO123"; // WORK_ORDER
        data[1] = "PN123"; // PART_NUMBER
        data[2] = "TEST_BU"; // BUSINESS_UNIT
        data[3] = "CUSTOMER1"; // CUSTOMER
        data[4] = "CO123"; // CUSTOMER_ORDER_NUMBER
        // Add remaining fields as needed
        return data;
    }

    private Object[] createMockWorkOrderOperationStepDTOData() {
        Object[] data = new Object[20];
        data[0] = "WO123"; // WORK_ORDER
        data[1] = "OP001"; // OPERATION_CODE
        data[2] = 1L; // STEP_ORDER
        data[3] = "A"; // STEP_ORDER_SUB
        data[4] = "TEST_BU"; // BUSINESS_UNIT
        // Add remaining fields as needed
        return data;
    }

    private UpdateWorkOrderOperationStepsRequestDTO createMockUpdateRequest() {
        UpdateWorkOrderOperationStepsRequestDTO request = new UpdateWorkOrderOperationStepsRequestDTO();
        request.setWorkOrder("WO123");
        request.setBusinessUnit("TEST_BU");
        request.setStepOrder(1L);
        request.setStepOrderSub(1L);
        return request;
    }

    private WorkOrderQueryRequestDTO createMockWorkOrderQueryRequest() {
        WorkOrderQueryRequestDTO request = new WorkOrderQueryRequestDTO();
        request.setWorkOrder("WO123");
        request.setBusinessUnit("TEST_BU");
        return request;
    }

    private Object[] createMockWorkOrderQueryResultData() {
        Object[] data = new Object[25];
        data[0] = "WO123"; // WORK_ORDER
        data[1] = "TEST_BU"; // BUSINESS_UNIT
        data[2] = "PN123"; // PART_NUMBER
        // Add remaining fields as needed
        return data;
    }

    private Object[] createMockWorkOrderTravelerDetailReportData() {
        Object[] data = new Object[12];
        data[0] = 1L; // STEP_ORDER
        data[1] = "Step Description"; // STEP_ORDER_DESC
        data[2] = "A"; // STEP_ORDER_SUB
        data[3] = "OP001"; // OPERATION_CODE
        data[4] = "ACTIVE"; // OPERATION_STATUS
        // Add remaining fields as needed
        return data;
    }

    private Object[] createMockWorkOrderOperationStepModifiedData() {
        Object[] data = new Object[15];
        data[0] = "WO123"; // WORK_ORDER
        data[1] = "OP001"; // OPERATION_CODE
        data[2] = 1L; // STEP_ORDER
        data[3] = "ACTIVE"; // OPERATION_STATUS
        data[4] = 1L; // CHANGE_EVENT_NUM
        // Add remaining fields as needed
        return data;
    }
}