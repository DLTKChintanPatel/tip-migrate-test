package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.PoLineItemDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("LookupService Pagination Tests")
class LookupServicePaginationTest {

    @Mock
    private BusinessUnitDAO businessUnitDao;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private PoLineItemDAO poLineItemDAO;

    @InjectMocks
    private LookupService lookupService;

    private FindFormPoListRequestDTO testRequest;
    private GBusinessUnit mockBusinessUnit;
    private List<String> mockBusinessUnits;
    private Map<Long, List<RiPoLineItemDTO>> mockResultMap;
    private List<RiPoLineItemDTO> mockPoLineItems;

    @BeforeEach
    void setUp() {
        // Create test request
        testRequest = new FindFormPoListRequestDTO();
        testRequest.setBusinessUnit("TEST_BU");
        testRequest.setPoNumber("PO123");
        testRequest.setRequireTotalCount(true);

        // Mock business unit
        mockBusinessUnit = new GBusinessUnit();
        mockBusinessUnit.setActivateSupplierBySiteCode("T");

        // Mock business unit list
        mockBusinessUnits = new ArrayList<>();
        mockBusinessUnits.add("TEST_BU");
        mockBusinessUnits.add("PARENT_BU");

        // Create mock PO line items
        mockPoLineItems = new ArrayList<>();
        RiPoLineItemDTO item1 = new RiPoLineItemDTO();
        item1.setPoNumber("PO123");
        item1.setReleaseNum(1L);
        item1.setPoLine(1L);
        item1.setPartNumber("PART123");
        item1.setSupplier("SUPPLIER1");
        item1.setBusinessUnit("TEST_BU");
        mockPoLineItems.add(item1);

        RiPoLineItemDTO item2 = new RiPoLineItemDTO();
        item2.setPoNumber("PO124");
        item2.setReleaseNum(1L);
        item2.setPoLine(1L);
        item2.setPartNumber("PART124");
        item2.setSupplier("SUPPLIER2");
        item2.setBusinessUnit("TEST_BU");
        mockPoLineItems.add(item2);

        // Mock result map with total count
        mockResultMap = new HashMap<>();
        mockResultMap.put(50L, mockPoLineItems); // Total count = 50

        // Set up lenient stubs for common dependencies
        lenient().when(businessUnitDao.getGBusinessUnit(anyString())).thenReturn(mockBusinessUnit);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(mockBusinessUnits);
        lenient().when(poLineItemDAO.getPoNumberPerModuleWithPagination(anyList(), any(FindFormPoListRequestDTO.class), anyBoolean()))
                .thenReturn(mockResultMap);
    }

    @Nested
    @DisplayName("Successful Pagination Tests")
    class SuccessfulPaginationTests {

        @Test
        @DisplayName("should return paginated results with total count when requireTotalCount is true")
        void shouldReturnPaginatedResultsWithTotalCount() {
            // Arrange
            testRequest.setRequireTotalCount(true);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(2);
            assertThat(result.getTotalCount()).isEqualTo(50L);
            assertThat(result.getPoLineItemList().get(0).getPoNumber()).isEqualTo("PO123");
            assertThat(result.getPoLineItemList().get(1).getPoNumber()).isEqualTo("PO124");

            // Verify DAO interactions
            verify(businessUnitDao).getGBusinessUnit("TEST_BU");
            verify(businessUnitService).getBusinessUnitList("TEST_BU");
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(mockBusinessUnits, testRequest, true);
        }

        @Test
        @DisplayName("should return paginated results with total count when requireTotalCount is false")
        void shouldReturnPaginatedResultsWhenRequireTotalCountIsFalse() {
            // Arrange
            testRequest.setRequireTotalCount(false);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(2);
            assertThat(result.getTotalCount()).isEqualTo(50L); // Total count is set when requireTotalCount is false (not null)
            assertThat(result.getPoLineItemList().get(0).getPoNumber()).isEqualTo("PO123");
        }

        @Test
        @DisplayName("should return paginated results without total count when requireTotalCount is null")
        void shouldReturnPaginatedResultsWhenRequireTotalCountIsNull() {
            // Arrange
            testRequest.setRequireTotalCount(null);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(2);
            assertThat(result.getTotalCount()).isNull();
        }

        @Test
        @DisplayName("should handle supplier site code activation when business unit has it enabled")
        void shouldHandleSupplierSiteCodeActivation() {
            // Arrange
            mockBusinessUnit.setActivateSupplierBySiteCode("T");

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(mockBusinessUnits, testRequest, true);
        }

        @Test
        @DisplayName("should handle supplier site code deactivation when business unit has it disabled")
        void shouldHandleSupplierSiteCodeDeactivation() {
            // Arrange
            mockBusinessUnit.setActivateSupplierBySiteCode("F");

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(mockBusinessUnits, testRequest, false);
        }

        @Test
        @DisplayName("should handle null supplier site code setting")
        void shouldHandleNullSupplierSiteCodeSetting() {
            // Arrange
            mockBusinessUnit.setActivateSupplierBySiteCode(null);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(mockBusinessUnits, testRequest, false);
        }
    }

    @Nested
    @DisplayName("Edge Case Tests")
    class EdgeCaseTests {

