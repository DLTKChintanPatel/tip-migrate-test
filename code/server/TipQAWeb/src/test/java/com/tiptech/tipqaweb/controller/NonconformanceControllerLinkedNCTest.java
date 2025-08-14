package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetLinkedNCCountResponseDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import jakarta.servlet.http.HttpSession;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mockStatic;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("NonconformanceController Linked NC Tests")
class NonconformanceControllerLinkedNCTest extends BaseControllerTest {

    @Mock
    private NonconformanceService nonconformanceService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private NonconformanceController nonconformanceController;

    private Map<String, MenuItemDTO> menuAccessMap;

    @BeforeEach
    void setUp() {
        menuAccessMap = new HashMap<>();
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType("E");
        menuAccessMap.put("IPfrmIpInspect4", menuItem);
        menuAccessMap.put("IPfrmIpFirstReceipt121", menuItem);
        menuAccessMap.put("RIfrmRIInspect2", menuItem);
        menuAccessMap.put("RIfrmRiFirstArticle70", menuItem);
    }

    @Nested
    @DisplayName("getOpenLinkedNCCount() method tests")
    class GetOpenLinkedNCCountTests {

        @Test
        @DisplayName("Should return linked NC count when user has valid access")
        void shouldReturnLinkedNCCount_WhenUserHasValidAccess() {
            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                // Given
                GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
                request.setBusinessUnit("TEST_BU");
                request.setModLinkSN(12345L);
                request.setModLinkFrom("IP");

                GetLinkedNCCountResponseDTO expectedResponse = new GetLinkedNCCountResponseDTO();
                expectedResponse.setLinkedNcCount(3L);

                when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
                when(nonconformanceService.getTotalLinkedNC(request)).thenReturn(expectedResponse);
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                )).thenReturn(true);

                ReflectionTestUtils.setField(nonconformanceController, "httpSession", httpSession);

                // When
                GetLinkedNCCountResponseDTO result = nonconformanceController.getOpenLinkedNCCount(request);

                // Then
                assertThat(result).isNotNull();
                assertThat(result.getLinkedNcCount()).isEqualTo(3L);
                verify(nonconformanceService, times(1)).getTotalLinkedNC(request);
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                ), times(1));
            }
        }

        @Test
        @DisplayName("Should return error response when user lacks access")
        void shouldReturnErrorResponse_WhenUserLacksAccess() {
            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                // Given
                GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
                request.setBusinessUnit("TEST_BU");
                request.setModLinkSN(12345L);
                request.setModLinkFrom("IP");

                when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                )).thenReturn(false);

                ReflectionTestUtils.setField(nonconformanceController, "httpSession", httpSession);

                // When
                GetLinkedNCCountResponseDTO result = nonconformanceController.getOpenLinkedNCCount(request);

                // Then
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).contains("Unauthorized Access");
                verify(nonconformanceService, times(0)).getTotalLinkedNC(any());
            }
        }

        @Test
        @DisplayName("Should return error response when request validation fails")
        void shouldReturnErrorResponse_WhenRequestValidationFails() {
            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                // Given
                GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
                // Not setting required fields to make validation fail

                when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                )).thenReturn(true);

                ReflectionTestUtils.setField(nonconformanceController, "httpSession", httpSession);

                // When
                GetLinkedNCCountResponseDTO result = nonconformanceController.getOpenLinkedNCCount(request);

                // Then
                assertThat(result).isNotNull();
                verify(nonconformanceService, times(0)).getTotalLinkedNC(any());
            }
        }

        @Test
        @DisplayName("Should handle service exceptions gracefully")
        void shouldHandleServiceExceptionsGracefully() {
            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                // Given
                GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
                request.setBusinessUnit("TEST_BU");
                request.setModLinkSN(12345L);
                request.setModLinkFrom("IP");

                when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
                when(nonconformanceService.getTotalLinkedNC(request))
                        .thenThrow(new RuntimeException("Database connection failed"));
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                )).thenReturn(true);

                ReflectionTestUtils.setField(nonconformanceController, "httpSession", httpSession);

                // When
                GetLinkedNCCountResponseDTO result = nonconformanceController.getOpenLinkedNCCount(request);

                // Then
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).contains("Database connection failed");
                verify(nonconformanceService, times(1)).getTotalLinkedNC(request);
            }
        }

        @Test
        @DisplayName("Should handle null request appropriately")
        void shouldHandleNullRequest() {
            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                // Given
                when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        eq(menuAccessMap)
                )).thenReturn(true);

                ReflectionTestUtils.setField(nonconformanceController, "httpSession", httpSession);

                // When
                GetLinkedNCCountResponseDTO result = nonconformanceController.getOpenLinkedNCCount(null);

                // Then
                assertThat(result).isNull();
                verify(nonconformanceService, times(0)).getTotalLinkedNC(any());
            }
        }
    }
}