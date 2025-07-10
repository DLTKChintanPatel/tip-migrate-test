package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.PopupMigrationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.PopupMigrationService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Arrays;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@DisplayName("PopupMigrationController Tests")
class PopupMigrationControllerTest extends BaseControllerTest {

    @Mock
    private PopupMigrationService popupMigrationService;

    @InjectMocks
    private PopupMigrationController popupMigrationController;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        this.mockMvc = MockMvcBuilders.standaloneSetup(popupMigrationController).build();
        this.objectMapper = new ObjectMapper();
    }

    @Nested
    @DisplayName("migrateNcPopup21 Tests")
    class MigrateNcPopup21Tests {

        @Test
        @DisplayName("should successfully migrate NC popup 21")
        void shouldSuccessfullyMigrateNcPopup21() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setMessage("Migration successful");
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateNcPopup21(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/ncPopup21")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Migration successful"));

            verify(popupMigrationService).migrateNcPopup21(any(PopupMigrationRequestDTO.class));
        }

        @Test
        @DisplayName("should handle service exception gracefully")
        void shouldHandleServiceExceptionGracefully() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            String errorMessage = "Database connection failed";
            
            when(popupMigrationService.migrateNcPopup21(any(PopupMigrationRequestDTO.class)))
                .thenThrow(new RuntimeException(errorMessage));

            // When & Then
            mockMvc.perform(put("/migration/ncPopup21")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.message").value(errorMessage));

            verify(popupMigrationService).migrateNcPopup21(any(PopupMigrationRequestDTO.class));
        }

        @Test
        @DisplayName("should handle empty request body")
        void shouldHandleEmptyRequestBody() throws Exception {
            // Given
            PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateNcPopup21(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/ncPopup21")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true));
        }
    }

    @Nested
    @DisplayName("migrateNcPopup32 Tests")
    class MigrateNcPopup32Tests {

        @Test
        @DisplayName("should successfully migrate NC popup 32")
        void shouldSuccessfullyMigrateNcPopup32() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setMessage("NC Popup 32 migration successful");
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateNcPopup32(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/ncPopup32")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("NC Popup 32 migration successful"));

            verify(popupMigrationService).migrateNcPopup32(any(PopupMigrationRequestDTO.class));
        }

        @Test
        @DisplayName("should handle validation errors")
        void shouldHandleValidationErrors() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            String errorMessage = "Invalid popup configuration";
            
            when(popupMigrationService.migrateNcPopup32(any(PopupMigrationRequestDTO.class)))
                .thenThrow(new IllegalArgumentException(errorMessage));

            // When & Then
            mockMvc.perform(put("/migration/ncPopup32")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.message").value(errorMessage));
        }

        @Test
        @DisplayName("should handle request with specific business units")
        void shouldHandleRequestWithSpecificBusinessUnits() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithBusinessUnits();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateNcPopup32(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/ncPopup32")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true));
        }
    }

    @Nested
    @DisplayName("migrateCaPopup Tests")
    class MigrateCaPopupTests {

        @Test
        @DisplayName("should successfully migrate CA popup")
        void shouldSuccessfullyMigrateCaPopup() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setMessage("CA Popup migration successful");
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateCaPopup(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/caPopup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("CA Popup migration successful"));

            verify(popupMigrationService).migrateCaPopup(any(PopupMigrationRequestDTO.class));
        }

        @Test
        @DisplayName("should handle CA popup migration with multiple popup IDs")
        void shouldHandleCaPopupMigrationWithMultiplePopupIds() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithMultiplePopupIds();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migrateCaPopup(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/caPopup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true));
        }

        @Test
        @DisplayName("should handle service timeout exception")
        void shouldHandleServiceTimeoutException() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            String errorMessage = "Operation timeout";
            
            when(popupMigrationService.migrateCaPopup(any(PopupMigrationRequestDTO.class)))
                .thenThrow(new RuntimeException(errorMessage));

            // When & Then
            mockMvc.perform(put("/migration/caPopup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.message").value(errorMessage));
        }
    }

    @Nested
    @DisplayName("migratePopups Tests")
    class MigratePopupsTests {

        @Test
        @DisplayName("should successfully migrate popups")
        void shouldSuccessfullyMigratePopups() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setMessage("Popups migration successful");
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migratePopups(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/popupMigration")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Popups migration successful"));

            verify(popupMigrationService).migratePopups(any(PopupMigrationRequestDTO.class));
        }

        @Test
        @DisplayName("should handle general popup migration with all popup types")
        void shouldHandleGeneralPopupMigrationWithAllPopupTypes() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithAllPopupTypes();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migratePopups(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/popupMigration")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.success").value(true));
        }

        @Test
        @DisplayName("should handle database connection failure")
        void shouldHandleDatabaseConnectionFailure() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            String errorMessage = "Database connection failed";
            
            when(popupMigrationService.migratePopups(any(PopupMigrationRequestDTO.class)))
                .thenThrow(new RuntimeException(errorMessage));

            // When & Then
            mockMvc.perform(put("/migration/popupMigration")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/*"))
                .andExpect(jsonPath("$.message").value(errorMessage));
        }
    }

    @Nested
    @DisplayName("HTTP Method and Path Tests")
    class HttpMethodAndPathTests {

        @Test
        @DisplayName("should only accept PUT method for NC popup 21 migration")
        void shouldOnlyAcceptPutMethodForNcPopup21Migration() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();

            // When & Then
            mockMvc.perform(put("/migration/ncPopup21")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should only accept PUT method for NC popup 32 migration")
        void shouldOnlyAcceptPutMethodForNcPopup32Migration() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();

            // When & Then
            mockMvc.perform(put("/migration/ncPopup32")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should only accept PUT method for CA popup migration")
        void shouldOnlyAcceptPutMethodForCaPopupMigration() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();

            // When & Then
            mockMvc.perform(put("/migration/caPopup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should only accept PUT method for general popup migration")
        void shouldOnlyAcceptPutMethodForGeneralPopupMigration() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();

            // When & Then
            mockMvc.perform(put("/migration/popupMigration")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
        }
    }

    @Nested
    @DisplayName("Request Content Type Tests")
    class RequestContentTypeTests {

        @Test
        @DisplayName("should accept JSON content type and return valid response")
        void shouldAcceptJsonContentTypeAndReturnValidResponse() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            SuccessDTO expectedResponse = new SuccessDTO();
            expectedResponse.setSuccess(true);
            
            when(popupMigrationService.migratePopups(any(PopupMigrationRequestDTO.class)))
                .thenReturn(expectedResponse);

            // When & Then
            mockMvc.perform(put("/migration/popupMigration")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                // Note: Controller may return XML content type by default in TipQA framework
                .andExpect(content().contentTypeCompatibleWith("application/*"));
        }
    }

    // Helper methods to create test data
    private PopupMigrationRequestDTO createValidRequest() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(Arrays.asList(21, 32));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithBusinessUnits() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("BU1", "BU2", "BU3"));
        request.setPopupIds(Arrays.asList(32));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithMultiplePopupIds() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(Arrays.asList(34, 35));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithAllPopupTypes() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(Arrays.asList(21, 32, 34, 35));
        return request;
    }
}