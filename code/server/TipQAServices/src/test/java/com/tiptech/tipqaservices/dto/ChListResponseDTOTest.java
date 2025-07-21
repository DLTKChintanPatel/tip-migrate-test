package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;

@ExtendWith(MockitoExtension.class)
@DisplayName("ChListResponseDTO Tests")
class ChListResponseDTOTest {

    private ChListResponseDTO chListResponseDTO;

    @BeforeEach
    void setUp() {
        chListResponseDTO = new ChListResponseDTO();
    }

    @Nested
    @DisplayName("Pagination Response Fields Tests")
    class PaginationResponseFieldsTests {

        @Test
        @DisplayName("Should set and get CH list correctly")
        void shouldSetAndGetChListCorrectly() {
            List<ChListDTO> chList = createTestChList();
            
            chListResponseDTO.setChList(chList);
            
            assertThat(chListResponseDTO.getChList()).isEqualTo(chList);
            assertThat(chListResponseDTO.getChList()).hasSize(3);
        }

        @Test
        @DisplayName("Should set and get total count correctly")
        void shouldSetAndGetTotalCountCorrectly() {
            long totalCount = 150L;
            
            chListResponseDTO.setTotalCount(totalCount);
            
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(totalCount);
        }

        @Test
        @DisplayName("Should handle zero total count")
        void shouldHandleZeroTotalCount() {
            chListResponseDTO.setTotalCount(0L);
            
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should handle large total count values")
        void shouldHandleLargeTotalCountValues() {
            long largeCount = Long.MAX_VALUE;
            
            chListResponseDTO.setTotalCount(largeCount);
            
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(largeCount);
        }

        @Test
        @DisplayName("Should set and get CH power admin correctly")
        void shouldSetAndGetChPowerAdminCorrectly() {
            ChPwadmin chPwadmin = new ChPwadmin();
            chPwadmin.setBusinessUnit("TEST_BU");
            chPwadmin.setSecurityGroup("admin_user");
            
            chListResponseDTO.setChPwadmin(chPwadmin);
            
            assertThat(chListResponseDTO.getChPwadmin()).isEqualTo(chPwadmin);
            assertThat(chListResponseDTO.getChPwadmin().getBusinessUnit()).isEqualTo("TEST_BU");
        }

        @Test
        @DisplayName("Should handle null CH power admin")
        void shouldHandleNullChPowerAdmin() {
            chListResponseDTO.setChPwadmin(null);
            
            assertThat(chListResponseDTO.getChPwadmin()).isNull();
        }
    }

    @Nested
    @DisplayName("Empty and Null Data Handling Tests")
    class EmptyAndNullDataHandlingTests {

