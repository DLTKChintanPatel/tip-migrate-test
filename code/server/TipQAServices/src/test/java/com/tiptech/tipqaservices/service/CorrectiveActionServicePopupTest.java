package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.CA5WhyPopup;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@DisplayName("CorrectiveActionService Popup Tests")
class CorrectiveActionServicePopupTest extends BaseServiceTest {

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @InjectMocks
    private CorrectiveActionService correctiveActionService;

    @BeforeEach
    void setUp() {
        // Setup any common mocks here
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
        @DisplayName("should return false when popup data is incomplete")
        void shouldReturnFalseWhenPopupDataIsIncomplete() {
            // Given
            long moduleSn = 12345L;
            String businessUnit = "TEST_BU";
            int caLetterCnt = 1;

            // Mock incomplete popup data (missing some memo text SNs)
            CA5WhyPopup mockPopup = new CA5WhyPopup();
            mockPopup.setWhy1Mtsn(1001L);
            mockPopup.setWhy2Mtsn(1002L);
            // Missing why3, why4, why5, and rootCause memo text SNs

            when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), eq(CA5WhyPopup.class), anyString(), anyString()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            boolean result = correctiveActionService.checkAllDataPopulatedForPopup(moduleSn, businessUnit, caLetterCnt);

            // Then
            assertThat(result).isFalse();
            verify(codeMaintenanceUtilDAO, times(1)).get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        }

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
}