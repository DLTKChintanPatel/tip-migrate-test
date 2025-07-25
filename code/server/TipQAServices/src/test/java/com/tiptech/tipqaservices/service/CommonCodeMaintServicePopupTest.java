package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@DisplayName("CommonCodeMaintService Popup Tests")
class CommonCodeMaintServicePopupTest extends BaseServiceTest {

    @Mock
    private TipPopupMapUtilService tipPopupMapUtilService;

    @InjectMocks
    private CommonCodeMaintService commonCodeMaintService;

    @BeforeEach
    void setUp() {
        // Setup any common mocks here
    }

    @Nested
    @DisplayName("TipPopup Data Fetch Tests")
    class TipPopupDataFetchTests {

        @Test
        @DisplayName("should fetch popup data using function map")
        void shouldFetchPopupDataUsingFunctionMap() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setPopupId(100L);
            request.setBusinessUnit("TEST_BU");
            request.setModuleSn(12345L);
            request.setLetter("A");

            TipPopupRequestResponseDTO mockResponse = new TipPopupRequestResponseDTO();
            mockResponse.setPopupId(100L);

            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> functionMap = new HashMap<>();
            functionMap.put(100L, (req) -> mockResponse);

            when(tipPopupMapUtilService.getTipPopupDataFetchFunctionMap()).thenReturn(functionMap);

            // When
            TipPopupRequestResponseDTO result = commonCodeMaintService.getTipPopupData(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getPopupId()).isEqualTo(100L);
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataFetchFunctionMap();
        }

        @Test
        @DisplayName("should handle null function map gracefully")
        void shouldHandleNullFunctionMapGracefully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setPopupId(999L);

            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> emptyFunctionMap = new HashMap<>();
            when(tipPopupMapUtilService.getTipPopupDataFetchFunctionMap()).thenReturn(emptyFunctionMap);

            // When/Then
            try {
                commonCodeMaintService.getTipPopupData(request);
            } catch (Exception e) {
                // Expected behavior when popup ID not found in map
                assertThat(e).isInstanceOf(NullPointerException.class);
            }
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataFetchFunctionMap();
        }
    }

    @Nested
    @DisplayName("TipPopup Data Save Tests")
    class TipPopupDataSaveTests {

        @Test
        @DisplayName("should save popup data using function map")
        void shouldSavePopupDataUsingFunctionMap() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setPopupId(100L);

            BaseDTO mockResponse = new BaseDTO();
            mockResponse.setMessage("Success");

            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> functionMap = new HashMap<>();
            functionMap.put(100L, (req) -> mockResponse);

            when(tipPopupMapUtilService.getTipPopupDataSaveFunctionMap()).thenReturn(functionMap);

            // When
            BaseDTO result = commonCodeMaintService.saveTipPopupData(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("Success");
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataSaveFunctionMap();
        }

        @Test
        @DisplayName("should handle missing popup ID in save function map")
        void shouldHandleMissingPopupIdInSaveFunctionMap() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setPopupId(999L);

            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> emptyFunctionMap = new HashMap<>();
            when(tipPopupMapUtilService.getTipPopupDataSaveFunctionMap()).thenReturn(emptyFunctionMap);

            // When/Then
            try {
                commonCodeMaintService.saveTipPopupData(request);
            } catch (Exception e) {
                // Expected behavior when popup ID not found in map
                assertThat(e).isInstanceOf(NullPointerException.class);
            }
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataSaveFunctionMap();
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("should handle popup data fetch and save workflow")
        void shouldHandlePopupDataFetchAndSaveWorkflow() {
            // Given - Fetch scenario
            TipPopupRequestDTO fetchRequest = new TipPopupRequestDTO();
            fetchRequest.setPopupId(100L);
            fetchRequest.setBusinessUnit("TEST_BU");
            fetchRequest.setModuleSn(12345L);

            TipPopupRequestResponseDTO fetchResponse = new TipPopupRequestResponseDTO();
            fetchResponse.setPopupId(100L);

            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> fetchFunctionMap = new HashMap<>();
            fetchFunctionMap.put(100L, (req) -> fetchResponse);

            // Given - Save scenario
            TipPopupRequestResponseDTO saveRequest = new TipPopupRequestResponseDTO();
            saveRequest.setPopupId(100L);

            BaseDTO saveResponse = new BaseDTO();
            saveResponse.setMessage("Data saved successfully");

            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> saveFunctionMap = new HashMap<>();
            saveFunctionMap.put(100L, (req) -> saveResponse);

            when(tipPopupMapUtilService.getTipPopupDataFetchFunctionMap()).thenReturn(fetchFunctionMap);
            when(tipPopupMapUtilService.getTipPopupDataSaveFunctionMap()).thenReturn(saveFunctionMap);

            // When - Fetch data
            TipPopupRequestResponseDTO fetchResult = commonCodeMaintService.getTipPopupData(fetchRequest);

            // Then - Verify fetch
            assertThat(fetchResult).isNotNull();
            assertThat(fetchResult.getPopupId()).isEqualTo(100L);

            // When - Save data
            BaseDTO saveResult = commonCodeMaintService.saveTipPopupData(saveRequest);

            // Then - Verify save
            assertThat(saveResult).isNotNull();
            assertThat(saveResult.getMessage()).isEqualTo("Data saved successfully");

            // Verify interactions
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataFetchFunctionMap();
            verify(tipPopupMapUtilService, times(1)).getTipPopupDataSaveFunctionMap();
        }
    }
}