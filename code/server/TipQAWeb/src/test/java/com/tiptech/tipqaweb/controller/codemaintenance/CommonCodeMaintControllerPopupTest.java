package com.tiptech.tipqaweb.controller.codemaintenance;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;

import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@DisplayName("CommonCodeMaintController Popup Tests")
class CommonCodeMaintControllerPopupTest extends BaseControllerTest {

    @Mock
    private CommonCodeMaintService commonCodeMaintService;

    @Mock
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private CommonCodeMaintController commonCodeMaintController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;
    private Map<String, MenuItemDTO> menuAccessMap;
    private String[] menuAccessMapValues;

    @BeforeEach
    void setUp() {
        // Inject the mocked httpSession into the controller
        ReflectionTestUtils.setField(commonCodeMaintController, "httpSession", httpSession);
        
        mockMvc = MockMvcBuilders.standaloneSetup(commonCodeMaintController)
                .setControllerAdvice() // Add exception handling
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        objectMapper = new ObjectMapper();
        
        // Setup menu access map
        menuAccessMap = new HashMap<>();
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS.name());
        menuAccessMap.put("TEST_MENU", menuItem);

        menuAccessMapValues = new String[]{"TEST_MENU"};
        
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
        lenient().when(tipPopupMapUtilService.getTipPopupMenuAccessKeyList()).thenReturn(createMockMenuAccessKeyList());
    }

    private Map<Long, String[]> createMockMenuAccessKeyList() {
        Map<Long, String[]> menuAccessKeyList = new HashMap<>();
        menuAccessKeyList.put(1L, new String[]{"TEST_MENU"});
        menuAccessKeyList.put(2L, new String[]{"TEST_MENU"});
        return menuAccessKeyList;
    }

    @Nested
    @DisplayName("getTipPopupData Endpoint Tests")
    class GetTipPopupDataTests {

        @Test
        @DisplayName("should successfully retrieve popup data for supported NC module")
        void shouldSuccessfullyRetrievePopupDataForSupportedNcModule() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setModuleSn(12345L);

            TipPopupRequestResponseDTO expectedResponse = new TipPopupRequestResponseDTO();
            expectedResponse.setMessage("Data retrieved successfully");

            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Data retrieved successfully")));

                // Verify business logic
                verify(commonCodeMaintService, times(1)).getTipPopupData(any(TipPopupRequestDTO.class));
                verify(tipPopupMapUtilService, times(1)).getTipPopupMenuAccessKeyList();
            }
        }

        @Test
        @DisplayName("should successfully retrieve popup data for supported CA module")
        void shouldSuccessfullyRetrievePopupDataForSupportedCaModule() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("CA");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setModuleSn(12345L);

            TipPopupRequestResponseDTO expectedResponse = new TipPopupRequestResponseDTO();
            expectedResponse.setMessage("CA popup data retrieved");

            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("CA popup data retrieved")));

                // Verify business logic - CA module should be processed
                verify(commonCodeMaintService, times(1)).getTipPopupData(any(TipPopupRequestDTO.class));
            }
        }

        @Test
        @DisplayName("should successfully retrieve popup data for supported CH module")
        void shouldSuccessfullyRetrievePopupDataForSupportedChModule() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("CH");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setModuleSn(12345L);

            TipPopupRequestResponseDTO expectedResponse = new TipPopupRequestResponseDTO();
            expectedResponse.setMessage("CH popup data retrieved");

            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("CH popup data retrieved")));

                // Verify business logic - CH module should be processed
                verify(commonCodeMaintService, times(1)).getTipPopupData(any(TipPopupRequestDTO.class));
            }
        }

        @Test
        @DisplayName("should successfully retrieve popup data for supported AM module")
        void shouldSuccessfullyRetrievePopupDataForSupportedAmModule() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("AM");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setModuleSn(12345L);

            TipPopupRequestResponseDTO expectedResponse = new TipPopupRequestResponseDTO();
            expectedResponse.setMessage("AM popup data retrieved");

            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("AM popup data retrieved")));

                // Verify business logic - AM module should be processed
                verify(commonCodeMaintService, times(1)).getTipPopupData(any(TipPopupRequestDTO.class));
            }
        }

        @Test
        @DisplayName("should return error for unsupported module")
        void shouldReturnErrorForUnsupportedModule() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("UNSUPPORTED");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");

            // When & Then
            mockMvc.perform(put("/getTipPopupData")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Module not supported")));

            // Verify business logic - service should not be called for unsupported modules
            verify(commonCodeMaintService, never()).getTipPopupData(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should return error for unauthorized access")
        void shouldReturnErrorForUnauthorizedAccess() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(false);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Unauthorized Access")));

                // Verify business logic - service should not be called for unauthorized access
                verify(commonCodeMaintService, never()).getTipPopupData(any(TipPopupRequestDTO.class));
            }
        }

        @Test
        @DisplayName("should handle service exceptions gracefully")
        void shouldHandleServiceExceptionsGracefully() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");

            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenThrow(new RuntimeException("Service unavailable"));

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Service unavailable")));

                // Verify business logic - exception should be handled gracefully
                verify(commonCodeMaintService, times(1)).getTipPopupData(any(TipPopupRequestDTO.class));
            }
        }
    }

    @Nested
    @DisplayName("saveTipPopupData Endpoint Tests")
    class SaveTipPopupDataTests {

        @Test
        @DisplayName("should successfully save popup data for supported NC module")
        void shouldSuccessfullySavePopupDataForSupportedNcModule() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);

            BaseDTO expectedResponse = new BaseDTO();
            expectedResponse.setMessage("Data saved successfully");

            when(commonCodeMaintService.saveTipPopupData(any(TipPopupRequestResponseDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Data saved successfully")));

                // Verify business logic
                verify(commonCodeMaintService, times(1)).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
                verify(tipPopupMapUtilService, times(1)).getTipPopupMenuAccessKeyList();
            }
        }

        @Test
        @DisplayName("should successfully save popup data for supported CA module")
        void shouldSuccessfullySavePopupDataForSupportedCaModule() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("CA");
            request.setPopupId(1L);

            BaseDTO expectedResponse = new BaseDTO();
            expectedResponse.setMessage("CA popup data saved");

            when(commonCodeMaintService.saveTipPopupData(any(TipPopupRequestResponseDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("CA popup data saved")));

                // Verify business logic - CA module should be processed
                verify(commonCodeMaintService, times(1)).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
            }
        }

        @Test
        @DisplayName("should successfully save popup data for supported CH module")
        void shouldSuccessfullySavePopupDataForSupportedChModule() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("CH");
            request.setPopupId(1L);

            BaseDTO expectedResponse = new BaseDTO();
            expectedResponse.setMessage("CH popup data saved");

            when(commonCodeMaintService.saveTipPopupData(any(TipPopupRequestResponseDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("CH popup data saved")));

                // Verify business logic - CH module should be processed
                verify(commonCodeMaintService, times(1)).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
            }
        }

        @Test
        @DisplayName("should successfully save popup data for supported AM module")
        void shouldSuccessfullySavePopupDataForSupportedAmModule() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("AM");
            request.setPopupId(1L);

            BaseDTO expectedResponse = new BaseDTO();
            expectedResponse.setMessage("AM popup data saved");

            when(commonCodeMaintService.saveTipPopupData(any(TipPopupRequestResponseDTO.class)))
                    .thenReturn(expectedResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("AM popup data saved")));

                // Verify business logic - AM module should be processed
                verify(commonCodeMaintService, times(1)).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
            }
        }

        @Test
        @DisplayName("should return error for unsupported module")
        void shouldReturnErrorForUnsupportedModule() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("UNSUPPORTED");
            request.setPopupId(1L);

            // When & Then
            mockMvc.perform(put("/saveTipPopupData")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Module not supported")));

            // Verify business logic - service should not be called for unsupported modules
            verify(commonCodeMaintService, never()).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
        }

        @Test
        @DisplayName("should return error for unauthorized access - insufficient edit permissions")
        void shouldReturnErrorForUnauthorizedAccessInsufficientEditPermissions() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(false);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Unauthorized Access")));

                // Verify business logic - service should not be called for unauthorized access
                verify(commonCodeMaintService, never()).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
            }
        }

        @Test
        @DisplayName("should handle service exceptions gracefully")
        void shouldHandleServiceExceptionsGracefully() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);

            when(commonCodeMaintService.saveTipPopupData(any(TipPopupRequestResponseDTO.class)))
                    .thenThrow(new RuntimeException("Database connection failed"));

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When & Then
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Database connection failed")));

                // Verify business logic - exception should be handled gracefully
                verify(commonCodeMaintService, times(1)).saveTipPopupData(any(TipPopupRequestResponseDTO.class));
            }
        }
    }

    @Nested
    @DisplayName("Security and Authorization Tests")
    class SecurityAndAuthorizationTests {

        @Test
        @DisplayName("should validate menu access for popup retrieval")
        void shouldValidateMenuAccessForPopupRetrieval() throws Exception {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk());

                // Then - verify access validation was called
                mockedStringHelper.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        any(String[].class),
                        any(Map.class)), times(1));
            }
        }

        @Test
        @DisplayName("should validate menu access for popup saving")
        void shouldValidateMenuAccessForPopupSaving() throws Exception {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)))
                        .thenReturn(true);

                // When
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk());

                // Then - verify access validation was called
                mockedStringHelper.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                        any(String[].class),
                        any(Map.class)), times(1));
            }
        }

        @Test
        @DisplayName("should require higher permissions for saving than retrieving")
        void shouldRequireHigherPermissionsForSavingThanRetrieving() throws Exception {
            // Given
            TipPopupRequestDTO getRequest = new TipPopupRequestDTO();
            getRequest.setModuleName("NC");
            getRequest.setPopupId(1L);
            getRequest.setBusinessUnit("TEST_BU");

            TipPopupRequestResponseDTO saveRequest = new TipPopupRequestResponseDTO();
            saveRequest.setModuleType("NC");
            saveRequest.setPopupId(1L);

            TipPopupRequestResponseDTO getResponse = new TipPopupRequestResponseDTO();
            getResponse.setMessage("Data retrieved successfully");
            
            when(commonCodeMaintService.getTipPopupData(any(TipPopupRequestDTO.class)))
                    .thenReturn(getResponse);

            try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
                // Setup for get request - VIEW_ONLY_ACCESS is sufficient
                // Use lenient mocking to allow any parameter combinations
                mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                        any(EnumTypes.MENU_ACCESS_TYPE.class),
                        any(String[].class),
                        any(Map.class)))
                        .thenAnswer(invocation -> {
                            EnumTypes.MENU_ACCESS_TYPE accessType = invocation.getArgument(0);
                            // Return true for VIEW_ONLY_ACCESS, false for EDIT_ACCESS
                            return accessType == EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS;
                        });

                // When & Then - Get should succeed with VIEW_ONLY_ACCESS
                mockMvc.perform(put("/getTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(getRequest)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Data retrieved successfully")));

                // When & Then - Save should fail without EDIT_ACCESS
                mockMvc.perform(put("/saveTipPopupData")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveRequest)))
                        .andExpect(status().isOk())
                        .andExpect(content().string(org.hamcrest.CoreMatchers.containsString("Unauthorized Access")));
            }
        }
    }
}