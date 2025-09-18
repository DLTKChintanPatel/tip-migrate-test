package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.CA5WhyPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentWitness;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@DisplayName("CorrectiveActionService Popup Tests")
class CorrectiveActionServicePopupTest extends BaseServiceTest {

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    @Mock
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private UserInfo userInfo;

    @Mock
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Mock
    private ValidationService validationService;

    @InjectMocks
    private CorrectiveActionService correctiveActionService;

    @BeforeEach
    void setUp() {
        // Setup any common mocks here
        lenient().when(codeMaintenanceUtilService.checkAnyMemoNullOrEmpty(any(), anyString(), anyString()))
                .thenReturn(false);
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new java.util.Date());
        lenient().when(userInfo.getLoginId()).thenReturn("TEST_USER");
        lenient().when(tipPopupMapUtilService.getCommonCaPopupDataFetchMap(any(TipPopupRequestDTO.class)))
                .thenReturn(new java.util.HashMap<>());
        // Mock ValidationService methods
        ResultAndMessage successResult = new ResultAndMessage();
        successResult.setIsSuccessful(true);
        successResult.setMessage("");
        lenient().when(validationService.validatePersonnelId(anyString(), eq(ValidationType.NullAllow)))
                .thenReturn(successResult);
        lenient().when(validationService.validatePersonnelId(anyString(), eq(ValidationType.Validation)))
                .thenReturn(successResult);
        lenient().when(validationService.validateJobCode(anyString(), anyString(), eq(ValidationType.NullAllow)))
                .thenReturn(successResult);
        lenient().when(validationService.validateJobCode(anyString(), anyString(), eq(ValidationType.Validation)))
                .thenReturn(successResult);
    }

    @Nested
    @DisplayName("Popup Data Validation Tests")
    class PopupDataValidationTests {

        @Test
        @DisplayName("should return true when 5Why popup data check is needed")
        void shouldReturnTrueWhen5WhyPopupDataCheckIsNeeded() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;
            long popupId = EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue();

            // Mock empty popup data to simulate data not populated
            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Collections.emptyList());

            // When
            boolean result = correctiveActionService.shouldCheckForPopupData(moduleSn, businessUnit, caLetterCnt, popupId);

            // Then
            assertThat(result).isTrue();
            verify(codeMaintenanceUtilDAO, times(1)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }

        @Test
        @DisplayName("should return false when 5Why popup data is already populated")
        void shouldReturnFalseWhen5WhyPopupDataIsAlreadyPopulated() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;
            long popupId = EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue();

            // Mock populated popup data with all memo text SNs
            CA5WhyPopup mockPopup = new CA5WhyPopup();
            mockPopup.setWhy1Mtsn(1001L);
            mockPopup.setWhy2Mtsn(1002L);
            mockPopup.setWhy3Mtsn(1003L);
            mockPopup.setWhy4Mtsn(1004L);
            mockPopup.setWhy5Mtsn(1005L);
            mockPopup.setRootCauseMtsn(1006L);

            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            boolean result = correctiveActionService.shouldCheckForPopupData(moduleSn, businessUnit, caLetterCnt, popupId);

            // Then
            assertThat(result).isFalse();
            verify(codeMaintenanceUtilDAO, times(1)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }

        @Test
        @DisplayName("should return false for non-5Why popup types")
        void shouldReturnFalseForNon5WhyPopupTypes() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;
            long popupId = 999L; // Non-5Why popup ID

            // When
            boolean result = correctiveActionService.shouldCheckForPopupData(moduleSn, businessUnit, caLetterCnt, popupId);

            // Then
            assertThat(result).isFalse();
            verify(codeMaintenanceUtilDAO, never()).get5WhyPopupData(anyLong(), any(), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("5Why Popup Data Completion Tests")
    class FiveWhyPopupDataCompletionTests {

        @Test
        @DisplayName("should return true when all popup data is populated")
        void shouldReturnTrueWhenAllPopupDataIsPopulated() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;

            // Mock complete popup data with all memo text SNs
            CA5WhyPopup mockPopup = new CA5WhyPopup();
            mockPopup.setWhy1Mtsn(1001L);
            mockPopup.setWhy2Mtsn(1002L);
            mockPopup.setWhy3Mtsn(1003L);
            mockPopup.setWhy4Mtsn(1004L);
            mockPopup.setWhy5Mtsn(1005L);
            mockPopup.setRootCauseMtsn(1006L);

            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            boolean result = correctiveActionService.checkAllDataPopulatedForPopup(moduleSn, businessUnit, caLetterCnt);

            // Then
            assertThat(result).isTrue();
            verify(codeMaintenanceUtilDAO, times(1)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }

        @Test
        @DisplayName("should return false when no popup data exists")
        void shouldReturnFalseWhenNoPopupDataExists() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;

            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Collections.emptyList());

            // When
            boolean result = correctiveActionService.checkAllDataPopulatedForPopup(moduleSn, businessUnit, caLetterCnt);

            // Then
            assertThat(result).isFalse();
            verify(codeMaintenanceUtilDAO, times(1)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("should validate popup data completion workflow")
        void shouldValidatePopupDataCompletionWorkflow() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;
            long fiveWhyPopupId = EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue();

            // Mock scenario: initially no data, then data becomes populated
            CA5WhyPopup completePopup = new CA5WhyPopup();
            completePopup.setWhy1Mtsn(1001L);
            completePopup.setWhy2Mtsn(1002L);
            completePopup.setWhy3Mtsn(1003L);
            completePopup.setWhy4Mtsn(1004L);
            completePopup.setWhy5Mtsn(1005L);
            completePopup.setRootCauseMtsn(1006L);

            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Arrays.asList(completePopup));

            // When - Check if popup data check is needed
            boolean needsCheck = correctiveActionService.shouldCheckForPopupData(moduleSn, businessUnit, caLetterCnt, fiveWhyPopupId);

            // Then - Should not need check since data is populated
            assertThat(needsCheck).isFalse();

            // When - Verify data population directly
            boolean isPopulated = correctiveActionService.checkAllDataPopulatedForPopup(moduleSn, businessUnit, caLetterCnt);

            // Then - Should be populated
            assertThat(isPopulated).isTrue();

            // Verify interactions
            verify(codeMaintenanceUtilDAO, times(2)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }
    }

    @Nested
    @DisplayName("CA Environmental Popup Tests")
    class CaEnvironmentalPopupTests {

        @Test
        @DisplayName("should retrieve CA Environmental popup data successfully")
        void shouldRetrieveCaEnvironmentalPopupDataSuccessfully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("CA");
            request.setPopupId(56L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            CaEnvironmentPopup mockPopup = new CaEnvironmentPopup();
            mockPopup.setCasn(12345L);
            mockPopup.setBusinessUnit("TEST_BU");
            mockPopup.setIncidentLocation("Test Location");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(CaEnvironmentPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = correctiveActionService.getCaEnvironmentalPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(CaEnvironmentPopup.class), any(Map.class), anyString(), anyLong());
        }

        @Test
        @DisplayName("should save CA Environmental popup data successfully")
        void shouldSaveCaEnvironmentalPopupDataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("CA");
            request.setPopupId(56L);
            request.setCaEnvironmentPopupList(Arrays.asList(
                createMockCaEnvironmentPopup()
            ));

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = correctiveActionService.saveCaEnvironmentalPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }

        @Test
        @DisplayName("should save CA Environmental witness grid data successfully")
        void shouldSaveCaEnvironmentalWitnessGridDataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("CA");
            request.setPopupId(56L);
            request.setCaEnvironmentWitnessList(Arrays.asList(
                createMockWitness("WITNESS001", "John", "Doe")
            ));

            when(codeMaintenanceUtilDAO.saveOrUpdate(any(CaEnvironmentWitness.class))).thenReturn(true);

            // When
            TipPopupRequestResponseDTO result = correctiveActionService.saveCaEnvironmentalWitnessGridData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdate(any(CaEnvironmentWitness.class));
        }

        @Test
        @DisplayName("should delete CA Environmental witness data successfully")
        void shouldDeleteCaEnvironmentalWitnessDataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setCaEnvironmentWitnessList(Arrays.asList(
                createMockWitness("WITNESS001", "John", "Doe")
            ));

            when(codeMaintenanceUtilDAO.deleteObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = correctiveActionService.deleteCaEnvironmentalWitnessData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).deleteObjects(anyList());
        }

        private CaEnvironmentWitness createMockWitness(String personnelId, String firstName, String lastName) {
            CaEnvironmentWitness witness = new CaEnvironmentWitness();
            witness.setPersonnelId(personnelId);
            witness.setFirstname(firstName);
            witness.setLastname(lastName);
            witness.setDeptNum("DEPT001");
            witness.setPhoneNum("555-1234");
            witness.setJobCode("JOB001");
            witness.setBusinessUnit("TEST_BU");
            return witness;
        }

        private CaEnvironmentPopup createMockCaEnvironmentPopup() {
            CaEnvironmentPopup popup = new CaEnvironmentPopup();
            popup.setCasn(12345L);
            popup.setBusinessUnit("TEST_BU");
            popup.setIncidentLocation("Test Location");
            popup.setFirstname("John");
            popup.setLastname("Doe");
            popup.setPersonnelId("EMP001");
            return popup;
        }
    }
}