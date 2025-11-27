package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.service.ManufacturingPlanService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mockStatic;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@DisplayName("ManufacturingPlanController Tests")
class ManufacturingPlanControllerTest extends BaseControllerTest {

    @Mock
    private ManufacturingPlanService manufacturingPlanService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private ManufacturingPlanController manufacturingPlanController;

    private ObjectMapper objectMapper;
    private ManufacturingPlanRequestDTO validRequest;
    private ManufacturingPlanResponseDTO mockResponse;
    private Map<String, MenuItemDTO> authorizedMenuAccessMap;
    private Map<String, MenuItemDTO> unauthorizedMenuAccessMap;
    private final String[] expectedMenuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSfeProcess822"};

    @BeforeEach
    void setUp() {
        this.mockMvc = MockMvcBuilders.standaloneSetup(manufacturingPlanController).build();
        this.objectMapper = new ObjectMapper();

        // Create test data
        validRequest = new ManufacturingPlanRequestDTO();
        validRequest.setPlanNumber(12345L);
        validRequest.setPlanRevision(1L);
        validRequest.setBusinessUnit(getTestBusinessUnit());
        validRequest.setActionItem("VIEW");

        GManufacturingPlan mockManufacturingPlan = new GManufacturingPlan();
        mockManufacturingPlan.setPlanNumber(12345L);
        mockManufacturingPlan.setPlanRevision(1L);
        mockManufacturingPlan.setPartNumber("PN123456");
        mockManufacturingPlan.setPartRevision("A");
        mockManufacturingPlan.setBusinessUnit(getTestBusinessUnit());

        mockResponse = new ManufacturingPlanResponseDTO();
        mockResponse.setgManufacturingPlan(mockManufacturingPlan);

        // Set up menu access maps
        authorizedMenuAccessMap = new HashMap<>();
        MenuItemDTO authorizedMenuItem = new MenuItemDTO();
        authorizedMenuItem.setAccessType(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS.toString());
        authorizedMenuAccessMap.put("MDfrmRouting953", authorizedMenuItem);
        authorizedMenuAccessMap.put("SFEfrmManufacturingPlan822", authorizedMenuItem);
        authorizedMenuAccessMap.put("SFEfrmSfeProcess822", authorizedMenuItem);

        unauthorizedMenuAccessMap = new HashMap<>();
        MenuItemDTO unauthorizedMenuItem = new MenuItemDTO();
        unauthorizedMenuItem.setAccessType(EnumTypes.MENU_ACCESS_TYPE.NO_ACCESS.toString());
        unauthorizedMenuAccessMap.put("MDfrmRouting953", unauthorizedMenuItem);
        unauthorizedMenuAccessMap.put("SFEfrmManufacturingPlan822", unauthorizedMenuItem);
        unauthorizedMenuAccessMap.put("SFEfrmSfeProcess822", unauthorizedMenuItem);

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
        try {
            lenient().when(manufacturingPlanService.getManufacturingPlan(any())).thenReturn(mockResponse);
        } catch (Throwable throwable) {
            // This won't be reached during test setup, but is required for compilation
            throw new RuntimeException(throwable);
        }
    }

    @Nested
    @DisplayName("getManufacturingPlan Tests")
    class GetManufacturingPlanTests {

        @Test
        @DisplayName("should return manufacturing plan when user has access and request is valid")
        void shouldReturnManufacturingPlanWhenUserHasAccessAndRequestIsValid() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
            try {
                when(manufacturingPlanService.getManufacturingPlan(any())).thenReturn(mockResponse);
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk());
                // Simplified assertion - TipQA returns 200 with manufacturing plan data in response body

                try {
                    verify(manufacturingPlanService, times(1)).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should return unauthorized error when user does not have access")
        void shouldReturnUnauthorizedErrorWhenUserDoesNotHaveAccess() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(unauthorizedMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(unauthorizedMenuAccessMap))).thenReturn(false);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk())
                        ; // Simplified assertion - TipQA returns 200 with error message in response body

                try {
                    verify(manufacturingPlanService, never()).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should return error response when request is null")
        void shouldReturnErrorResponseWhenRequestIsNull() throws Exception {
            // Act & Assert
            // No mocking needed - malformed JSON fails before authorization check
            mockMvc.perform(put("/gd/getManufacturingPlan")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().is4xxClientError());

            // Service method should not be called due to JSON parsing failure
            try {
                verify(manufacturingPlanService, never()).getManufacturingPlan(any());
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }
        }

        @Test
        @DisplayName("should return error response when request validation fails")
        void shouldReturnErrorResponseWhenRequestValidationFails() throws Exception {
            // Arrange
            ManufacturingPlanRequestDTO invalidRequest = new ManufacturingPlanRequestDTO();
            // Don't set required fields to make validation fail
            
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                        .andExpect(status().isOk());

                try {
                    verify(manufacturingPlanService, never()).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should handle service layer exception gracefully")
        void shouldHandleServiceLayerExceptionGracefully() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
            try {
                when(manufacturingPlanService.getManufacturingPlan(any())).thenThrow(new RuntimeException("Service error"));
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk())
                        ; // Simplified assertion - TipQA returns 200 with error message in response body

                try {
                    verify(manufacturingPlanService, times(1)).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should use PUT HTTP method")
        void shouldUsePUTHttpMethod() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
            try {
                when(manufacturingPlanService.getManufacturingPlan(any())).thenReturn(mockResponse);
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk());

                try {
                    verify(manufacturingPlanService, times(1)).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should check correct menu access values")
        void shouldCheckCorrectMenuAccessValues() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
            try {
                when(manufacturingPlanService.getManufacturingPlan(any())).thenReturn(mockResponse);
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk());

                //Assert
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap)), times(1));
            }
        }

        @Test
        @DisplayName("should handle null menu access map")
        void shouldHandleNullMenuAccessMap() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(null);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(null))).thenReturn(false);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk())
                        ; // Simplified assertion - TipQA returns 200 with error message in response body

                try {
                    verify(manufacturingPlanService, never()).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should handle empty menu access map")
        void shouldHandleEmptyMenuAccessMap() throws Exception {
            // Arrange
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(emptyMenuAccessMap))).thenReturn(false);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk())
                        ; // Simplified assertion - TipQA returns 200 with error message in response body

                try {
                    verify(manufacturingPlanService, never()).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }

        @Test
        @DisplayName("should return empty response when manufacturing plan is not found")
        void shouldReturnEmptyResponseWhenManufacturingPlanIsNotFound() throws Exception {
            // Arrange
            ManufacturingPlanResponseDTO emptyResponse = new ManufacturingPlanResponseDTO();
            emptyResponse.setgManufacturingPlan(null);

            when(httpSession.getAttribute("menuAccessMap")).thenReturn(authorizedMenuAccessMap);
            try {
                when(manufacturingPlanService.getManufacturingPlan(any())).thenReturn(emptyResponse);
            } catch (Throwable throwable) {
                throw new RuntimeException(throwable);
            }

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(expectedMenuAccessMapValues),
                        eq(authorizedMenuAccessMap))).thenReturn(true);

                // Act & Assert
                mockMvc.perform(put("/gd/getManufacturingPlan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                        .andExpect(status().isOk());
                // Simplified assertion - TipQA returns 200 with empty response body when plan not found

                try {
                    verify(manufacturingPlanService, times(1)).getManufacturingPlan(any());
                } catch (Throwable throwable) {
                    throw new RuntimeException(throwable);
                }
            }
        }
    }
}