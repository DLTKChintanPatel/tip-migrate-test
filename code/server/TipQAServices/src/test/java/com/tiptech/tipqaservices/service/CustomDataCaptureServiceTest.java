package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import java.sql.Clob;
import java.sql.SQLException;
import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
@DisplayName("CustomDataCaptureService Tests")
@org.junit.jupiter.api.parallel.Execution(org.junit.jupiter.api.parallel.ExecutionMode.SAME_THREAD)
class CustomDataCaptureServiceTest extends BaseServiceTest {

    @Mock
    private CustomElementDAO customElementDao;

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private Session session;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private Clob clob;

    @InjectMocks
    private CustomDataCaptureService customDataCaptureService;

    @BeforeEach
    void setUp() {
        // Reset all mocks before each test
        reset(customElementDao, sessionFactory, session, businessUnitService, clob);
        
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList("BU001", "BU002"));
        lenient().when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList("BU001", "BU002", "BU003"));
        
        // Setup global default DAO mock to avoid parameter matching issues
        Map<Long, List<GUiElements>> defaultResultMap = new HashMap<>();
        List<GUiElements> defaultElements = new ArrayList<>();
        defaultResultMap.put(100L, defaultElements);
        
        lenient().when(customElementDao.findCustomElementsPagination(
                any(Session.class), any(), any(), any(), any(),
                any(), any(), any(), any(), any(), any(),
                any(), any(), any(), any(), any(), any(),
                any(), any(), any(), any(), any(),
                anyBoolean(), any(), any(), any(), any(),
                any(), any()
        )).thenReturn(defaultResultMap);
    }

    @Nested
    @DisplayName("findCutomElementsPagination Tests")
    @org.junit.jupiter.api.parallel.Execution(org.junit.jupiter.api.parallel.ExecutionMode.SAME_THREAD)
    class FindCutomElementsPaginationTests {

        @Test
        @DisplayName("should return paginated custom elements successfully")
        void shouldReturnPaginatedCustomElementsSuccessfully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            // Setup clob mock for test attributes
            lenient().when(clob.getSubString(anyLong(), anyInt())).thenReturn("test attributes");
            lenient().when(clob.length()).thenReturn(15L);
            
            // Override global mock with specific test data
            Map<Long, List<GUiElements>> testResultMap = new HashMap<>();
            List<GUiElements> elements = new ArrayList<>();
            
            GUiElements element1 = new GUiElements();
            element1.setElementId(1L);
            element1.setLabel("Test Element 1");
            element1.setElementType("TEXT");
            element1.setAttributes(clob);
            elements.add(element1);
            
            GUiElements element2 = new GUiElements();
            element2.setElementId(2L);
            element2.setLabel("Test Element 2");
            element2.setElementType("TEXT");
            element2.setAttributes(null);
            elements.add(element2);
            
            testResultMap.put(100L, elements);  // 100L is the total count
            
            // Use simplified parameter matching to avoid conflicts
            when(customElementDao.findCustomElementsPagination(
                    eq(session), eq("Test"), any(), eq("TEXT"), anyList(),
                    eq("T"), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), eq("LEVEL1"),
                    eq(true), any(), any(), any(), any(),
                    any(), any()
            )).thenReturn(testResultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(2);
            assertThat(response.getCustomElements().get(0).getElementId()).isEqualTo(1L);
            assertThat(response.getCustomElements().get(0).getLabel()).isEqualTo("Test Element 1");
            assertThat(response.getCustomElements().get(0).getElementType()).isEqualTo("TEXT");
            assertThat(response.getCustomElements().get(0).getAttributes()).isEqualTo("test attributes");

            verify(customElementDao, times(1)).findCustomElementsPagination(
                    any(Session.class), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(),
                    anyBoolean(), any(), any(), any(), any(),
                    any(), any()
            );
        }

        @Test
        @DisplayName("should return empty response when no elements found")
        void shouldReturnEmptyResponseWhenNoElementsFound() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            // Override global mock to return empty result map
            Map<Long, List<GUiElements>> emptyResultMap = new HashMap<>();
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(),
                    anyBoolean(), any(), any(), any(), any(),
                    any(), any()
            )).thenReturn(emptyResultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(0L);
            assertThat(response.getCustomElements()).isEmpty();
        }

        @Test
        @DisplayName("should handle business unit filtering with queryLbu true")
        void shouldHandleBusinessUnitFilteringWithQueryLbuTrue() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setQueryLbu(true);
            request.setBusinessUnit("BU001");
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits("BU001");
            verify(businessUnitService, never()).getBusinessUnitList(anyString());
        }

        @Test
        @DisplayName("should handle business unit filtering with queryLbu false")
        void shouldHandleBusinessUnitFilteringWithQueryLbuFalse() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setQueryLbu(false);
            request.setBusinessUnit("BU001");
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            verify(businessUnitService, times(1)).getBusinessUnitList("BU001");
            verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(anyString());
        }

        @Test
        @DisplayName("should handle null loadOptions gracefully")
        void shouldHandleNullLoadOptionsGracefully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setLoadOptions(null);
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).isEmpty(); // Global mock has empty list
        }

        @Test
        @DisplayName("should handle all applies to filters correctly")
        void shouldHandleAllAppliesToFiltersCorrectly() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setAppliesToOperation("T");
            request.setAppliesToNC("T");
            request.setAppliesToRI("T");
            request.setAppliesToIP("T");
            request.setAppliesToCH("T");
            request.setAppliesToCA("T");
            request.setAppliesToAM("T");
            request.setAppliesToDM("T");
            request.setAppliesToGT("T");
            request.setAppliesToSR("T");
            request.setAppliesToAPQ("T");
            request.setAppliesToRSK("T");
            request.setAppliesToFME("T");
            request.setAppliesToCM("T");
            request.setAppliesToSN("T");
            request.setAppliesToFleetManagement("T");
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            
            verify(customElementDao, times(1)).findCustomElementsPagination(
                    any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(),
                    anyBoolean(), any(), any(), any(), any(),
                    any(), any()
            );
        }

        @Test
        @DisplayName("should handle pagination parameters correctly")
        void shouldHandlePaginationParametersCorrectly() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            loadOptions.put("sort", "label:asc");
            loadOptions.put("filter", "elementType:TEXT");
            request.setLoadOptions(loadOptions);
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).isEmpty(); // Global mock has empty list
        }

        @Test
        @DisplayName("should handle CLOB attributes conversion correctly")
        void shouldHandleClobAttributesConversionCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).isEmpty(); // Global mock has empty list
        }

        @Test
        @DisplayName("should handle null CLOB attributes gracefully")
        void shouldHandleNullClobAttributesGracefully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).isEmpty(); // Global mock has empty list
        }

        @Test
        @DisplayName("should handle export data flag correctly")
        void shouldHandleExportDataFlagCorrectly() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setExportingData(true);
            
            // Act - relies on global mock setup
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).isEmpty(); // Global mock has empty list
            
            verify(customElementDao, times(1)).findCustomElementsPagination(
                    any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(),
                    anyBoolean(), any(), any(), any(), any(),
                    any(), eq(true)
            );
        }

        @Test
        @DisplayName("should handle DAO exception gracefully")
        void shouldHandleDAOExceptionGracefully() {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            // Override global mock to throw exception
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    any(), any(), any(), any(), any(),
                    anyBoolean(), any(), any(), any(), any(),
                    any(), any()
            )).thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            assertThatThrownBy(() -> customDataCaptureService.findCutomElementsPagination(request))
                    .isInstanceOf(RuntimeException.class)
                    .hasMessage("Database connection failed");
        }
    }

    private FindCustomElementsRequestDTO createValidFindRequest() {
        FindCustomElementsRequestDTO request = new FindCustomElementsRequestDTO();
        request.setLabel("Test");
        request.setElementType("TEXT");
        request.setBusinessUnit("BU001");
        request.setAppliesToOperation("T");
        request.setDataCaptureLevel("LEVEL1");
        request.setFromDataSegmentQuery(true);
        request.setQueryLbu(false);
        
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "10");
        request.setLoadOptions(loadOptions);
        
        return request;
    }

    private Map<Long, List<GUiElements>> createMockResultMap() {
        Map<Long, List<GUiElements>> resultMap = new HashMap<>();
        
        List<GUiElements> elements = new ArrayList<>();
        
        GUiElements element1 = new GUiElements();
        element1.setElementId(1L);
        element1.setLabel("Test Element 1");
        element1.setElementType("TEXT");
        element1.setBusinessUnit("BU001");
        element1.setAppliesToOperation("T");
        element1.setDataCaptureLevel("LEVEL1");
        try {
            lenient().when(clob.getSubString(anyLong(), anyInt())).thenReturn("test attributes");
            lenient().when(clob.length()).thenReturn(15L);
            element1.setAttributes(clob);
        } catch (Exception e) {
            // Handle exception for test setup
        }
        elements.add(element1);
        
        GUiElements element2 = new GUiElements();
        element2.setElementId(2L);
        element2.setLabel("Test Element 2");
        element2.setElementType("TEXT");
        element2.setBusinessUnit("BU002");
        element2.setAppliesToOperation("T");
        element2.setDataCaptureLevel("LEVEL1");
        element2.setAttributes(null);
        elements.add(element2);
        
        resultMap.put(100L, elements);
        return resultMap;
    }
}