package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.PoLineItemDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@DisplayName("LookupService Pagination Tests")
class LookupServicePaginationEnhancedTest extends BaseServiceTest {

    @Mock
    private PoLineItemDAO poLineItemDAO;
    
    @Mock
    private BusinessUnitDAO businessUnitDao;
    
    @Mock
    private BusinessUnitService businessUnitService;
    
    @InjectMocks
    private LookupService lookupService;

    private FindFormPoListRequestDTO requestDTO;
    private GBusinessUnit gBusinessUnit;
    private List<String> businessUnits;

    @BeforeEach
    void setUp() {
        requestDTO = createMockRequest();
        gBusinessUnit = createMockGBusinessUnit();
        businessUnits = Arrays.asList("BU1", "BU2");
        
        lenient().when(businessUnitDao.getGBusinessUnit(anyString())).thenReturn(gBusinessUnit);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(businessUnits);
    }

    @Nested
    @DisplayName("getPoNumberPerModuleWithPagination Tests")
    class GetPoNumberPerModuleWithPaginationTests {

        @Test
        @DisplayName("should return paginated response with total count when data exists")
        void shouldReturnPaginatedResponseWithTotalCountWhenDataExists() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(50L, 2);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(50L);
            assertThat(result.getPoLineItemList()).hasSize(2);
            assertThat(result.getPoLineItemList().get(0).getPoNumber()).isEqualTo("PO001");
            assertThat(result.getPoLineItemList().get(1).getPoNumber()).isEqualTo("PO002");
            
