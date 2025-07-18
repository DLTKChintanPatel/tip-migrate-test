package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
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

import java.sql.Clob;
import java.sql.SQLException;
import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@DisplayName("CustomDataCaptureService Tests")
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
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList("BU001", "BU002"));
        lenient().when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList("BU001", "BU002", "BU003"));
    }

    @Nested
    @DisplayName("findCutomElementsPagination Tests")
    class FindCutomElementsPaginationTests {

        @Test
        @DisplayName("should return paginated custom elements successfully")
        void shouldReturnPaginatedCustomElementsSuccessfully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    eq(session), eq("Test"), eq("TEXT"), any(List.class),
                    eq("T"), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq("LEVEL1"),
                    eq(true), eq(null), eq(null), eq(null), eq(null),
                    any(Map.class), eq(null)
            )).thenReturn(resultMap);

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
                    eq(session), eq("Test"), eq("TEXT"), any(List.class),
                    eq("T"), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq("LEVEL1"),
                    eq(true), eq(null), eq(null), eq(null), eq(null),
                    any(Map.class), eq(null)
            );
        }

        @Test
        @DisplayName("should return empty response when no elements found")
        void shouldReturnEmptyResponseWhenNoElementsFound() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            Map<Long, List<GUiElements>> resultMap = new HashMap<>();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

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
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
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
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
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
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(2);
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
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            
            verify(customElementDao, times(1)).findCustomElementsPagination(
                    eq(session), eq("Test"), eq("TEXT"), any(List.class),
                    eq("T"), eq("T"), eq("T"), eq("T"), eq("T"), eq("T"),
                    eq("T"), eq("T"), eq("T"), eq("T"), eq("T"), eq("T"),
                    eq("T"), eq("T"), eq("T"), eq("T"), eq("LEVEL1"),
                    eq(true), eq(null), eq(null), eq(null), eq(null),
                    any(Map.class), eq(null)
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
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(2);
        }

        @Test
        @DisplayName("should handle CLOB attributes conversion correctly")
        void shouldHandleClobAttributesConversionCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            GUiElements element = new GUiElements();
            element.setElementId("ELEM001");
            element.setLabel("Test Element");
            element.setElementType("TEXT");
            element.setAttributes(clob);
            
            when(clob.getSubString(1, (int) clob.length())).thenReturn("test attributes");
            when(clob.length()).thenReturn(15L);
            
            Map<Long, List<GUiElements>> resultMap = new HashMap<>();
            resultMap.put(100L, Arrays.asList(element));
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(1);
            assertThat(response.getCustomElements().get(0).getAttributes()).isEqualTo("test attributes");
        }

        @Test
        @DisplayName("should handle null CLOB attributes gracefully")
        void shouldHandleNullClobAttributesGracefully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            GUiElements element = new GUiElements();
            element.setElementId("ELEM001");
            element.setLabel("Test Element");
            element.setElementType("TEXT");
            element.setAttributes(null);
            
            Map<Long, List<GUiElements>> resultMap = new HashMap<>();
            resultMap.put(100L, Arrays.asList(element));
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(1);
            assertThat(response.getCustomElements().get(0).getAttributes()).isNull();
        }

        @Test
        @DisplayName("should handle export data flag correctly")
        void shouldHandleExportDataFlagCorrectly() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setExportingData(true);
            
            Map<Long, List<GUiElements>> resultMap = createMockResultMap();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), eq(true)
            )).thenReturn(resultMap);

            // Act
            FindCustomElementsResponseDTO response = customDataCaptureService.findCutomElementsPagination(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getTotalCount()).isEqualTo(100L);
            assertThat(response.getCustomElements()).hasSize(2);
            
            verify(customElementDao, times(1)).findCustomElementsPagination(
                    eq(session), eq("Test"), eq("TEXT"), any(List.class),
                    eq("T"), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq(null), eq(null),
                    eq(null), eq(null), eq(null), eq(null), eq("LEVEL1"),
                    eq(true), eq(null), eq(null), eq(null), eq(null),
                    any(Map.class), eq(true)
            );
        }

        @Test
        @DisplayName("should handle DAO exception gracefully")
        void shouldHandleDAOExceptionGracefully() throws SQLException {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            when(customElementDao.findCustomElementsPagination(
                    any(Session.class), anyString(), anyString(), any(List.class),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), anyString(), anyString(),
                    anyBoolean(), anyString(), anyString(), anyString(), anyString(),
                    any(Map.class), any()
            )).thenThrow(new SQLException("Database connection failed"));

            // Act & Assert
            assertThatThrownBy(() -> customDataCaptureService.findCutomElementsPagination(request))
                    .isInstanceOf(SQLException.class)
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
            when(clob.getSubString(1, (int) clob.length())).thenReturn("test attributes");
            when(clob.length()).thenReturn(15L);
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