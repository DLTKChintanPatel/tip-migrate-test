package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.util.Counter;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("ShopFloorConditionalProcessingService Tests")
class ShopFloorConditionalProcessingServiceTest extends BaseServiceTest {

    @Mock
    private ConditionalFormatDAO conditionalFormatDAO;

    @Mock
    private ConditionalFormatEmailHistoryDAO emailHistoryDAO;

    @Mock
    private ShopFloorDAO shopFloorDAO;

    @Mock
    private ShopFloorService shopFloorService;

    @Mock
    private NotificationTemplateService notificationTemplateService;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private UtilService utilService;

    @InjectMocks
    private ShopFloorConditionalProcessingService shopFloorConditionalProcessingService;

    private Date currentDate;
    private ObjectMapper objectMapper;
    private Counter testCounter;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        objectMapper = new ObjectMapper();
        testCounter = new Counter();

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
    }

    @Nested
    @DisplayName("NC Count Query Processing Tests")
    class NcCountQueryProcessingTests {

        @Test
        @DisplayName("Should prepare NC count query for work order with open NC required")
        void shouldPrepareNcCountQueryForWorkOrderWithOpenNcRequired() {
            // Act
            String result = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(true);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("WHERE NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER");
            assertThat(result).contains("AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'CLS')");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'VD')");
            assertThat(result).contains("> 0");
            assertThat(result).doesNotContain("< 1");
        }

        @Test
        @DisplayName("Should prepare NC count query for work order with no open NC required")
        void shouldPrepareNcCountQueryForWorkOrderWithNoOpenNcRequired() {
            // Act
            String result = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(false);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("WHERE NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER");
            assertThat(result).contains("AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'CLS')");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'VD')");
            assertThat(result).contains("< 1");
            assertThat(result).doesNotContain("> 0");
        }

        @Test
        @DisplayName("Should handle work order with open NC field processing")
        void shouldHandleWorkOrderWithOpenNcFieldProcessing() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"T\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("> 0");
        }

        @Test
        @DisplayName("Should handle work order without open NC field processing")
        void shouldHandleWorkOrderWithoutOpenNcFieldProcessing() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"F\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("< 1");
        }

        @Test
        @DisplayName("Should handle non-NC related field processing")
        void shouldHandleNonNcRelatedFieldProcessing() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"partNumber\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"PN123\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert - Note: This test verifies that non-NC fields are processed (returns empty string from parent class)
            assertThat(result).isNotNull();
            assertThat(result).doesNotContain("NONCONFORM");
        }

        @Test
        @DisplayName("Should return empty string for unknown field")
        void shouldReturnEmptyStringForUnknownField() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"unknownField\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"value\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("Query Structure Tests")
    class QueryStructureTests {

        @Test
        @DisplayName("Should include correct table joins in NC count query")
        void shouldIncludeCorrectTableJoinsInNcCountQuery() {
            // Act
            String result = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(true);
            
            // Assert
            assertThat(result).contains("NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER");
            assertThat(result).contains("NONCONFORM.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT");
        }

        @Test
        @DisplayName("Should exclude closed and voided NC status in query")
        void shouldExcludeClosedAndVoidedNcStatusInQuery() {
            // Act
            String result = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(true);
            
            // Assert
            assertThat(result).contains("(NONCONFORM.NC_STATUS <> 'CLS')");
            assertThat(result).contains("(NONCONFORM.NC_STATUS <> 'VD')");
        }

        @Test
        @DisplayName("Should format query with proper line breaks and parentheses")
        void shouldFormatQueryWithProperLineBreaksAndParentheses() {
            // Act
            String result = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(true);
            
            // Assert
            assertThat(result).contains("(SELECT COUNT (*)");
            assertThat(result).contains(")\n");
            assertThat(result).contains("> 0");
        }

        @Test
        @DisplayName("Should handle both true and false conditions consistently")
        void shouldHandleBothTrueAndFalseConditionsConsistently() {
            // Act
            String trueResult = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(true);
            String falseResult = shopFloorConditionalProcessingService.prepareNcCounterQueryForWo(false);
            
            // Assert
            // Both should have same base structure except for the comparison operator
            String trueBase = trueResult.substring(0, trueResult.lastIndexOf(')') + 1);
            String falseBase = falseResult.substring(0, falseResult.lastIndexOf(')') + 1);
            assertThat(trueBase).isEqualTo(falseBase);
            
            // But different endings
            assertThat(trueResult).endsWith("> 0 \n");
            assertThat(falseResult).endsWith("< 1 \n");
        }
    }

    @Nested
    @DisplayName("New NC Count Feature Tests")
    class NewNcCountFeatureTests {

        @Test
        @DisplayName("Should handle new workOrderWithOpenNC feature")
        void shouldHandleNewWorkOrderWithOpenNcFeature() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"T\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("> 0");
        }

        @Test
        @DisplayName("Should handle workOrderWithOpenNC feature with false value")
        void shouldHandleWorkOrderWithOpenNcFeatureWithFalseValue() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"F\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("< 1");
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("Should handle null column value node gracefully")
        void shouldHandleNullColumnValueNodeGracefully() {
            // Arrange
            JsonNode operationValueNode = objectMapper.createObjectNode();
            JsonNode criteriaValueNode = objectMapper.createArrayNode();
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act & Assert
            assertThrows(Exception.class, () -> {
                shopFloorConditionalProcessingService.processQueryFieldCriteria(
                    null, operationValueNode, criteriaValueNode, qOptions, counter);
            });
        }

        @Test
        @DisplayName("Should handle null criteria value node gracefully")
        void shouldHandleNullCriteriaValueNodeGracefully() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act & Assert
            assertThrows(Exception.class, () -> {
                shopFloorConditionalProcessingService.processQueryFieldCriteria(
                    columnValueNode, operationValueNode, null, qOptions, counter);
            });
        }

        @Test
        @DisplayName("Should handle empty criteria value array gracefully")
        void shouldHandleEmptyCriteriaValueArrayGracefully() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act & Assert
            assertThrows(Exception.class, () -> {
                shopFloorConditionalProcessingService.processQueryFieldCriteria(
                    columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            });
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("Should process complete NC count filter scenario")
        void shouldProcessCompleteNcCountFilterScenario() throws Exception {
            // Arrange
            JsonNode columnValueNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode operationValueNode = objectMapper.readTree("\"101\"");
            JsonNode criteriaValueNode = objectMapper.readTree("[\"T\"]");
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Act
            String result = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).contains("SELECT COUNT (*)");
            assertThat(result).contains("FROM NONCONFORM");
            assertThat(result).contains("WHERE NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER");
            assertThat(result).contains("AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'CLS')");
            assertThat(result).contains("AND (NONCONFORM.NC_STATUS <> 'VD')");
            assertThat(result).contains("> 0");
        }

        @Test
        @DisplayName("Should handle mixed field types in query processing")
        void shouldHandleMixedFieldTypesInQueryProcessing() throws Exception {
            // Test multiple different field types to ensure they work together
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            Counter counter = new Counter();
            
            // Test NC count filter (new feature)
            JsonNode ncColumnNode = objectMapper.readTree("\"workOrderWithOpenNC\"");
            JsonNode ncOperationNode = objectMapper.readTree("\"101\"");
            JsonNode ncCriteriaNode = objectMapper.readTree("[\"T\"]");
            
            String ncResult = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                ncColumnNode, ncOperationNode, ncCriteriaNode, qOptions, counter);
            
            // Test existing field (work center) - returns empty string from parent class
            JsonNode wcColumnNode = objectMapper.readTree("\"workCenter\"");
            JsonNode wcOperationNode = objectMapper.readTree("\"101\"");
            JsonNode wcCriteriaNode = objectMapper.readTree("[\"WC001\"]");
            
            String wcResult = shopFloorConditionalProcessingService.processQueryFieldCriteria(
                wcColumnNode, wcOperationNode, wcCriteriaNode, qOptions, counter);
            
            // Assert results - NC count should work, work center returns empty string
            assertThat(ncResult).isNotNull().contains("NONCONFORM");
            assertThat(wcResult).isNotNull();
            assertThat(ncResult).isNotEqualTo(wcResult);
        }
    }
}