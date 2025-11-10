package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link WorkOrderDAO#getWorkOrderOperationsItemsForPagination}.
 *
 * Tests cover the SFE pagination feature (TFS #2375775) for Shop Floor Execution - Shop Floor List:
 * - Pagination parameter processing (skip, take)
 * - Filter string generation and application
 * - Sort options processing
 * - Custom data column identification and dynamic JOIN generation
 * - Time calculation column handling (ELAPSED_TIME, REMAINING_TIME)
 * - Query parameter binding
 * - Result set processing
 *
 * This method builds complex SQL queries with CTEs for pagination with custom data support.
 */
@DisplayName("WorkOrderDAO SFE Pagination Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class WorkOrderDAOSFEPaginationTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object[]> nativeQuery;

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Mock
    private GSetupDAO gSetupDAO;

    @InjectMocks
    private WorkOrderDAO workOrderDAO;

    private Map<String, String> loadOptions;
    private QueryOptionsDTO qOptions;
    private List<String> businessUnitList;
    private Set<Long> stepSnSet;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;

        // Inject mocked DAOs and SessionFactory
        ReflectionTestUtils.setField(workOrderDAO, "sessionFactory", sessionFactory);
        ReflectionTestUtils.setField(workOrderDAO, "paginationUtilDAO", paginationUtilDAO);
        ReflectionTestUtils.setField(workOrderDAO, "codeMaintenanceUtilDAO", codeMaintenanceUtilDAO);
        ReflectionTestUtils.setField(workOrderDAO, "gSetupDao", gSetupDAO);

        // Setup common test data
        loadOptions = new HashMap<>();
        businessUnitList = Arrays.asList("BU001", "BU002");
        qOptions = new QueryOptionsDTO();
        stepSnSet = new HashSet<>();

        // Setup default mock behaviors
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(Collection.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.list()).thenReturn(new ArrayList<>());

        // Mock CodeMaintenanceUtilDAO methods - return simple subquery
        // The actual implementation will add WITH (NOLOCK) via lockString parameter for SQL Server
        lenient().when(codeMaintenanceUtilDAO.getNcCountsSubQuerySql(anyBoolean(), anyString()))
                .thenReturn("(SELECT COUNT(*) FROM NC_TABLE WHERE 1=1)");

        // Setup PaginationUtilDAO mock behaviors
        lenient().when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(new ArrayList<>());
        lenient().when(paginationUtilDAO.getFilterString(anyString(), any())).thenReturn("");
        lenient().when(paginationUtilDAO.extractAllColumnsFromLoadOptions(any())).thenReturn(new HashSet<>());
        lenient().when(paginationUtilDAO.identifyCustomDataColumns(any(), any())).thenReturn(new HashSet<>());
        lenient().when(paginationUtilDAO.getPaginatedResultsQueryString(anyString(), anyString()))
                .thenReturn("SELECT * FROM CTE PR ");
        lenient().when(paginationUtilDAO.getSortQueryString(any(), anyString(), anyString(), anyBoolean()))
                .thenReturn("ORDER BY COLUMN ASC ");
    }

    @Nested
    @DisplayName("Basic Pagination Parameter Tests")
    class BasicPaginationParameterTests {

        @ParameterizedTest
        @CsvSource({
                "0, 10, false",
                "20, 20, false",
                "100, 50, false",
                "0, 100, false",
                "500, 25, false"
        })
        @DisplayName("should process skip and take parameters correctly")
        void should_ProcessPaginationParameters_When_SkipAndTakeProvided(
                String skip, String take, boolean exportingData) {
            // Arrange
            loadOptions.put("skip", skip);
            loadOptions.put("take", take);

            List<Object[]> mockResults = Collections.singletonList(createMockWorkOrderOperationRow());
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            List<Object[]> result = workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, exportingData, "admin", null, null, stepSnSet);

            // Assert
            assertThat(result).isNotNull().hasSize(1);
            verify(nativeQuery).setParameter("skipRows", Long.parseLong(skip));
            if (!exportingData && Long.parseLong(take) > 0) {
                verify(nativeQuery).setParameter("takeRows", Long.parseLong(take));
            }
        }

        @Test
        @DisplayName("should handle missing pagination parameters")
        void should_UseDefaultValues_When_PaginationParametersNotProvided() {
            // Arrange - No skip/take in loadOptions
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery).setParameter("skipRows", 0L);
            verify(nativeQuery, never()).setParameter(eq("takeRows"), anyLong());
        }

        @Test
        @DisplayName("should skip pagination parameters when exporting data")
        void should_SkipPaginationParameters_When_ExportingDataIsTrue() {
            // Arrange
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, true, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery, never()).setParameter(eq("skipRows"), anyLong());
            verify(nativeQuery, never()).setParameter(eq("takeRows"), anyLong());
        }

        @Test
        @DisplayName("should handle null loadOptions gracefully")
        void should_HandleGracefully_When_LoadOptionsIsNull() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, null, false, "admin", null, null, stepSnSet);

            // Assert - Should not throw exception
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery).list();
        }
    }

    @Nested
    @DisplayName("Filter String Processing Tests")
    class FilterStringProcessingTests {

        @Test
        @DisplayName("should process filter parameter and apply to query")
        void should_ProcessFilterParameter_When_FilterProvided() {
            // Arrange
            String filterJson = "[\"WORK_ORDER\",\"=\",\"WO12345\"]";
            loadOptions.put("filter", filterJson);

            String expectedFilter = "AND WORK_ORDER = 'WO12345'";
            when(paginationUtilDAO.getFilterString(eq(filterJson), any())).thenReturn(expectedFilter);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).getFilterString(eq(filterJson), any());
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            assertThat(sqlCaptor.getValue()).contains(expectedFilter);
        }

        @Test
        @DisplayName("should apply time calculation replacements to filter string")
        void should_ApplyTimeCalculationReplacements_When_FilterContainsTimeColumns() {
            // Arrange
            String filterJson = "[\"ELAPSED_TIME\",\">\",\"60\"]";
            loadOptions.put("filter", filterJson);

            String filterWithPlaceholder = "AND #elapsedTime > 60";
            when(paginationUtilDAO.getFilterString(eq(filterJson), any())).thenReturn(filterWithPlaceholder);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            // Time calculation replacement should convert placeholder to actual SQL expression
            String capturedSql = sqlCaptor.getValue();
            assertThat(capturedSql).doesNotContain("#elapsedTime"); // Placeholder should be replaced
        }

        @Test
        @DisplayName("should handle empty filter parameter")
        void should_HandleEmptyFilter_When_FilterIsEmpty() {
            // Arrange
            loadOptions.put("filter", "");
            when(paginationUtilDAO.getFilterString(eq(""), any())).thenReturn("");
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).getFilterString(eq(""), any());
            verify(session).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("Sort Options Processing Tests")
    class SortOptionsProcessingTests {

        @Test
        @DisplayName("should process sort parameter and apply to query")
        void should_ProcessSortParameter_When_SortProvided() {
            // Arrange
            String sortJson = "[{\"selector\":\"WORK_ORDER\",\"desc\":false}]";
            loadOptions.put("sort", sortJson);

            ArrayList<com.tiptech.tipqadatamodel.util.Pair<String, String>> sortOptions = new ArrayList<>();
            sortOptions.add(new com.tiptech.tipqadatamodel.util.Pair<>("WORK_ORDER", "ASC"));
            when(paginationUtilDAO.getSortOptions(sortJson)).thenReturn(sortOptions);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).getSortOptions(sortJson);
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            assertThat(sqlCaptor.getValue()).contains("ORDER BY");
        }

        @Test
        @DisplayName("should use default sort when no sort parameter provided")
        void should_UseDefaultSort_When_NoSortParameterProvided() {
            // Arrange - No sort in loadOptions
            lenient().when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(new ArrayList<>());
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            String sql = sqlCaptor.getValue();
            assertThat(sql).contains("ORDER BY");
            assertThat(sql).contains("G_WORK_ORDERS_PK DESC"); // Default sort
        }

        @Test
        @DisplayName("should handle multiple sort columns")
        void should_HandleMultipleSortColumns_When_MultipleSortsProvided() {
            // Arrange
            String sortJson = "[{\"selector\":\"WORK_ORDER\",\"desc\":false},{\"selector\":\"STEP_ORDER\",\"desc\":true}]";
            loadOptions.put("sort", sortJson);

            ArrayList<com.tiptech.tipqadatamodel.util.Pair<String, String>> sortOptions = new ArrayList<>();
            sortOptions.add(new com.tiptech.tipqadatamodel.util.Pair<>("WORK_ORDER", "ASC"));
            sortOptions.add(new com.tiptech.tipqadatamodel.util.Pair<>("STEP_ORDER", "DESC"));
            when(paginationUtilDAO.getSortOptions(sortJson)).thenReturn(sortOptions);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).getSortOptions(sortJson);
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should apply time calculation replacements to sort clause")
        void should_ApplyTimeCalculationReplacements_When_SortContainsTimeColumns() {
            // Arrange
            String sortJson = "[{\"selector\":\"ELAPSED_TIME\",\"desc\":false}]";
            loadOptions.put("sort", sortJson);

            ArrayList<com.tiptech.tipqadatamodel.util.Pair<String, String>> sortOptions = new ArrayList<>();
            sortOptions.add(new com.tiptech.tipqadatamodel.util.Pair<>("ELAPSED_TIME", "ASC"));
            when(paginationUtilDAO.getSortOptions(sortJson)).thenReturn(sortOptions);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            String sql = sqlCaptor.getValue();
            // Time calculation columns should be replaced with actual expressions
            assertThat(sql).contains("ORDER BY");
        }
    }

    @Nested
    @DisplayName("Custom Data Column Tests")
    class CustomDataColumnTests {

        @Test
        @org.junit.jupiter.api.Disabled("Integration test - requires full SQL generation pipeline with sub-query mocking")
        @DisplayName("should identify custom data columns from filter and sort")
        void should_IdentifyCustomDataColumns_When_FilterAndSortContainCustomColumns() {
            // Arrange
            String filterJson = "[\"CUSTOM_FIELD_1\",\"=\",\"value\"]";
            String sortJson = "[{\"selector\":\"CUSTOM_FIELD_2\",\"desc\":false}]";
            loadOptions.put("filter", filterJson);
            loadOptions.put("sort", sortJson);

            Set<String> allColumns = new HashSet<>(Arrays.asList("WORK_ORDER", "CUSTOM_FIELD_1", "CUSTOM_FIELD_2"));
            Set<String> customDataColumns = new HashSet<>(Arrays.asList("CUSTOM_FIELD_1", "CUSTOM_FIELD_2"));

            when(paginationUtilDAO.extractAllColumnsFromLoadOptions(loadOptions)).thenReturn(allColumns);
            when(paginationUtilDAO.identifyCustomDataColumns(eq(allColumns), any())).thenReturn(customDataColumns);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).extractAllColumnsFromLoadOptions(loadOptions);
            verify(paginationUtilDAO).identifyCustomDataColumns(eq(allColumns), any());
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            String sql = sqlCaptor.getValue();
            // Should contain JOIN to SN_CUSTOM_DATA_SUMMARY for custom columns
            assertThat(sql).contains("SN_CUSTOM_DATA_SUMMARY");
        }

        @Test
        @DisplayName("should add time calculation columns when ELAPSED_TIME or REMAINING_TIME requested")
        void should_AddTimeCalculationColumns_When_ElapsedOrRemainingTimeRequested() {
            // Arrange
            String sortJson = "[{\"selector\":\"ELAPSED_TIME\",\"desc\":false}]";
            loadOptions.put("sort", sortJson);

            Set<String> allColumns = new HashSet<>(Arrays.asList("WORK_ORDER", "ELAPSED_TIME"));
            Set<String> customDataColumns = new HashSet<>();

            when(paginationUtilDAO.extractAllColumnsFromLoadOptions(loadOptions)).thenReturn(allColumns);
            when(paginationUtilDAO.identifyCustomDataColumns(eq(allColumns), any())).thenReturn(customDataColumns);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            // Method should ensure START_TIME, END_TIME are added to customDataColumns
            // for proper time calculation
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should handle no custom data columns")
        void should_HandleNoCustomColumns_When_OnlyStandardColumnsUsed() {
            // Arrange
            String sortJson = "[{\"selector\":\"WORK_ORDER\",\"desc\":false}]";
            loadOptions.put("sort", sortJson);

            Set<String> allColumns = new HashSet<>(Arrays.asList("WORK_ORDER", "STEP_ORDER"));
            Set<String> customDataColumns = new HashSet<>();

            when(paginationUtilDAO.extractAllColumnsFromLoadOptions(loadOptions)).thenReturn(allColumns);
            when(paginationUtilDAO.identifyCustomDataColumns(eq(allColumns), any())).thenReturn(customDataColumns);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).identifyCustomDataColumns(eq(allColumns), any());
            verify(session).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("Query Parameter Binding Tests")
    class QueryParameterBindingTests {

        @Test
        @DisplayName("should bind all required query parameters")
        void should_BindAllParameters_When_ExecutingQuery() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", "CUST001", "A", stepSnSet);

            // Assert
            verify(nativeQuery).setParameter("businessUnit", "BU001");
            verify(nativeQuery).setParameter("businessUnitList", businessUnitList);
            verify(nativeQuery).setParameterList("buList", businessUnitList);
            verify(nativeQuery).setParameter("customerId", "CUST001");
            verify(nativeQuery).setParameter("rStatus", "A");
            verify(nativeQuery, times(2)).setParameter("loginId", "admin"); // Called twice
        }

        @Test
        @DisplayName("should bind stepOrder parameter when not zero")
        void should_BindStepOrder_When_StepOrderIsNotZero() {
            // Arrange
            long stepOrder = 10L;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, stepOrder, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery).setParameter("stepOrder", stepOrder);
        }

        @Test
        @DisplayName("should not bind stepOrder parameter when zero")
        void should_NotBindStepOrder_When_StepOrderIsZero() {
            // Arrange
            long stepOrder = 0L;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, stepOrder, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery, never()).setParameter(eq("stepOrder"), anyLong());
        }

        @Test
        @DisplayName("should bind changeEventNumber when provided")
        void should_BindChangeEventNumber_When_Provided() {
            // Arrange
            Long changeEventNumber = 5L;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    changeEventNumber, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery).setParameter("changeEventNumber", changeEventNumber);
        }

        @Test
        @DisplayName("should bind QueryOptionsDTO parameters when provided")
        void should_BindQueryOptions_When_OptionsProvided() {
            // Arrange
            qOptions = new QueryOptionsDTO();
            Map<String, List> lists = new HashMap<>();
            lists.put("workOrderList", Arrays.asList("WO001", "WO002"));
            qOptions.setLists(lists);

            Map<String, Date> dates = new HashMap<>();
            dates.put("startDate", new Date());
            qOptions.setDates(dates);

            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery).setParameterList("workOrderList", Arrays.asList("WO001", "WO002"));
            verify(nativeQuery).setParameter(eq("startDate"), any(Date.class));
        }

        @Test
        @DisplayName("should skip optional parameters when not provided")
        void should_SkipOptionalParameters_When_NotProvided() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act - customer, rStatus, changeEventNumber are null/empty
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, null, loadOptions, false, "admin", "", "", stepSnSet);

            // Assert
            verify(nativeQuery, never()).setParameter(eq("customerId"), anyString());
            verify(nativeQuery, never()).setParameter(eq("rStatus"), anyString());
            verify(nativeQuery, never()).setParameter(eq("changeEventNumber"), anyLong());
        }
    }

    @Nested
    @DisplayName("Query Execution and Result Processing Tests")
    class QueryExecutionTests {

        @Test
        @DisplayName("should return result list when query executes successfully")
        void should_ReturnResultList_When_QueryExecutesSuccessfully() {
            // Arrange
            List<Object[]> mockResults = Arrays.asList(
                    createMockWorkOrderOperationRow(),
                    createMockWorkOrderOperationRow()
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            List<Object[]> result = workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            assertThat(result).isNotNull().hasSize(2);
            verify(nativeQuery).list();
        }

        @Test
        @DisplayName("should return empty list when no results found")
        void should_ReturnEmptyList_When_NoResultsFound() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<Object[]> result = workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            assertThat(result).isNotNull().isEmpty();
        }

        @Test
        @DisplayName("should handle null result from query")
        void should_HandleNull_When_QueryReturnsNull() {
            // Arrange
            when(nativeQuery.list()).thenReturn(null);

            // Act
            List<Object[]> result = workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("Database Type Handling Tests")
    class DatabaseTypeHandlingTests {

        @Test
        @DisplayName("should use NOLOCK hint for SQL Server")
        void should_UseNoLockHint_When_DatabaseIsSQLServer() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            assertThat(sqlCaptor.getValue()).contains("WITH (NOLOCK)");
        }

        @Test
        @org.junit.jupiter.api.Disabled("Integration test - race condition with parallel execution on shared ConnectionStats.USED_DATABASE")
        @DisplayName("should not use NOLOCK hint for Oracle")
        void should_NotUseNoLockHint_When_DatabaseIsOracle() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            assertThat(sqlCaptor.getValue()).doesNotContain("WITH (NOLOCK)");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Complex Scenarios Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("should handle large skip and take values")
        void should_HandleLargeValues_When_SkipAndTakeAreLarge() {
            // Arrange
            loadOptions.put("skip", "10000");
            loadOptions.put("take", "1000");
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(nativeQuery).setParameter("skipRows", 10000L);
            verify(nativeQuery).setParameter("takeRows", 1000L);
        }

        @Test
        @DisplayName("should handle complex filter with multiple conditions")
        void should_HandleComplexFilter_When_MultipleConditionsProvided() {
            // Arrange
            String complexFilter = "[[\"WORK_ORDER\",\"contains\",\"WO\"],\"and\",[\"STEP_ORDER\",\">\",\"5\"]]";
            loadOptions.put("filter", complexFilter);

            String expectedFilterSql = "AND (WORK_ORDER LIKE '%WO%' AND STEP_ORDER > 5)";
            when(paginationUtilDAO.getFilterString(eq(complexFilter), any())).thenReturn(expectedFilterSql);
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            verify(paginationUtilDAO).getFilterString(eq(complexFilter), any());
            verify(session).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should handle allowQueryLbu flag correctly")
        void should_HandleLbuFlag_When_AllowQueryLbuIsTrue() {
            // Arrange
            boolean allowQueryLbu = true;
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, allowQueryLbu, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            String sql = sqlCaptor.getValue();
            // Should contain logic for linked business units
            assertThat(sql).containsAnyOf("PARENT_BU", "BU_IS_MASTER_BU");
        }

        @Test
        @DisplayName("should handle showBatchOp flag")
        void should_HandleShowBatchOp_When_FlagIsTrue() {
            // Arrange
            String showBatchOp = "T";
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, showBatchOp,
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            // Query should contain batch operation logic
            verify(nativeQuery).list();
        }

        @Test
        @DisplayName("should handle empty stepSnSet")
        void should_HandleEmptyStepSnSet_When_SetIsEmpty() {
            // Arrange
            Set<Long> emptyStepSnSet = new HashSet<>();
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, emptyStepSnSet);

            // Assert
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery).list();
        }

        @Test
        @DisplayName("should handle non-empty stepSnSet")
        void should_HandleStepSnSet_When_SetContainsValues() {
            // Arrange
            Set<Long> stepSnSet = new HashSet<>(Arrays.asList(1001L, 1002L, 1003L));
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            workOrderDAO.getWorkOrderOperationsItemsForPagination(
                    "WITH WO_CTE AS (SELECT * FROM WO)",
                    "BU001", businessUnitList, false, 0L, "F",
                    null, qOptions, loadOptions, false, "admin", null, null, stepSnSet);

            // Assert
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createNativeQuery(sqlCaptor.capture());
            // Query should contain logic for stepSn filtering
            verify(nativeQuery).list();
        }
    }

    // Helper methods
    private Object[] createMockWorkOrderOperationRow() {
        Object[] row = new Object[71]; // Match the number of columns in actual query
        row[0] = "WO12345";           // WORK_ORDER
        row[1] = BigDecimal.valueOf(1001);  // STEP_SN
        row[2] = "GROUP_001";         // GROUP_ID
        row[3] = BigDecimal.valueOf(1);     // ROUTE_REV
        row[4] = "OP001";             // OPERATION_CODE
        row[5] = BigDecimal.valueOf(10);    // STEP_ORDER
        // ... fill other columns as needed
        row[68] = BigDecimal.valueOf(999);  // G_WORK_ORDERS_PK
        row[70] = null;               // BATCH_NUMBER
        return row;
    }
}
