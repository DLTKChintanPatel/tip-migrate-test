package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.*;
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

import java.math.BigDecimal;
import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;

@DisplayName("SupplierMasterDAO Tests")
class SupplierMasterDAOTest extends BaseDAOTest {

    @Mock
    private SupplierPartCertificationsDAO supplierPartCertificationsDAO;

    @Mock
    private SupplierProcessCapabilityDAO supplierProcessCapabilityDAO;

    @Mock
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Mock
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Mock
    private GVendorReportSetupDAO gVendorReportSetupDAO;

    @Mock
    private SrCommodityStatusDAO srCommodityStatusDAO;

    @Mock
    private SrPartNumberStatusDAO srPartNumberStatusDAO;

    @Mock
    private QicRanksDAO qicRanksDAO;

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @Mock
    private NativeQuery<Object[]> nativeQuery;

    @InjectMocks
    private SupplierMasterDAO supplierMasterDAO;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
        
        // Setup common mock stubs
        lenient().when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
            .thenReturn(createMockSupplierQueryResults());
    }

    @Nested
    @DisplayName("Get Supplier List Tests")
    class GetSupplierListTests {

        @Test
        @DisplayName("should get supplier list successfully with pagination")
        void shouldGetSupplierListSuccessfullyWithPagination() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1", "BU2");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTO();
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            QueryRequestDTO req = createQueryRequestDTO();

            List<Object[]> mockResults = createMockSupplierQueryResults();
            when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
                .thenReturn(mockResults);

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLeft()).isEqualTo(100L); // Total count
            assertThat(result.getRight()).hasSize(2);
            
            // Verify first supplier
            SupplierListResultDTO firstSupplier = result.getRight().get(0);
            assertThat(firstSupplier.getSupplier()).isEqualTo("SUPP001");
            assertThat(firstSupplier.getSupplierName()).isEqualTo("Test Supplier 1");
            assertThat(firstSupplier.getBusinessUnit()).isEqualTo("BU1");
            
            // Verify pagination util DAO was called
            verify(paginationUtilDAO).executePaginationQuery(any(PaginationQueryParams.class));
        }

        @Test
        @DisplayName("should get supplier list with site code activated")
        void shouldGetSupplierListWithSiteCodeActivated() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTOWithSiteCode();
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            QueryRequestDTO req = createQueryRequestDTO();

            List<Object[]> mockResults = createMockSupplierQueryResultsWithSiteCode();
            when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
                .thenReturn(mockResults);

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getRight()).hasSize(1);
            
            SupplierListResultDTO supplier = result.getRight().get(0);
            assertThat(supplier.getSiteCode()).isEqualTo("SITE001");
            assertThat(supplier.getEntidDCageCode()).isEqualTo("CAGE001");
            assertThat(supplier.getQualityContact()).isEqualTo("John Doe");
        }

        @Test
        @DisplayName("should get supplier list with parent business unit")
        void shouldGetSupplierListWithParentBusinessUnit() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTOWithParent();
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            QueryRequestDTO req = createQueryRequestDTO();

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            verify(paginationUtilDAO).executePaginationQuery(any(PaginationQueryParams.class));
        }

        @Test
        @DisplayName("should get supplier list for export without pagination")
        void shouldGetSupplierListForExport() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTO();
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            QueryRequestDTO req = createQueryRequestDTOForExport();

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            verify(paginationUtilDAO).executePaginationQuery(any(PaginationQueryParams.class));
        }

        @Test
        @DisplayName("should get supplier list with custom fields")
        void shouldGetSupplierListWithCustomFields() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTO();
            QueryOptionsDTO qOptions = createQueryOptionsWithSelects();
            QueryRequestDTO req = createQueryRequestDTO();

            List<Object[]> mockResults = createMockSupplierQueryResultsWithCustomFields();
            when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
                .thenReturn(mockResults);

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getRight()).hasSize(1);
            
            SupplierListResultDTO supplier = result.getRight().get(0);
            assertThat(supplier.getAdditionalFields()).hasSize(2);
            assertThat(supplier.getAdditionalFields().get(0).getName()).isEqualTo("customField1");
            assertThat(supplier.getAdditionalFields().get(0).getCustomValue()).isEqualTo("Custom Value 1");
        }

        @Test
        @DisplayName("should handle empty query results")
        void shouldHandleEmptyQueryResults() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            SupplierBySiteCodeDTO buInfo = createSupplierBySiteCodeDTO();
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            QueryRequestDTO req = createQueryRequestDTO();

            when(paginationUtilDAO.executePaginationQuery(any(PaginationQueryParams.class)))
                .thenReturn(new ArrayList<>());

            // When
            Pair<Long, List<SupplierListResultDTO>> result = supplierMasterDAO.getSupplierList(
                businessUnits, buInfo, qOptions, req, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLeft()).isEqualTo(0L);
            assertThat(result.getRight()).isEmpty();
        }
    }

    @Nested
    @DisplayName("Get Supplier List CTE Tests")
    class GetSupplierListCTETests {

        @Test
        @DisplayName("should generate supplier list CTE correctly")
        void shouldGenerateSupplierListCTECorrectly() {
            // Given
            String cteName = "supplierListCte";
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            boolean siteCodeActivated = false;
            String compositeKeyExpression = "CONCAT(G_VENDOR.G_VENDOR_PK, '|', G_VENDOR_SITES.G_VENDOR_SITES_PK)";

            // When
            CteQueryResponseDTO result = supplierMasterDAO.getSupplierListCTE(
                cteName, qOptions, siteCodeActivated, compositeKeyExpression, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getCteName()).isEqualTo(cteName);
            assertThat(result.getQueryString()).contains("supplierListCte AS");
            assertThat(result.getQueryString()).contains("FROM G_VENDOR G_VENDOR");
            assertThat(result.getQueryString()).contains("LEFT JOIN G_VENDOR_SITES");
            assertThat(result.getQueryString()).contains("LEFT JOIN SR_VENDOR_RATE");
            // When the BU is not managed by site code, the site join must collapse to a single
            // representative site so a supplier is not duplicated once per active site.
            assertThat(result.getQueryString()).contains("SELECT MIN(GVS_REP.G_VENDOR_SITES_PK)");
        }

        @Test
        @DisplayName("should generate supplier list CTE with site code activated")
        void shouldGenerateSupplierListCTEWithSiteCodeActivated() {
            // Given
            String cteName = "supplierListCte";
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            boolean siteCodeActivated = true;
            String compositeKeyExpression = "CONCAT(G_VENDOR.G_VENDOR_PK, '|', G_VENDOR_SITES.G_VENDOR_SITES_PK)";

            // When
            CteQueryResponseDTO result = supplierMasterDAO.getSupplierListCTE(
                cteName, qOptions, siteCodeActivated, compositeKeyExpression, true);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getQueryString()).contains("ENTID_D_CAGE_CODE");
            assertThat(result.getQueryString()).contains("ENTID_LD_DO_DAAC");
            assertThat(result.getQueryString()).contains("ENTID_UN_DUNS");
            assertThat(result.getQueryString()).contains("SITE_CODE");
            // When the BU IS managed by site code, one row per site is intended, so the
            // representative-site collapse must NOT be applied.
            assertThat(result.getQueryString()).doesNotContain("SELECT MIN(GVS_REP.G_VENDOR_SITES_PK)");
        }

        @Test
        @DisplayName("TFS 2555393 feature flag OFF: collapse absent even when BU not site-managed")
        void shouldNotCollapseWhenFeatureFlagDisabled() {
            // Given: BU not managed by site code, but the com.deltek.tip.sm.2555393 flag is OFF
            String cteName = "supplierListCte";
            QueryOptionsDTO qOptions = createQueryOptionsDTO();
            boolean siteCodeActivated = false;
            String compositeKeyExpression = "CONCAT(G_VENDOR.G_VENDOR_PK, '|', G_VENDOR_SITES.G_VENDOR_SITES_PK)";

            // When: collapseNonSiteManagedSupplierRows = false (feature disabled)
            CteQueryResponseDTO result = supplierMasterDAO.getSupplierListCTE(
                cteName, qOptions, siteCodeActivated, compositeKeyExpression, false);

            // Then: the pre-fix (unconditional) join is used — no representative-site collapse.
            assertThat(result).isNotNull();
            assertThat(result.getQueryString()).contains("LEFT JOIN G_VENDOR_SITES");
            assertThat(result.getQueryString()).doesNotContain("SELECT MIN(GVS_REP.G_VENDOR_SITES_PK)");
        }
    }

    // Helper methods to create test data
    private SupplierBySiteCodeDTO createSupplierBySiteCodeDTO() {
        SupplierBySiteCodeDTO dto = new SupplierBySiteCodeDTO();
        dto.setActivateSupplierBySiteCode("F");
        dto.setParentBU(null);
        return dto;
    }

    private SupplierBySiteCodeDTO createSupplierBySiteCodeDTOWithSiteCode() {
        SupplierBySiteCodeDTO dto = new SupplierBySiteCodeDTO();
        dto.setActivateSupplierBySiteCode("T");
        dto.setParentBU(null);
        return dto;
    }

    private SupplierBySiteCodeDTO createSupplierBySiteCodeDTOWithParent() {
        SupplierBySiteCodeDTO dto = new SupplierBySiteCodeDTO();
        dto.setActivateSupplierBySiteCode("F");
        dto.setParentBU("PARENT_BU");
        return dto;
    }

    private QueryOptionsDTO createQueryOptionsDTO() {
        QueryOptionsDTO dto = new QueryOptionsDTO();
        dto.setJoins(Arrays.asList("LEFT JOIN G_VENDOR_SITES"));
        dto.setCriteria(Arrays.asList("WHERE G_VENDOR.R_STATUS = 'A'"));
        dto.setSelects(null);
        return dto;
    }

    private QueryOptionsDTO createQueryOptionsWithSelects() {
        QueryOptionsDTO dto = createQueryOptionsDTO();
        
        SelectDTO select1 = new SelectDTO();
        select1.setDisplayKey("Custom Field 1");
        select1.setSelectAs("customField1");
        select1.setDbField("SR_CUSTOM_DATA.CUSTOM_VALUE1");
        
        SelectDTO select2 = new SelectDTO();
        select2.setDisplayKey("Custom Field 2");
        select2.setSelectAs("customField2");
        select2.setDbField("SR_CUSTOM_DATA.CUSTOM_VALUE2");
        
        dto.setSelects(Arrays.asList(select1, select2));
        return dto;
    }

    private QueryRequestDTO createQueryRequestDTO() {
        QueryRequestDTO dto = new QueryRequestDTO();
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "20");
        dto.setLoadOptions(loadOptions);
        dto.setExportingData(false);
        return dto;
    }

    private QueryRequestDTO createQueryRequestDTOForExport() {
        QueryRequestDTO dto = createQueryRequestDTO();
        dto.setExportingData(true);
        return dto;
    }

    private List<Object[]> createMockSupplierQueryResults() {
        List<Object[]> results = new ArrayList<>();
        
        // Create mock result row 1 - Standard supplier result with 71 columns
        Object[] row1 = new Object[71];
        row1[0] = "SUPP001"; // supplier
        row1[1] = "Test Supplier 1"; // supplierName
        row1[2] = "A"; // r_status from G_VENDOR
        row1[3] = "2024-01-15T10:30:00Z"; // lastReceipt
        row1[4] = "BC001"; // businessCode
        row1[5] = "LABOR1"; // laborType
        row1[6] = new BigDecimal("95.5"); // qualityRating
        row1[7] = new BigDecimal("90.0"); // deliveryRating
        row1[8] = "EXCELLENT"; // priceRating
        row1[9] = "GOOD"; // otherRating
        row1[16] = new BigDecimal("85.0"); // perGoal
        row1[17] = new BigDecimal("100"); // numericGoal
        row1[18] = "PRIMARY"; // supplierType
        row1[19] = new BigDecimal("12345"); // supplierMtsn
        row1[20] = "2024-01-10T08:00:00Z"; // dateReceivedOnDock
        row1[21] = "A"; // rStatus
        row1[22] = new BigDecimal("1"); // lastMonthRated
        row1[23] = new BigDecimal("2024"); // lastYearRated
        row1[28] = "BU1"; // businessUnit
        row1[30] = "CAT1"; // srCategory
        row1[31] = new BigDecimal("50000.00"); // poYearToDate
        row1[32] = new BigDecimal("45000.00"); // paymentYearToDate
        row1[33] = new BigDecimal("40000.00"); // previousYearPOTotal
        row1[34] = "A"; // supplierStatus from status table
        row1[35] = "T"; // appliesToFRACAS
        row1[36] = "PARENT001"; // parentSupplierID
        row1[43] = "2024-01-20T14:30:00Z"; // dateSupplierLastLoggedIn
        row1[44] = "F"; // supplierLimitedToToolManufacturing
        row1[46] = "PRIME"; // subtierType
        row1[50] = "A"; // MRP_Status from status table
        row1[51] = new BigDecimal("92.0"); // overall1Month
        row1[52] = new BigDecimal("91.0"); // overall3Month
        row1[53] = new BigDecimal("90.0"); // overall6Month
        row1[54] = new BigDecimal("89.0"); // overall12Month
        row1[55] = new BigDecimal("95.0"); // quality1Month
        row1[56] = new BigDecimal("94.0"); // quality3Month
        row1[57] = new BigDecimal("93.0"); // quality6Month
        row1[58] = new BigDecimal("92.0"); // quality12Month
        row1[59] = new BigDecimal("88.0"); // delivery1Month
        row1[60] = new BigDecimal("87.0"); // delivery3Month
        row1[61] = new BigDecimal("86.0"); // delivery6Month
        row1[62] = new BigDecimal("85.0"); // delivery12Month
        row1[63] = new Date(); // dateLastSurveyed (i=63 for no site code, i++)
        row1[64] = "GROUP1"; // printGroup (i++)
        row1[65] = "COMM001"; // commodityCode (i++)
        row1[66] = "T"; // calibrationSupplier (i++)
        row1[67] = "F"; // suppressEscalationEmail (i++)
        row1[68] = new Date(); // hostLastImportDate (i++)
        row1[69] = "COMP_KEY_001"; // compositeKey (i++)
        row1[70] = 100L; // totalCount (i after all fields processed, no custom fields)
        
        // Create mock result row 2 - Fill all required fields to prevent NullPointerException
        Object[] row2 = new Object[71];
        row2[0] = "SUPP002"; // supplier
        row2[1] = "Test Supplier 2"; // supplierName
        row2[2] = "A"; // r_status
        row2[3] = "2024-01-16T11:30:00Z"; // lastReceipt
        row2[4] = "BC002"; // businessCode
        row2[5] = "LABOR2"; // laborType
        row2[6] = new BigDecimal("88.0"); // qualityRating
        row2[7] = new BigDecimal("87.0"); // deliveryRating
        row2[8] = "GOOD"; // priceRating
        row2[9] = "FAIR"; // otherRating
        row2[16] = new BigDecimal("80.0"); // perGoal
        row2[17] = new BigDecimal("90"); // numericGoal
        row2[18] = "SECONDARY"; // supplierType
        row2[19] = new BigDecimal("12346"); // supplierMtsn
        row2[20] = "2024-01-11T08:00:00Z"; // dateReceivedOnDock
        row2[21] = "A"; // rStatus
        row2[22] = new BigDecimal("2"); // lastMonthRated
        row2[23] = new BigDecimal("2024"); // lastYearRated
        row2[28] = "BU2"; // businessUnit
        row2[30] = "CAT2"; // srCategory
        row2[31] = new BigDecimal("45000.00"); // poYearToDate
        row2[32] = new BigDecimal("40000.00"); // paymentYearToDate
        row2[33] = new BigDecimal("35000.00"); // previousYearPOTotal
        row2[34] = "A"; // supplierStatus
        row2[35] = "F"; // appliesToFRACAS
        row2[36] = "PARENT002"; // parentSupplierID
        row2[43] = "2024-01-21T14:30:00Z"; // dateSupplierLastLoggedIn
        row2[44] = "F"; // supplierLimitedToToolManufacturing
        row2[46] = "SUB"; // subtierType
        row2[50] = "A"; // MRP_Status
        row2[51] = new BigDecimal("90.0"); // overall1Month
        row2[52] = new BigDecimal("89.0"); // overall3Month
        row2[53] = new BigDecimal("88.0"); // overall6Month
        row2[54] = new BigDecimal("87.0"); // overall12Month
        row2[55] = new BigDecimal("93.0"); // quality1Month
        row2[56] = new BigDecimal("92.0"); // quality3Month
        row2[57] = new BigDecimal("91.0"); // quality6Month
        row2[58] = new BigDecimal("90.0"); // quality12Month
        row2[59] = new BigDecimal("86.0"); // delivery1Month
        row2[60] = new BigDecimal("85.0"); // delivery3Month
        row2[61] = new BigDecimal("84.0"); // delivery6Month
        row2[62] = new BigDecimal("83.0"); // delivery12Month
        row2[63] = new Date(); // dateLastSurveyed (i=63 for no site code, i++)
        row2[64] = "GROUP2"; // printGroup (i++)
        row2[65] = "COMM002"; // commodityCode (i++)
        row2[66] = "F"; // calibrationSupplier (i++)
        row2[67] = "T"; // suppressEscalationEmail (i++)
        row2[68] = new Date(); // hostLastImportDate (i++)
        row2[69] = "COMP_KEY_002"; // compositeKey (i++)
        row2[70] = 100L; // totalCount (i after all fields processed, no custom fields)
        
        results.add(row1);
        results.add(row2);
        return results;
    }

    private List<Object[]> createMockSupplierQueryResultsWithSiteCode() {
        List<Object[]> results = new ArrayList<>();
        
        Object[] row = new Object[78];
        row[0] = "SUPP001"; // supplier
        row[1] = "Test Supplier 1"; // supplierName
        row[2] = "A"; // r_status
        row[3] = "2024-01-15T10:30:00Z"; // lastReceipt
        row[28] = "BU1"; // businessUnit
        row[63] = "CAGE001"; // entidDCageCode
        row[64] = "DODAAC001"; // entidLdDoDaac
        row[65] = "DUNS001"; // entidUnDuns
        row[66] = "John Doe"; // qualityContact
        row[67] = "555-1234"; // qualityContactPhone
        row[68] = "john.doe@test.com"; // qualityContactEmail
        row[69] = "SITE001"; // siteCode
        row[70] = new Date(); // dateLastSurveyed (i=70 when siteCodeActivated)
        row[71] = "GROUP1"; // printGroup (i++)
        row[72] = "COMM001"; // commodityCode (i++)
        row[73] = "T"; // calibrationSupplier (i++)
        row[74] = "F"; // suppressEscalationEmail (i++)
        row[75] = new Date(); // hostLastImportDate (i++)
        row[76] = "COMP_KEY_001"; // compositeKey (i++)
        row[77] = 50L; // totalCount (i after all fields processed, no custom fields)
        
        results.add(row);
        return results;
    }

    private List<Object[]> createMockSupplierQueryResultsWithCustomFields() {
        List<Object[]> results = new ArrayList<>();
        
        Object[] row = new Object[73]; // Extended for custom fields: 70 base + 2 custom + 1 totalCount
        row[0] = "SUPP001"; // supplier
        row[1] = "Test Supplier 1"; // supplierName
        row[2] = "A"; // r_status
        row[3] = "2024-01-15T10:30:00Z"; // lastReceipt
        row[28] = "BU1"; // businessUnit
        // Fill other required positions to prevent null issues
        row[34] = "A"; // supplierStatus
        row[50] = "A"; // MRP_Status
        row[63] = new Date(); // dateLastSurveyed (i=63 for no site code, i++)
        row[64] = "GROUP1"; // printGroup (i++)
        row[65] = "COMM001"; // commodityCode (i++)
        row[66] = "T"; // calibrationSupplier (i++)
        row[67] = "F"; // suppressEscalationEmail (i++)
        row[68] = new Date(); // hostLastImportDate (i++)
        row[69] = "COMP_KEY_001"; // compositeKey (i++)
        row[70] = "Custom Value 1"; // First custom field (i++)
        row[71] = "Custom Value 2"; // Second custom field (i++)
        row[72] = 25L; // totalCount (i after processing 2 custom fields)
        
        results.add(row);
        return results;
    }
}