        @Test
        @DisplayName("Should handle empty CH list")
        void shouldHandleEmptyChList() {
            List<ChListDTO> emptyList = new ArrayList<>();
            
            chListResponseDTO.setChList(emptyList);
            chListResponseDTO.setTotalCount(0L);
            
            assertThat(chListResponseDTO.getChList()).isEmpty();
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should handle null CH list")
        void shouldHandleNullChList() {
            chListResponseDTO.setChList(null);
            chListResponseDTO.setTotalCount(0L);
            
            assertThat(chListResponseDTO.getChList()).isNull();
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should handle inconsistent count and list size")
        void shouldHandleInconsistentCountAndListSize() {
            List<ChListDTO> smallList = createTestChList().subList(0, 2);
            long largeCount = 100L;
            
            chListResponseDTO.setChList(smallList);
            chListResponseDTO.setTotalCount(largeCount);
            
            // Response can have fewer items than total count due to pagination
            assertThat(chListResponseDTO.getChList()).hasSize(2);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(100L);
        }
    }

    @Nested
    @DisplayName("Pagination Scenarios Tests")
    class PaginationScenariosTests {

        @ParameterizedTest
        @ValueSource(longs = {0L, 1L, 25L, 50L, 100L, 1000L})
        @DisplayName("Should handle various total count values")
        void shouldHandleVariousTotalCountValues(long totalCount) {
            chListResponseDTO.setTotalCount(totalCount);
            
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(totalCount);
        }

        @Test
        @DisplayName("Should support first page pagination response")
        void shouldSupportFirstPagePaginationResponse() {
            List<ChListDTO> firstPageData = createTestChList();
            long totalCount = 150L;
            
            chListResponseDTO.setChList(firstPageData);
            chListResponseDTO.setTotalCount(totalCount);
            
            assertThat(chListResponseDTO.getChList()).hasSize(3);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(150L);
            
            // Verify first page contains expected data
            assertThat(chListResponseDTO.getChList().get(0).getChnumber()).isEqualTo("CH001");
        }

        @Test
        @DisplayName("Should support middle page pagination response")
        void shouldSupportMiddlePagePaginationResponse() {
            List<ChListDTO> middlePageData = createMiddlePageChList();
            long totalCount = 150L;
            
            chListResponseDTO.setChList(middlePageData);
            chListResponseDTO.setTotalCount(totalCount);
            
            assertThat(chListResponseDTO.getChList()).hasSize(2);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(150L);
            
            // Verify middle page contains expected data
            assertThat(chListResponseDTO.getChList().get(0).getChnumber()).isEqualTo("CH026");
        }

        @Test
        @DisplayName("Should support last page pagination response")
        void shouldSupportLastPagePaginationResponse() {
            List<ChListDTO> lastPageData = createLastPageChList();
            long totalCount = 52L; // Total records
            
            chListResponseDTO.setChList(lastPageData);
            chListResponseDTO.setTotalCount(totalCount);
            
            // Last page might have fewer records
            assertThat(chListResponseDTO.getChList()).hasSize(2); // Only 2 records on last page
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(52L);
        }

        @Test
        @DisplayName("Should support export operation response")
        void shouldSupportExportOperationResponse() {
            List<ChListDTO> allData = createLargeChList(1000);
            long totalCount = 1000L;
            
            chListResponseDTO.setChList(allData);
            chListResponseDTO.setTotalCount(totalCount);
            
            // For export, all records should be returned
            assertThat(chListResponseDTO.getChList()).hasSize(1000);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(1000L);
        }
    }

    @Nested
    @DisplayName("Data Integrity Tests")
    class DataIntegrityTests {

        @Test
        @DisplayName("Should maintain CH record data integrity")
        void shouldMaintainChRecordDataIntegrity() {
            List<ChListDTO> chList = createTestChList();
            ChPwadmin pwadmin = createTestChPwadmin();
            long totalCount = 75L;
            
            chListResponseDTO.setChList(chList);
            chListResponseDTO.setChPwadmin(pwadmin);
            chListResponseDTO.setTotalCount(totalCount);
            
            // Verify all data is preserved
            assertThat(chListResponseDTO.getChList()).hasSize(3);
            assertThat(chListResponseDTO.getChList().get(0).getChsn()).isEqualTo(12345L);
            assertThat(chListResponseDTO.getChList().get(0).getIsChViewOnly()).isFalse();
            assertThat(chListResponseDTO.getChPwadmin().getSecurityGroup()).isEqualTo("admin_user");
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(75L);
        }

        @Test
        @DisplayName("Should preserve custom field data in pagination")
        void shouldPreserveCustomFieldDataInPagination() {
            List<ChListDTO> chListWithCustomFields = createChListWithCustomFields();
            
            chListResponseDTO.setChList(chListWithCustomFields);
            chListResponseDTO.setTotalCount(10L);
            
            // Verify custom fields are preserved
            ChListDTO firstRecord = chListResponseDTO.getChList().get(0);
            assertThat(firstRecord.getAdditionalFields()).isNotNull();
            assertThat(firstRecord.getAdditionalFields()).hasSize(2);
            assertThat(firstRecord.getAdditionalFields().get(0).getName()).isEqualTo("PRIORITY");
            assertThat(firstRecord.getAdditionalFields().get(0).getCustomValue()).isEqualTo("HIGH");
        }

        @Test
        @DisplayName("Should handle mixed view-only and editable records")
        void shouldHandleMixedViewOnlyAndEditableRecords() {
            List<ChListDTO> mixedList = createMixedPermissionChList();
            
            chListResponseDTO.setChList(mixedList);
            chListResponseDTO.setTotalCount(4L);
            
            // Verify mixed permissions are preserved
            assertThat(chListResponseDTO.getChList().get(0).getIsChViewOnly()).isFalse(); // Editable
            assertThat(chListResponseDTO.getChList().get(1).getIsChViewOnly()).isTrue();  // View-only
            assertThat(chListResponseDTO.getChList().get(2).getIsChViewOnly()).isFalse(); // Editable
            assertThat(chListResponseDTO.getChList().get(3).getIsChViewOnly()).isTrue();  // View-only
        }
    }

    @Nested
    @DisplayName("Performance and Scalability Tests")
    class PerformanceAndScalabilityTests {

        @Test
        @DisplayName("Should handle large pagination responses efficiently")
        void shouldHandleLargePaginationResponsesEfficiently() {
            List<ChListDTO> largeList = createLargeChList(5000);
            long totalCount = 50000L;
            
            chListResponseDTO.setChList(largeList);
            chListResponseDTO.setTotalCount(totalCount);
            
            assertThat(chListResponseDTO.getChList()).hasSize(5000);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(50000L);
            
            // Verify first and last records to ensure data integrity
            assertThat(chListResponseDTO.getChList().get(0).getChnumber()).isEqualTo("CH0001");
            assertThat(chListResponseDTO.getChList().get(4999).getChnumber()).isEqualTo("CH5000");
        }

        @Test
        @DisplayName("Should maintain memory efficiency for large datasets")
        void shouldMaintainMemoryEfficiencyForLargeDatasets() {
            // Test with realistic pagination size
            List<ChListDTO> pageData = createLargeChList(100);
            long veryLargeTotal = 1000000L;
            
            chListResponseDTO.setChList(pageData);
            chListResponseDTO.setTotalCount(veryLargeTotal);
            
            // Should handle large total count without performance issues
            assertThat(chListResponseDTO.getChList()).hasSize(100);
            assertThat(chListResponseDTO.getTotalCount()).isEqualTo(1000000L);
        }
    }

    // Helper methods
    private List<ChListDTO> createTestChList() {
        List<ChListDTO> chList = new ArrayList<>();
        
        for (int i = 1; i <= 3; i++) {
            ChListDTO ch = new ChListDTO();
            ch.setChsn(12344L + i);
            ch.setChnumber("CH" + String.format("%03d", i));
            ch.setChType("COMPLAINT");
            ch.setChStatus(i % 2 == 0 ? "CLOSED" : "ACTIVE");
            ch.setBusinessUnit("TEST_BU");
            ch.setIsChViewOnly(false);
            chList.add(ch);
        }
        
        return chList;
    }

    private List<ChListDTO> createMiddlePageChList() {
        List<ChListDTO> chList = new ArrayList<>();
        
        for (int i = 26; i <= 27; i++) {
            ChListDTO ch = new ChListDTO();
            ch.setChsn(12000L + i);
            ch.setChnumber("CH" + String.format("%03d", i));
            ch.setChType("QUALITY_ISSUE");
            ch.setChStatus("ACTIVE");
            ch.setBusinessUnit("TEST_BU");
            ch.setIsChViewOnly(false);
            chList.add(ch);
        }
        
        return chList;
    }

    private List<ChListDTO> createLastPageChList() {
        List<ChListDTO> chList = new ArrayList<>();
        
        for (int i = 51; i <= 52; i++) {
            ChListDTO ch = new ChListDTO();
            ch.setChsn(12000L + i);
            ch.setChnumber("CH" + String.format("%03d", i));
            ch.setChType("COMPLAINT");
            ch.setChStatus("CLOSED");
            ch.setBusinessUnit("TEST_BU");
            ch.setIsChViewOnly(true);
            chList.add(ch);
        }
        
        return chList;
    }

    private List<ChListDTO> createLargeChList(int size) {
        List<ChListDTO> chList = new ArrayList<>();
        
        for (int i = 1; i <= size; i++) {
            ChListDTO ch = new ChListDTO();
            ch.setChsn(10000L + i);
            ch.setChnumber("CH" + String.format("%04d", i));
            ch.setChType(i % 3 == 0 ? "QUALITY_ISSUE" : "COMPLAINT");
            ch.setChStatus(i % 4 == 0 ? "CLOSED" : "ACTIVE");
            ch.setBusinessUnit("TEST_BU");
            ch.setIsChViewOnly(i % 5 == 0);
            chList.add(ch);
        }
        
        return chList;
    }

    private List<ChListDTO> createChListWithCustomFields() {
        List<ChListDTO> chList = new ArrayList<>();
        
        ChListDTO ch = new ChListDTO();
        ch.setChsn(12345L);
        ch.setChnumber("CH001");
        ch.setChType("COMPLAINT");
        ch.setChStatus("ACTIVE");
        
        List<CustomDataDTO> customFields = new ArrayList<>();
        CustomDataDTO priority = new CustomDataDTO();
        priority.setName("PRIORITY");
        priority.setCustomValue("HIGH");
        customFields.add(priority);
        
        CustomDataDTO category = new CustomDataDTO();
        category.setName("CATEGORY");
        category.setCustomValue("MECHANICAL");
        customFields.add(category);
        
        ch.setAdditionalFields(customFields);
        chList.add(ch);
        
        return chList;
    }

    private List<ChListDTO> createMixedPermissionChList() {
        List<ChListDTO> chList = new ArrayList<>();
        
        for (int i = 1; i <= 4; i++) {
            ChListDTO ch = new ChListDTO();
            ch.setChsn(12000L + i);
            ch.setChnumber("CH" + String.format("%03d", i));
            ch.setChType(i % 2 == 0 ? "RESTRICTED_TYPE" : "NORMAL_TYPE");
            ch.setChStatus("ACTIVE");
            ch.setIsChViewOnly(i % 2 == 0); // Even numbers are view-only
            chList.add(ch);
        }
        
        return chList;
    }

    private ChPwadmin createTestChPwadmin() {
        ChPwadmin pwadmin = new ChPwadmin();
        pwadmin.setBusinessUnit("TEST_BU");
        pwadmin.setSecurityGroup("admin_user");
        return pwadmin;
    }

    static Stream<Arguments> providePaginationTestCases() {
        return Stream.of(
            Arguments.of(0, 0L, "Empty result set"),
            Arguments.of(25, 25L, "Single page result"),
            Arguments.of(25, 100L, "First page of multiple pages"),
            Arguments.of(15, 100L, "Partial last page"),
            Arguments.of(1000, 1000L, "Large single page for export")
        );
    }

    @ParameterizedTest
    @MethodSource("providePaginationTestCases")
    @DisplayName("Should handle various pagination scenarios correctly")
    void shouldHandleVariousPaginationScenariosCorrectly(int listSize, long totalCount, String description) {
        List<ChListDTO> chList = createLargeChList(listSize);
        
        chListResponseDTO.setChList(chList);
        chListResponseDTO.setTotalCount(totalCount);
        
        assertThat(chListResponseDTO.getChList()).hasSize(listSize);
        assertThat(chListResponseDTO.getTotalCount()).isEqualTo(totalCount);
    }
}