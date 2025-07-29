package com.tiptech.tipqadatamodel.dao;

import static org.mockito.Mockito.*;
import static org.assertj.core.api.Assertions.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

@ExtendWith(MockitoExtension.class)
@DisplayName("PaginationUtilDAO Tests")
class PaginationUtilDAOTest extends BaseDAOTest {

    @Mock
    private ExportLicenseDAO exportLicenseDAO;

    @Mock
    private NativeQuery<Object[]> nativeQuery;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private PaginationUtilDAO paginationUtilDAO;

    private ObjectMapper objectMapper;
    private Map<String, Map<String, String>> testColumnMapping;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        paginationUtilDAO.objectMapper = objectMapper;
        
        // Set up ConnectionStats for database type detection
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
        
        setupTestColumnMapping();
        setupSessionMocks();
        setupDateUtilsMocks();
    }

    private void setupTestColumnMapping() {
        testColumnMapping = new HashMap<>();
        
        Map<String, String> chSnMapping = new HashMap<>();
        chSnMapping.put("dbName", "CH_HEADER");
        chSnMapping.put("columnName1", "CHSN");
        chSnMapping.put("aliasName1", "chSn");
        testColumnMapping.put("chSn", chSnMapping);
        
        Map<String, String> customerMapping = new HashMap<>();
        customerMapping.put("dbName", "CH_HEADER");
        customerMapping.put("columnName1", "CUSTOMER");
        customerMapping.put("columnName2", "CUSTOMER_NAME");
        testColumnMapping.put("customer", customerMapping);
    }

    private void setupSessionMocks() {
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(session.createNativeQuery(anyString(), any(Class.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), (Collection) any())).thenReturn(nativeQuery);
        // Default empty result for list(), can be overridden in specific tests
        lenient().when(nativeQuery.list()).thenReturn(Arrays.<Object[]>asList());
        lenient().when(nativeQuery.getResultList()).thenReturn(Arrays.<Object[]>asList());
    }

    private void setupDateUtilsMocks() {
        java.util.Date mockDate = new java.util.Date();
        lenient().when(dateUtils.parseToUserTimeZone(anyString()))
                .thenReturn(mockDate);
        lenient().when(dateUtils.parseToUserTimeZone("invalid-date-format"))
                .thenThrow(new IllegalArgumentException("Invalid date format"));
        lenient().when(dateUtils.convertToUTCTimezone(any(java.util.Date.class)))
                .thenReturn(mockDate);
        lenient().when(dateUtils.convertDateToString(any(java.util.Date.class), anyString()))
                .thenReturn("2023-12-25 10:30:00");
    }

    private List<Object[]> createMockQueryResults() {
        List<Object[]> results = new ArrayList<>();
        results.add(new Object[]{"CH001", "Test Customer", "Active", 10L}); // Last element is total count
        results.add(new Object[]{"CH002", "Another Customer", "Closed", 10L});
        return results;
    }

    @Nested
    @DisplayName("CTE Query Generation Tests")
    class CteQueryGenerationTests {

        @Test
        @DisplayName("Should generate country code CTE correctly")
        void shouldGenerateCountryCodeCTE() {
            CteQueryResponseDTO result = PaginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodes", "WITH (NOLOCK)");
            
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo("CountryCodes");
            assertThat(result.getQueryString()).contains("CountryCodes AS");
            assertThat(result.getQueryString()).contains("AC_ID_COUNTRY_CODE_REL");
            assertThat(result.getQueryString()).contains("WHERE LOGINID = :loginId");
        }

        @Test
        @DisplayName("Should generate business units CTE correctly")
        void shouldGenerateBusinessUnitsCTE() {
            CteQueryResponseDTO result = PaginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", "WITH (NOLOCK)");
            
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo("BusinessUnits");
            assertThat(result.getQueryString()).contains("BusinessUnits AS");
            assertThat(result.getQueryString()).contains("G_BUSINESS_UNIT");
            assertThat(result.getQueryString()).contains("WHERE BUSINESS_UNIT IN (:buList)");
        }

        @Test
        @DisplayName("Should generate item masters CTE with original BU")
        void shouldGenerateItemMastersCTEWithOrigBU() {
            CteQueryResponseDTO result = PaginationUtilDAO.getItemMastersCTE(
                "ItemMasters", "WITH (NOLOCK)", "CH_HEADER", "PART_NUMBER", true, "BusinessUnits"
            );
            
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo("ItemMasters");
            assertThat(result.getQueryString()).contains("ItemMasters AS");
            assertThat(result.getQueryString()).contains("G_ITEM_MASTER");
            assertThat(result.getQueryString()).contains("ORIG_BUSINESS_UNIT");
            assertThat(result.getQueryString()).contains("HAS_COUNTRY_CODE");
        }

        @Test
        @DisplayName("Should generate export licenses CTE correctly")
        void shouldGenerateExportLicensesCTE() {
            CteQueryResponseDTO result = PaginationUtilDAO.getExportLicensesCTE(
                "ExportLicenses", "WITH (NOLOCK)", "SYSDATE", "BusinessUnits"
            );
            
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo("ExportLicenses");
            assertThat(result.getQueryString()).contains("ExportLicenses AS");
            assertThat(result.getQueryString()).contains("AC_EXPORT_LICENSE");
            assertThat(result.getQueryString()).contains("IS_GLOBAL_LICENSE");
        }
    }

    @Nested
    @DisplayName("Execute Pagination Query Tests")
    class ExecutePaginationQueryTests {

        @Test
        @DisplayName("Should execute pagination query with valid parameters")
        void shouldExecutePaginationQueryWithValidParameters() {
            // Arrange
            List<Object[]> mockResults = Arrays.asList(
                new Object[]{"ID1", "Name1", 100L},
                new Object[]{"ID2", "Name2", 100L}
            );
            lenient().when(nativeQuery.getResultList()).thenReturn(mockResults);

            // Create QueryOptionsDTO with necessary setup
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            
            // Create CteQueryResponseDTO for base CTE
            CteQueryResponseDTO baseCte = new CteQueryResponseDTO("SELECT id, name FROM test_table", "test_cte");
            
            // Create mock loadOptions to simulate skip/take parameters
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "10");
            
            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .baseCte(baseCte)
                .loadOptions(loadOptions)
                .defaultOrderByColumn("id")
                .build();

            // Act
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Assert - The implementation returns empty list by default
            assertThat(result).isEmpty();
            
            verify(session).createNativeQuery(any(String.class), eq(Object[].class));
            verify(nativeQuery).setParameter("skipRows", 0L);
            verify(nativeQuery).setParameter("takeRows", 10L);
        }

        @Test
        @DisplayName("Should handle skip and take parameters correctly")
        void shouldHandleSkipAndTakeParametersCorrectly() {
            // Arrange
            lenient().when(nativeQuery.getResultList()).thenReturn(Arrays.<Object[]>asList(new Object[]{"ID1", "Name1", 50L}));

            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            CteQueryResponseDTO baseCte = new CteQueryResponseDTO("SELECT id, name FROM test_table", "test_cte");
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "20");
            loadOptions.put("take", "5");
            
            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .baseCte(baseCte)
                .loadOptions(loadOptions)
                .defaultOrderByColumn("id")
                .build();

            // Act
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Assert - The implementation returns empty list by default
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("skipRows", 20L);
            verify(nativeQuery).setParameter("takeRows", 5L);
        }

        @Test
        @DisplayName("Should handle zero skip rows")
        void shouldHandleZeroSkipRows() {
            // Arrange
            lenient().when(nativeQuery.getResultList()).thenReturn(Arrays.asList());

            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            CteQueryResponseDTO baseCte = new CteQueryResponseDTO("SELECT id FROM test_table", "test_cte");
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "10");
            
            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .baseCte(baseCte)
                .loadOptions(loadOptions)
                .defaultOrderByColumn("id")
                .build();

            // Act
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Assert
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("skipRows", 0L);
            verify(nativeQuery).setParameter("takeRows", 10L);
        }

        @Test
        @DisplayName("Should return empty list when no results found")
        void shouldReturnEmptyListWhenNoResultsFound() {
            // Arrange
            lenient().when(nativeQuery.getResultList()).thenReturn(Arrays.asList());

            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            CteQueryResponseDTO baseCte = new CteQueryResponseDTO("SELECT id FROM empty_table", "test_cte");
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "10");
            
            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .baseCte(baseCte)
                .loadOptions(loadOptions)
                .defaultOrderByColumn("id")
                .build();

            // Act
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Assert
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("Filter Parsing Tests")
    class FilterParsingTests {

        @Test
        @DisplayName("Should parse simple comparison filter correctly")
        void shouldParseSimpleComparisonFilter() throws Exception {
            JsonNode filterNode = objectMapper.readTree("[\"chSn\", \"=\", \"12345\"]");
            
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterNode, testColumnMapping);
            
            assertThat(result).contains("CH_HEADER.CHSN = '12345'");
        }

        @Test
        @DisplayName("Should parse contains filter correctly")
        void shouldParseContainsFilter() throws Exception {
            JsonNode filterNode = objectMapper.readTree("[\"customer\", \"contains\", \"Test\"]");
            
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterNode, testColumnMapping);
            
            assertThat(result).contains("LIKE");
            assertThat(result).contains("LOWER");
            assertThat(result).contains("%Test%");
        }

        @Test
        @DisplayName("Should parse complex filter with logical operators")
        void shouldParseComplexFilterWithLogicalOperators() throws Exception {
            JsonNode filterNode = objectMapper.readTree(
                "[[\"chSn\", \"=\", \"12345\"], \"and\", [\"customer\", \"contains\", \"Test\"]]"
            );
            
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterNode, testColumnMapping);
            
            assertThat(result).contains("AND");
            assertThat(result).contains("CH_HEADER.CHSN = '12345'");
            assertThat(result).contains("LIKE");
        }

        @ParameterizedTest
        @ValueSource(strings = {"=", "<", ">", "<=", ">=", "<>", "contains", "notcontains", "startswith", "endswith"})
        @DisplayName("Should recognize valid comparison operators")
        void shouldRecognizeValidComparisonOperators(String operator) {
            assertThat(PaginationUtilDAO.isComparisonOperator(operator)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"and", "AND", "or", "OR"})
        @DisplayName("Should recognize valid logical operators")
        void shouldRecognizeValidLogicalOperators(String operator) {
            assertThat(PaginationUtilDAO.isLogicalOperator(operator)).isTrue();
        }

        @Test
        @DisplayName("Should handle null filter values correctly")
        void shouldHandleNullFilterValuesCorrectly() throws Exception {
            JsonNode filterNode = objectMapper.readTree("[\"chSn\", \"=\", \"null\"]");
            
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterNode, testColumnMapping);
            
            assertThat(result).contains("IS NULL");
        }

        @Test
        @DisplayName("Should remove null nodes from filter options")
        void shouldRemoveNullNodesFromFilterOptions() throws Exception {
            ArrayNode filterNode = (ArrayNode) objectMapper.readTree("[null, \"or\", [\"chSn\", \"=\", \"12345\"]]");
            
            JsonNode result = paginationUtilDAO.removeNullFromFilterOption(filterNode);
            
            assertThat(result.size()).isEqualTo(1);
            assertThat(result.get(0).isArray()).isTrue();
        }
    }

    @Nested
    @DisplayName("Sort Options Tests")
    class SortOptionsTests {

        @Test
        @DisplayName("Should parse sort options correctly")
        void shouldParseSortOptionsCorrectly() {
            String sortJson = "[{\"selector\":\"chSn\",\"desc\":false},{\"selector\":\"customer\",\"desc\":true}]";
            
            ArrayList<Pair<String, String>> result = paginationUtilDAO.getSortOptions(sortJson);
            
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getLeft()).isEqualTo("chSn");
            assertThat(result.get(0).getRight()).isEqualTo("ASC");
            assertThat(result.get(1).getLeft()).isEqualTo("customer");
            assertThat(result.get(1).getRight()).isEqualTo("DESC");
        }

        @Test
        @DisplayName("Should handle empty sort options")
        void shouldHandleEmptySortOptions() {
            String sortJson = "[]";
            
            ArrayList<Pair<String, String>> result = paginationUtilDAO.getSortOptions(sortJson);
            
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("Should generate sort query string for single column")
        void shouldGenerateSortQueryStringForSingleColumn() {
            Map<String, String> columnInfo = new HashMap<>();
            columnInfo.put("columnName1", "CHSN");
            
            String result = paginationUtilDAO.getSortQueryString(columnInfo, "DESC", "PR", true);
            
            assertThat(result).contains("ORDER BY");
            assertThat(result).contains("PR.CHSN DESC");
        }

        @Test
        @DisplayName("Should generate sort query string for multiple columns")
        void shouldGenerateSortQueryStringForMultipleColumns() {
            Map<String, String> columnInfo = new HashMap<>();
            columnInfo.put("columnName1", "CUSTOMER");
            columnInfo.put("columnName2", "CUSTOMER_NAME");
            
            String result = paginationUtilDAO.getSortQueryString(columnInfo, "ASC", "PR", true);
            
            assertThat(result).contains("ORDER BY");
            assertThat(result).contains("COALESCE");
            assertThat(result).contains("ASC");
        }
    }

    @Nested
    @DisplayName("Pagination Query Execution Tests")
    class PaginationQueryExecutionTests {

        @Test
        @DisplayName("Should execute pagination query successfully")
        void shouldExecutePaginationQuerySuccessfully() {
            // Override the default empty mock for this test
            when(nativeQuery.list()).thenReturn(createMockQueryResults());
            
            PaginationQueryParams params = createValidPaginationParams();
            
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);
            
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            verify(nativeQuery).setParameter(eq("skipRows"), eq(0L));
            verify(nativeQuery).setParameter(eq("takeRows"), eq(10L));
        }

        @Test
        @DisplayName("Should handle export restrictions when configured")
        void shouldHandleExportRestrictionsWhenConfigured() {
            // Override the default empty mock for this test
            when(nativeQuery.list()).thenReturn(createMockQueryResults());
            
            PaginationQueryParams params = createValidPaginationParams();
            params.setExportRestrictionConfig(new PaginationQueryParams.ExportRestrictionConfig(
                "CH_HEADER", "PART_NUMBER", false));
            
            when(exportLicenseDAO.filterExportUnrestrictedQueryString(
                anyString(), anyString(), anyString(), anyString(), anyString(), anyString()))
                .thenReturn("1 = 1");
            
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);
            
            assertThat(result).isNotNull();
            verify(exportLicenseDAO).filterExportUnrestrictedQueryString(
                anyString(), anyString(), anyString(), anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("Should skip pagination for export operations")
        void shouldSkipPaginationForExportOperations() {
            // Override the default empty mock for this test
            when(nativeQuery.list()).thenReturn(createMockQueryResults());
            
            PaginationQueryParams params = createValidPaginationParams();
            params.setExportingData(true);
            
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);
            
            assertThat(result).isNotNull();
            verify(nativeQuery, times(0)).setParameter(eq("skipRows"), any());
            verify(nativeQuery, times(0)).setParameter(eq("takeRows"), any());
        }

        @Test
        @DisplayName("Should apply custom filters when provided")
        void shouldApplyCustomFiltersWhenProvided() {
            // Override the default empty mock for this test
            when(nativeQuery.list()).thenReturn(createMockQueryResults());
            
            PaginationQueryParams params = createValidPaginationParams();
            params.setAdditionalFilterApplier((source, target) -> 
                ", " + target + " AS (SELECT * FROM " + source + " WHERE STATUS = 'ACTIVE')");
            
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);
            
            assertThat(result).isNotNull();
        }
    }

    @Nested
    @DisplayName("Filter Condition SQL Generation Tests")
    class FilterConditionSqlGenerationTests {

        @Test
        @DisplayName("Should generate filter condition for single column")
        void shouldGenerateFilterConditionForSingleColumn() {
            List<String> columns = List.of("CHSN");
            
            String result = paginationUtilDAO.getFilterConditionSqlString("CH_HEADER", columns);
            
            assertThat(result).isEqualTo("CH_HEADER.CHSN");
        }

        @Test
        @DisplayName("Should generate filter condition for multiple columns")
        void shouldGenerateFilterConditionForMultipleColumns() {
            List<String> columns = List.of("CUSTOMER", "CUSTOMER_NAME");
            
            String result = paginationUtilDAO.getFilterConditionSqlString("CH_HEADER", columns);
            
            assertThat(result).contains("COALESCE");
            assertThat(result).contains("CH_HEADER.CUSTOMER");
            assertThat(result).contains("CH_HEADER.CUSTOMER_NAME");
        }
    }

    @Nested
    @DisplayName("Date Normalization Tests")
    class DateNormalizationTests {

        @Test
        @DisplayName("Should normalize valid ISO date string")
        void shouldNormalizeValidISODateString() {
            String isoDate = "2023-12-25T10:30:00.000Z";
            
            String result = paginationUtilDAO.normalizeDateString(isoDate, false);
            
            assertThat(result).isNotNull();
            assertThat(result).matches("\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}");
        }

        @ParameterizedTest
        @NullAndEmptySource
        @DisplayName("Should handle null or empty date strings")
        void shouldHandleNullOrEmptyDateStrings(String dateString) {
            String result = paginationUtilDAO.normalizeDateString(dateString, false);
            
            assertThat(result).isNull();
        }

        @Test
        @DisplayName("Should throw exception for invalid date format")
        void shouldThrowExceptionForInvalidDateFormat() {
            String invalidDate = "invalid-date-format";
            
            assertThatThrownBy(() -> paginationUtilDAO.normalizeDateString(invalidDate, false))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Invalid date format");
        }
    }

    @Nested
    @DisplayName("Custom Field Management Tests")
    class CustomFieldManagementTests {

        @Test
        @DisplayName("Should update enum with custom fields")
        void shouldUpdateEnumWithCustomFields() {
            List<SelectDTO> selectDTOList = new ArrayList<>();
            SelectDTO selectDTO = new SelectDTO();
            selectDTO.setDisplayKey("customField");
            selectDTO.setDbField("CUSTOM_TABLE.CUSTOM_COLUMN");
            selectDTO.setSelectAs("customFieldAlias");
            selectDTOList.add(selectDTO);
            
            paginationUtilDAO.updateEnumWithCustomFields(selectDTOList);
            
            // Verify that the method completes without exception
            // Dynamic column manager interaction would be tested in integration tests
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("Should handle malformed JSON filter gracefully")
        void shouldHandleMalformedJsonFilterGracefully() {
            String malformedJson = "invalid json";
            
            // The method should handle the exception and return empty string
            String result = paginationUtilDAO.getFilterString(malformedJson, testColumnMapping);
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("Should handle malformed JSON sort gracefully")
        void shouldHandleMalformedJsonSortGracefully() {
            String malformedJson = "invalid json";
            
            // The method should handle the exception and return empty list
            assertThatCode(() -> {
                ArrayList<Pair<String, String>> result = paginationUtilDAO.getSortOptions(malformedJson);
                assertThat(result).isEmpty();
            }).doesNotThrowAnyException();
        }

        @Test
        @DisplayName("Should generate pagination results query string correctly")
        void shouldGeneratePaginationResultsQueryStringCorrectly() {
            String result = paginationUtilDAO.getPaginatedResultsQueryString("TestCTE", "PR");
            
            assertThat(result).contains("SELECT PR.*");
            assertThat(result).contains("COUNT(*) OVER () AS TotalCount");
            assertThat(result).contains("FROM TestCTE PR");
        }

        @Test
        @DisplayName("Should handle skip and take parameters correctly")
        void shouldHandleSkipAndTakeParametersCorrectly() {
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("take", "25");
            StringBuilder sql = new StringBuilder();
            
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
            
            assertThat(sql.toString()).contains("OFFSET :skipRows ROWS");
            assertThat(sql.toString()).contains("FETCH NEXT :takeRows ROWS ONLY");
        }
    }

    private PaginationQueryParams createValidPaginationParams() {
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "10");
        loadOptions.put("filter", "[\"chSn\", \">\", \"1000\"]");
        loadOptions.put("sort", "[{\"selector\":\"chSn\",\"desc\":true}]");

        CteQueryResponseDTO baseCte = new CteQueryResponseDTO(
            "SELECT CHSN, CUSTOMER, STATUS FROM CH_HEADER WHERE R_STATUS = 'A'", "BaseCH");

        return PaginationQueryParams.builder()
            .qOptions(new QueryOptionsDTO())
            .loadOptions(loadOptions)
            .exportingData(false)
            .baseCte(baseCte)
            .defaultOrderByColumn("CHSN")
            .columnMapping(testColumnMapping)
            .build();
    }

    static Stream<Arguments> provideFilterTestCases() {
        return Stream.of(
            Arguments.of("[\"chSn\", \"=\", \"12345\"]", "CH_HEADER.CHSN = '12345'"),
            Arguments.of("[\"customer\", \"contains\", \"Test\"]", "LIKE.*%Test%"),
            Arguments.of("[\"chSn\", \">\", \"1000\"]", "CH_HEADER.CHSN > '1000'")
        );
    }

    @ParameterizedTest
    @MethodSource("provideFilterTestCases")
    @DisplayName("Should parse various filter cases correctly")
    void shouldParseVariousFilterCasesCorrectly(String filterJson, String expectedPattern) throws Exception {
        JsonNode filterNode = objectMapper.readTree(filterJson);
        
        String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterNode, testColumnMapping);
        
        assertThat(result).containsPattern(expectedPattern);
    }
}