        @Test
        @DisplayName("should handle empty result map")
        void shouldHandleEmptyResultMap() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> emptyMap = new HashMap<>();
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(anyList(), any(FindFormPoListRequestDTO.class), anyBoolean()))
                    .thenReturn(emptyMap);
            testRequest.setRequireTotalCount(null); // Set to null so total count is not set in response

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).isEmpty();
            assertThat(result.getTotalCount()).isNull(); // Should be null when requireTotalCount is null
        }

        @Test
        @DisplayName("should handle null business unit in request")
        void shouldHandleNullBusinessUnit() {
            // Arrange
            testRequest.setBusinessUnit(null);
            when(businessUnitDao.getGBusinessUnit(null)).thenReturn(null);
            when(businessUnitService.getBusinessUnitList(null)).thenReturn(new ArrayList<>()); // Mock empty list for null BU

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            // Verify that empty list is passed when business unit is null
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(eq(new ArrayList<>()), eq(testRequest), eq(false));
        }

        @Test
        @DisplayName("should handle zero total count in result map")
        void shouldHandleZeroTotalCount() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> zeroCountMap = new HashMap<>();
            zeroCountMap.put(0L, new ArrayList<>());
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(anyList(), any(FindFormPoListRequestDTO.class), anyBoolean()))
                    .thenReturn(zeroCountMap);
            testRequest.setRequireTotalCount(true);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).isEmpty();
            assertThat(result.getTotalCount()).isEqualTo(0L);
        }

        @Test
        @DisplayName("should handle large result sets")
        void shouldHandleLargeResultSets() {
            // Arrange
            List<RiPoLineItemDTO> largeList = new ArrayList<>();
            for (int i = 1; i <= 1000; i++) {
                RiPoLineItemDTO item = new RiPoLineItemDTO();
                item.setPoNumber("PO" + i);
                item.setReleaseNum(1L);
                item.setPoLine(1L);
                item.setPartNumber("PART" + i);
                item.setSupplier("SUPPLIER" + i);
                item.setBusinessUnit("TEST_BU");
                largeList.add(item);
            }
            Map<Long, List<RiPoLineItemDTO>> largeResultMap = new HashMap<>();
            largeResultMap.put(50000L, largeList);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(anyList(), any(FindFormPoListRequestDTO.class), anyBoolean()))
                    .thenReturn(largeResultMap);
            testRequest.setRequireTotalCount(true);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(1000);
            assertThat(result.getTotalCount()).isEqualTo(50000L);
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("should use correct business units for pagination query")
        void shouldUseCorrectBusinessUnitsForPaginationQuery() {
            // Arrange
            List<String> customBusinessUnits = List.of("BU1", "BU2", "BU3");
            when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(customBusinessUnits);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(customBusinessUnits, testRequest, true);
        }

        @Test
        @DisplayName("should handle complex request with multiple search parameters")
        void shouldHandleComplexRequestWithMultipleSearchParameters() {
            // Arrange
            testRequest.setPoNumber("PO123");
            testRequest.setPartNumber("PART456");
            testRequest.setSupplier("SUPPLIER789");
            testRequest.setReleaseNumber(2L);
            testRequest.setPoLineNumber(3L);
            testRequest.setRequireTotalCount(true);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(2);
            assertThat(result.getTotalCount()).isEqualTo(50L);
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(mockBusinessUnits, testRequest, true);
        }

        @Test
        @DisplayName("should preserve original request object integrity")
        void shouldPreserveOriginalRequestObjectIntegrity() {
            // Arrange
            String originalPoNumber = testRequest.getPoNumber();
            String originalBusinessUnit = testRequest.getBusinessUnit();
            Boolean originalRequireTotalCount = testRequest.getRequireTotalCount();

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(testRequest.getPoNumber()).isEqualTo(originalPoNumber);
            assertThat(testRequest.getBusinessUnit()).isEqualTo(originalBusinessUnit);
            assertThat(testRequest.getRequireTotalCount()).isEqualTo(originalRequireTotalCount);
        }
    }

    @Nested
    @DisplayName("Response Structure Tests")
    class ResponseStructureTests {

        @Test
        @DisplayName("should return properly structured response DTO")
        void shouldReturnProperlyStructuredResponseDTO() {
            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).isNotNull();
            assertThat(result.getMessage()).isNull(); // Should be null for successful operations
            // Note: BaseDTO.getMessageType() automatically sets to ERROR when null, so we expect ERROR
            assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        @Test
        @DisplayName("should return response with correct DTO field mappings")
        void shouldReturnResponseWithCorrectDTOFieldMappings() {
            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(testRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(2);
            
            RiPoLineItemDTO firstItem = result.getPoLineItemList().get(0);
            assertThat(firstItem.getPoNumber()).isEqualTo("PO123");
            assertThat(firstItem.getReleaseNum()).isEqualTo(1L);
            assertThat(firstItem.getPoLine()).isEqualTo(1L);
            assertThat(firstItem.getPartNumber()).isEqualTo("PART123");
            assertThat(firstItem.getSupplier()).isEqualTo("SUPPLIER1");
            assertThat(firstItem.getBusinessUnit()).isEqualTo("TEST_BU");
        }
    }
}