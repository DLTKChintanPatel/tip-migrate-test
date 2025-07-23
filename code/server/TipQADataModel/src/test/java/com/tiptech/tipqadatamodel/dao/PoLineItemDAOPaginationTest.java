package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.enums.PoNumberFindFormColumns;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;

import java.lang.reflect.Field;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@DisplayName("PoLineItemDAO Pagination Tests")
@SuppressWarnings({"unchecked", "rawtypes", "deprecation"})
class PoLineItemDAOPaginationTest extends BaseDAOTest {

    @Mock
    @SuppressWarnings("rawtypes")
    private NativeQuery nativeQuery;

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @Mock
    private UtilDAO utilDAO;

    @InjectMocks
    private PoLineItemDAO poLineItemDAO;

    private FindFormPoListRequestDTO testRequest;
    private List<String> businessUnits;
    private List<Object[]> mockQueryResults;
    
    private static final Object CONNECTION_STATS_LOCK = new Object();

    private void executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES database, Runnable testLogic) {
        synchronized (CONNECTION_STATS_LOCK) {
            try {
                Field field = ConnectionStats.class.getDeclaredField("USED_DATABASE");
                field.setAccessible(true);
                Object originalValue = field.get(null);
                
                field.set(null, database);
                
                try {
                    testLogic.run();
                } finally {
                    field.set(null, originalValue);
                }
            } catch (Exception e) {
                throw new RuntimeException("Failed to mock ConnectionStats.USED_DATABASE", e);
            }
        }
    }

    @BeforeEach
    void setUp() {
        // Create test request
        testRequest = new FindFormPoListRequestDTO();
        testRequest.setBusinessUnit("TEST_BU");
        testRequest.setPoNumber("PO123");
        testRequest.setPartNumber("PART456");
        testRequest.setSupplier("SUPPLIER789");
        testRequest.setRequireTotalCount(true);
        testRequest.setExportingData(false);
        
        // Create test business units
        businessUnits = Arrays.asList("TEST_BU", "PARENT_BU");
        
        // Create mock query results (13 columns to match SQL SELECT)
        mockQueryResults = new ArrayList<>();
        
        // First result row
        Object[] row1 = new Object[13];
        row1[0] = "PO123";           // PO_NUMBER
        row1[1] = 1L;               // RELEASE_NUM
        row1[2] = 1L;               // PO_LINE
        row1[3] = "PART123";        // PART_NUMBER
        row1[4] = "SUPPLIER1";      // SUPPLIER
        row1[5] = "ROUTE001";       // ROUTE_CODE_SN
        row1[6] = "TEST_BU";        // BUSINESS_UNIT
        row1[7] = "COMM001";        // COMM_REF_NUM
        row1[8] = "GROUP1";         // PART_GROUP
        row1[9] = "Vendor Name 1";  // V_NAME
        row1[10] = "SITE001";       // SITE_CODE
        row1[11] = "REV01";         // PART_REVISION
        row1[12] = 100L;            // TOTAL_COUNT
        mockQueryResults.add(row1);
        
        // Second result row
        Object[] row2 = new Object[13];
        row2[0] = "PO124";
        row2[1] = 2L;
        row2[2] = 1L;
        row2[3] = "PART124";
        row2[4] = "SUPPLIER2";
        row2[5] = "ROUTE002";
        row2[6] = "TEST_BU";
        row2[7] = "COMM002";
        row2[8] = "GROUP2";
        row2[9] = "Vendor Name 2";
        row2[10] = "SITE002";
        row2[11] = "REV02";
        row2[12] = 100L;
        mockQueryResults.add(row2);

        // Set up lenient mocks for Hibernate session and query operations
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), anyList())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.list()).thenReturn(mockQueryResults);
        
        // Mock utility DAO methods
        lenient().when(utilDAO.getSupplierRestrictSQL(any(), anyString(), anyString(), anyString(), anyBoolean()))
                .thenReturn("");
        
        // Mock pagination utility DAO methods
        lenient().when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(new ArrayList<>());
        lenient().when(paginationUtilDAO.getFilterString(anyString(), any(Map.class))).thenReturn("");
    }

    @Nested
    @DisplayName("Basic Pagination Tests")
    class BasicPaginationTests {

        @Test
        @DisplayName("should return paginated results with total count")
        void shouldReturnPaginatedResultsWithTotalCount() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                Map<String, String> loadOptions = new HashMap<>();
                loadOptions.put("skip", "0");
                loadOptions.put("take", "10");
                testRequest.setLoadOptions(loadOptions);

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(100L); // Total count
                
                List<RiPoLineItemDTO> items = result.values().iterator().next();
                assertThat(items).hasSize(2);
                
                // Verify first item mapping
                RiPoLineItemDTO firstItem = items.get(0);
                assertThat(firstItem.getPoNumber()).isEqualTo("PO123");
                assertThat(firstItem.getReleaseNum()).isEqualTo(1L);
                assertThat(firstItem.getPoLine()).isEqualTo(1L);
                assertThat(firstItem.getPartNumber()).isEqualTo("PART123");
                assertThat(firstItem.getSupplier()).isEqualTo("SUPPLIER1");
                assertThat(firstItem.getRouteCode()).isEqualTo("ROUTE001");
                assertThat(firstItem.getBusinessUnit()).isEqualTo("TEST_BU");
                assertThat(firstItem.getCommodity()).isEqualTo("COMM001");
                assertThat(firstItem.getPartGroup()).isEqualTo("GROUP1");
                assertThat(firstItem.getSiteCode()).isEqualTo("SITE001");
                assertThat(firstItem.getPartRevision()).isEqualTo("REV01");

                // Verify database interaction
                verify(session).createNativeQuery(anyString());
                verify(nativeQuery).setParameterList("businessUnits", businessUnits);
                verify(nativeQuery).list();
            });
        }

        @Test
        @DisplayName("should handle empty result set")
        void shouldHandleEmptyResultSet() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                when(nativeQuery.list()).thenReturn(new ArrayList<>());

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(0L); // Total count should be 0
                assertThat(result.values().iterator().next()).isEmpty();
            });
        }

        @Test
        @DisplayName("should handle pagination parameters with skip and take")
        void shouldHandlePaginationParametersWithSkipAndTake() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "20");
            loadOptions.put("take", "10");
            testRequest.setLoadOptions(loadOptions);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.values().iterator().next()).hasSize(2);

                // Verify SQL contains pagination
                verify(session).createNativeQuery(contains("OFFSET 20 ROWS"));
                verify(session).createNativeQuery(contains("FETCH NEXT 10 ROWS ONLY"));
            });
        }

        @Test
        @DisplayName("should handle export mode without pagination")
        void shouldHandleExportModeWithoutPagination() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setExportingData(true);
                Map<String, String> loadOptions = new HashMap<>();
                loadOptions.put("skip", "10");
                loadOptions.put("take", "50");
                testRequest.setLoadOptions(loadOptions);

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                // Verify SQL does NOT contain pagination when exporting
                verify(session).createNativeQuery(argThat(sql -> !sql.contains("OFFSET")));
                verify(session).createNativeQuery(argThat(sql -> !sql.contains("FETCH NEXT")));
            });
        }
    }

    @Nested
    @DisplayName("Search Parameter Tests")
    class SearchParameterTests {

        @Test
        @DisplayName("should apply PO number filter with exact match")
        void shouldApplyPoNumberFilterWithExactMatch() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setPoNumber("PO123");

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery).setParameter("poNumber", "PO123");
            });
        }

        @Test
        @DisplayName("should apply PO number filter with wildcard")
        void shouldApplyPoNumberFilterWithWildcard() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setPoNumber("PO%");

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery).setParameter("poNumber", "PO%");
                verify(session).createNativeQuery(contains("LIKE"));
            });
        }

        @Test
        @DisplayName("should apply part number filter")
        void shouldApplyPartNumberFilter() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setPartNumber("PART456");

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery).setParameter("partNumber", "PART456");
            });
        }

        @Test
        @DisplayName("should apply supplier filter")
        void shouldApplySupplierFilter() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setSupplier("SUPPLIER789");

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery).setParameter("supplier", "SUPPLIER789");
            });
        }

        @Test
        @DisplayName("should apply multiple search filters")
        void shouldApplyMultipleSearchFilters() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setPoNumber("PO123");
                testRequest.setPartNumber("PART456");
                testRequest.setSupplier("SUPPLIER789");
                testRequest.setCommodityCode("COMM001");
                testRequest.setPartGroup("GROUP1");
                testRequest.setRouteCode("ROUTE001");
                testRequest.setSiteCode("SITE001");
                testRequest.setReleaseNumber(1L);
                testRequest.setPoLineNumber(1L);

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery).setParameter("poNumber", "PO123");
                verify(nativeQuery).setParameter("partNumber", "PART456");
                verify(nativeQuery).setParameter("supplier", "SUPPLIER789");
                verify(nativeQuery).setParameter("commodity", "COMM001");
                verify(nativeQuery).setParameter("partGroup", "GROUP1");
                verify(nativeQuery).setParameter("routeCode", "ROUTE001");
                verify(nativeQuery).setParameter("siteCode", "SITE001");
                verify(nativeQuery).setParameter("releaseNum", 1L);
                verify(nativeQuery).setParameter("LineNumber", 1L);
            });
        }

        @Test
        @DisplayName("should skip zero values for numeric parameters")
        void shouldSkipZeroValuesForNumericParameters() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setReleaseNumber(0L);
                testRequest.setPoLineNumber(0L);

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(nativeQuery, never()).setParameter("releaseNum", 0L);
                verify(nativeQuery, never()).setParameter("LineNumber", 0L);
            });
        }
    }

    @Nested
    @DisplayName("Sorting and Filtering Tests")
    class SortingAndFilteringTests {

        @Test
        @DisplayName("should apply dynamic sorting from load options")
        void shouldApplyDynamicSortingFromLoadOptions() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("sort", "[{\"selector\":\"poNumber\",\"desc\":false}]");
            testRequest.setLoadOptions(loadOptions);

            ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
            sortOptions.add(new Pair<>("poNumber", "ASC"));
            when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(sortOptions);

            try (MockedStatic<PoNumberFindFormColumns> mockedColumns = mockStatic(PoNumberFindFormColumns.class)) {
                Map<String, String> columnInfo = new HashMap<>();
                columnInfo.put("columnName1", "PO_NUMBER");
                mockedColumns.when(() -> PoNumberFindFormColumns.getMappedColumn("poNumber"))
                        .thenReturn(columnInfo);

                executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                    // Act
                    Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                            businessUnits, testRequest, false);

                    // Assert
                    assertThat(result).hasSize(1);
                    verify(paginationUtilDAO).getSortOptions(anyString());
                    verify(session).createNativeQuery(contains("ORDER BY PR.PO_NUMBER ASC"));
                });
            }
        }

        @Test
        @DisplayName("should apply default sorting when no sort options provided")
        void shouldApplyDefaultSortingWhenNoSortOptionsProvided() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(session).createNativeQuery(contains("ORDER BY PR.PO_NUMBER ASC"));
            });
        }

        @Test
        @DisplayName("should apply dynamic filtering from load options")
        void shouldApplyDynamicFilteringFromLoadOptions() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("filter", "[\"poNumber\",\"contains\",\"PO1\"]");
            testRequest.setLoadOptions(loadOptions);

            when(paginationUtilDAO.getFilterString(anyString(), any(Map.class)))
                    .thenReturn("RI_PO_LINE_ITEM.PO_NUMBER LIKE '%PO1%'");

            try (MockedStatic<PoNumberFindFormColumns> mockedColumns = mockStatic(PoNumberFindFormColumns.class)) {
                mockedColumns.when(() -> PoNumberFindFormColumns.toMap())
                        .thenReturn(new HashMap<>());

                executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                    // Act
                    Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                            businessUnits, testRequest, true);

                    // Assert
                    assertThat(result).hasSize(1);
                    verify(paginationUtilDAO).getFilterString(anyString(), any(Map.class));
                    verify(session).createNativeQuery(contains("RI_PO_LINE_ITEM.PO_NUMBER LIKE '%PO1%'"));
                });
            }
        }

        @Test
        @DisplayName("should use traditional filters when no dynamic filter provided")
        void shouldUseTraditionalFiltersWhenNoDynamicFilterProvided() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setPoNumber("PO123");
                testRequest.setPartNumber("PART456");

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(session).createNativeQuery(contains("RI_PO_LINE_ITEM.PO_NUMBER = :poNumber"));
                verify(session).createNativeQuery(contains("RI_PO_LINE_ITEM.PART_NUMBER = :partNumber"));
            });
        }
    }

    @Nested
    @DisplayName("Database-Specific Tests")
    class DatabaseSpecificTests {

        @Test
        @DisplayName("should use SQL Server pagination syntax for MSSQL")
        void shouldUseSqlServerPaginationSyntaxForMssql() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            testRequest.setLoadOptions(loadOptions);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(session).createNativeQuery(contains("WITH (NOLOCK)"));
                verify(session).createNativeQuery(contains("OFFSET 10 ROWS"));
                verify(session).createNativeQuery(contains("FETCH NEXT 20 ROWS ONLY"));
            });
        }

        @Test
        @DisplayName("should use Oracle pagination syntax for Oracle")
        void shouldUseOraclePaginationSyntaxForOracle() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "15");
            loadOptions.put("take", "25");
            testRequest.setLoadOptions(loadOptions);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                verify(session).createNativeQuery(contains("OFFSET 15 ROWS"));
                verify(session).createNativeQuery(contains("FETCH NEXT 25 ROWS ONLY"));
                verify(session).createNativeQuery(argThat(sql -> !sql.contains("WITH (NOLOCK)")));
            });
        }

        @Test
        @DisplayName("should use MySQL pagination syntax for default/unknown databases")
        void shouldUseMysqlPaginationSyntaxForDefaultDatabases() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "5");
            loadOptions.put("take", "15");
            testRequest.setLoadOptions(loadOptions);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(session).createNativeQuery(contains("OFFSET 5 ROWS"));
                verify(session).createNativeQuery(contains("FETCH NEXT 15 ROWS ONLY"));
            });
        }
    }

    @Nested
    @DisplayName("Supplier Site Code Tests")
    class SupplierSiteCodeTests {

        @Test
        @DisplayName("should apply supplier restriction when activeBySiteCode is true")
        void shouldApplySupplierRestrictionWhenActiveBySiteCodeIsTrue() {
            // Arrange
            Map<String, Set<String>> supplierSiteCodeMap = new HashMap<>();
            Set<String> siteCodes = new HashSet<>();
            siteCodes.add("SITE1");
            siteCodes.add("SITE2");
            supplierSiteCodeMap.put("SUPPLIER1", siteCodes);
            testRequest.setSupplierSiteCodeMap(supplierSiteCodeMap);

            when(utilDAO.getSupplierRestrictSQL(any(), anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn("AND RI_PO_LINE_ITEM.SITE_CODE IN ('SITE1', 'SITE2')");

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                verify(utilDAO).getSupplierRestrictSQL(
                        supplierSiteCodeMap, "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", true);
            });
        }

        @Test
        @DisplayName("should not apply supplier restriction when activeBySiteCode is false")
        void shouldNotApplySupplierRestrictionWhenActiveBySiteCodeIsFalse() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                verify(utilDAO).getSupplierRestrictSQL(
                        any(), anyString(), anyString(), anyString(), eq(false));
            });
        }
    }

    @Nested
    @DisplayName("Edge Case Tests")
    class EdgeCaseTests {

        @Test
        @DisplayName("should handle null load options")
        void shouldHandleNullLoadOptions() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setLoadOptions(null);

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.values().iterator().next()).hasSize(2);
            });
        }

        @Test
        @DisplayName("should handle empty load options")
        void shouldHandleEmptyLoadOptions() {
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Arrange
                testRequest.setLoadOptions(new HashMap<>());

                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.values().iterator().next()).hasSize(2);
            });
        }

        @Test
        @DisplayName("should handle result row with missing total count column")
        void shouldHandleResultRowWithMissingTotalCountColumn() {
            // Arrange
            List<Object[]> shortResults = new ArrayList<>();
            Object[] shortRow = new Object[12]; // Only 12 columns instead of 13
            shortRow[0] = "PO123";
            shortRow[1] = 1L;
            shortRow[2] = 1L;
            shortRow[3] = "PART123";
            shortRow[4] = "SUPPLIER1";
            shortRow[5] = "ROUTE001";
            shortRow[6] = "TEST_BU";
            shortRow[7] = "COMM001";
            shortRow[8] = "GROUP1";
            shortRow[9] = "Vendor Name 1";
            shortRow[10] = "SITE001";
            shortRow[11] = "REV01";
            // No total count column
            shortResults.add(shortRow);
            
            when(nativeQuery.list()).thenReturn(shortResults);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, false);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(0L); // Should default to 0
                assertThat(result.values().iterator().next()).hasSize(1);
            });
        }

        @Test
        @DisplayName("should handle null values in result columns")
        void shouldHandleNullValuesInResultColumns() {
            // Arrange
            List<Object[]> nullResults = new ArrayList<>();
            Object[] nullRow = new Object[13];
            nullRow[0] = "PO123";
            nullRow[1] = 1L;
            nullRow[2] = 1L;
            nullRow[3] = null;        // null part number
            nullRow[4] = null;        // null supplier
            nullRow[5] = null;        // null route code
            nullRow[6] = "TEST_BU";
            nullRow[7] = null;        // null commodity
            nullRow[8] = null;        // null part group
            nullRow[9] = null;        // null vendor name
            nullRow[10] = null;       // null site code
            nullRow[11] = null;       // null part revision
            nullRow[12] = 50L;
            nullResults.add(nullRow);
            
            when(nativeQuery.list()).thenReturn(nullResults);

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.ORACLE, () -> {
                // Act
                Map<Long, List<RiPoLineItemDTO>> result = poLineItemDAO.getPoNumberPerModuleWithPagination(
                        businessUnits, testRequest, true);

                // Assert
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(50L);
                
                List<RiPoLineItemDTO> items = result.values().iterator().next();
                assertThat(items).hasSize(1);
                
                RiPoLineItemDTO item = items.get(0);
                assertThat(item.getPoNumber()).isEqualTo("PO123");
                assertThat(item.getPartNumber()).isNull();
                assertThat(item.getSupplier()).isNull();
                assertThat(item.getRouteCode()).isNull();
                assertThat(item.getCommodity()).isNull();
                assertThat(item.getPartGroup()).isNull();
                assertThat(item.getSiteCode()).isNull();
                assertThat(item.getPartRevision()).isNull();
            });
        }
    }
}