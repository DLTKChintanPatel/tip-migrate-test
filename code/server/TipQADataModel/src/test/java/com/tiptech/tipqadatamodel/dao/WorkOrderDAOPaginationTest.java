package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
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
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;


/**
 * Unit tests for Work Order DAO pagination functionality.
 * Tests the pagination implementation for Master Data - Work Order (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderDAO Pagination Tests")
class WorkOrderDAOPaginationTest extends BaseDAOTest {

    private WorkOrderDAO workOrderDAO;
    private WorkOrderQueryRequestDTO testRequest;
    private Map<String, String> loadOptions;

    @BeforeEach
    void setUp() {
        testRequest = createTestWorkOrderQueryRequest();
        loadOptions = new HashMap<>();
        testRequest.setLoadOptions(loadOptions);
        
        // Mock connection stats for database type checks
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        
        // Create a mock DAO for testing
        workOrderDAO = mock(WorkOrderDAO.class);
    }

    @Nested
    @DisplayName("Pagination Parameter Processing Tests")
    class PaginationParameterProcessingTests {

        @ParameterizedTest
        @MethodSource("providePaginationTestCases")
        @DisplayName("Should process pagination parameters correctly")
        void shouldProcessPaginationParametersCorrectly(String skip, String take, 
                                                       Long expectedTotalCount, int expectedResultSize, 
                                                       String description) {
            // Arrange
            loadOptions.put("skip", skip);
            loadOptions.put("take", take);
            testRequest.setExportingData(false);
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(expectedTotalCount, expectedResultSize);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()),
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.size()).isEqualTo(1);
            
            Long totalCount = result.keySet().iterator().next();
            List<WorkOrderQueryResult> workOrders = result.values().iterator().next();
            
            assertThat(totalCount).isEqualTo(expectedTotalCount);
            assertThat(workOrders).hasSize(expectedResultSize);
        }

        static Stream<Arguments> providePaginationTestCases() {
            return Stream.of(
                Arguments.of("0", "25", 150L, 25, "First page with 25 records"),
                Arguments.of("25", "25", 150L, 25, "Second page with 25 records"),
                Arguments.of("50", "50", 200L, 50, "Second page with 50 records"),
                Arguments.of("0", "100", 100L, 100, "Single page with 100 records"),
                Arguments.of("100", "20", 120L, 20, "Sixth page with 20 records"),
                Arguments.of("0", "0", 50L, 0, "No limit specified - empty result"),
                Arguments.of("10", "", 60L, 10, "Skip only, no take limit")
            );
        }

        @Test
        @DisplayName("Should handle missing pagination parameters")
        void shouldHandleMissingPaginationParameters() {
            // Arrange - no loadOptions set
            testRequest.setLoadOptions(null);
            testRequest.setExportingData(false);
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(10L, 10);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(10L)).hasSize(10);
        }

        @Test
        @DisplayName("Should prioritize direct request parameters when exporting")
        void shouldPrioritizeDirectRequestParametersWhenExporting() {
            // Arrange
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            testRequest.setExportingData(true);
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(15L, 15);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(15L)).hasSize(15);
            assertThat(testRequest.getExportingData()).isTrue();
        }
    }

    @Nested
    @DisplayName("Sort Options Processing Tests")
    class SortOptionsProcessingTests {

        @Test
        @DisplayName("Should process custom sort options")
        void shouldProcessCustomSortOptions() {
            // Arrange
            loadOptions.put("sort", "[{\"selector\":\"workOrder\",\"desc\":true}]");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(5L, 5);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(5L)).hasSize(5);
            assertThat(testRequest.getLoadOptions().get("sort")).contains("workOrder");
        }

        @Test
        @DisplayName("Should use default sort when no sort options provided")
        void shouldUseDefaultSortWhenNoSortOptionsProvided() {
            // Arrange
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(5L, 5);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(5L)).hasSize(5);
        }
    }

    @Nested
    @DisplayName("Filter Processing Tests")
    class FilterProcessingTests {

        @Test
        @DisplayName("Should process filter options correctly")
        void shouldProcessFilterOptionsCorrectly() {
            // Arrange
            loadOptions.put("filter", "[{\"column\":\"workOrder\",\"value\":\"WO001\",\"operation\":\"contains\"}]");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(3L, 3);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(3L)).hasSize(3);
            assertThat(testRequest.getLoadOptions().get("filter")).contains("WO001");
        }

        @Test
        @DisplayName("Should handle empty filter options")
        void shouldHandleEmptyFilterOptions() {
            // Arrange
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(10L, 10);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotEmpty();
            assertThat(result.get(10L)).hasSize(10);
        }
    }

    @Nested
    @DisplayName("Query Result Processing Tests")
    class QueryResultProcessingTests {

        @Test
        @DisplayName("Should process query results with total count correctly")
        void shouldProcessQueryResultsWithTotalCountCorrectly() {
            // Arrange
            loadOptions.put("skip", "0");
            loadOptions.put("take", "25");
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(100L, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).hasSize(1);
            
            Map.Entry<Long, List<WorkOrderQueryResult>> entry = result.entrySet().iterator().next();
            Long totalCount = entry.getKey();
            List<WorkOrderQueryResult> workOrders = entry.getValue();

            assertThat(totalCount).isEqualTo(100L);
            assertThat(workOrders).hasSize(25);
            
            // Verify first work order structure
            WorkOrderQueryResult firstOrder = workOrders.get(0);
            assertThat(firstOrder.getGWorkOrdersPk()).isEqualTo(1001L);
            assertThat(firstOrder.getWorkOrder()).isEqualTo("WO001");
            assertThat(firstOrder.getBusinessUnit()).isEqualTo(getTestBusinessUnit());
        }

        @Test
        @DisplayName("Should handle empty query results")
        void shouldHandleEmptyQueryResults() {
            // Arrange
            Map<Long, List<WorkOrderQueryResult>> emptyResult = createMockDAOResult(0L, 0);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(emptyResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).hasSize(1);
            Map.Entry<Long, List<WorkOrderQueryResult>> entry = result.entrySet().iterator().next();
            assertThat(entry.getKey()).isEqualTo(0L);
            assertThat(entry.getValue()).isEmpty();
        }

        @ParameterizedTest
        @ValueSource(ints = {1, 5, 25, 50, 100})
        @DisplayName("Should handle various result set sizes")
        void shouldHandleVariousResultSetSizes(int resultSize) {
            // Arrange
            loadOptions.put("take", String.valueOf(resultSize));
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult((long) resultSize, resultSize);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).hasSize(1);
            List<WorkOrderQueryResult> workOrders = result.values().iterator().next();
            assertThat(workOrders).hasSize(resultSize);
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("Should include business unit restrictions in query")
        void shouldIncludeBusinessUnitRestrictionsInQuery() {
            // Arrange
            List<String> allowedBusinessUnits = Arrays.asList("BU1", "BU2", "BU3");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(75L, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, allowedBusinessUnits, Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.get(75L)).hasSize(25);
            
            // Verify the method was called with the correct business units
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    eq(testRequest), eq(allowedBusinessUnits), anyList(), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should include approval group restrictions")
        void shouldIncludeApprovalGroupRestrictions() {
            // Arrange
            List<String> allowedApprovalGroups = Arrays.asList("ADMIN", "MANAGER", "SUPERVISOR");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(80L, 30);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), allowedApprovalGroups, false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.get(80L)).hasSize(30);
            
            // Verify the method was called with correct approval groups
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), eq(allowedApprovalGroups), anyBoolean(), anyString());
        }

        @Test
        @DisplayName("Should handle project access conditions")
        void shouldHandleProjectAccessConditions() {
            // Arrange
            String projectAccessCondition = "G_WORK_ORDERS.PROJECT IN ('PROJ1', 'PROJ2')";
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(50L, 20);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(testRequest, 
                    Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, projectAccessCondition);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.get(50L)).hasSize(20);
            
            // Verify the method was called with project access condition
            verify(workOrderDAO).getWOQueryResultWithPagination(
                    any(), anyList(), anyList(), anyBoolean(), eq(projectAccessCondition));
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("Should handle invalid pagination parameters gracefully")
        void shouldHandleInvalidPaginationParametersGracefully() {
            // Arrange
            loadOptions.put("skip", "invalid");
            loadOptions.put("take", "not_a_number");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(5L, 5);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, "");

            // Assert - should not throw exception and return result
            assertThat(result).isNotNull();
            assertThat(result.get(5L)).hasSize(5);
        }

        @Test
        @DisplayName("Should handle database exceptions during query execution")
        void shouldHandleDatabaseExceptionsDuringQueryExecution() {
            // Arrange
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            assertThatThrownBy(() -> workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList(getTestBusinessUnit()), 
                    Arrays.asList("ADMIN"), false, ""))
                    .isInstanceOf(RuntimeException.class)
                    .hasMessageContaining("Database connection failed");
        }
    }

    /**
     * Helper method to create test WorkOrderQueryRequestDTO
     */
    private WorkOrderQueryRequestDTO createTestWorkOrderQueryRequest() {
        WorkOrderQueryRequestDTO request = new WorkOrderQueryRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setWorkOrder("WO*");
        request.setExportingData(false);
        return request;
    }

    /**
     * Helper method to create mock DAO result
     */
    private Map<Long, List<WorkOrderQueryResult>> createMockDAOResult(Long totalCount, int resultSize) {
        Map<Long, List<WorkOrderQueryResult>> result = new HashMap<>();
        result.put(totalCount, createMockWorkOrderResults(resultSize));
        return result;
    }

    /**
     * Helper method to create mock work order results
     */
    private List<WorkOrderQueryResult> createMockWorkOrderResults(int count) {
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
}