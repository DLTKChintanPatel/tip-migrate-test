package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.AuditService;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.Map;
import java.util.function.Function;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@DisplayName("TipPopupMapUtilService Tests")
class TipPopupMapUtilServiceTest extends BaseServiceTest {

    @Mock
    private NonconformanceService nonconformanceService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private CorrectiveActionService correctiveActionService;

    @Mock
    private AuditService auditService;

    @InjectMocks
    private TipPopupMapUtilService tipPopupMapUtilService;

    @BeforeEach
    void setUp() {
        lenient().when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
    }

    @Nested
    @DisplayName("Popup Data Fetch Function Map Tests")
    class PopupDataFetchFunctionMapTests {

        @Test
        @DisplayName("should return function map with NC popup types")
        void shouldReturnFunctionMapWithNcPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            assertThat(functionMap).isNotEmpty();
            
            // Verify specific NC popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_DEVICE_HISTORY_POPUP.getValue());
        }

        @Test
        @DisplayName("should return function map with CA popup types")
        void shouldReturnFunctionMapWithCaPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific CA popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue());
        }

        @Test
        @DisplayName("should return function map with AM popup types")
        void shouldReturnFunctionMapWithAmPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific AM popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue());
        }

        @Test
        @DisplayName("should return consistent function map on multiple calls")
        void shouldReturnConsistentFunctionMapOnMultipleCalls() {
            // When
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> firstCall = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> secondCall = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();

            // Then
            assertThat(firstCall).isNotNull();
            assertThat(secondCall).isNotNull();
            assertThat(firstCall.size()).isEqualTo(secondCall.size());
            
            // Verify both maps contain the same keys
            assertThat(firstCall.keySet()).containsExactlyInAnyOrderElementsOf(secondCall.keySet());
        }
    }

    @Nested
    @DisplayName("Popup Data Save Function Map Tests")
    class PopupDataSaveFunctionMapTests {

        @Test
        @DisplayName("should return save function map with NC popup types")
        void shouldReturnSaveFunctionMapWithNcPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataSaveFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            assertThat(functionMap).isNotEmpty();
            
            // Verify specific NC popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_DEVICE_HISTORY_POPUP.getValue());
        }

        @Test
        @DisplayName("should return save function map with CA popup types")
        void shouldReturnSaveFunctionMapWithCaPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataSaveFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific CA popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue());
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue());
        }

        @Test
        @DisplayName("should return save function map with AM popup types")
        void shouldReturnSaveFunctionMapWithAmPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataSaveFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific AM popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue());
        }
    }

    @Nested
    @DisplayName("Popup Data Save Grid Function Map Tests")
    class PopupDataSaveGridFunctionMapTests {

        @Test
        @DisplayName("should return save grid function map with CA popup types")
        void shouldReturnSaveGridFunctionMapWithCaPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestResponseDTO, TipPopupRequestResponseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataSaveGridFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific CA popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue());
        }
    }

    @Nested
    @DisplayName("Popup Data Delete Function Map Tests")
    class PopupDataDeleteFunctionMapTests {

        @Test
        @DisplayName("should return delete function map with CA popup types")
        void shouldReturnDeleteFunctionMapWithCaPopupTypes() {
            // When
            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> functionMap = 
                tipPopupMapUtilService.getTipPopupDataDeleteFunctionMap();

            // Then
            assertThat(functionMap).isNotNull();
            
            // Verify specific CA popup types are mapped
            assertThat(functionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue());
        }
    }

    @Nested
    @DisplayName("Common Popup Data Fetch Map Tests")
    class CommonPopupDataFetchMapTests {

        @Test
        @DisplayName("should create common NC popup data fetch map with business unit")
        void shouldCreateCommonNcPopupDataFetchMapWithBusinessUnit() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("A");
            request.setBusinessUnit("TEST_BU");
            request.setPopupId(100L);

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).containsEntry("ncLetter", "A");
            assertThat(result).containsEntry("businessUnit", "TEST_BU");
        }

        @Test
        @DisplayName("should use userInfo business unit when request business unit is empty")
        void shouldUseUserInfoBusinessUnitWhenRequestBusinessUnitIsEmpty() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("B");
            request.setBusinessUnit(null);
            request.setPopupId(100L);

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).containsEntry("ncLetter", "B");
            assertThat(result).containsEntry("businessUnit", "TEST_BU");
            verify(userInfo, times(1)).getBusinessUnit();
        }

        @Test
        @DisplayName("should add line number when shouldAddLineNumber returns true")
        void shouldAddLineNumberWhenShouldAddLineNumberReturnsTrue() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("C");
            request.setBusinessUnit("TEST_BU");
            request.setPopupId(100L); // Not in the excluded list
            request.setLineNumber(5L);

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).containsEntry("lineNumber", 5L);
        }

        @Test
        @DisplayName("should not add line number for excluded popup types")
        void shouldNotAddLineNumberForExcludedPopupTypes() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("D");
            request.setBusinessUnit("TEST_BU");
            request.setPopupId(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue());
            request.setLineNumber(5L);

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).doesNotContainKey("lineNumber");
        }

        @Test
        @DisplayName("should create common CA popup data fetch map")
        void shouldCreateCommonCaPopupDataFetchMap() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("E");
            request.setBusinessUnit("TEST_BU");
            request.setPopupId(100L);

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonCaPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).containsEntry("businessUnit", "TEST_BU");
            assertThat(result).containsEntry("caLetter", "E");
        }

        @Test
        @DisplayName("should create common AM popup data fetch map")
        void shouldCreateCommonAmPopupDataFetchMap() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setBusinessUnit("TEST_BU");

            // When
            Map<String, Object> result = tipPopupMapUtilService.getCommonAmPopupDataFetchMap(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).containsEntry("businessUnit", "TEST_BU");
        }
    }

    @Nested
    @DisplayName("Menu Access Key List Tests")
    class MenuAccessKeyListTests {

        @Test
        @DisplayName("should return menu access key list with NC popup types")
        void shouldReturnMenuAccessKeyListWithNcPopupTypes() {
            // When
            Map<Long, String[]> menuAccessKeyList = tipPopupMapUtilService.getTipPopupMenuAccessKeyList();

            // Then
            assertThat(menuAccessKeyList).isNotNull();
            assertThat(menuAccessKeyList).isNotEmpty();
            
            // Verify specific NC popup types have menu access keys
            assertThat(menuAccessKeyList).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
            assertThat(menuAccessKeyList).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue());
            
            // Verify menu access keys are not empty
            String[] ncCaPopupKeys = menuAccessKeyList.get(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
            assertThat(ncCaPopupKeys).isNotNull();
            assertThat(ncCaPopupKeys).isNotEmpty();
            assertThat(ncCaPopupKeys).contains("NCtsCauseCorrect349", "NCfrmNcProcess65");
        }

        @Test
        @DisplayName("should return menu access key list with CA popup types")
        void shouldReturnMenuAccessKeyListWithCaPopupTypes() {
            // When
            Map<Long, String[]> menuAccessKeyList = tipPopupMapUtilService.getTipPopupMenuAccessKeyList();

            // Then
            assertThat(menuAccessKeyList).isNotNull();
            
            // Verify specific CA popup types have menu access keys
            assertThat(menuAccessKeyList).containsKey(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue());
            
            // Verify menu access keys content
            String[] caConclusionKeys = menuAccessKeyList.get(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue());
            assertThat(caConclusionKeys).isNotNull();
            assertThat(caConclusionKeys).contains("CAfrmCaProcess1", "CAtsFollowup336");
        }

        @Test
        @DisplayName("should return menu access key list with AM popup types")
        void shouldReturnMenuAccessKeyListWithAmPopupTypes() {
            // When
            Map<Long, String[]> menuAccessKeyList = tipPopupMapUtilService.getTipPopupMenuAccessKeyList();

            // Then
            assertThat(menuAccessKeyList).isNotNull();
            
            // Verify specific AM popup types have menu access keys
            assertThat(menuAccessKeyList).containsKey(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue());
            
            // Verify menu access keys content
            String[] amMarineLocationKeys = menuAccessKeyList.get(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue());
            assertThat(amMarineLocationKeys).isNotNull();
            assertThat(amMarineLocationKeys).contains("AMfrmAMAudit384");
        }
    }

    @Nested
    @DisplayName("Line Number Logic Tests")
    class LineNumberLogicTests {

        @Test
        @DisplayName("should return true for most popup types when checking shouldAddLineNumber")
        void shouldReturnTrueForMostPopupTypesWhenCheckingShouldAddLineNumber() {
            // Given
            long generalPopupId = 100L;

            // When
            boolean result = tipPopupMapUtilService.shouldAddLineNumber(generalPopupId);

            // Then
            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("should return false for NC_PREDISP_POPUP_9 when checking shouldAddLineNumber")
        void shouldReturnFalseForNcPredispPopup9WhenCheckingShouldAddLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldAddLineNumber(popupId);

            // Then
            assertThat(result).isFalse();
        }

        @Test
        @DisplayName("should return false for CA_GENERIC_POPUP_2 when checking shouldAddLineNumber")
        void shouldReturnFalseForCaGenericPopup2WhenCheckingShouldAddLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldAddLineNumber(popupId);

            // Then
            assertThat(result).isFalse();
        }

        @Test
        @DisplayName("should return false for NC_WORK_CENTER_POPUP when checking shouldAddLineNumber")
        void shouldReturnFalseForNcWorkCenterPopupWhenCheckingShouldAddLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldAddLineNumber(popupId);

            // Then
            assertThat(result).isFalse();
        }

        @Test
        @DisplayName("should return true for NC_PREDISP_POPUP_9 when checking shouldFilterWithDefaultLineNumber")
        void shouldReturnTrueForNcPredispPopup9WhenCheckingShouldFilterWithDefaultLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldFilterWithDefaultLineNumber(popupId);

            // Then
            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("should return true for NC_FAILURE_LEVEL_POPUP when checking shouldFilterWithDefaultLineNumber")
        void shouldReturnTrueForNcFailureLevelPopupWhenCheckingShouldFilterWithDefaultLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldFilterWithDefaultLineNumber(popupId);

            // Then
            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("should return false for other popup types when checking shouldFilterWithDefaultLineNumber")
        void shouldReturnFalseForOtherPopupTypesWhenCheckingShouldFilterWithDefaultLineNumber() {
            // Given
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue();

            // When
            boolean result = tipPopupMapUtilService.shouldFilterWithDefaultLineNumber(popupId);

            // Then
            assertThat(result).isFalse();
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("should handle complete popup mapping workflow")
        void shouldHandleCompletePopupMappingWorkflow() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setLetter("F");
            request.setBusinessUnit("TEST_BU");
            request.setPopupId(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
            request.setLineNumber(3L);

            // When - Get fetch function map
            Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> fetchFunctionMap = 
                tipPopupMapUtilService.getTipPopupDataFetchFunctionMap();

            // When - Get save function map
            Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> saveFunctionMap = 
                tipPopupMapUtilService.getTipPopupDataSaveFunctionMap();

            // When - Get common NC popup data fetch map
            Map<String, Object> commonNcMap = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);

            // When - Get menu access key list
            Map<Long, String[]> menuAccessKeyList = tipPopupMapUtilService.getTipPopupMenuAccessKeyList();

            // Then - Verify all operations return expected results
            assertThat(fetchFunctionMap).isNotNull();
            assertThat(fetchFunctionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());

            assertThat(saveFunctionMap).isNotNull();
            assertThat(saveFunctionMap).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());

            assertThat(commonNcMap).isNotNull();
            assertThat(commonNcMap).containsEntry("ncLetter", "F");
            assertThat(commonNcMap).containsEntry("businessUnit", "TEST_BU");
            assertThat(commonNcMap).containsEntry("lineNumber", 3L);

            assertThat(menuAccessKeyList).isNotNull();
            assertThat(menuAccessKeyList).containsKey(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue());
        }
    }
}