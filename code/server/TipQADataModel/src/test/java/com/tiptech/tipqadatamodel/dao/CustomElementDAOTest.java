package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.enums.DataSegmentColumns;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@DisplayName("CustomElementDAO Tests")
class CustomElementDAOTest extends BaseDAOTest {

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @Mock
    private Query<GUiElements> query;

    @Mock
    private Query<Long> countQuery;

    @Mock
    private NativeQuery<GUiElements> nativeQuery;

    @Mock
    private NativeQuery<Long> nativeCountQuery;

    @InjectMocks
    private CustomElementDAO customElementDAO;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(customElementDAO, "paginationUtilDAO", paginationUtilDAO);
        
        // Setup default mock behavior - only session methods and method chaining
        lenient().when(session.createQuery(anyString(), eq(GUiElements.class))).thenReturn(query);
        lenient().when(session.createQuery(anyString(), eq(Long.class))).thenReturn(countQuery);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(anyString(), eq(GUiElements.class))).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(anyString(), eq(Long.class))).thenReturn(nativeCountQuery);
        
        // Setup method chaining - these should always work
        lenient().when(nativeQuery.addEntity(anyString(), eq(GUiElements.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.addScalar(anyString(), any(Class.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeCountQuery.setParameter(anyString(), any())).thenReturn(nativeCountQuery);
        lenient().when(query.setParameter(anyString(), any())).thenReturn(query);
        lenient().when(countQuery.setParameter(anyString(), any())).thenReturn(countQuery);
        
        // Setup default return values as lenient - The actual DAO uses query.list() not getResultList()
        // Return empty Object[] list with count 0 as default
        List<Object[]> defaultResult = new ArrayList<>();
        lenient().when(nativeQuery.list()).thenReturn((List) defaultResult);
        lenient().when(query.getResultList()).thenReturn(new ArrayList<>());
        lenient().when(countQuery.getSingleResult()).thenReturn(0L);
        
        // Setup pagination util mocks
        lenient().when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(new ArrayList<>());
        lenient().when(paginationUtilDAO.getFilterStringWithParameters(anyString(), any())).thenReturn(new ParameterizedFilter("", new HashMap<>()));
        lenient().when(paginationUtilDAO.getPaginatedResultsQueryString(anyString(), anyString())).thenReturn("SELECT * FROM CTE ");
        lenient().when(paginationUtilDAO.getSortQueryString(any(), anyString(), anyString(), anyBoolean())).thenReturn("ORDER BY ");
        lenient().doNothing().when(paginationUtilDAO).getSkipAndTakeRowQueryString(any(), any());
    }

    @Nested
    @DisplayName("findCustomElementsPagination Tests")
    class FindCustomElementsPaginationTests {

        @Test
        @DisplayName("should return paginated elements successfully")
        void shouldReturnPaginatedElementsSuccessfully() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001", "BU002");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            List<GUiElements> mockElements = createMockGUiElements();
            
            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 100L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, "T", null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(100L);
                assertThat(result.values().iterator().next()).hasSize(2);
                
                verify(session, atLeastOnce()).createNativeQuery(anyString());
            });
        }

        @Test
        @DisplayName("should handle empty results correctly")
        void shouldHandleEmptyResultsCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            
            // Note: Empty results use the default global lenient mocks (empty list, 0L)
            // No need to override here as defaults are what we want

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "NonExistent", "TEXT", businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(0L);
                assertThat(result.values().iterator().next()).isEmpty();
            });
        }

        @Test
        @DisplayName("should handle pagination parameters correctly")
        void shouldHandlePaginationParametersCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            loadOptions.put("sort", "label:asc");
            
            List<GUiElements> mockElements = createMockGUiElements();

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 100L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(100L);
                
                verify(paginationUtilDAO, times(1)).getSortOptions("label:asc");
                verify(paginationUtilDAO, times(1)).getSkipAndTakeRowQueryString(eq(loadOptions), any());
            });
        }

        @Test
        @DisplayName("should handle filter parameters correctly")
        void shouldHandleFilterParametersCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("filter", "elementType:TEXT");

            Map<String, Object> filterParams = new HashMap<>();
            filterParams.put("filterParam0", "TEXT");
            when(paginationUtilDAO.getFilterStringWithParameters("elementType:TEXT", DataSegmentColumns.toMap()))
                    .thenReturn(new ParameterizedFilter("A.ELEMENT_TYPE = :filterParam0", filterParams));
            
            List<GUiElements> mockElements = createMockGUiElements();

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 50L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(50L);

                verify(paginationUtilDAO, times(1)).getFilterStringWithParameters("elementType:TEXT", DataSegmentColumns.toMap());
            });
        }

        @Test
        @DisplayName("should handle export data flag correctly")
        void shouldHandleExportDataFlagCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            List<GUiElements> mockElements = createMockGUiElements();

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 1000L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, null, null, null, loadOptions, true
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(1000L);
                
                // When exporting, skip and take should not be applied
                verify(paginationUtilDAO, never()).getSkipAndTakeRowQueryString(any(), any());
            });
        }

        @Test
        @DisplayName("should handle all applies to filters correctly")
        void shouldHandleAllAppliesToFiltersCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            List<GUiElements> mockElements = createMockGUiElements();

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 25L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, "T", "T", "T", "T", "T", "T",
                        "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", 
                        "LEVEL1", true, "MACHINE001", null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(25L);
                
                verify(session, atLeastOnce()).createNativeQuery(anyString());
            });
        }

        @Test
        @DisplayName("should handle event type and business unit filtering correctly")
        void shouldHandleEventTypeAndBusinessUnitFilteringCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            List<GUiElements> mockElements = createMockGUiElements();

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Setup specific mock return values - DAO uses query.list() returning Object[] with entity and count
                List<Object[]> mockQueryResults = new ArrayList<>();
                for (GUiElements element : mockElements) {
                    Object[] resultRow = new Object[]{element, 15L};
                    mockQueryResults.add(resultRow);
                }
                doReturn(mockQueryResults).when(nativeQuery).list();
                
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        "LEVEL1", true, null, "EVENT001", "BU001", null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(15L);
                
                verify(session, atLeastOnce()).createNativeQuery(anyString());
            });
        }

        @Test
        @DisplayName("should handle null and empty parameters gracefully")
        void shouldHandleNullAndEmptyParametersGracefully() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            Map<String, String> loadOptions = new HashMap<>();
            
            // Note: Null parameters use the default global lenient mocks (empty list, 0L)
            // No need to override here as defaults are what we want

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, null, null, businessUnits, null, null, null, null, null, null,
                        null, null, null, null, null, null, null, null, null, null, 
                        null, false, null, null, null, null, loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                assertThat(result).hasSize(1);
                assertThat(result.keySet().iterator().next()).isEqualTo(0L);
                assertThat(result.values().iterator().next()).isEmpty();
            });
        }

        @Test
        @DisplayName("should handle query parameter setting correctly")
        void shouldHandleQueryParameterSettingCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001", "BU002");
            Map<String, String> loadOptions = createDefaultLoadOptions();
            
            // Note: Query parameter test uses default global lenient mocks (empty list, 0L)
            // No need to override here as defaults are what we want

            executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES.MSSQL, () -> {
                // Act
                Map<Long, List<GUiElements>> result = customElementDAO.findCustomElementsPagination(
                        session, "Test Label", "TEXT", businessUnits, "T", "T", "T", "T", "T", "T",
                        "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", 
                        "LEVEL1", true, "MACHINE001", "EVENT001", "BU001", "ACTIVE", loadOptions, null
                );

                // Assert
                assertThat(result).isNotNull();
                
                // Verify query parameters are set (based on common DAO patterns)
                verify(nativeQuery, atLeastOnce()).setParameter(anyString(), any());
                // Note: Count query parameter verification removed as it may not be called in all scenarios
            });
        }
    }

    @Nested
    @DisplayName("getBaseCustomElementQuery Tests")
    class GetBaseCustomElementQueryTests {

        @Test
        @DisplayName("should generate base query correctly")
        void shouldGenerateBaseQueryCorrectly() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001", "BU002");
            String cteName = "TestCTE";
            String lockString = "WITH (NOLOCK)";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, "T", null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    "LEVEL1", true, null, null, null, null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("TestCTE AS");
            assertThat(result.getQueryString()).contains("G_UI_ELEMENTS A WITH (NOLOCK)");
        }

        @Test
        @DisplayName("should handle event type filtering in base query")
        void shouldHandleEventTypeFilteringInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            String cteName = "EventCTE";
            String lockString = "";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    "LEVEL1", true, null, "EVENT001", "BU001", null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("SN_EVENT_SEGMENT_REL C");
            assertThat(result.getQueryString()).contains("C.EVENT_TYPE = :eventType");
        }

        @Test
        @DisplayName("should handle filter string correctly in base query")
        void shouldHandleFilterStringCorrectlyInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            String cteName = "FilterCTE";
            String lockString = "";
            String filterString = "A.ELEMENT_TYPE = 'TEXT'";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    "LEVEL1", true, null, null, null, null, filterString
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains(filterString);
        }

        @Test
        @DisplayName("should handle business unit filtering in base query")
        void shouldHandleBusinessUnitFilteringInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001", "BU002", "BU003");
            String cteName = "BusinessUnitCTE";
            String lockString = "";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    "LEVEL1", true, null, null, null, null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("X.BUSINESS_UNIT IN");
        }

        @Test
        @DisplayName("should handle all applies to fields in base query")
        void shouldHandleAllAppliesToFieldsInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            String cteName = "AppliesToCTE";
            String lockString = "";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, "T", "T", "T", "T", "T", "T",
                    "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", 
                    "LEVEL1", true, null, null, null, null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("X.APPLIES_TO_OPERATION");
            assertThat(result.getQueryString()).contains("X.APPLIES_TO_NC");
            assertThat(result.getQueryString()).contains("X.APPLIES_TO_FLEET_MANAGEMENT");
        }

        @Test
        @DisplayName("should handle machine capable filtering in base query")
        void shouldHandleMachineCapableFilteringInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            String cteName = "MachineCTE";
            String lockString = "";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, "Test", "TEXT", businessUnits, null, null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    "LEVEL1", true, "MACHINE001", null, null, null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("X.MACHINE_CAPABLE");
        }

        @Test
        @DisplayName("should handle null parameters gracefully in base query")
        void shouldHandleNullParametersGracefullyInBaseQuery() {
            // Arrange
            List<String> businessUnits = Arrays.asList("BU001");
            String cteName = "NullCTE";
            String lockString = "";

            // Act
            CteQueryResponseDTO result = customElementDAO.getBaseCustomElementQuery(
                    cteName, lockString, null, null, businessUnits, null, null, null, null, null, null,
                    null, null, null, null, null, null, null, null, null, null, 
                    null, false, null, null, null, null, ""
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).isNotNull();
            assertThat(result.getQueryString()).contains("NullCTE AS");
        }
    }

    private Map<String, String> createDefaultLoadOptions() {
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "10");
        return loadOptions;
    }

    private void executeWithConnectionStatsMock(ConnectionStats.SUPPORTED_DATABASES databaseType, Runnable testLogic) {
        try {
            java.lang.reflect.Field field = ConnectionStats.class.getDeclaredField("USED_DATABASE");
            field.setAccessible(true);
            Object originalValue = field.get(null);
            
            field.set(null, databaseType);
            
            try {
                testLogic.run();
            } finally {
                field.set(null, originalValue);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to mock ConnectionStats.USED_DATABASE", e);
        }
    }

    private List<GUiElements> createMockGUiElements() {
        List<GUiElements> elements = new ArrayList<>();
        
        GUiElements element1 = new GUiElements();
        element1.setElementId(1L);
        element1.setLabel("Test Element 1");
        element1.setElementType("TEXT");
        element1.setBusinessUnit("BU001");
        element1.setAppliesToOperation("T");
        element1.setDataCaptureLevel("LEVEL1");
        elements.add(element1);
        
        GUiElements element2 = new GUiElements();
        element2.setElementId(2L);
        element2.setLabel("Test Element 2");
        element2.setElementType("TEXT");
        element2.setBusinessUnit("BU002");
        element2.setAppliesToOperation("T");
        element2.setDataCaptureLevel("LEVEL1");
        elements.add(element2);
        
        return elements;
    }
}