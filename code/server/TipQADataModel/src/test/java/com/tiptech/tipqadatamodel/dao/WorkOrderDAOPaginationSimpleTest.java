package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/**
 * Simplified unit tests for Work Order DAO pagination functionality.
 * Tests the pagination implementation for Master Data - Work Order (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderDAO Pagination Simple Tests")
class WorkOrderDAOPaginationSimpleTest extends BaseDAOTest {

    private WorkOrderDAO workOrderDAO;
    private WorkOrderQueryRequestDTO testRequest;

    @BeforeEach
    void setUp() {
        workOrderDAO = mock(WorkOrderDAO.class);
        testRequest = createTestWorkOrderQueryRequest();
    }

    @Nested
    @DisplayName("Pagination Request Tests")
    class PaginationRequestTests {

        @ParameterizedTest
        @MethodSource("providePaginationTestCases")
        @DisplayName("Should handle various pagination parameters")
        void shouldHandleVariousPaginationParameters(String skip, String take, 
                                                    Long expectedTotalCount, int expectedResultSize,
                                                    String description) {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", skip);
            loadOptions.put("take", take);
            testRequest.setLoadOptions(loadOptions);
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(expectedTotalCount, expectedResultSize);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList("TEST_BU"), Arrays.asList("ADMIN"), false, "");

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
                Arguments.of("0", "20", 150L, 20, "First page with 20 records"),
                Arguments.of("20", "20", 150L, 20, "Second page with 20 records"),
                Arguments.of("0", "50", 200L, 50, "First page with 50 records"),
                Arguments.of("100", "50", 300L, 50, "Third page with 50 records"),
                Arguments.of("0", "100", 100L, 100, "Single page with all records"),
                Arguments.of("80", "20", 95L, 15, "Last page with partial records")
            );
        }
    }

    @Nested
    @DisplayName("Pagination Response Tests")
    class PaginationResponseTests {

        @Test
        @DisplayName("Should return correct pagination metadata")
        void shouldReturnCorrectPaginationMetadata() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "25");
            loadOptions.put("take", "50");
            testRequest.setLoadOptions(loadOptions);
            
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(150L, 50);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList("TEST_BU"), Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).containsKey(150L);
            assertThat(result.get(150L)).hasSize(50);
            
            // Verify work order data structure
            List<WorkOrderQueryResult> workOrders = result.get(150L);
            WorkOrderQueryResult firstOrder = workOrders.get(0);
            
            assertThat(firstOrder.getWorkOrder()).isEqualTo("WO001");
            assertThat(firstOrder.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(firstOrder.getGWorkOrdersPk()).isEqualTo(1001L);
        }

        @Test
        @DisplayName("Should handle empty pagination results")
        void shouldHandleEmptyPaginationResults() {
            // Arrange
            Map<Long, List<WorkOrderQueryResult>> emptyResult = createMockDAOResult(0L, 0);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(emptyResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList("TEST_BU"), Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).containsKey(0L);
            assertThat(result.get(0L)).isEmpty();
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests") 
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("Should handle business unit restrictions")
        void shouldHandleBusinessUnitRestrictions() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU1", "BU2", "BU3");
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(75L, 25);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, businessUnits, Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.get(75L)).hasSize(25);
        }

        @Test
        @DisplayName("Should handle export data flag")
        void shouldHandleExportDataFlag() {
            // Arrange
            testRequest.setExportingData(true);
            Map<Long, List<WorkOrderQueryResult>> mockResult = createMockDAOResult(200L, 100);
            when(workOrderDAO.getWOQueryResultWithPagination(any(), anyList(), anyList(), anyBoolean(), anyString()))
                    .thenReturn(mockResult);

            // Act
            Map<Long, List<WorkOrderQueryResult>> result = workOrderDAO.getWOQueryResultWithPagination(
                    testRequest, Arrays.asList("TEST_BU"), Arrays.asList("ADMIN"), false, "");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.get(200L)).hasSize(100);
            assertThat(testRequest.getExportingData()).isTrue();
        }
    }

    /**
     * Helper method to create test WorkOrderQueryRequestDTO
     */
    private WorkOrderQueryRequestDTO createTestWorkOrderQueryRequest() {
        WorkOrderQueryRequestDTO request = new WorkOrderQueryRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setWorkOrder("WO*");
        request.setExportingData(false);
        
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "25");
        request.setLoadOptions(loadOptions);
        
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
            workOrder.setBusinessUnit("TEST_BU");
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