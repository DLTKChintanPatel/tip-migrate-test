package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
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
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@DisplayName("PaginationUtilDAO Tests")
class PaginationUtilDAOEnhancedTest extends BaseDAOTest {

    @Mock
    private ExportLicenseDAO exportLicenseDAO;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private PaginationUtilDAO paginationUtilDAO;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
        
        objectMapper = new ObjectMapper();
        paginationUtilDAO.objectMapper = objectMapper;
        
        // Setup common mock stubs
        lenient().when(exportLicenseDAO.filterExportUnrestrictedQueryString(
            anyString(), anyString(), anyString(), anyString(), anyString(), anyString()))
            .thenReturn("1 = 1");
    }

    @Nested
    @DisplayName("Static CTE Generation Methods")
    class StaticCteGenerationTests {

        @Test
        @DisplayName("should generate country code by login ID CTE correctly")
        void shouldGenerateCountryCodeByLoginIdCTE() {
            // Given
            String cteName = "CountryCodesByLoginId";
            String lockString = "WITH (NOLOCK)";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getCountryCodeByLoginIdCTE(cteName, lockString);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT COUNTRY_CODE");
            assertThat(result.getQueryString()).contains("FROM AC_ID_COUNTRY_CODE_REL");
            assertThat(result.getQueryString()).contains("WHERE LOGINID = :loginId");
            assertThat(result.getQueryString()).contains(lockString);
        }

        @Test
        @DisplayName("should generate business units CTE correctly")
        void shouldGenerateBusinessUnitsCTE() {
            // Given
            String cteName = "BusinessUnits";
            String lockString = "WITH (NOLOCK)";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getBusinessUnitsCTE(cteName, lockString);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT DISTINCT BUSINESS_UNIT");
            assertThat(result.getQueryString()).contains("FROM G_BUSINESS_UNIT");
            assertThat(result.getQueryString()).contains("WHERE BUSINESS_UNIT IN (:buList)");
            assertThat(result.getQueryString()).contains(lockString);
        }

        @Test
        @DisplayName("should generate item masters CTE with original business unit")
        void shouldGenerateItemMastersCTEWithOrigBu() {
            // Given
            String cteName = "ItemMasters";
            String lockString = "WITH (NOLOCK)";
            String tableName = "TEST_TABLE";
            String pnColumnName = "PART_NUMBER";
            boolean useOrigBu = true;
            String businessUnitsCte = "BusinessUnits";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getItemMastersCTE(
                cteName, lockString, tableName, pnColumnName, useOrigBu, businessUnitsCte);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT");
            assertThat(result.getQueryString()).contains("PART_NUMBER");
            assertThat(result.getQueryString()).contains("COUNTRY_CODE");
            assertThat(result.getQueryString()).contains("PROPRIETARY");
            assertThat(result.getQueryString()).contains("HAS_COUNTRY_CODE");
            assertThat(result.getQueryString()).contains("ORIG_BUSINESS_UNIT IN");
            assertThat(result.getQueryString()).contains(businessUnitsCte);
        }

        @Test
        @DisplayName("should generate item masters CTE without original business unit")
        void shouldGenerateItemMastersCTEWithoutOrigBu() {
            // Given
            String cteName = "ItemMasters";
            String lockString = "WITH (NOLOCK)";
            String tableName = "TEST_TABLE";
            String pnColumnName = "PART_NUMBER";
            boolean useOrigBu = false;
            String businessUnitsCte = "BusinessUnits";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getItemMastersCTE(
                cteName, lockString, tableName, pnColumnName, useOrigBu, businessUnitsCte);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getQueryString()).contains("BUSINESS_UNIT IN");
            assertThat(result.getQueryString()).doesNotContain("ORIG_BUSINESS_UNIT IN");
        }

        @Test
        @DisplayName("should generate export licenses CTE correctly")
        void shouldGenerateExportLicensesCTE() {
            // Given
            String cteName = "ExportLicenses";
            String lockString = "WITH (NOLOCK)";
            String currentDate = "GETDATE()";
            String businessUnitsCte = "BusinessUnits";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getExportLicensesCTE(
                cteName, lockString, currentDate, businessUnitsCte);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT DISTINCT");
            assertThat(result.getQueryString()).contains("EL.EXPORT_LICENSE");
            assertThat(result.getQueryString()).contains("ELD.PART_NUMBER");
            assertThat(result.getQueryString()).contains("IS_GLOBAL_LICENSE");
            assertThat(result.getQueryString()).contains("FROM AC_EXPORT_LICENSE EL");
            assertThat(result.getQueryString()).contains("LEFT JOIN AC_EXPORT_LICENSE_DETAIL ELD");
            assertThat(result.getQueryString()).contains("EL.R_STATUS = 'A'");
            assertThat(result.getQueryString()).contains("EL.IS_LICENSE_DELETED = 'F'");
            assertThat(result.getQueryString()).contains(currentDate);
        }

        @Test
        @DisplayName("should generate export control active CTE for MSSQL")
        void shouldGenerateExportControlActiveCTEForMSSQL() {
            // Given
            String cteName = "ExportControlActive";
            String lockString = "WITH (NOLOCK)";
            
            // Ensure database type is set to MSSQL for this test
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getExportControlActiveCTE(cteName, lockString);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT TOP 1");
            assertThat(result.getQueryString()).contains("ACTIVATE_EXPORT_CONTROL");
            assertThat(result.getQueryString()).contains("FROM G_SETUP");
            assertThat(result.getQueryString()).contains("ORDER BY GSETUP_SN DESC");
        }

        @Test
        @DisplayName("should generate export control active CTE for Oracle")
        void shouldGenerateExportControlActiveCTEForOracle() {
            // Given
            String cteName = "ExportControlActive";
            String lockString = "";
            
            // Set database type to Oracle for this test
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getExportControlActiveCTE(cteName, lockString);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getQueryString()).contains("WHERE ROWNUM = 1");
            assertThat(result.getQueryString()).doesNotContain("TOP 1");
            
            // Reset to MSSQL for other tests
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
        }

        @Test
        @DisplayName("should generate security group info CTE correctly")
        void shouldGenerateSecurityGroupInfoCTE() {
            // Given
            String cteName = "SecurityGroupInfo";
            String lockString = "WITH (NOLOCK)";

            // When
            CteQueryResponseDTO result = PaginationUtilDAO.getSecurityGroupInfoCTE(cteName, lockString);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("SELECT");
            assertThat(result.getQueryString()).contains("ALLOW_PROPRIETARY_ATTACHMENTS");
            assertThat(result.getQueryString()).contains("FROM AC_SECURITY_GROUP");
            assertThat(result.getQueryString()).contains("WHERE SECURITY_GROUP IN");
            assertThat(result.getQueryString()).contains("AC_ID_SECGRP_REL");
            assertThat(result.getQueryString()).contains("WHERE LOGINID = :loginId");
            assertThat(result.getQueryString()).contains("AND BUSINESS_UNIT =:businessUnit");
            assertThat(result.getQueryString()).contains("AND R_Status = 'A'");
        }
    }

    @Nested
    @DisplayName("Filter Processing Tests")
    class FilterProcessingTests {

        @Test
        @DisplayName("should parse simple filter options to SQL string")
        void shouldParseSimpleFilterOptionsToSqlString() throws Exception {
            // Given
            String filterJson = "[\"supplier\", \"=\", \"12345\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            columnMapping.put("supplier", supplierMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("G_VENDOR.V_NUMBER = :filterParam0");
            assertThat(filterParameters).containsEntry("filterParam0", "12345");
        }

        @Test
        @DisplayName("should parse contains filter to LIKE operation")
        void shouldParseContainsFilterToLikeOperation() throws Exception {
            // Given
            String filterJson = "[\"supplierName\", \"contains\", \"Test\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierNameMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME");
            columnMapping.put("supplierName", supplierNameMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("LOWER(G_VENDOR.V_NAME) LIKE LOWER(:filterParam0)");
            assertThat(filterParameters).containsEntry("filterParam0", "%Test%");
        }

        @Test
        @DisplayName("should parse startswith filter correctly")
        void shouldParseStartswithFilter() throws Exception {
            // Given
            String filterJson = "[\"supplierName\", \"startswith\", \"ABC\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierNameMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME");
            columnMapping.put("supplierName", supplierNameMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("LOWER(G_VENDOR.V_NAME) LIKE LOWER(:filterParam0)");
            assertThat(filterParameters).containsEntry("filterParam0", "ABC%");
        }

        @Test
        @DisplayName("should parse endswith filter correctly")
        void shouldParseEndswithFilter() throws Exception {
            // Given
            String filterJson = "[\"supplierName\", \"endswith\", \"XYZ\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierNameMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME");
            columnMapping.put("supplierName", supplierNameMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("LOWER(G_VENDOR.V_NAME) LIKE LOWER(:filterParam0)");
            assertThat(filterParameters).containsEntry("filterParam0", "%XYZ");
        }

        @Test
        @DisplayName("should parse notcontains filter correctly")
        void shouldParseNotcontainsFilter() throws Exception {
            // Given
            String filterJson = "[\"supplierName\", \"notcontains\", \"Test\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierNameMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME");
            columnMapping.put("supplierName", supplierNameMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("LOWER(G_VENDOR.V_NAME) NOT LIKE LOWER(:filterParam0)");
            assertThat(filterParameters).containsEntry("filterParam0", "%Test%");
        }

        @Test
        @DisplayName("should handle null filter value as IS NULL")
        void shouldHandleNullFilterValue() throws Exception {
            // Given
            String filterJson = "[\"supplier\", \"=\", \"null\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            columnMapping.put("supplier", supplierMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("G_VENDOR.V_NUMBER IS NULL");
            assertThat(filterParameters).isEmpty(); // No parameters for IS NULL
        }

        @Test
        @DisplayName("should handle not equal null as IS NOT NULL")
        void shouldHandleNotEqualNull() throws Exception {
            // Given
            String filterJson = "[\"supplier\", \"<>\", \"null\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            columnMapping.put("supplier", supplierMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("G_VENDOR.V_NUMBER IS NOT NULL");
            assertThat(filterParameters).isEmpty(); // No parameters for IS NOT NULL
        }

        @Test
        @DisplayName("should parse complex nested filter with AND/OR operators")
        void shouldParseComplexNestedFilter() throws Exception {
            // Given
            String filterJson = "[[\"supplier\", \"=\", \"12345\"], \"and\", [\"supplierName\", \"contains\", \"Test\"]]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            Map<String, String> supplierNameMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME");
            columnMapping.put("supplier", supplierMapping);
            columnMapping.put("supplierName", supplierNameMapping);
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("G_VENDOR.V_NUMBER = :filterParam0");
            assertThat(result).contains("AND");
            assertThat(result).contains("LOWER(G_VENDOR.V_NAME) LIKE LOWER(:filterParam1)");
            assertThat(filterParameters).containsEntry("filterParam0", "12345");
            assertThat(filterParameters).containsEntry("filterParam1", "%Test%");
        }

        @Test
        @DisplayName("should handle unmapped column with hash prefix")
        void shouldHandleUnmappedColumn() throws Exception {
            // Given
            String filterJson = "[\"unknownColumn\", \"=\", \"value\"]";
            JsonNode filterOptions = objectMapper.readTree(filterJson);
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, Object> filterParameters = new HashMap<>();

            // When
            String result = paginationUtilDAO.parseFilterOptionsToSqlString(filterOptions, columnMapping, filterParameters);

            // Then
            assertThat(result).contains("#unknownColumn = :filterParam0");
            assertThat(filterParameters).containsEntry("filterParam0", "value");
        }

        @Test
        @DisplayName("should get filter string from JSON")
        void shouldGetFilterStringFromJson() {
            // Given
            String filterOption = "[\"supplier\", \"=\", \"12345\"]";
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            Map<String, String> supplierMapping = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            columnMapping.put("supplier", supplierMapping);

            // When
            ParameterizedFilter result = paginationUtilDAO.getFilterStringWithParameters(filterOption, columnMapping);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getFilterString()).contains("G_VENDOR.V_NUMBER = :filterParam0");
            assertThat(result.getParameters()).containsEntry("filterParam0", "12345");
        }

    }

    @Nested
    @DisplayName("Operator Validation Tests")
    class OperatorValidationTests {

        @Test
        @DisplayName("should identify comparison operators correctly")
        void shouldIdentifyComparisonOperators() {
            assertThat(PaginationUtilDAO.isComparisonOperator("=")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("<")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator(">")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("<=")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator(">=")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("<>")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("contains")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("notcontains")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("startswith")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("endswith")).isTrue();
            assertThat(PaginationUtilDAO.isComparisonOperator("invalid")).isFalse();
        }

        @Test
        @DisplayName("should identify logical operators correctly")
        void shouldIdentifyLogicalOperators() {
            assertThat(PaginationUtilDAO.isLogicalOperator("and")).isTrue();
            assertThat(PaginationUtilDAO.isLogicalOperator("AND")).isTrue();
            assertThat(PaginationUtilDAO.isLogicalOperator("or")).isTrue();
            assertThat(PaginationUtilDAO.isLogicalOperator("OR")).isTrue();
            assertThat(PaginationUtilDAO.isLogicalOperator("not")).isFalse();
            assertThat(PaginationUtilDAO.isLogicalOperator("invalid")).isFalse();
        }
    }

    @Nested
    @DisplayName("Sort Processing Tests")
    class SortProcessingTests {

        @Test
        @DisplayName("should parse sort options from JSON")
        void shouldParseSortOptionsFromJson() {
            // Given
            String sortOptionsJson = "[{\"selector\":\"supplier\",\"desc\":false},{\"selector\":\"supplierName\",\"desc\":true}]";

            // When
            ArrayList<Pair<String, String>> result = paginationUtilDAO.getSortOptions(sortOptionsJson);

            // Then
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getLeft()).isEqualTo("supplier");
            assertThat(result.get(0).getRight()).isEqualTo("ASC");
            assertThat(result.get(1).getLeft()).isEqualTo("supplierName");
            assertThat(result.get(1).getRight()).isEqualTo("DESC");
        }

        @Test
        @DisplayName("should handle empty sort options")
        void shouldHandleEmptySortOptions() {
            // Given
            String sortOptionsJson = "[]";

            // When
            ArrayList<Pair<String, String>> result = paginationUtilDAO.getSortOptions(sortOptionsJson);

            // Then
            assertThat(result).isEmpty();
        }


        @Test
        @DisplayName("should generate sort query string for single column")
        void shouldGenerateSortQueryStringForSingleColumn() {
            // Given
            Map<String, String> columnInfo = Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER");
            String sortOrder = "ASC";
            String mainResultAlias = "PR";
            boolean firstOrder = true;

            // When
            String result = paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, mainResultAlias, firstOrder);

            // Then
            assertThat(result).contains("ORDER BY PR.V_NUMBER ASC");
        }

        @Test
        @DisplayName("should generate sort query string for multiple columns")
        void shouldGenerateSortQueryStringForMultipleColumns() {
            // Given
            Map<String, String> columnInfo = Map.of(
                "dbName", "G_VENDOR",
                "columnName1", "V_NAME",
                "columnName2", "V_NUMBER"
            );
            String sortOrder = "DESC";
            String mainResultAlias = "PR";
            boolean firstOrder = false;

            // When
            String result = paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, mainResultAlias, firstOrder);

            // Then
            assertThat(result).contains(", ");
            assertThat(result).contains("COALESCE");
            assertThat(result).contains("DESC");
            assertThat(result).doesNotContain("ORDER BY");
        }
    }

    @Nested
    @DisplayName("Pagination Query Tests")
    class PaginationQueryTests {

        @Test
        @DisplayName("should generate skip and take row query string")
        void shouldGenerateSkipAndTakeRowQueryString() {
            // Given
            Map<String, String> loadOptions = Map.of("take", "20");
            StringBuilder sql = new StringBuilder();

            // When
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);

            // Then
            assertThat(sql.toString()).contains("OFFSET :skipRows ROWS");
            assertThat(sql.toString()).contains("FETCH NEXT :takeRows ROWS ONLY");
        }

        @Test
        @DisplayName("should generate skip only query string when take is null")
        void shouldGenerateSkipOnlyQueryString() {
            // Given
            Map<String, String> loadOptions = new HashMap<>();
            StringBuilder sql = new StringBuilder();

            // When
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);

            // Then
            assertThat(sql.toString()).contains("OFFSET :skipRows ROWS");
            assertThat(sql.toString()).doesNotContain("FETCH NEXT");
        }

        @Test
        @DisplayName("should generate paginated results query string")
        void shouldGeneratePaginatedResultsQueryString() {
            // Given
            String finalResultCte = "FinalResults";
            String aliasName = "PR";

            // When
            String result = paginationUtilDAO.getPaginatedResultsQueryString(finalResultCte, aliasName);

            // Then
            assertThat(result).contains("SELECT PR.*");
            assertThat(result).contains("COUNT(*) OVER () AS TotalCount");
            assertThat(result).contains("FROM FinalResults PR");
        }
    }

    @Nested
    @DisplayName("Dynamic Column Management Tests")
    class DynamicColumnManagementTests {

        @Test
        @DisplayName("should update enum with custom fields")
        void shouldUpdateEnumWithCustomFields() {
            // Given
            List<SelectDTO> selectDTOList = Arrays.asList(
                createSelectDTO("customField1", "G_VENDOR.V_CUSTOM1", "custom1"),
                createSelectDTO("customField2", "G_VENDOR.V_CUSTOM2", "custom2")
            );

            // When
            paginationUtilDAO.updateEnumWithCustomFields(selectDTOList);

            // Then
            // This method updates the DynamicColumnManager - testing the method completes without error
            assertThat(selectDTOList).hasSize(2);
        }

        private SelectDTO createSelectDTO(String displayKey, String dbField, String selectAs) {
            SelectDTO dto = new SelectDTO();
            dto.setDisplayKey(displayKey);
            dto.setDbField(dbField);
            dto.setSelectAs(selectAs);
            return dto;
        }
    }

    @Nested
    @DisplayName("Date Normalization Tests")
    class DateNormalizationTests {

        @Test
        @DisplayName("should normalize date string without conversion")
        void shouldNormalizeDateStringWithoutConversion() {
            // Given
            String isoString = "2024-01-15T10:30:00Z";
            boolean skipConvert = true;
            
            // Setup DateUtils mock for this specific test
            java.util.Date testDate = new java.util.Date();
            when(dateUtils.parseToUserTimeZone(isoString)).thenReturn(testDate);
            when(dateUtils.convertDateToString(testDate, "yyyy-MM-dd HH:mm:ss")).thenReturn("2024-01-15 10:30:00");

            // When
            String result = paginationUtilDAO.normalizeDateString(isoString, skipConvert);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).matches("\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}");
        }

        @Test
        @DisplayName("should handle null date string")
        void shouldHandleNullDateString() {
            // When
            String result = paginationUtilDAO.normalizeDateString(null, false);

            // Then
            assertThat(result).isNull();
        }

        @Test
        @DisplayName("should handle empty date string")
        void shouldHandleEmptyDateString() {
            // When
            String result = paginationUtilDAO.normalizeDateString("", false);

            // Then
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("Execute Pagination Query Tests")
    class ExecutePaginationQueryTests {

        @Mock
        private NativeQuery<Object[]> nativeQuery;

        @Test
        @DisplayName("should execute pagination query successfully")
        void shouldExecutePaginationQuerySuccessfully() {
            // Given
            PaginationQueryParams params = createBasicPaginationParams();
            List<Object[]> expectedResults = Arrays.asList(
                new Object[]{"Supplier1", "Name1", 100L},
                new Object[]{"Supplier2", "Name2", 100L}
            );

            when(session.createNativeQuery(anyString(), eq(Object[].class))).thenReturn(nativeQuery);
            when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
            lenient().when(nativeQuery.setParameterList(anyString(), anyList())).thenReturn(nativeQuery);
            when(nativeQuery.list()).thenReturn(expectedResults);

            // When
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Then
            assertThat(result).isEqualTo(expectedResults);
            verify(session).createNativeQuery(anyString(), eq(Object[].class));
            verify(nativeQuery).setParameter("skipRows", 0L);
            verify(nativeQuery).setParameter("takeRows", 20L);
        }

        @Test
        @DisplayName("should execute pagination query for export without pagination")
        void shouldExecutePaginationQueryForExport() {
            // Given
            PaginationQueryParams params = createBasicPaginationParams();
            params.setExportingData(true);
            List<Object[]> expectedResults = Arrays.asList(
                new Object[]{"Supplier1", "Name1"},
                new Object[]{"Supplier2", "Name2"}
            );

            when(session.createNativeQuery(anyString(), eq(Object[].class))).thenReturn(nativeQuery);
            when(nativeQuery.list()).thenReturn(expectedResults);

            // When
            List<Object[]> result = paginationUtilDAO.executePaginationQuery(params);

            // Then
            assertThat(result).isEqualTo(expectedResults);
            verify(nativeQuery, never()).setParameter(eq("skipRows"), any());
            verify(nativeQuery, never()).setParameter(eq("takeRows"), any());
        }

        private PaginationQueryParams createBasicPaginationParams() {
            PaginationQueryParams params = new PaginationQueryParams();
            
            // Basic CTE
            CteQueryResponseDTO baseCte = new CteQueryResponseDTO("SELECT * FROM G_VENDOR", "BaseResults");
            params.setBaseCte(baseCte);
            
            // Load options
            Map<String, String> loadOptions = Map.of(
                "skip", "0",
                "take", "20"
            );
            params.setLoadOptions(loadOptions);
            
            // Column mapping
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            columnMapping.put("supplier", Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER"));
            params.setColumnMapping(columnMapping);
            
            params.setDefaultOrderByColumn("V_NUMBER");
            params.setExportingData(false);
            
            return params;
        }
    }
}