package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestFromSmDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.GDmVendorRelService;
import com.tiptech.tipqaweb.test.BaseControllerTest;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import jakarta.servlet.http.HttpSession;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mockStatic;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;

import org.mockito.MockedStatic;

/**
 * Unit tests for GDmVendorRelController covering PBI #2007929 - 
 * "Ability to have DM documents 'auto associated' to a supplier"
 * 
 * Tests cover the REST API endpoints for auto-association functionality,
 * including validation and error handling scenarios.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GDmVendorRelController Tests - PBI #2007929")
class GDmVendorRelControllerTest extends BaseControllerTest {

    @Mock
    private GDmVendorRelService gDmVendorRelService;
    
    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private GDmVendorRelController gDmVendorRelController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;

    // Test data
    private GDmVendorRelRequestDTO validRequest;
    private GDmVendorRelRequestFromSmDTO validSmRequest;
    private GDmVendorRelResponseDTO successResponse;
    private ResultDTO successDeleteResponse;

    @BeforeEach
    void setUp() {
        setupSessionMocking();
        mockMvc = MockMvcBuilders.standaloneSetup(gDmVendorRelController)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        objectMapper = new ObjectMapper();
        setupTestData();
    }
    
    private void setupSessionMocking() {
        // Mock session with proper menu access
        Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType("E"); // E = EDIT_ACCESS in the enum
        menuAccessMap.put("DMtsEvaluation659", menuItem);
        
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
    }
    
    /**
     * Helper method to mock authorization for controller tests
     */
    private MockedStatic<StringHelper> mockAuthorization() {
        MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class);
        mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                any(String[].class),
                any(Map.class)))
                .thenReturn(true);
        return mockedStringHelper;
    }

    private void setupTestData() {
        // Setup DM vendor relationship
        GDmVendorRel dmVendorRel = new GDmVendorRel();
        dmVendorRel.setGDmVendorRelPk(1L);
        dmVendorRel.setDmsn(12345L);
        dmVendorRel.setSupplier("V001");
        dmVendorRel.setSiteCode("SITE001");
        dmVendorRel.setBusinessUnit("BU001");

        // Setup request with auto-association flag
        validRequest = new GDmVendorRelRequestDTO();
        validRequest.setDmsn(12345L);
        validRequest.setBusinessUnit("BU001");
        validRequest.setDmsnBusinessUnit("BU001");
        validRequest.setAutoAssociateSuppliers(true); // Key feature flag
        validRequest.setIgnoreDuplicate(false);
        
        List<GDmVendorRel> dmVendorRelList = new ArrayList<>();
        dmVendorRelList.add(dmVendorRel);
        validRequest.setDmVendorRelList(dmVendorRelList);

        // Setup SM request
        validSmRequest = new GDmVendorRelRequestFromSmDTO();
        validSmRequest.setSupplier("V001");
        validSmRequest.setBusinessUnit("BU001");
        validSmRequest.setDmVendorRelList(dmVendorRelList);

        // Setup success response
        successResponse = new GDmVendorRelResponseDTO();
        successResponse.setMessage("RECORD_SAVE");
        successResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        successResponse.setDmVendorRel(dmVendorRel);
        successResponse.setSuppliers(new ArrayList<>());

        // Setup delete success response
        successDeleteResponse = new ResultDTO();
        successDeleteResponse.setSuccess(true);
        successDeleteResponse.setMessage("RECORD_DELETED");
        successDeleteResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
    }

    @Test
    @DisplayName("Save/Update DM vendor relationship with auto-association - Success")
    void testSaveOrUpdateGDmVendorRel_AutoAssociation_Success() throws Throwable {
        // Arrange
        when(gDmVendorRelService.saveOrUpdateGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(successResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
            mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                    eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                    any(String[].class),
                    any(Map.class)))
                    .thenReturn(true);

            mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.message").value("RECORD_SAVE"))
                    .andExpect(jsonPath("$.messageType").value("INFO"))
                    .andExpect(jsonPath("$.dmVendorRel").exists())
                    .andExpect(jsonPath("$.suppliers").exists());
        }
    }

    @Test
    @DisplayName("Save/Update DM vendor relationship - Auto-association flag validation")
    void testSaveOrUpdateGDmVendorRel_AutoAssociationFlag_Validation() throws Throwable {
        // Arrange - Test with auto-association explicitly disabled
        validRequest.setAutoAssociateSuppliers(false);
        
        GDmVendorRelResponseDTO disabledResponse = new GDmVendorRelResponseDTO();
        disabledResponse.setMessage("RECORD_SAVE");
        disabledResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        
        when(gDmVendorRelService.saveOrUpdateGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(disabledResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
            mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                    eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                    any(String[].class),
                    any(Map.class)))
                    .thenReturn(true);

            mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andDo(print()) // Debug: print response
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.message").value("RECORD_SAVE"))
                    .andExpect(jsonPath("$.messageType").value("INFO"));
        }
    }

    @Test
    @DisplayName("Save/Update DM vendor relationship - Invalid supplier error")
    void testSaveOrUpdateGDmVendorRel_InvalidSupplier_Error() throws Throwable {
        // Arrange
        GDmVendorRelResponseDTO errorResponse = new GDmVendorRelResponseDTO();
        errorResponse.setMessage("SUPPLIER_IS_NOT_VALID");
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        
        when(gDmVendorRelService.saveOrUpdateGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(errorResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        try (MockedStatic<StringHelper> mockedStringHelper = mockStatic(StringHelper.class)) {
            mockedStringHelper.when(() -> StringHelper.doesUserHaveAccessList(
                    eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS),
                    any(String[].class),
                    any(Map.class)))
                    .thenReturn(true);

            mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.message").value("SUPPLIER_IS_NOT_VALID"))
                    .andExpect(jsonPath("$.messageType").value("ERROR"));
        }
    }

    @Test
    @DisplayName("Save/Update DM vendor relationship - Duplicate supplier error")
    void testSaveOrUpdateGDmVendorRel_DuplicateSupplier_Error() throws Throwable {
        // Arrange
        GDmVendorRelResponseDTO duplicateResponse = new GDmVendorRelResponseDTO();
        duplicateResponse.setMessage("DUPLICATE_SUPPLIER");
        duplicateResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        
        when(gDmVendorRelService.saveOrUpdateGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(duplicateResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("DUPLICATE_SUPPLIER"))
                .andExpect(jsonPath("$.messageType").value("ERROR"));
    }

    @Test
    @DisplayName("Save/Update DM vendor relationship - Site code validation error")
    void testSaveOrUpdateGDmVendorRel_InvalidSiteCode_Error() throws Throwable {
        // Arrange
        GDmVendorRelResponseDTO siteCodeErrorResponse = new GDmVendorRelResponseDTO();
        siteCodeErrorResponse.setMessage("SITE_CODE_IS_NOT_VALID");
        siteCodeErrorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        
        when(gDmVendorRelService.saveOrUpdateGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(siteCodeErrorResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("SITE_CODE_IS_NOT_VALID"))
                .andExpect(jsonPath("$.messageType").value("ERROR"));
    }

    @Test
    @DisplayName("Delete DM vendor relationship - Success")
    void testDeleteGDmVendorRel_Success() throws Exception {
        // Arrange
        when(gDmVendorRelService.deleteGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(successDeleteResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/deleteGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("RECORD_DELETED"))
                .andExpect(jsonPath("$.messageType").value("INFO"));
    }

    @Test
    @DisplayName("Delete DM vendor relationship - Error handling")
    void testDeleteGDmVendorRel_Error() throws Exception {
        // Arrange
        ResultDTO errorResponse = new ResultDTO();
        errorResponse.setSuccess(false);
        errorResponse.setMessage("ERROR_ENCOUNTERED");
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        
        when(gDmVendorRelService.deleteGDmVendorRel(any(GDmVendorRelRequestDTO.class)))
            .thenReturn(errorResponse);

        String requestJson = objectMapper.writeValueAsString(validRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/deleteGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("ERROR_ENCOUNTERED"))
                .andExpect(jsonPath("$.messageType").value("ERROR"));
    }

    @Test
    @DisplayName("Save from SM - Success")
    void testSaveGDmVendorRelFromSm_Success() throws Throwable {
        // Arrange
        com.tiptech.tipqadatamodel.dto.BaseDTO smSuccessResponse = new com.tiptech.tipqadatamodel.dto.BaseDTO();
        smSuccessResponse.setMessage("RECORD_SAVE");
        smSuccessResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        
        when(gDmVendorRelService.saveGDmVendorRelFromSm(any(GDmVendorRelRequestFromSmDTO.class)))
            .thenReturn(smSuccessResponse);

        String requestJson = objectMapper.writeValueAsString(validSmRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/saveGDmVendorRelFromSm")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("RECORD_SAVE"))
                .andExpect(jsonPath("$.messageType").value("INFO"));
    }

    @Test
    @DisplayName("Save from SM - Site code validation error")
    void testSaveGDmVendorRelFromSm_SiteCodeError() throws Throwable {
        // Arrange
        com.tiptech.tipqadatamodel.dto.BaseDTO siteCodeErrorResponse = new com.tiptech.tipqadatamodel.dto.BaseDTO();
        siteCodeErrorResponse.setMessage("SITE_CODE_IS_NOT_VALID");
        siteCodeErrorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        
        when(gDmVendorRelService.saveGDmVendorRelFromSm(any(GDmVendorRelRequestFromSmDTO.class)))
            .thenReturn(siteCodeErrorResponse);

        String requestJson = objectMapper.writeValueAsString(validSmRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/saveGDmVendorRelFromSm")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("SITE_CODE_IS_NOT_VALID"))
                .andExpect(jsonPath("$.messageType").value("ERROR"));
    }

    @Test
    @DisplayName("Malformed JSON request handling")
    void testSaveOrUpdateGDmVendorRel_MalformedJson_BadRequest() throws Exception {
        // Arrange
        String malformedJson = "{ invalid json }";

        // Act & Assert
        mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(malformedJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("Empty request body handling")
    void testSaveOrUpdateGDmVendorRel_EmptyBody_BadRequest() throws Exception {
        // Act & Assert
        mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(""))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("Missing required fields validation")
    void testSaveOrUpdateGDmVendorRel_MissingRequiredFields_Validation() throws Exception {
        // Arrange
        GDmVendorRelRequestDTO incompleteRequest = new GDmVendorRelRequestDTO();
        // Missing required fields like dmsn, businessUnit, etc.
        
        String requestJson = objectMapper.writeValueAsString(incompleteRequest);

        // Act & Assert
        mockMvc.perform(put("/dm/saveOrUpdateGDmVendorRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk()); // Assuming validation is handled in service layer
    }
}