            verify(businessUnitDao).getGBusinessUnit(requestDTO.getBusinessUnit());
            verify(businessUnitService).getBusinessUnitList(requestDTO.getBusinessUnit());
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should return empty response when no data exists")
        void shouldReturnEmptyResponseWhenNoDataExists() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(0L, 0);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(0L);
            assertThat(result.getPoLineItemList()).isEmpty();
            
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should handle activeBySiteCode when GBusinessUnit has activate supplier by site code")
        void shouldHandleActiveBySiteCodeWhenGBusinessUnitHasActivateSupplierBySiteCode() {
            // Arrange
            gBusinessUnit.setActivateSupplierBySiteCode("T");
            when(businessUnitDao.getGBusinessUnit(anyString())).thenReturn(gBusinessUnit);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(25L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), eq(true)))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(25L);
            
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, true);
        }

        @Test
        @DisplayName("should use activeBySiteCode false when GBusinessUnit does not have activate supplier setting")
        void shouldUseActiveBySiteCodeFalseWhenGBusinessUnitDoesNotHaveActivateSupplierSetting() {
            // Arrange
            gBusinessUnit.setActivateSupplierBySiteCode("F");  // Not "T"
            when(businessUnitDao.getGBusinessUnit(anyString())).thenReturn(gBusinessUnit);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(15L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), eq(false)))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(15L);
            
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should handle null GBusinessUnit gracefully")
        void shouldHandleNullGBusinessUnitGracefully() {
            // Arrange
            when(businessUnitDao.getGBusinessUnit(anyString())).thenReturn(null);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(10L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), eq(false)))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(10L);
            
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should handle large result sets correctly")
        void shouldHandleLargeResultSetsCorrectly() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(1000L, 50);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(1000L);
            assertThat(result.getPoLineItemList()).hasSize(50);
            
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should pass through all request parameters to DAO")
        void shouldPassThroughAllRequestParametersToDAO() {
            // Arrange
            requestDTO.setPoNumber("PO123");
            requestDTO.setPartNumber("PART456");
            requestDTO.setSupplier("SUPPLIER789");
            requestDTO.setExportingData(true);
            
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("take", "25");
            loadOptions.put("skip", "50");
            requestDTO.setLoadOptions(loadOptions);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(100L, 25);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(100L);
            
            // Verify the exact same request object was passed to DAO
            verify(poLineItemDAO).getPoNumberPerModuleWithPagination(businessUnits, requestDTO, false);
        }

        @Test
        @DisplayName("should preserve DTO field values in response")
        void shouldPreserveDTOFieldValuesInResponse() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> daoResult = createDetailedMockDAOResult();
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(daoResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getPoLineItemList()).hasSize(1);
            
            RiPoLineItemDTO item = result.getPoLineItemList().get(0);
            assertThat(item.getPoNumber()).isEqualTo("PO123");
            assertThat(item.getReleaseNum()).isEqualTo(1L);
            assertThat(item.getPoLine()).isEqualTo(1L);
            assertThat(item.getPartNumber()).isEqualTo("PART123");
            assertThat(item.getSupplier()).isEqualTo("SUPPLIER123");
            assertThat(item.getRouteCode()).isEqualTo("ROUTE123");
            assertThat(item.getBusinessUnit()).isEqualTo("BU1");
            assertThat(item.getCommodity()).isEqualTo("COMM123");
            assertThat(item.getPartGroup()).isEqualTo("GROUP123");
            assertThat(item.getSiteCode()).isEqualTo("SITE123");
            assertThat(item.getPartRevision()).isEqualTo("REV123");
        }
    }

    @Nested
    @DisplayName("Error Handling and Edge Cases")
    class ErrorHandlingAndEdgeCasesTests {

        @Test
        @DisplayName("should handle empty DAO result map gracefully")
        void shouldHandleEmptyDAOResultMapGracefully() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> emptyResult = new HashMap<>();
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(emptyResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(0L);
            assertThat(result.getPoLineItemList()).isEmpty();
        }

        @Test
        @DisplayName("should handle empty DAO result gracefully")
        void shouldHandleEmptyDAOResultGracefully() {
            // Arrange - DAO returns empty map instead of null (resultMap cannot be null according to codebase)
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(new HashMap<>());

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getTotalCount()).isEqualTo(0L);
            assertThat(result.getPoLineItemList()).isEmpty();
        }

        @Test
        @DisplayName("should handle exception from business unit service")
        void shouldHandleExceptionFromBusinessUnitService() {
            // Arrange
            when(businessUnitService.getBusinessUnitList(anyString())).thenThrow(new RuntimeException("Business unit error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                lookupService.getPoNumberPerModuleWithPagination(requestDTO);
            });
        }

        @Test
        @DisplayName("should handle exception from DAO layer")
        void shouldHandleExceptionFromDAOLayer() {
            // Arrange
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenThrow(new RuntimeException("DAO error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                lookupService.getPoNumberPerModuleWithPagination(requestDTO);
            });
        }

        @Test
        @DisplayName("should handle null request parameter")
        void shouldHandleNullRequestParameter() {
            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                lookupService.getPoNumberPerModuleWithPagination(null);
            });
        }

        @Test
        @DisplayName("should handle multiple entries in DAO result map")
        void shouldHandleMultipleEntriesInDAOResultMap() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> multiEntryResult = new HashMap<>();
            multiEntryResult.put(10L, createMockPoLineItemList(1));
            multiEntryResult.put(20L, createMockPoLineItemList(2));
            
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(eq(businessUnits), eq(requestDTO), anyBoolean()))
                .thenReturn(multiEntryResult);

            // Act
            FindFormPoListResponseDTO result = lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            assertThat(result).isNotNull();
            // Should pick the first entry (implementation behavior)
            assertThat(result.getTotalCount()).isIn(10L, 20L);
            assertThat(result.getPoLineItemList()).isNotEmpty();
        }
    }

    @Nested
    @DisplayName("Integration with Dependencies")
    class IntegrationWithDependenciesTests {

        @Test
        @DisplayName("should call business unit DAO with correct parameter")
        void shouldCallBusinessUnitDAOWithCorrectParameter() {
            // Arrange
            String testBusinessUnit = "TEST_BU_123";
            requestDTO.setBusinessUnit(testBusinessUnit);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(5L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(any(), any(), anyBoolean())).thenReturn(daoResult);

            // Act
            lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            verify(businessUnitDao).getGBusinessUnit(testBusinessUnit);
        }

        @Test
        @DisplayName("should call business unit service with correct parameter")
        void shouldCallBusinessUnitServiceWithCorrectParameter() {
            // Arrange
            String testBusinessUnit = "TEST_BU_456";
            requestDTO.setBusinessUnit(testBusinessUnit);
            
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(5L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(any(), any(), anyBoolean())).thenReturn(daoResult);

            // Act
            lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert
            verify(businessUnitService).getBusinessUnitList(testBusinessUnit);
        }

        @Test
        @DisplayName("should maintain correct call order to dependencies")
        void shouldMaintainCorrectCallOrderToDependencies() {
            // Arrange
            Map<Long, List<RiPoLineItemDTO>> daoResult = createMockDAOResult(1L, 1);
            when(poLineItemDAO.getPoNumberPerModuleWithPagination(any(), any(), anyBoolean())).thenReturn(daoResult);

            // Act
            lookupService.getPoNumberPerModuleWithPagination(requestDTO);

            // Assert - Verify order of calls using InOrder
            var inOrder = inOrder(businessUnitDao, businessUnitService, poLineItemDAO);
            inOrder.verify(businessUnitDao).getGBusinessUnit(anyString());
            inOrder.verify(businessUnitService).getBusinessUnitList(anyString());
            inOrder.verify(poLineItemDAO).getPoNumberPerModuleWithPagination(any(), any(), anyBoolean());
        }
    }

    // Helper methods
    private FindFormPoListRequestDTO createMockRequest() {
        FindFormPoListRequestDTO request = new FindFormPoListRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setExportingData(false);
        request.setRequireTotalCount(true);
        return request;
    }

    private GBusinessUnit createMockGBusinessUnit() {
        GBusinessUnit gbu = new GBusinessUnit();
        gbu.setBusinessUnit("TEST_BU");
        gbu.setActivateSupplierBySiteCode("F");
        return gbu;
    }

    private Map<Long, List<RiPoLineItemDTO>> createMockDAOResult(Long totalCount, int itemCount) {
        Map<Long, List<RiPoLineItemDTO>> result = new HashMap<>();
        result.put(totalCount, createMockPoLineItemList(itemCount));
        return result;
    }

    private List<RiPoLineItemDTO> createMockPoLineItemList(int count) {
        List<RiPoLineItemDTO> items = new ArrayList<>();
        for (int i = 1; i <= count; i++) {
            RiPoLineItemDTO item = new RiPoLineItemDTO();
            item.setPoNumber("PO" + String.format("%03d", i));
            item.setReleaseNum((long) i);
            item.setPoLine((long) i);
            item.setPartNumber("PART" + String.format("%03d", i));
            item.setSupplier("SUPPLIER" + String.format("%03d", i));
            item.setRouteCode("ROUTE" + String.format("%03d", i));
            item.setBusinessUnit("BU" + i);
            item.setCommodity("COMM" + String.format("%03d", i));
            item.setPartGroup("GROUP" + String.format("%03d", i));
            item.setSiteCode("SITE" + String.format("%03d", i));
            item.setPartRevision("REV" + String.format("%03d", i));
            items.add(item);
        }
        return items;
    }

    private Map<Long, List<RiPoLineItemDTO>> createDetailedMockDAOResult() {
        Map<Long, List<RiPoLineItemDTO>> result = new HashMap<>();
        
        RiPoLineItemDTO item = new RiPoLineItemDTO();
        item.setPoNumber("PO123");
        item.setReleaseNum(1L);
        item.setPoLine(1L);
        item.setPartNumber("PART123");
        item.setSupplier("SUPPLIER123");
        item.setRouteCode("ROUTE123");
        item.setBusinessUnit("BU1");
        item.setCommodity("COMM123");
        item.setPartGroup("GROUP123");
        item.setSiteCode("SITE123");
        item.setPartRevision("REV123");
        
        result.put(1L, Arrays.asList(item));
        return result;
    }
}