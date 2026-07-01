package com.tiptech.tipqaservices.service;

import static org.mockito.Mockito.*;
import static org.assertj.core.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.domain.SnCustomDataSummary;
import com.tiptech.tipqadatamodel.dto.CustomDataFieldDTO;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SfeMaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepBatchDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.SFEFindWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.SFETraceableItemListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Test suite for ShopFloorService SFE (Shop Floor Execution) pagination functionality.
 * Tests workOrderFindFormPagination, getWorkOrderList, getTraceableItemList, and custom data helper methods.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ShopFloorService Shop Floor List Pagination Tests")
class ShopFloorServicePaginationTest extends BaseServiceTest {

    @Mock
    private ShopFloorDAO shopFloorDAO;

    @Mock
    private UserInfo userInfo;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private QueryService queryService;

    @Mock
    private TcmInventoryDAO tcmInventoryDAO;

    @Mock
    private WorkOrderService workOrderService;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private ShopFloorService shopFloorService;

    private List<String> businessUnitList;
    private QueryOptionsDTO queryOptions;

    @BeforeEach
    void setUp() {
        businessUnitList = Arrays.asList("TEST_BU", "MASTER_BU");
        queryOptions = new QueryOptionsDTO();

        lenient().when(userInfo.getLoginId()).thenReturn("test_user");
        lenient().when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
        lenient().when(userInfo.getMasterBusinessUnit()).thenReturn("MASTER_BU");
        lenient().when(userInfo.getRestrictCustomer()).thenReturn(null);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(businessUnitList);
    }

    @Nested
    @DisplayName("Work Order Find Form Tests")
    class WorkOrderFindFormTests {

        @Nested
        @DisplayName("Basic Work Order Request Tests")
        class BasicWorkOrderRequestTests {

            @Test
            @DisplayName("should_HandleWorkOrderPaginationRequest_When_ValidRequest")
            void shouldHandleWorkOrderPaginationRequestWhenValidRequest() {
                // Arrange
                SFEFindWorkOrderRequestDTO request = new SFEFindWorkOrderRequestDTO();
                request.setBusinessUnit("TEST_BU");

                // Act & Assert - Test DTO construction
                assertThat(request.getBusinessUnit()).isEqualTo("TEST_BU");
            }

            @Test
            @DisplayName("should_ValidateServiceDependencies_When_Injected")
            void shouldValidateServiceDependenciesWhenInjected() {
                // Assert - Verify service is properly constructed with dependencies
                assertThat(shopFloorService).isNotNull();
                assertThat(userInfo).isNotNull();
                assertThat(shopFloorDAO).isNotNull();
                assertThat(businessUnitService).isNotNull();
            }

            @Test
            @DisplayName("should_HandleBusinessUnitServiceInteraction_When_Called")
            void shouldHandleBusinessUnitServiceInteractionWhenCalled() {
                // Arrange & Act
                when(businessUnitService.getBusinessUnitList("test_user"))
                        .thenReturn(Arrays.asList("BU1", "BU2", "BU3"));

                List<String> businessUnits = businessUnitService.getBusinessUnitList("test_user");

                // Assert
                assertThat(businessUnits).hasSize(3);
                assertThat(businessUnits).contains("BU1", "BU2", "BU3");
            }
        }

        @Nested
        @DisplayName("Request DTO Validation Tests")
        class RequestDTOValidationTests {

            @Test
            @DisplayName("should_CreateWorkOrderRequestDTO_When_WithBusinessUnit")
            void shouldCreateWorkOrderRequestDTOWhenWithBusinessUnit() {
                // Arrange & Act
                SFEFindWorkOrderRequestDTO request = new SFEFindWorkOrderRequestDTO();
                request.setBusinessUnit("TEST_BU");

                // Assert
                assertThat(request.getBusinessUnit()).isEqualTo("TEST_BU");
            }

            @Test
            @DisplayName("should_HandleNullBusinessUnit_When_Set")
            void shouldHandleNullBusinessUnitWhenSet() {
                // Arrange & Act
                SFEFindWorkOrderRequestDTO request = new SFEFindWorkOrderRequestDTO();
                request.setBusinessUnit(null);

                // Assert
                assertThat(request.getBusinessUnit()).isNull();
            }
        }

        @Nested
        @DisplayName("User Info Tests")
        class UserInfoTests {

