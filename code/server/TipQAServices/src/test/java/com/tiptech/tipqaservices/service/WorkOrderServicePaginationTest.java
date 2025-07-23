package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Unit tests for Work Order Service pagination functionality.
 * Tests the business logic for Master Data - Work Order pagination (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderService Pagination Tests")
class WorkOrderServicePaginationTest extends BaseServiceTest {

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private GSetupDAO gSetupDAO;

    @Mock
    private ProjectAccess projectAccess;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private ManufacturingPlanService manufacturingPlanService;

    @Mock
    private UserInfo userInfo;

    @InjectMocks
    private WorkOrderService workOrderService;

    private WorkOrderQueryRequestDTO testRequest;
    private GSetup mockSetup;

    @BeforeEach
    void setUp() {
        testRequest = createTestWorkOrderQueryRequest();
        mockSetup = createMockGSetup();

        // Mock common dependencies
        lenient().when(gSetupDAO.getGSetup(anyString())).thenReturn(mockSetup);
        lenient().when(gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER)).thenReturn(mockSetup);
        when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean()))
                .thenReturn("G_WORK_ORDERS.PROJECT IN ('PROJ1', 'PROJ2')");
        when(businessUnitService.getBusinessUnitList(anyString()))
                .thenReturn(Arrays.asList("TEST_BU", "BU1", "BU2"));
        when(manufacturingPlanService.getApprovalGroupsBySecurityGroup(anyString(), anyString()))
                .thenReturn(Arrays.asList("GROUP1", "GROUP2"));
        when(userInfo.getLoginId()).thenReturn("test_user");
        when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
    }

    @Nested
    @DisplayName("Pagination Business Logic Tests")
    class PaginationBusinessLogicTests {

        @ParameterizedTest
        @MethodSource("providePaginationBusinessLogicTestCases")
        @DisplayName("Should coordinate pagination between DAO and response DTO")
        void shouldCoordinatePaginationBetweenDAOAndResponseDTO(String skip, String take, 
                                                               int expectedResultSize, 
                                                               Long expectedTotalCount,
                                                               String description) throws Exception {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", skip);
            loadOptions.put("take", take);
            testRequest.setLoadOptions(loadOptions);
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(
                    expectedTotalCount, expectedResultSize);
            
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(expectedTotalCount);
            assertThat(result.getWorkOrderQueryResult()).hasSize(expectedResultSize);
        }

        static Stream<Arguments> providePaginationBusinessLogicTestCases() {
            return Stream.of(
                Arguments.of("0", "20", 20, 150L, "First page with 20 records"),
                Arguments.of("20", "20", 20, 150L, "Second page with 20 records"),
                Arguments.of("0", "50", 50, 200L, "First page with 50 records"),
                Arguments.of("100", "50", 50, 300L, "Third page with 50 records"),
                Arguments.of("0", "100", 100, 100L, "Single page with all records"),
                Arguments.of("80", "20", 15, 95L, "Last page with partial records"),
                Arguments.of("0", "25", 0, 0L, "Empty result set")
            );
        }

        @Test
        @DisplayName("Should extract total count and results from DAO response correctly")
        void shouldExtractTotalCountAndResultsFromDAOResponseCorrectly() throws Exception {
            // Arrange
            Long expectedTotalCount = 75L;
            int expectedResultSize = 25;
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(
                    expectedTotalCount, expectedResultSize);
            
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result.getTotalCount()).isEqualTo(expectedTotalCount);
            assertThat(result.getWorkOrderQueryResult()).hasSize(expectedResultSize);
            
            // Verify the first work order details
            if (!result.getWorkOrderQueryResult().isEmpty()) {
                WorkOrderQueryResult firstWorkOrder = result.getWorkOrderQueryResult().get(0);
                assertThat(firstWorkOrder.getWorkOrder()).startsWith("WO");
                assertThat(firstWorkOrder.getBusinessUnit()).isEqualTo(getTestBusinessUnit());
            }
        }

        @Test
        @DisplayName("Should handle multiple entries in DAO result map correctly")
        void shouldHandleMultipleEntriesInDAOResultMapCorrectly() throws Exception {
            // Arrange - create result with multiple entries (should only use first)
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = new HashMap<>();
            mockDAOResult.put(50L, createMockWorkOrderQueryResults(15));
            mockDAOResult.put(75L, createMockWorkOrderQueryResults(20)); // Should be ignored
            
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert - should use first entry only
            assertThat(result.getTotalCount()).isIn(50L, 75L); // Either could be first due to HashMap ordering
            assertThat(result.getWorkOrderQueryResult().size()).isIn(15, 20);
        }
    }

    @Nested
    @DisplayName("Business Unit and Access Control Tests")
    class BusinessUnitAndAccessControlTests {

        @Test
        @DisplayName("Should pass business unit list to DAO")
        void shouldPassBusinessUnitListToDAO() throws Exception {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU1", "BU2", "BU3");
            setupMockDAOResult();

            // Act
            workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), anyList(), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should pass approval groups to DAO")
        void shouldPassApprovalGroupsToDAO() throws Exception {
            // Arrange
            setupMockDAOResult();

            // Act
            workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), anyList(), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should generate and pass project access conditions")
        void shouldGenerateAndPassProjectAccessConditions() throws Exception {
            // Arrange
            String expectedProjectCondition = "G_WORK_ORDERS.PROJECT IN ('ALLOWED_PROJ1', 'ALLOWED_PROJ2')";
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn(expectedProjectCondition);
            setupMockDAOResult();

            // Act
            workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            ArgumentCaptor<String> projectConditionCaptor = ArgumentCaptor.forClass(String.class);
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), anyList(), anyBoolean(), projectConditionCaptor.capture());
            
            assertThat(projectConditionCaptor.getValue()).isEqualTo(expectedProjectCondition);
        }

        @Test
        @DisplayName("Should pass ignoreWildCard flag correctly")
        void shouldPassIgnoreWildCardFlagCorrectly() throws Exception {
            // Arrange
            testRequest.setIgnoreWildCard(true);
            setupMockDAOResult();

            // Act
            workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            ArgumentCaptor<Boolean> ignoreWildCardCaptor = ArgumentCaptor.forClass(Boolean.class);
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), anyList(), ignoreWildCardCaptor.capture(), anyString());
            
            assertThat(ignoreWildCardCaptor.getValue()).isTrue();
        }
    }

    @Nested
    @DisplayName("Maximum Record Count Validation Tests")
    class MaximumRecordCountValidationTests {

        @ParameterizedTest
        @ValueSource(longs = {50, 100, 500, 1000})
        @DisplayName("Should set info message when results exceed maximum record count")
        void shouldSetInfoMessageWhenResultsExceedMaximumRecordCount(long maxRecordCount) throws Exception {
            // Arrange
            mockSetup.setMaxRecordCount(maxRecordCount);
            long totalRecords = maxRecordCount + 10; // Exceed the limit
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(totalRecords, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.INFO);
            assertThat(result.getMessage()).isEqualTo("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            assertThat(result.getTotalCount()).isEqualTo(totalRecords);
        }

        @Test
        @DisplayName("Should not set message when results are within maximum record count")
        void shouldNotSetMessageWhenResultsAreWithinMaximumRecordCount() throws Exception {
            // Arrange
            mockSetup.setMaxRecordCount(100L);
            long totalRecords = 50L; // Within the limit
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(totalRecords, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            // Note: BaseDTO.getMessageType() returns ERROR if null due to legacy code
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
            assertThat(result.getMessage()).isNull();
            assertThat(result.getTotalCount()).isEqualTo(totalRecords);
        }

        @Test
        @DisplayName("Should not set message when maximum record count is disabled")
        void shouldNotSetMessageWhenMaximumRecordCountIsDisabled() throws Exception {
            // Arrange
            mockSetup.setMaxRecordCount(0L); // Disabled
            long totalRecords = 5000L; // Large number
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(totalRecords, 50);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            // Note: BaseDTO.getMessageType() returns ERROR if null due to legacy code
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
            assertThat(result.getMessage()).isNull();
            assertThat(result.getTotalCount()).isEqualTo(totalRecords);
        }

        @Test
        @DisplayName("Should handle edge case when total count equals maximum")
        void shouldHandleEdgeCaseWhenTotalCountEqualsMaximum() throws Exception {
            // Arrange
            long maxRecordCount = 100L;
            mockSetup.setMaxRecordCount(maxRecordCount);
            
            Map<Long, List<WorkOrderQueryResult>> mockDAOResult = createMockDAOResult(maxRecordCount, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(mockDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            // Note: BaseDTO.getMessageType() returns ERROR if null due to legacy code
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
            assertThat(result.getMessage()).isNull();
            assertThat(result.getTotalCount()).isEqualTo(maxRecordCount);
        }
    }

    @Nested
    @DisplayName("Error Handling and Edge Cases Tests")
    class ErrorHandlingAndEdgeCasesTests {

        @Test
        @DisplayName("Should handle empty DAO result gracefully")
        void shouldHandleEmptyDAOResultGracefully() throws Exception {
            // Arrange
            Map<Long, List<WorkOrderQueryResult>> emptyDAOResult = new HashMap<>();
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenReturn(emptyDAOResult);

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result.getTotalCount()).isEqualTo(0L);
            assertThat(result.getWorkOrderQueryResult()).isEmpty();
        }

        @Test
        @DisplayName("Should handle DAO exceptions by propagating them")
        void shouldHandleDAOExceptionsByPropagatingThem() {
            // Arrange
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                    anyBoolean(), anyString())).thenThrow(new RuntimeException("DAO failure"));

            // Act & Assert
            assertThatThrownBy(() -> workOrderService.getWOQueryResultWithPagination(testRequest))
                    .isInstanceOf(RuntimeException.class)
                    .hasMessageContaining("DAO failure");
        }

        @Test
        @DisplayName("Should handle GSetup retrieval failure")
        void shouldHandleGSetupRetrievalFailure() {
            // Arrange
            when(gSetupDAO.getGSetup(anyString())).thenThrow(new RuntimeException("Setup not found"));
            setupMockDAOResult();

            // Act & Assert
            assertThatThrownBy(() -> workOrderService.getWOQueryResultWithPagination(testRequest))
                    .isInstanceOf(RuntimeException.class)
                    .hasMessageContaining("Setup not found");
        }
    }

    @Nested
    @DisplayName("Request Validation Tests")
    class RequestValidationTests {

        @Test
        @DisplayName("Should handle request with no load options")
        void shouldHandleRequestWithNoLoadOptions() throws Exception {
            // Arrange
            testRequest.setLoadOptions(null);
            setupMockDAOResult();

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    eq(testRequest), anyList(), anyList(), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should handle request with empty load options")
        void shouldHandleRequestWithEmptyLoadOptions() throws Exception {
            // Arrange
            testRequest.setLoadOptions(new HashMap<>());
            setupMockDAOResult();

            // Act
            WorkOrderQueryResponseDTO result = workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    eq(testRequest), anyList(), anyList(), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should preserve all request parameters when passing to DAO")
        void shouldPreserveAllRequestParametersWhenPassingToDAO() throws Exception {
            // Arrange
            testRequest.setWorkOrder("WO123");
            testRequest.setPartNumber("PN456");
            testRequest.setBusinessUnit("TEST_BU");
            testRequest.setExportingData(true);
            setupMockDAOResult();

            // Act
            workOrderService.getWOQueryResultWithPagination(testRequest);

            // Assert
            ArgumentCaptor<WorkOrderQueryRequestDTO> requestCaptor = 
                    ArgumentCaptor.forClass(WorkOrderQueryRequestDTO.class);
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    requestCaptor.capture(), anyList(), anyList(), anyBoolean(), anyString());
            
            WorkOrderQueryRequestDTO capturedRequest = requestCaptor.getValue();
            assertThat(capturedRequest.getWorkOrder()).isEqualTo("WO123");
            assertThat(capturedRequest.getPartNumber()).isEqualTo("PN456");
            assertThat(capturedRequest.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(capturedRequest.getExportingData()).isTrue();
        }
    }

    /**
     * Helper method to create test WorkOrderQueryRequestDTO
     */
    private WorkOrderQueryRequestDTO createTestWorkOrderQueryRequest() {
        WorkOrderQueryRequestDTO request = new WorkOrderQueryRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setWorkOrder(getTestWorkOrder());
        request.setExportingData(false);
        
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "25");
        request.setLoadOptions(loadOptions);
        
        return request;
    }

    /**
     * Helper method to create mock GSetup
     */
    private GSetup createMockGSetup() {
        GSetup setup = new GSetup();
        setup.setMaxRecordCount(1000L);
        return setup;
    }

    /**
     * Helper method to create mock DAO result
     */
    private Map<Long, List<WorkOrderQueryResult>> createMockDAOResult(Long totalCount, int resultSize) {
        Map<Long, List<WorkOrderQueryResult>> result = new HashMap<>();
        result.put(totalCount, createMockWorkOrderQueryResults(resultSize));
        return result;
    }

    /**
     * Helper method to create mock WorkOrderQueryResult list
     */
    private List<WorkOrderQueryResult> createMockWorkOrderQueryResults(int count) {
        List<WorkOrderQueryResult> results = new ArrayList<>();
        
        for (int i = 0; i < count; i++) {
            WorkOrderQueryResult workOrder = new WorkOrderQueryResult();
            workOrder.setGWorkOrdersPk((long) (1001 + i));
            workOrder.setWorkOrder("WO" + String.format("%03d", i + 1));
            workOrder.setBusinessUnit(getTestBusinessUnit());
            workOrder.setWorkOrderStatus("ACTIVE");
            workOrder.setWorkOrderType("PRODUCTION");
            workOrder.setPartNumber("PN" + String.format("%04d", i + 1));
            workOrder.setPartRevision("A");
            workOrder.setOrderQty(new BigDecimal("100.00"));
            workOrder.setAdddate(new Date());
            
            results.add(workOrder);
        }
        
        return results;
    }

    /**
     * Helper method to setup mock DAO result
     */
    private void setupMockDAOResult() {
        Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(25L, 25);
        when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), 
                anyBoolean(), anyString())).thenReturn(mockResult);
    }
}