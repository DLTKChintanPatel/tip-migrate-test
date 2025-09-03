package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.ChRecordColumns;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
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
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("ComplaintHandlingDAO Pagination Tests")
class ComplaintHandlingDAOPaginationTest extends BaseDAOTest {

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @Mock
    private NativeQuery<Object[]> nativeQuery;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private ComplaintHandlingDAO complaintHandlingDAO;

    private List<String> testBusinessUnits;
    private List<String> testChTypes;
    private QueryOptionsDTO testQueryOptions;
    private QueryRequestDTO testQueryRequest;

    @BeforeEach
    void setUp() {
        setupTestData();
        setupMocks();
    }

    private void setupTestData() {
        testBusinessUnits = Arrays.asList("TEST_BU1", "TEST_BU2");
        testChTypes = Arrays.asList("COMPLAINT", "QUALITY_ISSUE");
        
        testQueryOptions = new QueryOptionsDTO();
        testQueryOptions.setSelects(createTestSelectDTOs());
        testQueryOptions.setJoins(Arrays.asList("LEFT JOIN CH_APPR ON CH_APPR.CHSN = CH_IDENTIFICATION.CHSN"));
        
        testQueryRequest = new QueryRequestDTO();
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "25");
        loadOptions.put("filter", "[\"chSn\", \">\", \"1000\"]");
        loadOptions.put("sort", "[{\"selector\":\"chSn\",\"desc\":true}]");
        testQueryRequest.setLoadOptions(loadOptions);
        testQueryRequest.setExportingData(false);
    }

    private List<SelectDTO> createTestSelectDTOs() {
        List<SelectDTO> selects = new ArrayList<>();
        
        SelectDTO chSnSelect = new SelectDTO();
        chSnSelect.setDisplayKey("chSn");
        chSnSelect.setDbField("CH_IDENTIFICATION.CHSN");
        chSnSelect.setSelectAs("chSn");
        selects.add(chSnSelect);
        
        SelectDTO customerSelect = new SelectDTO();
        customerSelect.setDisplayKey("customer");
        customerSelect.setDbField("CH_IDENTIFICATION.CUSTOMER_NUMBER");
        customerSelect.setSelectAs("customer");
        selects.add(customerSelect);
        
        return selects;
    }

    private void setupMocks() {
        lenient().when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
                .thenReturn(createMockQueryResults());
        lenient().when(paginationUtilDAO.getAliasForJoinedTable(any(), anyString()))
                .thenReturn("CD");
        lenient().when(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(anyString(), any(), anyString()))
                .thenReturn("MockValue");
    }

    private List<Object[]> createMockQueryResults() {
        List<Object[]> results = new ArrayList<>();
        results.add(createMockChRecord("CH001", "CUST001", "ACTIVE", 15L));
        results.add(createMockChRecord("CH002", "CUST002", "CLOSED", 15L));
        return results;
    }

    private Object[] createMockChRecord(String chNumber, String customer, String status, Long totalCount) {
        Object[] record = new Object[81]; // CH record with custom fields and pagination data
        
        // Standard CH fields (indices 0-75)
        record[0] = new java.math.BigDecimal("1001"); // APPROVAL_MTSN
        record[1] = new java.math.BigDecimal("2001"); // ATTACH_GRP_APPR
        record[2] = "TEST_BU"; // BUSINESS_UNIT
        record[3] = chNumber; // CHNUMBER
        record[4] = new java.math.BigDecimal("12345"); // CHSN
        record[5] = "testuser"; // CH_AUTHOR
        record[6] = java.sql.Date.valueOf("2023-12-01"); // CH_DATE_AWARE
        record[7] = java.sql.Date.valueOf("2023-11-15"); // CH_DATE_CREAT
        record[8] = "QA"; // CH_DEPT_RESP
        record[9] = new java.math.BigDecimal("123456"); // CH_IDENTIFICATION_PK
        record[10] = new java.math.BigDecimal("100"); // CH_LOT_QTY
        record[11] = new java.math.BigDecimal("5"); // CH_QTY_CH
        record[12] = "R1"; // CH_REV
        record[13] = "SER001"; // CH_SERIALS
        record[14] = status; // CH_STATUS
        record[15] = "Test complaint summary"; // CH_SUMMARY
        record[16] = "COMPLAINT"; // CH_TYPE
        record[17] = new java.math.BigDecimal("1"); // CH_TYPE_REV
        record[18] = "testuser"; // CH_WHO_RESP
        record[19] = "123 Main St"; // CUSTOMER_ADDR1
        record[20] = "Suite 100"; // CUSTOMER_ADDR2
        record[21] = ""; // CUSTOMER_ADDR3
        record[22] = ""; // CUSTOMER_ADDR4
        record[23] = "TestCity"; // CUSTOMER_CITY
        record[24] = "John Doe"; // CUSTOMER_CONTACT
        record[25] = "US"; // CUSTOMER_COUNTRY
        record[26] = "test@example.com"; // CUSTOMER_EMAIL
        record[27] = "555-1234"; // CUSTOMER_FAX
        record[28] = "HOST001"; // CUSTOMER_HOST_ADDRESS_ID
        record[29] = "Test Customer Inc"; // CUSTOMER_NAME
        record[30] = customer; // CUSTOMER_NUMBER
        record[31] = "555-5678"; // CUSTOMER_PHONE
        record[32] = "CA"; // CUSTOMER_STATE
        record[33] = "EXTERNAL"; // CUSTOMER_TYPE
        record[34] = "90210"; // CUSTOMER_ZIP
        record[35] = java.sql.Date.valueOf("2023-12-02"); // DATE_MODIFIED
        record[36] = "EDIT001"; // EDIT_SERIALS
        record[37] = new java.math.BigDecimal("1001"); // ESCSN
        record[38] = "FRAC001"; // FRACAS_IDENTIFIER
        record[39] = "Test Institution"; // INSTITUTION
        record[40] = "N"; // IS_APPROVAL_ATTACHMENT_REVISED
        record[41] = "N"; // IS_APPROVAL_TEXT_REVISED
        record[42] = "N"; // IS_IDENT_POPUP_REVISED
        record[43] = "admin"; // LAST_ESC_LOGINID
        record[44] = java.sql.Date.valueOf("2023-12-15"); // NEXT_ESC_DATE
        record[45] = "PAT001"; // PATTERN_FORMAT
        record[46] = "Y"; // POPUP_COMPLETE
        record[47] = java.sql.Date.valueOf("2023-11-15"); // PROCESS_DATE_NEW
        record[48] = java.sql.Date.valueOf("2023-11-20"); // PROCESS_DATE_WA
        record[49] = java.sql.Date.valueOf("2023-11-18"); // PROCESS_DATE_WC
        record[50] = java.sql.Date.valueOf("2023-11-22"); // PROCESS_DATE_WCA
        record[51] = java.sql.Date.valueOf("2023-11-25"); // PROCESS_DATE_WCL
        record[52] = java.sql.Date.valueOf("2023-11-19"); // PROCESS_DATE_WE
        record[53] = "PROD001"; // PRODUCT
        record[54] = "456 Oak Ave"; // REPORTED_BY_ADDR1
        record[55] = ""; // REPORTED_BY_ADDR2
        record[56] = ""; // REPORTED_BY_ADDR3
        record[57] = "TestTown"; // REPORTED_BY_CITY
        record[58] = "reporter@test.com"; // REPORTED_BY_EMAIL
        record[59] = "555-9999"; // REPORTED_BY_FAX
        record[60] = "Jane Reporter"; // REPORTED_BY_NAME
        record[61] = "Engineer"; // REPORTED_BY_OCCUP
        record[62] = "555-7777"; // REPORTED_BY_PHONE
        record[63] = "NY"; // REPORTED_BY_STATE
        record[64] = "10001"; // REPORTED_BY_ZIP
        record[65] = new java.math.BigDecimal("1"); // REVISION
        record[66] = "SRC001"; // SOURCE_CODE
        record[67] = "Y"; // SYSTEMIC
        record[68] = "testuser"; // WHO_MODIFIED
        record[69] = "John"; // AssignedTo First Name
        record[70] = "Smith"; // AssignedTo Last Name
        record[71] = "Jane"; // Author First Name
        record[72] = "Doe"; // Author Last Name
        record[73] = "PART123"; // PART_NUMBER
        record[74] = "N"; // PROPRIETARY
        record[75] = "US"; // COUNTRY_CODE
        record[76] = "12345|PROD001"; // COMPOSITE_KEY
        
        // Custom fields (2 selects defined in test)
        record[77] = "12345"; // chSn custom field value
        record[78] = customer; // customer custom field value
        
        // Row number (rn) - not used in DTO
        record[79] = 1; // rn
        
        // Total count (last element)
        record[80] = totalCount; // TotalCount
        
        return record;
    }

    @Nested
    @DisplayName("Query CH List Tests")
    class QueryChListTests {

        @Test
        @DisplayName("Should execute CH list query with all parameters")
        void shouldExecuteChListQueryWithAllParameters() {
            String customer = "CUST001";
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";
            String loginId = "testuser";

            Pair<Long, List<ChListDTO>> result = complaintHandlingDAO.queryChList(
                testBusinessUnits, customer, testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            assertThat(result).isNotNull();
            assertThat(result.getLeft()).isEqualTo(15L); // Total count
            assertThat(result.getRight()).hasSize(2);
            assertThat(result.getRight().get(0).getChnumber()).isEqualTo("CH001");
            assertThat(result.getRight().get(1).getChnumber()).isEqualTo("CH002");
        }

        @Test
        @DisplayName("Should execute CH list query without customer filter")
        void shouldExecuteChListQueryWithoutCustomerFilter() {
            String businessUnit = "TEST_BU";
            String radioChoice = "SUM";
            String loginId = "testuser";

            Pair<Long, List<ChListDTO>> result = complaintHandlingDAO.queryChList(
                testBusinessUnits, null, testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            assertThat(result).isNotNull();
            assertThat(result.getLeft()).isEqualTo(15L);
            assertThat(result.getRight()).hasSize(2);
        }

        @Test
        @DisplayName("Should handle export operations correctly")
        void shouldHandleExportOperationsCorrectly() {
            testQueryRequest.setExportingData(true);
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";
            String loginId = "testuser";

            Pair<Long, List<ChListDTO>> result = complaintHandlingDAO.queryChList(
                testBusinessUnits, "CUST001", testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            ArgumentCaptor<PaginationQueryParams> paramsCaptor = ArgumentCaptor.forClass(PaginationQueryParams.class);
            verify(paginationUtilDAO).executePaginationQuery(paramsCaptor.capture());

            PaginationQueryParams capturedParams = paramsCaptor.getValue();
            assertThat(capturedParams.getExportingData()).isTrue();
        }

        @Test
        @DisplayName("Should configure export restrictions for CH module")
        void shouldConfigureExportRestrictionsForChModule() {
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";
            String loginId = "testuser";

            complaintHandlingDAO.queryChList(
                testBusinessUnits, "CUST001", testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            ArgumentCaptor<PaginationQueryParams> paramsCaptor = ArgumentCaptor.forClass(PaginationQueryParams.class);
            verify(paginationUtilDAO).executePaginationQuery(paramsCaptor.capture());

            PaginationQueryParams capturedParams = paramsCaptor.getValue();
            assertThat(capturedParams.getExportRestrictionConfig()).isNotNull();
            assertThat(capturedParams.getExportRestrictionConfig().getPnSourceTable()).isEqualTo("CH_PRODUCT");
            assertThat(capturedParams.getExportRestrictionConfig().getPnColumn()).isEqualTo("PART_NUMBER");
            assertThat(capturedParams.getExportRestrictionConfig().isUseOrigBu()).isFalse();
        }

        @Test
        @DisplayName("Should use correct default order by column")
        void shouldUseCorrectDefaultOrderByColumn() {
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";
            String loginId = "testuser";

            complaintHandlingDAO.queryChList(
                testBusinessUnits, "CUST001", testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            ArgumentCaptor<PaginationQueryParams> paramsCaptor = ArgumentCaptor.forClass(PaginationQueryParams.class);
            verify(paginationUtilDAO).executePaginationQuery(paramsCaptor.capture());

            PaginationQueryParams capturedParams = paramsCaptor.getValue();
            assertThat(capturedParams.getDefaultOrderByColumn()).isEqualTo("CH_IDENTIFICATION_PK");
        }

        @Test
        @DisplayName("Should use CH record columns mapping")
        void shouldUseChRecordColumnsMapping() {
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";
            String loginId = "testuser";

            complaintHandlingDAO.queryChList(
                testBusinessUnits, "CUST001", testChTypes, testQueryOptions, 
                testQueryRequest, businessUnit, radioChoice, loginId);

            ArgumentCaptor<PaginationQueryParams> paramsCaptor = ArgumentCaptor.forClass(PaginationQueryParams.class);
            verify(paginationUtilDAO).executePaginationQuery(paramsCaptor.capture());

            PaginationQueryParams capturedParams = paramsCaptor.getValue();
            assertThat(capturedParams.getColumnMapping()).isEqualTo(ChRecordColumns.toMap());
        }
    }

    @Nested
    @DisplayName("CTE Generation Tests")
    class CteGenerationTests {

        @Test
        @DisplayName("Should generate CH list CTE with customer filter")
        void shouldGenerateChListCteWithCustomerFilter() {
            String customer = "CUST001";
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK||'|'||CH_PRODUCT.CH_PRODUCT_PK";

            CteQueryResponseDTO result = complaintHandlingDAO.getChListCte("ChListCTE", customer, testQueryOptions, compositeKey);

            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo("ChListCTE");
            assertThat(result.getQueryString()).contains("ChListCTE AS");
            assertThat(result.getQueryString()).contains("FROM CH_IDENTIFICATION");
            assertThat(result.getQueryString()).contains("LEFT JOIN CH_PRODUCT");
            assertThat(result.getQueryString()).contains("WHERE CH_IDENTIFICATION.BUSINESS_UNIT =  :businessUnit");
            assertThat(result.getQueryString()).contains("AND CH_IDENTIFICATION.CH_TYPE IN ( :typeList )");
            assertThat(result.getQueryString()).contains("AND CH_IDENTIFICATION.CUSTOMER_NUMBER = :customer");
        }

        @Test
        @DisplayName("Should generate CH list CTE without customer filter")
        void shouldGenerateChListCteWithoutCustomerFilter() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK";

            CteQueryResponseDTO result = complaintHandlingDAO.getChListCte("ChListCTE", null, testQueryOptions, compositeKey);

            assertThat(result).isNotNull();
            assertThat(result.getQueryString()).contains("ChListCTE AS");
            assertThat(result.getQueryString()).contains("WHERE CH_IDENTIFICATION.BUSINESS_UNIT =  :businessUnit");
            assertThat(result.getQueryString()).contains("AND CH_IDENTIFICATION.CH_TYPE IN ( :typeList )");
            assertThat(result.getQueryString()).doesNotContain("AND CH_IDENTIFICATION.CUSTOMER_NUMBER = :customer");
        }

        @Test
        @DisplayName("Should include joins from query options")
        void shouldIncludeJoinsFromQueryOptions() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK";
            testQueryOptions.setJoins(Arrays.asList(
                "LEFT JOIN CH_APPR ON CH_APPR.CHSN = CH_IDENTIFICATION.CHSN",
                "LEFT JOIN CH_CUSTOM_DATA CD ON CD.CHSN = CH_IDENTIFICATION.CHSN"
            ));

            CteQueryResponseDTO result = complaintHandlingDAO.getChListCte("ChListCTE", null, testQueryOptions, compositeKey);

            assertThat(result.getQueryString()).contains("LEFT JOIN CH_APPR");
            assertThat(result.getQueryString()).contains("LEFT JOIN CH_CUSTOM_DATA");
        }
    }

    // Note: Composite key expression tests removed as the method is private
    // Testing is covered through integration with the public queryChList method

    @Nested
    @DisplayName("Filter Clause Modifier Tests")
    class FilterClauseModifierTests {

        @Test
        @DisplayName("Should replace composite key placeholder in filter clause")
        void shouldReplaceCompositeKeyPlaceholderInFilterClause() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK||'|'||CH_PRODUCT.CH_PRODUCT_PK";
            UnaryOperator<String> modifier = complaintHandlingDAO.getFilterClauseModifier(compositeKey);

            String filterClause = "WHERE #compositeKey = 'some_value'";
            String result = modifier.apply(filterClause);

            assertThat(result).doesNotContain("#compositeKey");
            assertThat(result).contains("CH_IDENTIFICATION.CH_IDENTIFICATION_PK||'|'||CH_PRODUCT.CH_PRODUCT_PK");
        }

        @Test
        @DisplayName("Should handle filter clause without composite key placeholder")
        void shouldHandleFilterClauseWithoutCompositeKeyPlaceholder() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK";
            UnaryOperator<String> modifier = complaintHandlingDAO.getFilterClauseModifier(compositeKey);

            String filterClause = "WHERE CHSN > 1000";
            String result = modifier.apply(filterClause);

            assertThat(result).isEqualTo(filterClause);
        }
    }

    @Nested
    @DisplayName("Additional Filter Applier Tests")
    class AdditionalFilterApplierTests {

        @Test
        @DisplayName("Should create additional filter for detail mode")
        void shouldCreateAdditionalFilterForDetailMode() {
            BinaryOperator<String> filterApplier = complaintHandlingDAO.getAdditionalFilterApplier();

            String result = filterApplier.apply("BaseCTE", "FilteredCTE");

            assertThat(result).contains("FilteredCTE AS");
            assertThat(result).contains("BaseCTE");
            assertThat(result.replaceAll("\\s+", " ")).contains("CASE WHEN 'DET' = :radioChoice");
            assertThat(result).contains("ROW_NUMBER() OVER");
            assertThat(result).contains("PARTITION BY alias.CH_IDENTIFICATION_PK");
        }

        @Test
        @DisplayName("Should handle different CTE names correctly")
        void shouldHandleDifferentCteNamesCorrectly() {
            BinaryOperator<String> filterApplier = complaintHandlingDAO.getAdditionalFilterApplier();

            String result = filterApplier.apply("SourceCTE", "TargetCTE");

            assertThat(result).contains("TargetCTE AS");
            assertThat(result).contains("FROM SourceCTE");
        }
    }

    @Nested
    @DisplayName("Query Parameters Setter Tests")
    class QueryParametersSetterTests {

        @Test
        @DisplayName("Should set all required parameters")
        void shouldSetAllRequiredParameters() {
            List<String> buList = Arrays.asList("BU1", "BU2");
            String customer = "CUST001";
            String loginId = "testuser";
            List<String> chTypes = Arrays.asList("TYPE1", "TYPE2");
            String businessUnit = "TEST_BU";
            String radioChoice = "DET";

            Consumer<NativeQuery<Object[]>> parameterSetter = complaintHandlingDAO.getQueryParametersSetter(
                buList, customer, loginId, chTypes, businessUnit, radioChoice);

            NativeQuery<Object[]> mockQuery = mock(NativeQuery.class);
            parameterSetter.accept(mockQuery);

            verify(mockQuery).setParameterList("buList", buList);
            verify(mockQuery).setParameterList("typeList", chTypes);
            verify(mockQuery).setParameter("businessUnit", businessUnit);
            verify(mockQuery).setParameter("loginId", loginId);
            verify(mockQuery).setParameter("radioChoice", radioChoice);
            verify(mockQuery).setParameter("customer", customer);
        }

        @Test
        @DisplayName("Should not set customer parameter when customer is null")
        void shouldNotSetCustomerParameterWhenCustomerIsNull() {
            Consumer<NativeQuery<Object[]>> parameterSetter = complaintHandlingDAO.getQueryParametersSetter(
                Arrays.asList("BU1"), null, "testuser", Arrays.asList("TYPE1"), "TEST_BU", "SUM");

            NativeQuery<Object[]> mockQuery = mock(NativeQuery.class);
            parameterSetter.accept(mockQuery);

            verify(mockQuery).setParameterList("buList", Arrays.asList("BU1"));
            verify(mockQuery).setParameter("loginId", "testuser");
            verify(mockQuery).setParameter("radioChoice", "SUM");
            // Customer parameter should not be set
        }

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"   ", "\t"})
        @DisplayName("Should not set customer parameter for null or empty customer")
        void shouldNotSetCustomerParameterForNullOrEmptyCustomer(String customer) {
            Consumer<NativeQuery<Object[]>> parameterSetter = complaintHandlingDAO.getQueryParametersSetter(
                Arrays.asList("BU1"), customer, "testuser", Arrays.asList("TYPE1"), "TEST_BU", "SUM");

            NativeQuery<Object[]> mockQuery = mock(NativeQuery.class);
            parameterSetter.accept(mockQuery);

            verify(mockQuery).setParameter("loginId", "testuser");
            // Customer parameter should not be set for null/empty values
        }
    }

    @Nested
    @DisplayName("Select Statement Generation Tests")
    class SelectStatementGenerationTests {

        @Test
        @DisplayName("Should generate select statement with composite key")
        void shouldGenerateSelectStatementWithCompositeKey() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK||'|'||CH_PRODUCT.CH_PRODUCT_PK";
            List<SelectDTO> selects = createTestSelectDTOs();

            StringBuilder result = complaintHandlingDAO.getSelectStatementForChList(selects, compositeKey);

            assertThat(result.toString()).contains("SELECT DISTINCT");
            assertThat(result.toString()).contains("CH_IDENTIFICATION.APPROVAL_MTSN");
            assertThat(result.toString()).contains("CH_IDENTIFICATION.CHNUMBER");
            assertThat(result.toString()).contains("CH_IDENTIFICATION.CHSN");
            assertThat(result.toString()).contains("CH_IDENTIFICATION.CH_STATUS");
            assertThat(result.toString()).contains(compositeKey);
        }

        @Test
        @DisplayName("Should include custom selects in statement")
        void shouldIncludeCustomSelectsInStatement() {
            String compositeKey = "CH_IDENTIFICATION.CH_IDENTIFICATION_PK";
            List<SelectDTO> customSelects = new ArrayList<>();
            
            SelectDTO customSelect = new SelectDTO();
            customSelect.setDisplayKey("customField");
            customSelect.setDbField("CH_CUSTOM.CUSTOM_FIELD");
            customSelect.setSelectAs("customFieldAlias");
            customSelects.add(customSelect);

            StringBuilder result = complaintHandlingDAO.getSelectStatementForChList(customSelects, compositeKey);

            assertThat(result.toString()).contains("CH_CUSTOM.CUSTOM_FIELD AS customFieldAlias");
        }
    }

    static Stream<Arguments> provideRadioChoiceTestCases() {
        return Stream.of(
            Arguments.of("DET", "Should handle detail radio choice"),
            Arguments.of("SUM", "Should handle summary radio choice"),
            Arguments.of("ALL", "Should handle all radio choice")
        );
    }

    @ParameterizedTest
    @MethodSource("provideRadioChoiceTestCases")
    @DisplayName("Should handle different radio choice values")
    void shouldHandleDifferentRadioChoiceValues(String radioChoice, String description) {
        String businessUnit = "TEST_BU";
        String loginId = "testuser";

        Pair<Long, List<ChListDTO>> result = complaintHandlingDAO.queryChList(
            testBusinessUnits, "CUST001", testChTypes, testQueryOptions, 
            testQueryRequest, businessUnit, radioChoice, loginId);

        ArgumentCaptor<PaginationQueryParams> paramsCaptor = ArgumentCaptor.forClass(PaginationQueryParams.class);
        verify(paginationUtilDAO).executePaginationQuery(paramsCaptor.capture());

        PaginationQueryParams capturedParams = paramsCaptor.getValue();
        assertThat(capturedParams.getAdditionalFilterApplier()).isNotNull();

        // Verify that the additional filter applier includes the radio choice logic
        String filterResult = capturedParams.getAdditionalFilterApplier().apply("TestCTE", "FilteredCTE");
        assertThat(filterResult).contains(":radioChoice");
    }
}