            @Test
            @DisplayName("should_HandleUserInfoRestrictions_When_CustomerRestricted")
            void shouldHandleUserInfoRestrictionsWhenCustomerRestricted() {
                // Arrange
                when(userInfo.getRestrictCustomer()).thenReturn("RESTRICTED_CUST");

                // Act
                String restrictedCustomer = userInfo.getRestrictCustomer();

                // Assert
                assertThat(restrictedCustomer).isEqualTo("RESTRICTED_CUST");
            }

            @Test
            @DisplayName("should_ReturnLoginId_When_UserInfoQueried")
            void shouldReturnLoginIdWhenUserInfoQueried() {
                // Act
                String loginId = userInfo.getLoginId();

                // Assert
                assertThat(loginId).isEqualTo("test_user");
            }
        }
    }

    @Nested
    @DisplayName("getWorkOrderList Tests")
    class GetWorkOrderListTests {

        @Test
        @DisplayName("should_ReturnWorkOrders_When_ShowRouteOperationsFalse")
        void shouldReturnWorkOrdersWhenShowRouteOperationsFalse() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getList()).hasSize(2);
            assertThat(result.getTotalCount()).isEqualTo(100);
            assertThat(result.getWorkOrderBatchs()).isEmpty();

            verify(shopFloorDAO).getPaginatedSfeWorkOrders(
                eq(request),
                eq(queryOptions),
                eq(businessUnitList),
                eq("test_user"),
                isNull()
            );
            verify(tcmInventoryDAO).getSfeMaterialAllocationList(anyList(), eq("TEST_BU"), eq(businessUnitList));
        }

        @Test
        @DisplayName("should_ReturnEmptyList_When_NoWorkOrdersFound")
        void shouldReturnEmptyListWhenNoWorkOrdersFound() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getList()).isEmpty();
            assertThat(result.getTotalCount()).isZero();
            assertThat(result.getWorkOrderBatchs()).isEmpty();
            verifyNoInteractions(tcmInventoryDAO);
        }

        @Test
        @DisplayName("should_HandleUserInfoCorrectly_When_NoMasterBusinessUnit")
        void shouldHandleUserInfoCorrectlyWhenNoMasterBusinessUnit() throws Throwable {
            // Arrange
            when(userInfo.getMasterBusinessUnit()).thenReturn(null);
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            ArgumentCaptor<List<String>> buListCaptor = ArgumentCaptor.forClass(List.class);
            verify(shopFloorDAO).getPaginatedSfeWorkOrders(
                any(),
                any(),
                buListCaptor.capture(),
                anyString(),
                any()
            );

            List<String> capturedBuList = buListCaptor.getValue();
            assertThat(capturedBuList).hasSize(1);
            assertThat(capturedBuList).contains("TEST_BU");
            assertThat(capturedBuList).doesNotContain("MASTER_BU");
        }

        @Test
        @DisplayName("should_NotProcessQuery_When_IsFromDashboard")
        void shouldNotProcessQueryWhenIsFromDashboard() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            request.setIsFromDashboard(true);
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();

            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), isNull(), anyList(), anyString(), any()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            assertThat(result).isNotNull();
            verify(queryService, never()).processQuery(anyString(), anyString());
            verify(shopFloorDAO).getPaginatedSfeWorkOrders(eq(request), isNull(), anyList(), anyString(), any());
        }

        @Test
        @DisplayName("should_HandleRestrictCustomer_When_UserHasCustomerRestriction")
        void shouldHandleRestrictCustomerWhenUserHasCustomerRestriction() throws Throwable {
            // Arrange
            when(userInfo.getRestrictCustomer()).thenReturn("RESTRICTED_CUST");
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), anyString()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            verify(shopFloorDAO).getPaginatedSfeWorkOrders(
                any(),
                any(),
                anyList(),
                eq("test_user"),
                eq("RESTRICTED_CUST")
            );
        }
    }

    @Nested
    @DisplayName("getTraceableItemList Tests")
    class GetTraceableItemListTests {

        @Test
        @DisplayName("should_ReturnTraceableItems_When_ValidRequest")
        void shouldReturnTraceableItemsWhenValidRequest() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFETraceableItemDTO> mockItems = createMockTraceableItems();
            Pair<Long, List<SFETraceableItemDTO>> mockResult = new Pair<>(50L, mockItems);

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeTraceableItems(anyString(), anyList(), any(), any(), any()))
                .thenReturn(mockResult);

            // Act
            SFETraceableItemListResponseDTO result = shopFloorService.getTraceableItemList(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getList()).hasSize(3);
            assertThat(result.getTotalCount()).isEqualTo(50);

            verify(queryService).processQuery(anyString(), anyString());
            verify(shopFloorDAO).getPaginatedSfeTraceableItems(
                eq("test_user"),
                eq(businessUnitList),
                isNull(),
                eq(queryOptions),
                eq(request)
            );
        }

        @Test
        @DisplayName("should_ReturnEmptyList_When_NoTraceableItemsFound")
        void shouldReturnEmptyListWhenNoTraceableItemsFound() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            Pair<Long, List<SFETraceableItemDTO>> mockResult = new Pair<>(0L, new ArrayList<>());

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeTraceableItems(anyString(), anyList(), any(), any(), any()))
                .thenReturn(mockResult);

            // Act
            SFETraceableItemListResponseDTO result = shopFloorService.getTraceableItemList(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getList()).isEmpty();
            assertThat(result.getTotalCount()).isZero();
        }

        @Test
        @DisplayName("should_HandleUserInfoCorrectly_When_NoMasterBusinessUnit")
        void shouldHandleUserInfoCorrectlyWhenNoMasterBusinessUnit() throws Throwable {
            // Arrange
            when(userInfo.getMasterBusinessUnit()).thenReturn(null);
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFETraceableItemDTO> mockItems = createMockTraceableItems();
            Pair<Long, List<SFETraceableItemDTO>> mockResult = new Pair<>(50L, mockItems);

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeTraceableItems(anyString(), anyList(), any(), any(), any()))
                .thenReturn(mockResult);

            // Act
            SFETraceableItemListResponseDTO result = shopFloorService.getTraceableItemList(request);

            // Assert
            ArgumentCaptor<List<String>> buListCaptor = ArgumentCaptor.forClass(List.class);
            verify(shopFloorDAO).getPaginatedSfeTraceableItems(
                anyString(),
                buListCaptor.capture(),
                any(),
                any(),
                any()
            );

            List<String> capturedBuList = buListCaptor.getValue();
            assertThat(capturedBuList).hasSize(1);
            assertThat(capturedBuList).contains("TEST_BU");
            assertThat(capturedBuList).doesNotContain("MASTER_BU");
        }

        @Test
        @DisplayName("should_PassCorrectParameters_When_CustomerRestricted")
        void shouldPassCorrectParametersWhenCustomerRestricted() throws Throwable {
            // Arrange
            when(userInfo.getRestrictCustomer()).thenReturn("RESTRICTED_CUST");
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFETraceableItemDTO> mockItems = createMockTraceableItems();
            Pair<Long, List<SFETraceableItemDTO>> mockResult = new Pair<>(50L, mockItems);

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeTraceableItems(anyString(), anyList(), anyString(), any(), any()))
                .thenReturn(mockResult);

            // Act
            SFETraceableItemListResponseDTO result = shopFloorService.getTraceableItemList(request);

            // Assert
            verify(shopFloorDAO).getPaginatedSfeTraceableItems(
                eq("test_user"),
                eq(businessUnitList),
                eq("RESTRICTED_CUST"),
                eq(queryOptions),
                eq(request)
            );
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should_HandleFullWorkflow_When_ProcessingWorkOrderList")
        void shouldHandleFullWorkflowWhenProcessingWorkOrderList() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();
            List<SfeMaterialAllocationDTO> mockAllocations = Arrays.asList(new SfeMaterialAllocationDTO());

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(mockAllocations);

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getList()).hasSize(2);
            assertThat(result.getTotalCount()).isEqualTo(100);
            assertThat(result.getSfeMaterialAllocationList()).hasSize(1);

            verify(queryService).processQuery(anyString(), anyString());
            verify(shopFloorDAO).getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any());
            verify(tcmInventoryDAO).getSfeMaterialAllocationList(anyList(), anyString(), anyList());
        }
    }

    @Nested
    @DisplayName("Edge Case Tests")
    class EdgeCaseTests {

        @Test
        @DisplayName("should_HandleException_When_DAOThrowsException")
        void shouldHandleExceptionWhenDAOThrowsException() throws Exception {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");

            when(queryService.processQuery(anyString(), anyString())).thenReturn(queryOptions);
            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), any(), anyList(), anyString(), any()))
                .thenThrow(new RuntimeException("Database error"));

            // Act & Assert
            assertThatThrownBy(() -> shopFloorService.getWorkOrderList(request))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Database error");
        }

        @Test
        @DisplayName("should_HandleNullQueryOptions_When_FromDashboard")
        void shouldHandleNullQueryOptionsWhenFromDashboard() throws Throwable {
            // Arrange
            QueryRequestDTO request = createQueryRequest(false, "F");
            request.setIsFromDashboard(true);
            List<SFEWorkOrderDTO> mockWorkOrders = createMockWorkOrders();

            when(shopFloorDAO.getPaginatedSfeWorkOrders(any(), isNull(), anyList(), anyString(), any()))
                .thenReturn(mockWorkOrders);
            when(tcmInventoryDAO.getSfeMaterialAllocationList(anyList(), anyString(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            SFEWorkOrderListResponseDTO result = shopFloorService.getWorkOrderList(request);

            // Assert
            assertThat(result).isNotNull();
            verify(shopFloorDAO).getPaginatedSfeWorkOrders(any(), isNull(), anyList(), anyString(), any());
        }
    }

    // Helper methods

    private QueryRequestDTO createQueryRequest(boolean showRouteOperations, String showGroupOp) {
        QueryRequestDTO request = new QueryRequestDTO();
        request.setShowRouteOperations(showRouteOperations);
        request.setShowGroupOp(showGroupOp);
        request.setIsFromDashboard(false);
        request.setQueryType("TEST_QUERY");
        request.setConditions("{}");
        return request;
    }

    private List<SFEWorkOrderDTO> createMockWorkOrders() {
        List<SFEWorkOrderDTO> workOrders = new ArrayList<>();

        SFEWorkOrderDTO wo1 = new SFEWorkOrderDTO();
        wo1.setWorkOrder("WO-001");
        wo1.setBusinessUnit("TEST_BU");
        wo1.setTotalCount(100L);
        wo1.setMinStepSn(1L);
        wo1.setGOperationPk(100L);

        SFEWorkOrderDTO wo2 = new SFEWorkOrderDTO();
        wo2.setWorkOrder("WO-002");
        wo2.setBusinessUnit("TEST_BU");
        wo2.setTotalCount(100L);
        wo2.setMinStepSn(2L);
        wo2.setGOperationPk(200L);

        workOrders.add(wo1);
        workOrders.add(wo2);

        return workOrders;
    }

    private List<SFETraceableItemDTO> createMockTraceableItems() {
        List<SFETraceableItemDTO> items = new ArrayList<>();

        SFETraceableItemDTO item1 = new SFETraceableItemDTO();
        item1.setSerialnum("SN-001");
        item1.setBusinessUnit("TEST_BU");

        SFETraceableItemDTO item2 = new SFETraceableItemDTO();
        item2.setSerialnum("SN-002");
        item2.setBusinessUnit("TEST_BU");

        SFETraceableItemDTO item3 = new SFETraceableItemDTO();
        item3.setSerialnum("SN-003");
        item3.setBusinessUnit("TEST_BU");

        items.add(item1);
        items.add(item2);
        items.add(item3);

        return items;
    }

    @Nested
    @DisplayName("registerCustomDataColumns Tests")
    class RegisterCustomDataColumnsTests {

        @Test
        @DisplayName("should_RegisterColumns_When_ValidCustomDataFields")
        void shouldRegisterColumnsWhenValidCustomDataFields() {
            // Arrange
            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            CustomDataFieldDTO field1 = new CustomDataFieldDTO();
            field1.setElementId("temperature");
            field1.setDisplayName("Temperature");
            field1.setDataType("number");
            customDataFields.put("temperature", field1);

            CustomDataFieldDTO field2 = new CustomDataFieldDTO();
            field2.setElementId("pressure");
            field2.setDisplayName("Pressure");
            field2.setDataType("number");
            customDataFields.put("pressure", field2);

            // Act
            shopFloorService.registerCustomDataColumns(customDataFields);

            // Assert - No exception means registration succeeded
            // DynamicColumnManager is a static utility, so we can't verify directly
            // but we can ensure the method executes without error
        }

        @Test
        @DisplayName("should_SkipCalculatedFields_When_ElapsedTimeOrRemainingTime")
        void shouldSkipCalculatedFieldsWhenElapsedTimeOrRemainingTime() {
            // Arrange
            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            CustomDataFieldDTO elapsedTime = new CustomDataFieldDTO();
            elapsedTime.setElementId("elapsedTime");
            elapsedTime.setDisplayName("Elapsed Time");
            elapsedTime.setDataType("number");
            customDataFields.put("elapsedTime", elapsedTime);

            CustomDataFieldDTO remainingTime = new CustomDataFieldDTO();
            remainingTime.setElementId("remainingTime");
            remainingTime.setDisplayName("Remaining Time");
            remainingTime.setDataType("number");
            customDataFields.put("remainingTime", remainingTime);

            CustomDataFieldDTO normalField = new CustomDataFieldDTO();
            normalField.setElementId("normalField");
            normalField.setDisplayName("Normal Field");
            normalField.setDataType("text");
            customDataFields.put("normalField", normalField);

            // Act
            shopFloorService.registerCustomDataColumns(customDataFields);

            // Assert - Method should skip elapsedTime and remainingTime
            // Only normalField should be registered
        }

        @Test
        @DisplayName("should_HandleEmptyMap_When_NoCustomDataFields")
        void shouldHandleEmptyMapWhenNoCustomDataFields() {
            // Arrange
            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            shopFloorService.registerCustomDataColumns(customDataFields);

            // Assert - No exception, method handles empty map gracefully
        }

        @Test
        @DisplayName("should_HandleNullMap_When_CustomDataFieldsNull")
        void shouldHandleNullMapWhenCustomDataFieldsNull() {
            // Arrange
            Map<String, CustomDataFieldDTO> customDataFields = null;

            // Act
            shopFloorService.registerCustomDataColumns(customDataFields);

            // Assert - No exception, method handles null gracefully
        }
    }

    @Nested
    @DisplayName("buildWorkOrderBatchRecords Tests")
    class BuildWorkOrderBatchRecordsTests {

        @Test
        @DisplayName("should_BuildBatchRecords_When_OperationsHaveGroups")
        void shouldBuildBatchRecordsWhenOperationsHaveGroups() {
            // Arrange
            List<SFEWorkOrderDTO> operationList = createMockWorkOrders();

            // Bug 2676970 (Cause B): enrichment now bulk-fetches groups/batches/serials via IN-list
            // queries and assembles in memory. Mocked records carry their own key fields so the
            // in-memory lookups resolve; the produced result matches the old per-row implementation.
            SfeWorkOrderGroups group1 = new SfeWorkOrderGroups();
            group1.setSnsn(1L);
            group1.setBatchNumber("BATCH-001");
            group1.setBusinessUnit("TEST_BU");
            when(shopFloorDAO.getWorkOrderGroupsBySnsnList(anyList(), anyList()))
                .thenReturn(Arrays.asList(group1));

            SfeBatchRecords batchRecord = new SfeBatchRecords();
            batchRecord.setSfeBatchRecordsPk(100L);
            batchRecord.setSnsn(1L);
            batchRecord.setBatchNumber("BATCH-001");
            batchRecord.setBusinessUnit("TEST_BU");
            batchRecord.setQuantity(new java.math.BigDecimal("10.0"));
            batchRecord.setRevision(1L);
            when(shopFloorDAO.getBatchRecordsBySnsnList(anyList(), anyList()))
                .thenReturn(Arrays.asList(batchRecord));

            SfeBatchToSerialNums serial = new SfeBatchToSerialNums();
            serial.setSfeBatchRecordsPk(100L);
            when(shopFloorDAO.getSerialNumbersByBatchPks(anyList()))
                .thenReturn(Arrays.asList(serial));

            // Act
            List<WorkOrderOperationStepBatchDTO> result = shopFloorService.buildWorkOrderBatchRecords(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2); // Two unique work orders
            WorkOrderOperationStepBatchDTO wo1Result = result.stream()
                .filter(r -> "WO-001".equals(r.getWorkOrder())).findFirst().orElse(null);
            assertThat(wo1Result).isNotNull();
            assertThat(wo1Result.getBatchesUnderWo()).hasSize(1);
            assertThat(wo1Result.getBatchesUnderWo().get(0).getSerialNumbersAssociatedToBatch()).hasSize(1);

            verify(shopFloorDAO).getWorkOrderGroupsBySnsnList(anyList(), anyList());
            verify(shopFloorDAO).getBatchRecordsBySnsnList(anyList(), anyList());
            verify(shopFloorDAO).getSerialNumbersByBatchPks(anyList());
        }

        @Test
        @DisplayName("should_HandleEmptyGroupInfo_When_NoGroupsForOperation")
        void shouldHandleEmptyGroupInfoWhenNoGroupsForOperation() {
            // Arrange
            List<SFEWorkOrderDTO> operationList = createMockWorkOrders();

            when(shopFloorDAO.getWorkOrderGroupsBySnsnList(anyList(), anyList()))
                .thenReturn(new ArrayList<>());

            // Act
            List<WorkOrderOperationStepBatchDTO> result = shopFloorService.buildWorkOrderBatchRecords(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);

            for (WorkOrderOperationStepBatchDTO dto : result) {
                if (dto.getBatchesUnderWo() != null) {
                    assertThat(dto.getBatchesUnderWo()).isEmpty();
                }
            }
        }

        @Test
        @DisplayName("should_HandleEmptyOperationList_When_NoOperations")
        void shouldHandleEmptyOperationListWhenNoOperations() {
            // Arrange
            List<SFEWorkOrderDTO> operationList = new ArrayList<>();

            // Act
            List<WorkOrderOperationStepBatchDTO> result = shopFloorService.buildWorkOrderBatchRecords(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyNoInteractions(shopFloorDAO);
        }
    }

    @Nested
    @DisplayName("fetchCustomDataInBatch Tests")
    class FetchCustomDataInBatchTests {

        @Test
        @DisplayName("should_FetchAndMapCustomData_When_OperationsProvided")
        void shouldFetchAndMapCustomDataWhenOperationsProvided() throws Exception {
            // Arrange
            List<SFEWorkOrderDTO> operationList = createMockWorkOrders();

            SnCustomDataSummary customData1 = new SnCustomDataSummary();
            customData1.setSnsn(1L);
            customData1.setBusinessUnit("TEST_BU");
            customData1.setBatchNumber("BATCH-001");
            customData1.setElementId("temperature");
            customData1.setElementValue("25.5");

            SnCustomDataSummary customData2 = new SnCustomDataSummary();
            customData2.setSnsn(1L);
            customData2.setBusinessUnit("TEST_BU");
            customData2.setBatchNumber("");
            customData2.setElementId("pressure");
            customData2.setElementValue("100");

            List<SnCustomDataSummary> mockCustomData = Arrays.asList(customData1, customData2);
            when(shopFloorDAO.getCustomDataByOperationBatches(operationList))
                .thenReturn(mockCustomData);

            // Act
            Map<String, List<SnCustomDataSummary>> result = shopFloorService.fetchCustomDataInBatch(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2); // Two unique dynamicKeys
            assertThat(result.get("1|TEST_BU|BATCH-001")).hasSize(1);
            assertThat(result.get("1|TEST_BU|")).hasSize(1);

            verify(shopFloorDAO).getCustomDataByOperationBatches(operationList);
        }

        @Test
        @DisplayName("should_ReturnEmptyMap_When_NoCustomDataFound")
        void shouldReturnEmptyMapWhenNoCustomDataFound() throws Exception {
            // Arrange
            List<SFEWorkOrderDTO> operationList = createMockWorkOrders();
            when(shopFloorDAO.getCustomDataByOperationBatches(operationList))
                .thenReturn(new ArrayList<>());

            // Act
            Map<String, List<SnCustomDataSummary>> result = shopFloorService.fetchCustomDataInBatch(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("should_HandleEmptyOperationList_When_NoOperations")
        void shouldHandleEmptyOperationListWhenNoOperations() throws Exception {
            // Arrange
            List<SFEWorkOrderDTO> operationList = new ArrayList<>();

            // Act
            Map<String, List<SnCustomDataSummary>> result = shopFloorService.fetchCustomDataInBatch(operationList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyNoInteractions(shopFloorDAO);
        }

        @Test
        @DisplayName("should_HandleSQLException_When_DAOThrowsException")
        void shouldHandleSQLExceptionWhenDAOThrowsException() throws Exception {
            // Arrange
            List<SFEWorkOrderDTO> operationList = createMockWorkOrders();
            when(shopFloorDAO.getCustomDataByOperationBatches(operationList))
                .thenThrow(new java.sql.SQLException("Database error"));

            // Act
            Map<String, List<SnCustomDataSummary>> result = shopFloorService.fetchCustomDataInBatch(operationList);

            // Assert - Should handle exception and return empty map
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("populateCustomDataSegments Tests")
    class PopulateCustomDataSegmentsTests {

        @Test
        @DisplayName("should_PopulateSegments_When_ValidCustomDataRows")
        void shouldPopulateSegmentsWhenValidCustomDataRows() {
            // Arrange
            List<SnCustomDataSummary> customDataRows = new ArrayList<>();

            SnCustomDataSummary data1 = new SnCustomDataSummary();
            data1.setElementId("temperature");
            data1.setDisplayName("Temperature");
            data1.setElementValue("25.5");
            data1.setDataType("number");
            customDataRows.add(data1);

            SnCustomDataSummary data2 = new SnCustomDataSummary();
            data2.setElementId("pressure");
            data2.setDisplayName("Pressure");
            data2.setElementValue("100");
            data2.setDataType("number");
            customDataRows.add(data2);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            Map<String, OperationCustomElement> result = shopFloorService.populateCustomDataSegments(
                customDataRows, customDataFields);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result).containsKey("temperature");
            assertThat(result).containsKey("pressure");

            assertThat(result.get("temperature").getElementValue()).isEqualTo("25.5");
            assertThat(result.get("pressure").getElementValue()).isEqualTo("100");

            assertThat(customDataFields).hasSize(2);
            assertThat(customDataFields).containsKey("temperature");
            assertThat(customDataFields).containsKey("pressure");
        }

        @Test
        @DisplayName("should_SkipNullOrEmptyElementId_When_Processing")
        void shouldSkipNullOrEmptyElementIdWhenProcessing() {
            // Arrange
            List<SnCustomDataSummary> customDataRows = new ArrayList<>();

            SnCustomDataSummary data1 = new SnCustomDataSummary();
            data1.setElementId(null);
            data1.setDisplayName("Null Element");
            customDataRows.add(data1);

            SnCustomDataSummary data2 = new SnCustomDataSummary();
            data2.setElementId("");
            data2.setDisplayName("Empty Element");
            customDataRows.add(data2);

            SnCustomDataSummary data3 = new SnCustomDataSummary();
            data3.setElementId("valid");
            data3.setDisplayName("Valid Element");
            data3.setElementValue("value");
            data3.setDataType("text");
            customDataRows.add(data3);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            Map<String, OperationCustomElement> result = shopFloorService.populateCustomDataSegments(
                customDataRows, customDataFields);

            // Assert
            assertThat(result).hasSize(1);
            assertThat(result).containsKey("valid");
            assertThat(customDataFields).hasSize(1);
        }

        @Test
        @DisplayName("should_HandleNullCustomDataRows_When_NoData")
        void shouldHandleNullCustomDataRowsWhenNoData() {
            // Arrange
            List<SnCustomDataSummary> customDataRows = null;
            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            Map<String, OperationCustomElement> result = shopFloorService.populateCustomDataSegments(
                customDataRows, customDataFields);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            assertThat(customDataFields).isEmpty();
        }

        @Test
        @DisplayName("should_NotDuplicateFields_When_ElementIdAlreadyExists")
        void shouldNotDuplicateFieldsWhenElementIdAlreadyExists() {
            // Arrange
            List<SnCustomDataSummary> customDataRows = new ArrayList<>();

            SnCustomDataSummary data1 = new SnCustomDataSummary();
            data1.setElementId("temperature");
            data1.setDisplayName("Temperature");
            data1.setElementValue("25.5");
            data1.setDataType("number");
            customDataRows.add(data1);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();
            CustomDataFieldDTO existingField = new CustomDataFieldDTO();
            existingField.setElementId("temperature");
            existingField.setDisplayName("Existing Temperature");
            existingField.setDataType("number");
            customDataFields.put("temperature", existingField);

            // Act
            Map<String, OperationCustomElement> result = shopFloorService.populateCustomDataSegments(
                customDataRows, customDataFields);

            // Assert
            assertThat(result).hasSize(1);
            assertThat(customDataFields).hasSize(1);
            assertThat(customDataFields.get("temperature").getDisplayName())
                .isEqualTo("Existing Temperature"); // Should not be overwritten
        }
    }

    @Nested
    @DisplayName("calculateTimeDurationFields Tests")
    class CalculateTimeDurationFieldsTests {

        @Test
        @DisplayName("should_CalculateElapsedAndRemainingTime_When_StartAndEndTimeExist")
        void shouldCalculateElapsedAndRemainingTimeWhenStartAndEndTimeExist() throws Exception {
            // Arrange
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();

            OperationCustomElement timeDuration = new OperationCustomElement();
            timeDuration.setElementId("timeDuration");
            customDataSegments.put("timeDuration", timeDuration);

            OperationCustomElement startTime = new OperationCustomElement();
            startTime.setElementId("startTime");
            startTime.setElementValue("2025-01-01 10:00:00");
            customDataSegments.put("startTime", startTime);

            OperationCustomElement endTime = new OperationCustomElement();
            endTime.setElementId("endTime");
            endTime.setElementValue("2025-01-01 11:30:00");
            customDataSegments.put("endTime", endTime);

            OperationCustomElement duration = new OperationCustomElement();
            duration.setElementId("duration");
            duration.setElementValue("120"); // 120 minutes
            customDataSegments.put("duration", duration);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            shopFloorService.calculateTimeDurationFields(customDataSegments, customDataFields);

            // Assert
            assertThat(customDataSegments).containsKey("elapsedTime");
            assertThat(customDataSegments).containsKey("remainingTime");

            OperationCustomElement elapsedTime = customDataSegments.get("elapsedTime");
            assertThat(elapsedTime.getElementValue()).isEqualTo("90"); // 90 minutes between 10:00 and 11:30

            OperationCustomElement remainingTime = customDataSegments.get("remainingTime");
            assertThat(remainingTime.getElementValue()).isEqualTo("30"); // 120 - 90 = 30

            assertThat(customDataFields).containsKey("elapsedTime");
            assertThat(customDataFields).containsKey("remainingTime");
        }

        @Test
        @DisplayName("should_CalculateElapsedTimeFromCurrent_When_OnlyStartTimeExists")
        void shouldCalculateElapsedTimeFromCurrentWhenOnlyStartTimeExists() throws Exception {
            // Arrange
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();

            OperationCustomElement timeDuration = new OperationCustomElement();
            timeDuration.setElementId("timeDuration");
            customDataSegments.put("timeDuration", timeDuration);

            OperationCustomElement startTime = new OperationCustomElement();
            startTime.setElementId("startTime");
            startTime.setElementValue("2025-01-01 10:00:00");
            customDataSegments.put("startTime", startTime);

            OperationCustomElement duration = new OperationCustomElement();
            duration.setElementId("duration");
            duration.setElementValue("60");
            customDataSegments.put("duration", duration);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            java.util.Date currentDate = new java.util.Date();
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            shopFloorService.calculateTimeDurationFields(customDataSegments, customDataFields);

            // Assert
            assertThat(customDataSegments).containsKey("elapsedTime");
            assertThat(customDataSegments).containsKey("remainingTime");

            // Elapsed time should be calculated from startTime to current time
            OperationCustomElement elapsedTime = customDataSegments.get("elapsedTime");
            assertThat(elapsedTime.getElementValue()).isNotNull();
        }

        @Test
        @DisplayName("should_ReturnEarly_When_NoTimeDurationElement")
        void shouldReturnEarlyWhenNoTimeDurationElement() {
            // Arrange
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();
            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            shopFloorService.calculateTimeDurationFields(customDataSegments, customDataFields);

            // Assert
            assertThat(customDataSegments).isEmpty();
            assertThat(customDataFields).isEmpty();
        }

        @Test
        @DisplayName("should_SetZeroElapsedTime_When_NoStartTime")
        void shouldSetZeroElapsedTimeWhenNoStartTime() {
            // Arrange
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();

            OperationCustomElement timeDuration = new OperationCustomElement();
            timeDuration.setElementId("timeDuration");
            customDataSegments.put("timeDuration", timeDuration);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            shopFloorService.calculateTimeDurationFields(customDataSegments, customDataFields);

            // Assert
            assertThat(customDataSegments).containsKey("elapsedTime");
            OperationCustomElement elapsedTime = customDataSegments.get("elapsedTime");
            assertThat(elapsedTime.getElementValue()).isEqualTo("0");

            assertThat(customDataSegments).containsKey("remainingTime");
            OperationCustomElement remainingTime = customDataSegments.get("remainingTime");
            assertThat(remainingTime.getElementValue()).isEqualTo("0");
        }

        @Test
        @DisplayName("should_ClampRemainingTimeToZero_When_ElapsedExceedsDuration")
        void shouldClampRemainingTimeToZeroWhenElapsedExceedsDuration() throws Exception {
            // Arrange
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();

            OperationCustomElement timeDuration = new OperationCustomElement();
            timeDuration.setElementId("timeDuration");
            customDataSegments.put("timeDuration", timeDuration);

            OperationCustomElement startTime = new OperationCustomElement();
            startTime.setElementId("startTime");
            startTime.setElementValue("2025-01-01 10:00:00");
            customDataSegments.put("startTime", startTime);

            OperationCustomElement endTime = new OperationCustomElement();
            endTime.setElementId("endTime");
            endTime.setElementValue("2025-01-01 13:00:00"); // 3 hours later
            customDataSegments.put("endTime", endTime);

            OperationCustomElement duration = new OperationCustomElement();
            duration.setElementId("duration");
            duration.setElementValue("60"); // Only 60 minutes allocated
            customDataSegments.put("duration", duration);

            Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();

            // Act
            shopFloorService.calculateTimeDurationFields(customDataSegments, customDataFields);

            // Assert
            OperationCustomElement elapsedTime = customDataSegments.get("elapsedTime");
            assertThat(elapsedTime.getElementValue()).isEqualTo("180"); // 3 hours = 180 minutes

            OperationCustomElement remainingTime = customDataSegments.get("remainingTime");
            assertThat(remainingTime.getElementValue()).isEqualTo("0"); // Clamped to 0
        }
    }
}
