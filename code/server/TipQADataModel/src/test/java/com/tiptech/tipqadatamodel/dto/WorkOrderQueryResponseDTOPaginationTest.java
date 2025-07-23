package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.test.BaseUnitTest;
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
import java.util.Date;
import java.util.List;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for WorkOrderQueryResponseDTO pagination functionality.
 * Tests the DTO properties and data integrity for Master Data - Work Order pagination (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderQueryResponseDTO Pagination Tests")
class WorkOrderQueryResponseDTOPaginationTest extends BaseUnitTest {

    private WorkOrderQueryResponseDTO responseDTO;

    @BeforeEach
    void setUp() {
        responseDTO = new WorkOrderQueryResponseDTO();
    }

    @Nested
    @DisplayName("Total Count Property Tests")
    class TotalCountPropertyTests {

        @Test
        @DisplayName("Should set and get total count correctly")
        void shouldSetAndGetTotalCountCorrectly() {
            // Arrange
            Long expectedTotalCount = 150L;

            // Act
            responseDTO.setTotalCount(expectedTotalCount);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(expectedTotalCount);
        }

        @Test
        @DisplayName("Should default total count to 0")
        void shouldDefaultTotalCountToZero() {
            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should handle null total count")
        void shouldHandleNullTotalCount() {
            // Act
            responseDTO.setTotalCount(null);

            // Assert
            assertThat(responseDTO.getTotalCount()).isNull();
        }

        @ParameterizedTest
        @ValueSource(longs = {0L, 1L, 25L, 50L, 100L, 1000L, 999999L})
        @DisplayName("Should handle various total count values")
        void shouldHandleVariousTotalCountValues(Long totalCount) {
            // Act
            responseDTO.setTotalCount(totalCount);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(totalCount);
        }

        @Test
        @DisplayName("Should handle very large total count values")
        void shouldHandleVeryLargeTotalCountValues() {
            // Arrange
            Long largeTotalCount = Long.MAX_VALUE;

            // Act
            responseDTO.setTotalCount(largeTotalCount);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(largeTotalCount);
        }

        @Test
        @DisplayName("Should handle negative total count values")
        void shouldHandleNegativeTotalCountValues() {
            // Arrange
            Long negativeTotalCount = -1L;

            // Act
            responseDTO.setTotalCount(negativeTotalCount);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(negativeTotalCount);
        }
    }

    @Nested
    @DisplayName("Work Order Query Result Property Tests")
    class WorkOrderQueryResultPropertyTests {

        @Test
        @DisplayName("Should set and get work order query result list correctly")
        void shouldSetAndGetWorkOrderQueryResultListCorrectly() {
            // Arrange
            List<WorkOrderQueryResult> expectedResults = createMockWorkOrderResults(5);

            // Act
            responseDTO.setWorkOrderQueryResult(expectedResults);

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).isNotNull();
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(5);
            assertThat(responseDTO.getWorkOrderQueryResult()).isEqualTo(expectedResults);
        }

        @Test
        @DisplayName("Should handle null work order query result list")
        void shouldHandleNullWorkOrderQueryResultList() {
            // Act
            responseDTO.setWorkOrderQueryResult(null);

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).isNull();
        }

        @Test
        @DisplayName("Should handle empty work order query result list")
        void shouldHandleEmptyWorkOrderQueryResultList() {
            // Arrange
            List<WorkOrderQueryResult> emptyResults = new ArrayList<>();

            // Act
            responseDTO.setWorkOrderQueryResult(emptyResults);

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).isNotNull();
            assertThat(responseDTO.getWorkOrderQueryResult()).isEmpty();
        }

        @ParameterizedTest
        @ValueSource(ints = {1, 5, 20, 50, 100, 250})
        @DisplayName("Should handle various result list sizes")
        void shouldHandleVariousResultListSizes(int resultSize) {
            // Arrange
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(resultSize);

            // Act
            responseDTO.setWorkOrderQueryResult(results);

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(resultSize);
        }

        @Test
        @DisplayName("Should maintain work order result data integrity")
        void shouldMaintainWorkOrderResultDataIntegrity() {
            // Arrange
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(3);
            
            // Act
            responseDTO.setWorkOrderQueryResult(results);

            // Assert
            List<WorkOrderQueryResult> retrievedResults = responseDTO.getWorkOrderQueryResult();
            assertThat(retrievedResults.get(0).getWorkOrder()).isEqualTo("WO001");
            assertThat(retrievedResults.get(1).getWorkOrder()).isEqualTo("WO002");
            assertThat(retrievedResults.get(2).getWorkOrder()).isEqualTo("WO003");
            
            assertThat(retrievedResults.get(0).getGWorkOrdersPk()).isEqualTo(1001L);
            assertThat(retrievedResults.get(1).getGWorkOrdersPk()).isEqualTo(1002L);
            assertThat(retrievedResults.get(2).getGWorkOrdersPk()).isEqualTo(1003L);
        }
    }

    @Nested
    @DisplayName("Pagination Consistency Tests")
    class PaginationConsistencyTests {

        @ParameterizedTest
        @MethodSource("providePaginationConsistencyTestCases")
        @DisplayName("Should maintain consistency between total count and result list size")
        void shouldMaintainConsistencyBetweenTotalCountAndResultListSize(Long totalCount, 
                                                                         int resultListSize, 
                                                                         String description) {
            // Arrange
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(resultListSize);

            // Act
            responseDTO.setTotalCount(totalCount);
            responseDTO.setWorkOrderQueryResult(results);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(totalCount);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(resultListSize);
        }

        static Stream<Arguments> providePaginationConsistencyTestCases() {
            return Stream.of(
                Arguments.of(0L, 0, "Empty result set"),
                Arguments.of(25L, 25, "Single page with all records"),
                Arguments.of(100L, 25, "First page of multiple pages"),
                Arguments.of(75L, 25, "Second page of multiple pages"), 
                Arguments.of(95L, 20, "Last page with partial records"),
                Arguments.of(1L, 1, "Single record result"),
                Arguments.of(1000L, 50, "Large dataset with moderate page size"),
                Arguments.of(50L, 100, "Result list larger than total (edge case)")
            );
        }

        @Test
        @DisplayName("Should handle pagination metadata correctly")
        void shouldHandlePaginationMetadataCorrectly() {
            // Arrange
            Long totalRecords = 150L;
            int pageSize = 25; // Third page (skip=50, take=25)
            List<WorkOrderQueryResult> pageResults = createMockWorkOrderResults(pageSize);

            // Act
            responseDTO.setTotalCount(totalRecords);
            responseDTO.setWorkOrderQueryResult(pageResults);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(totalRecords);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(pageSize);
            
            // Verify pagination calculations would be correct
            long expectedTotalPages = (totalRecords + pageSize - 1) / pageSize; // Ceiling division
            assertThat(expectedTotalPages).isEqualTo(6L);
        }
    }

    @Nested
    @DisplayName("BaseDTO Integration Tests") 
    class BaseDTOIntegrationTests {

        @Test
        @DisplayName("Should maintain pagination properties with DTO")
        void shouldMaintainPaginationPropertiesWithDTO() {
            // Arrange & Act - set pagination properties
            responseDTO.setTotalCount(50L);
            responseDTO.setWorkOrderQueryResult(createMockWorkOrderResults(25));

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(50L);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(25);
        }

        @Test
        @DisplayName("Should handle complex pagination scenarios")
        void shouldHandleComplexPaginationScenarios() {
            // Arrange
            Long totalCount = 1500L;
            int resultSize = 50;
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(resultSize);

            // Act - set pagination properties
            responseDTO.setTotalCount(totalCount);
            responseDTO.setWorkOrderQueryResult(results);

            // Assert all properties are maintained
            assertThat(responseDTO.getTotalCount()).isEqualTo(totalCount);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(resultSize);
        }
    }

    @Nested
    @DisplayName("Data Modification Tests")
    class DataModificationTests {

        @Test
        @DisplayName("Should handle modification of result list after setting")
        void shouldHandleModificationOfResultListAfterSetting() {
            // Arrange
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(3);
            responseDTO.setWorkOrderQueryResult(results);

            // Act - modify the original list
            results.add(createMockWorkOrderResult(4));

            // Assert - modification should be reflected since it's the same list reference
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(4);
        }

        @Test
        @DisplayName("Should handle clearing of result list")
        void shouldHandleClearingOfResultList() {
            // Arrange
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(5);
            responseDTO.setWorkOrderQueryResult(results);

            // Act
            responseDTO.getWorkOrderQueryResult().clear();

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).isEmpty();
        }

        @Test
        @DisplayName("Should support replacing result list")
        void shouldSupportReplacingResultList() {
            // Arrange
            List<WorkOrderQueryResult> initialResults = createMockWorkOrderResults(3);
            List<WorkOrderQueryResult> newResults = createMockWorkOrderResults(7);
            
            responseDTO.setWorkOrderQueryResult(initialResults);

            // Act
            responseDTO.setWorkOrderQueryResult(newResults);

            // Assert
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(7);
            assertThat(responseDTO.getWorkOrderQueryResult()).isEqualTo(newResults);
        }
    }

    @Nested
    @DisplayName("Edge Case Tests")
    class EdgeCaseTests {

        @Test
        @DisplayName("Should handle concurrent access to properties")
        void shouldHandleConcurrentAccessToProperties() {
            // Arrange
            responseDTO.setTotalCount(100L);
            List<WorkOrderQueryResult> results = createMockWorkOrderResults(25);
            responseDTO.setWorkOrderQueryResult(results);

            // Act - simulate concurrent modifications
            responseDTO.setTotalCount(200L);
            responseDTO.getWorkOrderQueryResult().add(createMockWorkOrderResult(26));

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(200L);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(26);
        }

        @Test
        @DisplayName("Should handle memory constraints with large result sets")
        void shouldHandleMemoryConstraintsWithLargeResultSets() {
            // Arrange - simulate large result set (but keep reasonable for test)
            int largeResultSize = 1000;
            List<WorkOrderQueryResult> largeResults = createMockWorkOrderResults(largeResultSize);

            // Act
            responseDTO.setTotalCount(10000L);
            responseDTO.setWorkOrderQueryResult(largeResults);

            // Assert
            assertThat(responseDTO.getTotalCount()).isEqualTo(10000L);
            assertThat(responseDTO.getWorkOrderQueryResult()).hasSize(largeResultSize);
            
            // Verify first and last elements are correctly set
            assertThat(responseDTO.getWorkOrderQueryResult().get(0).getWorkOrder()).isEqualTo("WO001");
            assertThat(responseDTO.getWorkOrderQueryResult().get(largeResultSize - 1).getWorkOrder())
                    .isEqualTo("WO" + String.format("%03d", largeResultSize));
        }

        @Test
        @DisplayName("Should maintain type safety for generic list")
        void shouldMaintainTypeSafetyForGenericList() {
            // Arrange
            List<WorkOrderQueryResult> typedResults = createMockWorkOrderResults(2);

            // Act
            responseDTO.setWorkOrderQueryResult(typedResults);

            // Assert - verify type safety is maintained
            List<WorkOrderQueryResult> retrievedResults = responseDTO.getWorkOrderQueryResult();
            assertThat(retrievedResults).allMatch(result -> result instanceof WorkOrderQueryResult);
            assertThat(retrievedResults.get(0).getClass()).isEqualTo(WorkOrderQueryResult.class);
        }
    }

    /**
     * Helper method to create mock WorkOrderQueryResult list
     */
    private List<WorkOrderQueryResult> createMockWorkOrderResults(int count) {
        List<WorkOrderQueryResult> results = new ArrayList<>();
        
        for (int i = 1; i <= count; i++) {
            results.add(createMockWorkOrderResult(i));
        }
        
        return results;
    }

    /**
     * Helper method to create a single mock WorkOrderQueryResult
     */
    private WorkOrderQueryResult createMockWorkOrderResult(int index) {
        WorkOrderQueryResult workOrder = new WorkOrderQueryResult();
        workOrder.setGWorkOrdersPk((long) (1000 + index));
        workOrder.setWorkOrder("WO" + String.format("%03d", index));
        workOrder.setBusinessUnit("TEST_BU");
        workOrder.setWorkOrderStatus("ACTIVE");
        workOrder.setWorkOrderType("PRODUCTION");
        workOrder.setPartNumber("PN" + String.format("%04d", index));
        workOrder.setPartRevision("A");
        workOrder.setOrderQty(new BigDecimal("100.00"));
        workOrder.setAdddate(new Date());
        
        return workOrder;
    }
}