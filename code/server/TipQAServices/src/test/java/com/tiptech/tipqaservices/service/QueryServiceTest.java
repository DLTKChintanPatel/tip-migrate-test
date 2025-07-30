package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@DisplayName("QueryService Tests")
class QueryServiceTest extends BaseServiceTest {

    @Mock
    private QueryDAO queryDAO;

    @Mock
    private UserInfo userInfo;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @InjectMocks
    private QueryService queryService;

    private Date currentDate;
    private String businessUnit;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        businessUnit = getTestBusinessUnit();

        // Initialize ConnectionStats.USED_DATABASE for test environment
        ReflectionTestUtils.setField(ConnectionStats.class, "USED_DATABASE", ConnectionStats.SUPPORTED_DATABASES.ORACLE);

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(userInfo.getBusinessUnit()).thenReturn(businessUnit);
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(businessUnitDAO.getBuTimeZone(anyString())).thenReturn("UTC");
    }

    @Nested
    @DisplayName("Offline NC Count Filter Processing Tests")
    class OfflineNcCountFilterProcessingTests {

        @Test
        @DisplayName("Should handle offline NC count filter with true value")
        void shouldHandleOfflineNcCountFilterWithTrueValue() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"T\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).isNotNull();
            assertThat(result.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isTrue();
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("1=1"));
        }

        @Test
        @DisplayName("Should handle offline NC count filter with false value")
        void shouldHandleOfflineNcCountFilterWithFalseValue() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"F\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).isNotNull();
            assertThat(result.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isFalse();
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("1=1"));
        }

        @Test
        @DisplayName("Should handle non-offline NC count filter normally")
        void shouldHandleNonOfflineNcCountFilterNormally() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"123\",\"operationValue\":\"101\",\"criteriaValue\":[\"test\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("NORMAL_FIELD");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(123L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).isEmpty();
            assertThat(result.getCriteria()).noneMatch(criteria -> criteria.contains("1=1"));
        }

        @Test
        @DisplayName("Should initialize offline non-DB filter map when null")
        void shouldInitializeOfflineNonDbFilterMapWhenNull() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"T\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).containsKey("OFFLINE_NC_COUNT_FILTER");
        }
    }

    @Nested
    @DisplayName("Query Processing Edge Cases")
    class QueryProcessingEdgeCasesTests {

        @Test
        @DisplayName("Should handle empty conditions")
        void shouldHandleEmptyConditions() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[]}";
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCriteria()).isEmpty();
            assertThat(result.getOfflineNonDbFilter()).isEmpty();
        }

        @Test
        @DisplayName("Should handle null conditions gracefully")
        void shouldHandleNullConditionsGracefully() {
            // Act & Assert
            assertThrows(Exception.class, () -> {
                queryService.processQuery("TEST", null);
            });
        }

        @Test
        @DisplayName("Should handle invalid JSON gracefully")
        void shouldHandleInvalidJsonGracefully() {
            // Act & Assert
            assertThrows(Exception.class, () -> {
                queryService.processQuery("TEST", "invalid json");
            });
        }

        @Test
        @DisplayName("Should handle multiple offline filters")
        void shouldHandleMultipleOfflineFilters() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[" +
                "{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"T\"]}," +
                "{\"columnValue\":\"770\",\"operationValue\":\"101\",\"criteriaValue\":[\"test\"]}" +
                "]}";
            
            QField mockOfflineField = new QField();
            mockOfflineField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QField mockNormalField = new QField();
            mockNormalField.setDbField("NORMAL_FIELD");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockOfflineField);
            when(queryDAO.getFieldById(770L)).thenReturn(mockNormalField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).hasSize(1);
            assertThat(result.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isTrue();
        }
    }

    @Nested
    @DisplayName("Template Processing Tests")
    class TemplateProcessingTests {

        @Test
        @DisplayName("Should replace template with 1=1 for offline NC count filter")
        void shouldReplaceTemplateWith1EqualsOneForOfflineNcCountFilter() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"T\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("complex_template_with_col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("1=1"));
            assertThat(result.getCriteria()).doesNotContain("complex_template");
        }

        @Test
        @DisplayName("Should preserve original template for non-offline filters")
        void shouldPreserveOriginalTemplateForNonOfflineFilters() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"123\",\"operationValue\":\"101\",\"criteriaValue\":[\"test\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("NORMAL_FIELD");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("NORMAL_FIELD = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(123L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("NORMAL_FIELD"));
            assertThat(result.getCriteria()).noneMatch(criteria -> criteria.contains(" 1=1 "));
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("Should process query with business unit context")
        void shouldProcessQueryWithBusinessUnitContext() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"123\",\"operationValue\":\"101\",\"criteriaValue\":[\"test\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("TEST_FIELD");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(123L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCriteria()).isNotEmpty();
        }

        @Test
        @DisplayName("Should handle UTC date conversion")
        void shouldHandleUtcDateConversion() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[{\"columnValue\":\"123\",\"operationValue\":\"101\",\"criteriaValue\":[\"test\"]}]}";
            
            QField mockField = new QField();
            mockField.setDbField("TEST_FIELD");
            
            QOperation mockOperation = new QOperation();
            mockOperation.setTemplate("col = 'snip'");
            mockOperation.setqOpGroupName("text");
            mockOperation.setValueAllowed("T");
            mockOperation.setValueType("text");
            
            when(queryDAO.getFieldById(123L)).thenReturn(mockField);
            when(queryDAO.getOpById("101")).thenReturn(mockOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("TEST", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            // Verify that date processing occurs without errors
        }
    }

    @Nested
    @DisplayName("Query NOP Function Tests")
    class QueryNopFunctionTests {

        @Test
        @DisplayName("Should return 1=1 for AND relation")
        void shouldReturn1Equals1ForAndRelation() {
            // Act
            String result = queryService.queryNOP("AND");
            
            // Assert
            assertThat(result).isEqualTo(" (1 = 1) ");
        }

        @Test
        @DisplayName("Should return 1=1 for OR relation")
        void shouldReturn1Equals1ForOrRelation() {
            // Act
            String result = queryService.queryNOP("OR");
            
            // Assert
            assertThat(result).isEqualTo(" (1 = 1) ");
        }

        @Test
        @DisplayName("Should return NULL for invalid relation")
        void shouldReturnNullForInvalidRelation() {
            // Act
            String result = queryService.queryNOP("INVALID");
            
            // Assert
            assertThat(result).isEqualTo(" NULL ");
        }

        @Test
        @DisplayName("Should handle null relation")
        void shouldHandleNullRelation() {
            // Act
            String result = queryService.queryNOP(null);
            
            // Assert
            assertThat(result).isEqualTo(" NULL ");
        }

        @Test
        @DisplayName("Should handle empty relation")
        void shouldHandleEmptyRelation() {
            // Act
            String result = queryService.queryNOP("");
            
            // Assert
            assertThat(result).isEqualTo(" NULL ");
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should process complete offline NC count filter scenario")
        void shouldProcessCompleteOfflineNcCountFilterScenario() throws Exception {
            // Arrange
            String conditions = "{\"conditions\":[" +
                "{\"columnValue\":\"769\",\"operationValue\":\"101\",\"criteriaValue\":[\"T\"]}," +
                "{\"columnValue\":\"123\",\"operationValue\":\"102\",\"criteriaValue\":[\"normalValue\"]}" +
                "]}";
            
            QField mockOfflineField = new QField();
            mockOfflineField.setDbField("OFFLINE_NC_COUNT_FILTER");
            
            QField mockNormalField = new QField();
            mockNormalField.setDbField("NORMAL_FIELD");
            
            QOperation mockOfflineOperation = new QOperation();
            mockOfflineOperation.setTemplate("col = 'snip'");
            mockOfflineOperation.setqOpGroupName("text");
            mockOfflineOperation.setValueAllowed("T");
            mockOfflineOperation.setValueType("text");
            
            QOperation mockNormalOperation = new QOperation();
            mockNormalOperation.setTemplate("col LIKE 'snip'");
            mockNormalOperation.setqOpGroupName("text");
            mockNormalOperation.setValueAllowed("T");
            mockNormalOperation.setValueType("text");
            
            when(queryDAO.getFieldById(769L)).thenReturn(mockOfflineField);
            when(queryDAO.getFieldById(123L)).thenReturn(mockNormalField);
            when(queryDAO.getOpById("101")).thenReturn(mockOfflineOperation);
            when(queryDAO.getOpById("102")).thenReturn(mockNormalOperation);
            
            // Act
            QueryOptionsDTO result = queryService.processQuery("SFE_WO", conditions);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getOfflineNonDbFilter()).hasSize(1);
            assertThat(result.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isTrue();
            assertThat(result.getCriteria()).hasSizeGreaterThan(1);
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("1=1"));
            assertThat(result.getCriteria()).anyMatch(criteria -> criteria.contains("NORMAL_FIELD") && criteria.contains("NORMALVALUE"));
        }
    }
}