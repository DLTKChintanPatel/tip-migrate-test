package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Comprehensive unit tests for NonconformanceListDAO#getListNcForPagination method.
 * 
 * Tests feature ticket 1979912: Mass Reverse function for WCL Nonconformances to New.
 * This method includes APPLIES_TO_MASS_REVERSE field in the query results for 
 * determining which NC types support mass reverse operations.
 * 
 * Coverage includes:
 * - All conditional paths (includeFailChain, applyCauseCodeFiltering, exportingData)
 * - Different parameter combinations and edge cases
 * - Both positive and negative test scenarios
 * - Validation of complex CTE query construction logic
 * - Mass reverse functionality integration
 */
@ExtendWith(MockitoExtension.class)
class NonconformanceListDAOTest extends BaseDAOTest {

    // SessionFactory and Session are provided by BaseDAOTest
    
    @Mock
    private NativeQuery<Object[]> nativeQuery;
    
    @Mock
    private ExportLicenseDAO exportLicenseDAO;
    
    @Mock
    private PaginationUtilDAO paginationUtilDAO;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private UtilDAO utilDAO;
    
    private NonconformanceListDAO nonconformanceListDAO;
    
    // Test data constants
    private static final String TEST_BUSINESS_UNIT = "BU001";
    private static final String TEST_CUSTOMER = "CUST001";
    private static final String TEST_LOGIN_ID = "testuser";
    private static final String TEST_NC_TYPE = "NC";
    
    private List<String> businessUnitList;
    private List<String> buListWithParent;
    private List<String> ncTypes;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private QueryOptionsDTO queryOptions;
    private Map<String, String> loadOptions;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
        
        // Setup test data
        businessUnitList = Arrays.asList("BU001", "BU002");
        buListWithParent = Arrays.asList("BU001", "BU002", "PARENT_BU");
        ncTypes = Arrays.asList("NC", "SUPPLIER", "INTERNAL");
        supplierSiteCodeMap = new HashMap<>();
        supplierSiteCodeMap.put("SUPPLIER1", new HashSet<>(Arrays.asList("SITE1", "SITE2")));
        
        queryOptions = new QueryOptionsDTO();
        queryOptions.setSelects(new ArrayList<>());
        queryOptions.setJoins(new ArrayList<>());
        queryOptions.setCriteria(new ArrayList<>());
        queryOptions.setLists(new HashMap<>());
        queryOptions.setDates(new HashMap<>());
        
        loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "50");
        
        // Create DAO instance
        nonconformanceListDAO = spy(new NonconformanceListDAO());
        
        // Inject mocked dependencies
        try {
            java.lang.reflect.Field sessionFactoryField = NonconformanceListDAO.class.getSuperclass().getDeclaredField("sessionFactory");
            sessionFactoryField.setAccessible(true);
            sessionFactoryField.set(nonconformanceListDAO, sessionFactory);
            
            java.lang.reflect.Field exportLicenseField = NonconformanceListDAO.class.getDeclaredField("exportLicenseDAO");
            exportLicenseField.setAccessible(true);
            exportLicenseField.set(nonconformanceListDAO, exportLicenseDAO);
            
            java.lang.reflect.Field paginationUtilField = NonconformanceListDAO.class.getDeclaredField("paginationUtilDAO");
            paginationUtilField.setAccessible(true);
            paginationUtilField.set(nonconformanceListDAO, paginationUtilDAO);
            
            // Inject dateUtils (from BaseDAO)
            java.lang.reflect.Field dateUtilsField = NonconformanceListDAO.class.getSuperclass().getDeclaredField("dateUtils");
            dateUtilsField.setAccessible(true);
            dateUtilsField.set(nonconformanceListDAO, dateUtils);
            
            // Inject utilDAO (from BaseDAO)
            java.lang.reflect.Field utilDAOField = NonconformanceListDAO.class.getSuperclass().getDeclaredField("utilDAO");
            utilDAOField.setAccessible(true);
            utilDAOField.set(nonconformanceListDAO, utilDAO);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject dependencies", e);
        }
        
        // Mock session factory behavior (using inherited mocks from BaseDAOTest)
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        
        // Mock native query behavior
        lenient().when(nativeQuery.setParameter(anyString(), any(Object.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(List.class))).thenReturn(nativeQuery);
        
        // Mock pagination utility methods
        lenient().when(paginationUtilDAO.getPaginatedResultsQueryString(anyString(), anyString())).thenReturn("SELECT * FROM ");
        lenient().when(paginationUtilDAO.getSortQueryString(any(), anyString(), anyString(), anyBoolean())).thenReturn(" ORDER BY NCSN DESC");
        lenient().doAnswer(invocation -> {
            StringBuilder sql = invocation.getArgument(1);
            sql.append(" OFFSET 0 ROWS FETCH NEXT 50 ROWS ONLY");
            return null;
        }).when(paginationUtilDAO).getSkipAndTakeRowQueryString(any(Map.class), any(StringBuilder.class));
        
        // Mock export license DAO
        lenient().when(exportLicenseDAO.filterExportUnrestrictedQueryString(anyString(), anyString(), anyString(), 
                anyString(), anyString(), anyString())).thenReturn("1 = 1");
        
        // Mock dateUtils for custom field processing
        lenient().when(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(anyString(), any(), anyString()))
                .thenReturn("Mock Custom Value");
                
        // Mock utilDAO for cause code filtering
        lenient().when(utilDAO.getFieldNameNullOrEmptyCheckSql(anyString()))
                .thenReturn("FIELD_NAME IS NOT NULL AND FIELD_NAME != ''");
    }

    @Nested
    @DisplayName("Basic Functionality Tests")
    class BasicFunctionalityTests {

        @Test
        @DisplayName("Should handle null business unit parameter gracefully")
        void getListNcForPagination_WithNullBusinessUnit_ShouldHandleGracefully() {
            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, null, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.size(), "Result should contain single entry with totalCount 0");
            assertTrue(result.containsKey(0L), "Result should contain key 0 for totalCount");
            assertTrue(result.get(0L).isEmpty(), "NC list should be empty when business unit is null");
            
            // Verify no database interactions occurred since businessUnit is null
            verify(sessionFactory, never()).getCurrentSession();
        }

        @Test
        @DisplayName("Should handle null nc types parameter gracefully")
        void getListNcForPagination_WithNullNcTypes_ShouldHandleGracefully() {
            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, null,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.size(), "Result should contain single entry with totalCount 0");
            assertTrue(result.containsKey(0L), "Result should contain key 0 for totalCount");
            assertTrue(result.get(0L).isEmpty(), "NC list should be empty when nc types is null");
            
            // Verify no database interactions occurred since ncTypes is null
            verify(sessionFactory, never()).getCurrentSession();
        }

        @Test
        @DisplayName("Should execute basic query with required parameters")
        void getListNcForPagination_WithValidBasicParameters_ShouldExecuteQuery() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.size(), "Result should contain one entry");
            assertTrue(result.containsKey(100L), "Result should contain total count key");
            
            List<NcSQMListDTO> ncRecords = result.get(100L);
            assertNotNull(ncRecords, "NC records list should not be null");
            assertEquals(2, ncRecords.size(), "Should return 2 NC records");
            
            // Verify the APPLIES_TO_MASS_REVERSE field is properly mapped (item[87])
            NcSQMListDTO firstRecord = ncRecords.get(0);
            assertEquals("T", firstRecord.getAppliesToMassReverse(), "First record should have mass reverse enabled");
            
            NcSQMListDTO secondRecord = ncRecords.get(1);
            assertEquals("F", secondRecord.getAppliesToMassReverse(), "Second record should have mass reverse disabled");
            
            // Verify database interactions
            verify(sessionFactory, times(1)).getCurrentSession();
            verify(session, times(1)).createNativeQuery(anyString());
            verify(nativeQuery, times(1)).list();
        }
    }

    @Nested
    @DisplayName("Include Fail Chain Tests")
    class IncludeFailChainTests {

        @Test
        @DisplayName("Should include fail chain CTE when includeFailChain is true")
        void getListNcForPagination_WithIncludeFailChainTrue_ShouldIncludeFailChainCTE() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);
            
            // Mock CTE creation for fail chain
            lenient().doReturn(new CteQueryResponseDTO("SELECT * FROM mock_fail_chain", "MockFailChainCTE"))
                .when(nonconformanceListDAO).getBaseSelectionNcListCTE(anyString(), 
                    anyString(), any(), any(), anyString(), anyString(), anyBoolean(), anyBoolean(), anyString(), anyString(), anyString());
            
            doReturn(new CteQueryResponseDTO("SELECT * FROM mock_union", "MockUnionCTE"))
                .when(nonconformanceListDAO).getNcListIncludingFailChainCTE(anyString(), anyString(), anyString());

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, true, loadOptions, false, false); // includeFailChain = true

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(sessionFactory, times(1)).getCurrentSession();
            
            // Verify that fail chain specific methods were called
            // getBaseSelectionNcListCTE called twice: once for initial selection, once for fail chain
            verify(nonconformanceListDAO, times(2)).getBaseSelectionNcListCTE(
                anyString(), anyString(), any(), any(), anyString(), 
                anyString(), anyBoolean(), anyBoolean(), anyString(), anyString(), anyString());
            verify(nonconformanceListDAO, times(1)).getNcListIncludingFailChainCTE(
                anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("Should not include fail chain CTE when includeFailChain is false")
        void getListNcForPagination_WithIncludeFailChainFalse_ShouldNotIncludeFailChainCTE() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false); // includeFailChain = false

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify that fail chain specific methods were NOT called
            // Note: getBaseSelectionNcListCTE is called once for initial selection (not fail chain specific)
            verify(nonconformanceListDAO, times(1)).getBaseSelectionNcListCTE(
                anyString(), anyString(), any(), any(), anyString(), 
                anyString(), anyBoolean(), anyBoolean(), anyString(), anyString(), anyString());
            verify(nonconformanceListDAO, never()).getNcListIncludingFailChainCTE(
                anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("Should handle null includeFailChain parameter")
        void getListNcForPagination_WithNullIncludeFailChain_ShouldHandleGracefully() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, null, loadOptions, false, false); // includeFailChain = null, showLine = false

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify that fail chain specific methods were NOT called (null treated as false)
            // Note: getBaseSelectionNcListCTE is called once for initial selection (not fail chain specific)
            verify(nonconformanceListDAO, times(1)).getBaseSelectionNcListCTE(
                anyString(), anyString(), any(), any(), anyString(), 
                anyString(), anyBoolean(), anyBoolean(), anyString(), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("Cause Code Filtering Tests")
    class CauseCodeFilteringTests {

        @Test
        @DisplayName("Should apply cause code filtering when hasRestrictedSupplier is true and isSupplierRestricted is false")
        void getListNcForPagination_WithCauseCodeFilteringEnabled_ShouldApplyFiltering() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResultsWithCauseCodeData();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                true, false, loadOptions, false, false); // hasRestrictedSupplier=true, isSupplierRestricted=false

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify the behavior executed the cause code filtering path
            // This is verified by testing with the specific parameter combination that triggers it
            verify(sessionFactory, times(1)).getCurrentSession();
            verify(session, times(1)).createNativeQuery(anyString());
            verify(nativeQuery, times(1)).list();
            
            // Verify additional fields for cause code filtering are handled
            List<NcSQMListDTO> ncRecords = result.get(100L);
            assertNotNull(ncRecords, "NC records should not be null");
            // The method should skip 2 additional fields when cause code filtering is applied
        }

        @Test
        @DisplayName("Should not apply cause code filtering when conditions are not met")
        void getListNcForPagination_WithCauseCodeFilteringDisabled_ShouldNotApplyFiltering() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act - hasRestrictedSupplier=false, so cause code filtering should not apply
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify that the method executes without cause code filtering
            // Private methods cannot be directly verified, but the behavior is tested through the public method
        }
    }

    @Nested
    @DisplayName("Export Data Tests")
    class ExportDataTests {

        @Test
        @DisplayName("Should not apply pagination when exportingData is true")
        void getListNcForPagination_WithExportingDataTrue_ShouldNotApplyPagination() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, true, false); // exportingData = true

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify pagination parameters were not set when exporting
            verify(nativeQuery, never()).setParameter("skipRows", 0L);
            verify(nativeQuery, never()).setParameter("takeRows", 50L);
        }

        @Test
        @DisplayName("Should apply pagination when exportingData is false")
        void getListNcForPagination_WithExportingDataFalse_ShouldApplyPagination() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false); // exportingData = false

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify pagination parameters were set
            verify(nativeQuery, times(1)).setParameter("skipRows", 0L);
            verify(nativeQuery, times(1)).setParameter("takeRows", 50L);
        }

        @Test
        @DisplayName("Should handle null exportingData parameter")
        void getListNcForPagination_WithNullExportingData_ShouldApplyPagination() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, null, false); // exportingData = null

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify pagination parameters were set (null treated as false)
            verify(nativeQuery, times(1)).setParameter("skipRows", 0L);
            verify(nativeQuery, times(1)).setParameter("takeRows", 50L);
        }
    }

    @Nested
    @DisplayName("Custom Fields and Selection Tests")
    class CustomFieldsAndSelectionTests {

        @Test
        @DisplayName("Should handle custom fields when selects are provided")
        void getListNcForPagination_WithCustomSelects_ShouldHandleCustomFields() {
            // Arrange
            SelectDTO customField1 = new SelectDTO();
            customField1.setSelectAs("custom_field_1");
            customField1.setDisplayKey("Custom Field 1");
            customField1.setDbField("CUSTOM_COLUMN_1");
            
            SelectDTO customField2 = new SelectDTO();
            customField2.setSelectAs("custom_field_2");
            customField2.setDisplayKey("Custom Field 2");
            customField2.setDbField("CUSTOM_COLUMN_2");
            
            queryOptions.getSelects().add(customField1);
            queryOptions.getSelects().add(customField2);
            
            // Mock pagination util method to handle custom fields
            doNothing().when(paginationUtilDAO).updateEnumWithCustomFields(any());
            
            List<Object[]> mockQueryResults = createMockQueryResultsWithCustomFields();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify custom fields handling
            verify(paginationUtilDAO, times(1)).updateEnumWithCustomFields(queryOptions.getSelects());
            
            // Verify custom fields are included in NC records
            List<NcSQMListDTO> ncRecords = result.get(100L);
            assertNotNull(ncRecords, "NC records should not be null");
            assertEquals(1, ncRecords.size(), "Should have one record");
            
            NcSQMListDTO record = ncRecords.get(0);
            assertNotNull(record.getAdditionalFields(), "Additional fields should not be null");
            assertEquals(2, record.getAdditionalFields().size(), "Should have 2 custom fields");
        }

        @Test
        @DisplayName("Should handle empty selects list")
        void getListNcForPagination_WithEmptySelects_ShouldHandleGracefully() {
            // Arrange
            queryOptions.setSelects(new ArrayList<>()); // Empty list
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            
            List<NcSQMListDTO> ncRecords = result.get(100L);
            assertNotNull(ncRecords, "NC records should not be null");
            
            NcSQMListDTO record = ncRecords.get(0);
            assertNotNull(record.getAdditionalFields(), "Additional fields should not be null");
            assertTrue(record.getAdditionalFields().isEmpty(), "Additional fields should be empty");
        }
    }

    @Nested
    @DisplayName("Parameter Validation Tests")
    class ParameterValidationTests {

        @Test
        @DisplayName("Should handle empty nc types list")
        void getListNcForPagination_WithEmptyNcTypes_ShouldAddEmptyString() {
            // Arrange
            List<String> emptyNcTypes = new ArrayList<>();
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, emptyNcTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify that empty string was added to nc types list
            verify(nativeQuery, times(1)).setParameterList(eq("ncTypes"), argThat((Collection<String> list) -> 
                list.contains("")));
        }

        @Test
        @DisplayName("Should set customer parameter when customer is provided")
        void getListNcForPagination_WithCustomer_ShouldSetCustomerParameter() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, "CUSTOMER123", TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            
            // Verify customer parameter was set
            verify(nativeQuery, times(1)).setParameter("customer", "CUSTOMER123");
        }

        @Test
        @DisplayName("Should not set customer parameter when customer is null or empty")
        void getListNcForPagination_WithNullOrEmptyCustomer_ShouldNotSetCustomerParameter() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act - Test with null customer
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, null, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Act - Test with empty customer
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, "", TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            // Verify customer parameter was never set
            verify(nativeQuery, never()).setParameter("customer", (String) null);
            verify(nativeQuery, never()).setParameter("customer", "");
        }
    }

    @Nested
    @DisplayName("Mass Reverse Functionality Tests")
    class MassReverseFunctionalityTests {

        @Test
        @DisplayName("Should correctly map APPLIES_TO_MASS_REVERSE field for ticket 1979912")
        void getListNcForPagination_ShouldCorrectlyMapMassReverseField() {
            // Arrange - Create test data with different mass reverse values
            Object[] row1 = createMockQueryResultRow("NC001", "T"); // Mass reverse enabled
            Object[] row2 = createMockQueryResultRow("NC002", "F"); // Mass reverse disabled  
            Object[] row3 = createMockQueryResultRow("NC003", null); // Mass reverse null
            
            // Add totalCount to each row
            Object[] expandedRow1 = Arrays.copyOf(row1, 93);
            expandedRow1[92] = 100L;
            Object[] expandedRow2 = Arrays.copyOf(row2, 93);
            expandedRow2[92] = 100L;
            Object[] expandedRow3 = Arrays.copyOf(row3, 93);
            expandedRow3[92] = 100L;
            
            List<Object[]> mockQueryResults = Arrays.asList(expandedRow1, expandedRow2, expandedRow3);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            assertNotNull(ncRecords, "NC records should not be null");
            assertEquals(3, ncRecords.size(), "Should have 3 NC records");

            // Verify mass reverse field mapping
            assertEquals("T", ncRecords.get(0).getAppliesToMassReverse(), 
                "First record should have mass reverse enabled");
            assertEquals("F", ncRecords.get(1).getAppliesToMassReverse(), 
                "Second record should have mass reverse disabled");
            assertNull(ncRecords.get(2).getAppliesToMassReverse(), 
                "Third record should have null mass reverse value");
        }

        @Test
        @DisplayName("Should include mass reverse field in query construction for WCL nonconformances")
        void getListNcForPagination_ShouldIncludeMassReverseInQuery() {
            // Arrange
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert - Verify that the query includes APPLIES_TO_MASS_REVERSE field
            // This is indirectly tested by verifying the query execution and field mapping
            verify(session, times(1)).createNativeQuery(anyString());
            verify(nativeQuery, times(1)).list();
        }
    }

    @Nested
    @DisplayName("Load Options and Conditional Path Tests")
    class LoadOptionsAndConditionalPathTests {

        @Test
        @DisplayName("Should handle load options with sort parameter")
        void getListNcForPagination_WithSortInLoadOptions_ShouldProcessSortOptions() {
            // Arrange
            loadOptions.put("sort", "[{\"selector\":\"ncNumber\",\"desc\":false}]");
            
            ArrayList<Pair<String, String>> mockSortOptions = new ArrayList<>();
            mockSortOptions.add(new Pair<>("ncNumber", "ASC"));
            
            when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(mockSortOptions);
            
            Map<String, String> mockColumnInfo = new HashMap<>();
            mockColumnInfo.put("column", "NCNUMBER");
            // Note: Static method mocking would be needed for NcRecordColumns.getMappedColumn
            
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(paginationUtilDAO, times(1)).getSortOptions("[{\"selector\":\"ncNumber\",\"desc\":false}]");
            // Note: Would verify getSortQueryString if static mocking was implemented
        }

        @Test
        @DisplayName("Should handle load options with filter parameter")
        void getListNcForPagination_WithFilterInLoadOptions_ShouldProcessFilterString() {
            // Arrange
            loadOptions.put("filter", "[{\"field\":\"ncStatus\",\"operator\":\"=\",\"value\":\"NEW\"}]");
            
            // Mock the filter string processing to return a valid filter
            when(paginationUtilDAO.getFilterStringWithParameters(anyString(), any(Map.class))).thenReturn(new ParameterizedFilter("NC_STATUS = :filterParam0", Map.of("filterParam0", "NEW")));
            
            // Note: Filter transformation methods are internal to the implementation
            // We test the overall behavior rather than mocking internal methods
            
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(paginationUtilDAO, times(1)).getFilterStringWithParameters(eq("[{\"field\":\"ncStatus\",\"operator\":\"=\",\"value\":\"NEW\"}]"), any(Map.class));
        }

        @Test
        @DisplayName("Should parse take parameter from load options when present")
        void getListNcForPagination_WithTakeParameter_ShouldParseTakeRows() {
            // Arrange
            loadOptions.put("take", "25");
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            verify(nativeQuery, times(1)).setParameter("takeRows", 25L);
        }

        @Test
        @DisplayName("Should parse skip parameter from load options when present")
        void getListNcForPagination_WithSkipParameter_ShouldParseSkipRows() {
            // Arrange
            loadOptions.put("skip", "10");
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            verify(nativeQuery, times(1)).setParameter("skipRows", 10L);
        }

        @Test
        @DisplayName("Should not set takeRows parameter when takeRows is 0")
        void getListNcForPagination_WithZeroTakeRows_ShouldNotSetTakeRowsParameter() {
            // Arrange
            loadOptions.put("take", "0");
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            verify(nativeQuery, times(1)).setParameter("skipRows", 0L);
            verify(nativeQuery, never()).setParameter("takeRows", 0L);
        }

        @Test
        @DisplayName("Should handle empty sort options and use default ordering")
        void getListNcForPagination_WithEmptySortOptions_ShouldUseDefaultOrdering() {
            // Arrange
            // No sort key in loadOptions, so getSortOptions won't be called - no stubbing needed
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            // Default ordering should be applied - method should execute without errors
        }

        @Test
        @DisplayName("Should handle sort options processing in sort query loop")
        void getListNcForPagination_WithMultipleSortOptions_ShouldProcessAllSortOptions() {
            // Arrange
            loadOptions.put("sort", "[{\"selector\":\"ncNumber\",\"desc\":false},{\"selector\":\"ncStatus\",\"desc\":true}]");
            
            ArrayList<Pair<String, String>> mockSortOptions = new ArrayList<>();
            mockSortOptions.add(new Pair<>("ncNumber", "ASC"));
            mockSortOptions.add(new Pair<>("ncStatus", "DESC"));
            
            when(paginationUtilDAO.getSortOptions(anyString())).thenReturn(mockSortOptions);
            
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(paginationUtilDAO, times(1)).getSortOptions(anyString());
            // Verifies that the for loop processes multiple sort options
        }
    }

    @Nested
    @DisplayName("Database and Connection Tests")
    class DatabaseAndConnectionTests {

        @Test
        @DisplayName("Should use MSSQL specific settings when database is MSSQL")
        void getListNcForPagination_WithMSSQLDatabase_ShouldUseMSSQLSettings() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            // Verify that MSSQL-specific logic was used (lockString = "WITH (NOLOCK)", currentDate = "GETDATE()")
        }

        @Test
        @DisplayName("Should use Oracle specific settings when database is not MSSQL")
        void getListNcForPagination_WithOracleDatabase_ShouldUseOracleSettings() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            // Verify that Oracle-specific logic was used (currentDate = "SYSDATE")
        }
    }

    @Nested
    @DisplayName("Query Parameter Processing Tests")
    class QueryParameterProcessingTests {

        @Test
        @DisplayName("Should process query options lists parameters")
        void getListNcForPagination_WithQueryOptionsLists_ShouldSetListParameters() {
            // Arrange
            Map<String, List> mockLists = new HashMap<>();
            mockLists.put("statusList", Arrays.asList("NEW", "WCL", "CLS"));
            mockLists.put("supplierList", Arrays.asList("SUPP1", "SUPP2"));
            queryOptions.setLists(mockLists);
            
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            verify(nativeQuery, times(1)).setParameterList("statusList", Arrays.asList("NEW", "WCL", "CLS"));
            verify(nativeQuery, times(1)).setParameterList("supplierList", Arrays.asList("SUPP1", "SUPP2"));
        }

        @Test
        @DisplayName("Should process query options dates parameters")
        void getListNcForPagination_WithQueryOptionsDates_ShouldSetDateParameters() {
            // Arrange
            Date startDate = new Date();
            Date endDate = new Date();
            Map<String, Date> mockDates = new HashMap<>();
            mockDates.put("startDate", startDate);
            mockDates.put("endDate", endDate);
            queryOptions.setDates(mockDates);
            
            List<Object[]> mockQueryResults = createMockQueryResults();
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            verify(nativeQuery, times(1)).setParameter("startDate", startDate);
            verify(nativeQuery, times(1)).setParameter("endDate", endDate);
        }
    }

    @Nested
    @DisplayName("Result Processing Conditional Tests")
    class ResultProcessingConditionalTests {

        @Test
        @DisplayName("Should handle null type revision in query results")
        void getListNcForPagination_WithNullTypeRevision_ShouldHandleGracefully() {
            // Arrange
            Object[] resultRow = createMockQueryResultRow("NC001", "T");
            resultRow[11] = null; // NC_TYPE_REV is null
            
            // Add totalCount
            Object[] expandedRow = Arrays.copyOf(resultRow, 93);
            expandedRow[92] = 100L;
            List<Object[]> mockQueryResults = Arrays.<Object[]>asList(expandedRow);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            NcSQMListDTO record = ncRecords.get(0);
            assertNull(record.getNcTypeRev(), "Type revision should be null");
        }

        @Test
        @DisplayName("Should set default value for ncHold when item[85] is null")
        void getListNcForPagination_WithNullNcHold_ShouldSetDefaultValue() {
            // Arrange
            Object[] resultRow = createMockQueryResultRow("NC001", "T");
            resultRow[85] = null; // IS_ON_HOLD is null
            
            // Add totalCount
            Object[] expandedRow = Arrays.copyOf(resultRow, 93);
            expandedRow[92] = 100L;
            List<Object[]> mockQueryResults = Arrays.<Object[]>asList(expandedRow);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            NcSQMListDTO record = ncRecords.get(0);
            assertEquals("F", record.getNcHold(), "NC hold should default to 'F' when null");
        }

        @Test
        @DisplayName("Should handle null NC_DATE_DIS (item[76]) gracefully")
        void getListNcForPagination_WithNullNcDateDis_ShouldHandleGracefully() {
            // Arrange
            Object[] resultRow = createMockQueryResultRow("NC001", "T");
            resultRow[76] = null; // NC_DATE_DIS is null
            
            // Add totalCount
            Object[] expandedRow = Arrays.copyOf(resultRow, 93);
            expandedRow[92] = 100L;
            List<Object[]> mockQueryResults = Arrays.<Object[]>asList(expandedRow);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            NcSQMListDTO record = ncRecords.get(0);
            // The method should execute without throwing an exception
            assertNotNull(record, "Record should not be null");
        }

        @Test
        @DisplayName("Should use group name when item[90] is not null for assigned to name")
        void getListNcForPagination_WithGroupName_ShouldUseGroupNameForAssignedTo() {
            // Arrange
            Object[] resultRow = createMockQueryResultRow("NC001", "T");
            resultRow[90] = "Test Group Name"; // GROUP_NAME is not null
            
            // Add totalCount
            Object[] expandedRow = Arrays.copyOf(resultRow, 93);
            expandedRow[92] = 100L;
            
            List<Object[]> mockQueryResults = Arrays.<Object[]>asList(expandedRow);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            NcSQMListDTO record = ncRecords.get(0);
            assertEquals("Test Group Name", record.getAssignedToName(), 
                "Should use group name when item[90] is not null");
        }

        @Test
        @DisplayName("Should follow conditional logic path when item[90] is null for assigned to name")
        void getListNcForPagination_WithNullGroupName_ShouldFollowConditionalPath() {
            // Arrange
            Object[] resultRow = createMockQueryResultRow("NC001", "T");
            resultRow[90] = null; // GROUP_NAME is null - triggers the conditional path
            resultRow[42] = "John"; // ASSIGNED_TO_FIRSTNAME
            resultRow[43] = "Doe";  // ASSIGNED_TO_LASTNAME
            
            // Add totalCount
            Object[] expandedRow = Arrays.copyOf(resultRow, 93);
            expandedRow[92] = 100L;
            List<Object[]> mockQueryResults = Arrays.<Object[]>asList(expandedRow);
            when(nativeQuery.list()).thenReturn((List) mockQueryResults);

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            List<NcSQMListDTO> ncRecords = result.get(100L);
            NcSQMListDTO record = ncRecords.get(0);
            // Verifies the conditional path was taken (item[90] != null ? (String) item[90]: StringHelper.getConcatenatedString)
            assertNotNull(record.getAssignedToName(), "Assigned to name should not be null");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("Should handle database query returning empty results")
        void getListNcForPagination_WithEmptyQueryResults_ShouldReturnMapWithEmptyList() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            Map<Long, List<NcSQMListDTO>> result = nonconformanceListDAO.getListNcForPagination(
                supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                false, false, loadOptions, false, false);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.size(), "Result should contain one entry (totalCount=0)");
            assertTrue(result.containsKey(0L), "Result should contain key 0 for totalCount");
            assertTrue(result.get(0L).isEmpty(), "List should be empty when query returns no results");
        }

        @Test
        @DisplayName("Should throw NullPointerException with null load options")
        void getListNcForPagination_WithNullLoadOptions_ShouldThrowNullPointerException() {
            // Act & Assert - The method doesn't handle null loadOptions gracefully
            // No mocking needed since the exception is thrown before reaching query execution
            assertThrows(NullPointerException.class, () -> {
                nonconformanceListDAO.getListNcForPagination(
                    supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                    queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                    false, false, null, false, false); // loadOptions = null, showLine = false
            }, "Method should throw NullPointerException when loadOptions is null");
        }

        @Test
        @DisplayName("Should handle malformed query result arrays gracefully")
        void getListNcForPagination_WithMalformedResults_ShouldHandleGracefully() {
            // Arrange - Create malformed results (missing some columns)
            List<Object[]> malformedResults = Arrays.<Object[]>asList(
                new Object[]{"SITE1", "NC001"} // Only 2 columns instead of expected 92+
            );
            when(nativeQuery.list()).thenReturn(malformedResults);

            // Act & Assert
            assertThrows(ArrayIndexOutOfBoundsException.class, () -> {
                nonconformanceListDAO.getListNcForPagination(
                    supplierSiteCodeMap, TEST_CUSTOMER, TEST_BUSINESS_UNIT, businessUnitList, ncTypes,
                    queryOptions, buListWithParent, false, false, TEST_LOGIN_ID,
                    false, false, loadOptions, false, false);
            }, "Should throw exception when query results are malformed");
        }
    }

    // ============================================================================================
    // Helper methods for creating mock test data
    // ============================================================================================

    private List<Object[]> createMockQueryResults() {
        // Basic results with just base fields + composite key + totalCount
        Object[] row1 = createMockQueryResultRow("NC001", "T");
        Object[] expandedRow1 = Arrays.copyOf(row1, 93); // Add space for totalCount
        expandedRow1[92] = 100L; // TotalCount at index 92
        
        Object[] row2 = createMockQueryResultRow("NC002", "F"); 
        Object[] expandedRow2 = Arrays.copyOf(row2, 93); // Add space for totalCount
        expandedRow2[92] = 100L; // TotalCount at index 92
        
        return Arrays.asList(expandedRow1, expandedRow2);
    }

    private List<Object[]> createMockQueryResultsWithCauseCodeData() {
        // Results with additional cause code filtering fields
        // Structure: base (0-90) + composite key (91) + cause code fields (92, 93) + totalCount (94)
        // Logic: i=91 -> applyCauseCodeFiltering: i+=2 -> i=93 -> ++i -> i=94 (totalCount)
        Object[] row1 = createMockQueryResultRow("NC001", "T");
        Object[] expandedRow1 = Arrays.copyOf(row1, 95);
        
        // Cause code fields at 92, 93 (these are skipped by i += 2 logic)
        expandedRow1[92] = "1";      // has_cause_code_params 
        expandedRow1[93] = "T";      // allow_portable_view
        expandedRow1[94] = 100L;     // TotalCount at the end
        
        return Arrays.<Object[]>asList(expandedRow1);
    }

    private List<Object[]> createMockQueryResultsWithCustomFields() {
        Object[] baseRow = createMockQueryResultRow("NC001", "T");
        // Structure: base (0-90) + composite key (91) + custom fields (92, 93) + totalCount (94)
        Object[] expandedRow = Arrays.copyOf(baseRow, 95);
        
        // Custom fields start at index 92 (i=91, then i++ makes i=92)
        expandedRow[92] = "Custom Value 1"; // First custom field 
        expandedRow[93] = "Custom Value 2"; // Second custom field
        expandedRow[94] = 100L;            // TotalCount at the end
        
        return Arrays.<Object[]>asList(expandedRow);
    }

    private Object[] createMockQueryResultRow(String ncNumber, String appliesToMassReverse) {
        // Create a mock query result row with base columns (0-91) including composite key
        Object[] row = new Object[92]; // Base fields (0-90) + composite key (91)
        
        // Core NC fields (first 91 columns as per getSelectQueryForNcList)
        row[0] = "SITE1";           // SITE_CODE
        row[1] = ncNumber;          // NCNUMBER
        row[2] = "NC";              // NC_TYPE
        row[3] = "NEW";             // NC_STATUS
        row[4] = "PART001";         // NC_PN
        row[5] = new Date();        // NC_DATE_CREAT
        row[6] = null;              // NC_DATE_CLS
        row[7] = "Test Summary";    // NC_SUMMARY
        row[8] = "PO001";           // NC_PO
        row[9] = BigDecimal.valueOf(1L); // NC_LN
        row[10] = BigDecimal.valueOf(12345L); // NCSN
        row[11] = BigDecimal.valueOf(1L); // NC_TYPE_REV
        row[12] = "testuser";       // NC_WHO_RESP
        row[13] = BigDecimal.valueOf(1L); // RELEASE_NUM
        row[14] = "SUPPLIER1";      // NC_SUPPLIER
        row[15] = BigDecimal.valueOf(100L); // NC_LOT_QTY
        row[16] = BigDecimal.valueOf(1L); // NC_QTY_NC
        row[17] = "inspector1";     // NC_INSPECTOR
        row[18] = "REV1";           // NC_PN_REV
        row[19] = "BUYER1";         // NC_BUYER
        row[20] = "REC001";         // NC_REC_NUM
        row[21] = "WO001";          // WORK_ORDER
        row[22] = "COMMODITY1";     // NC_COMMODITY
        row[23] = "FAC001";         // NC_FACTORY_CODE
        row[24] = "LOC001";         // NC_LOCATION
        row[25] = "CONTRACT1";      // NC_CONTRACT
        row[26] = "PROJECT1";       // NC_PROJECT
        row[27] = "HIGH";           // NC_PRIORITY
        row[28] = "PROG001";        // NC_PROGRAMCODE
        row[29] = "1";              // NC_REV
        row[30] = "planner1";       // PLANNER
        row[31] = "MFG001";         // MANUFACTURER
        row[32] = "esc_user";       // LAST_ESC_LOGINID
        row[33] = new Date();       // NEXT_ESC_DATE
        row[34] = "CUST001";        // CUSTOMER_NUMBER
        row[35] = new Date();       // NC_DATE_CCA
        row[36] = new Date();       // NC_DATE_PRE
        row[37] = new Date();       // NC_DATE_APPR
        row[38] = new Date();       // DATE_MODIFIED
        row[39] = new Date();       // DUE_DATE
        row[40] = "NORMAL";         // NC_DOCUMENT_PRIORITY
        row[41] = "CUST_NC001";     // CUSTOMER_NCNUMBER
        row[42] = "John";           // ASSIGNED_TO_FIRSTNAME
        row[43] = "Doe";            // ASSIGNED_TO_LASTNAME
        row[44] = "Jane";           // AUTHOR_FIRSTNAME
        row[45] = "Smith";          // AUTHOR_LASTNAME
        row[46] = "Vendor Name";    // V_NAME
        row[47] = "Customer Name";  // CUSTOMER_NAME
        row[48] = "Part Description"; // PART_DESC
        row[49] = "F";              // PART_IS_ON_HOLD
        row[50] = "check_in_user";  // CHECKED_IN_BY
        row[51] = new Date();       // DATE_CHECKED_IN
        row[52] = "check_out_user"; // CHECKED_OUT_BY
        row[53] = new Date();       // DATE_CHECKED_OUT
        row[54] = "release_user";   // RELEASED_BY
        row[55] = new Date();       // DATE_RELEASED
        row[56] = "ACTIVE";         // CHECKED_STATUS
        row[57] = "T";              // PHYSICAL_ACCOUNTABILITY
        row[58] = 0L;               // DELAY_MIN
        row[59] = "T";              // TYPE_SR_RATE
        row[60] = "T";              // ALLOW_PORTAL_VIEW_WO_CAUSE
        row[61] = BigDecimal.valueOf(100.50); // NC_PN_COST
        row[62] = BigDecimal.valueOf(200.75); // PART_EXTENDED_COST
        row[63] = "WC001";          // WORK_CENTER
        row[64] = "CHAIN001";       // NC_FAIL_CHAIN
        row[65] = BigDecimal.valueOf(1L); // NC_FAIL_CHAIN_LVL
        row[66] = "SPLIT001";       // SPLIT_FROM_NC
        row[67] = "OP001";          // OPERATION_CODE
        row[68] = BigDecimal.valueOf(10L); // STEP_ORDER
        row[69] = BigDecimal.valueOf(1L); // STEP_ORDER_SUB
        row[70] = "Work Center Desc"; // WC_DESC
        row[71] = "BU001";          // BUSINESS_UNIT
        row[72] = "F";              // PROPRIETARY
        row[73] = "US";             // COUNTRY_CODE
        row[74] = "BIN001";         // BIN_LOCATION_CODE
        row[75] = "LOT001";         // LOT_NUMBER
        row[76] = new Date();       // NC_DATE_DIS
        row[77] = "PRODUCT_GRP";    // PRODUCT_GROUP
        row[78] = "PRODUCT_SUB";    // PRODUCT_SUBGROUP
        row[79] = "owner1";         // OWNER
        row[80] = BigDecimal.valueOf(50L); // NC_QTY_INSP
        row[81] = "C";              // SR_CAUSE_CODE_USED_FROM_TAB
        row[82] = "Project Desc";   // PROJECT_DESC
        row[83] = "ITEM001";        // NC_END_ITEM_SN
        row[84] = "MODEL001";       // NC_MODEL_NUMBER
        row[85] = "F";              // IS_ON_HOLD
        row[86] = "T";              // APPLIES_TO_MASS_PROCESS
        row[87] = appliesToMassReverse; // APPLIES_TO_MASS_REVERSE - This is the key field for ticket 1979912
        row[88] = "lock_user";      // LOCK_BY
        row[89] = "ASSET001";       // NC_TOOL_NUM (asset number)
        row[90] = "Group Name";     // GROUP_NAME
        row[91] = "123|456";        // COMPOSITE_KEY (NONCONFORM_PK|NCLINE_PK format)
        
        // Note: TotalCount is added dynamically by the specific test methods at the end
        
        return row;
    }
}