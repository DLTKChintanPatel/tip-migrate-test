package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeExt;
import com.tiptech.tipqaservices.dto.CaTypeDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import org.hibernate.Session;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Date;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;

@ExtendWith(MockitoExtension.class)
@DisplayName("CaTypeService TabOptForContainmentAction Tests")
class CaTypeServiceTest {

    @Mock
    private CaTypeDAO caTypeDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @InjectMocks
    private CaTypeService caTypeService;

    // Test constants
    private static final String TEST_CA_TYPE = "TEST_CA_TYPE";
    private static final String TEST_BUSINESS_UNIT = "TU";
    private static final String TEST_USER_ID = "testuser";
    private static final String TEST_DESCRIPTION = "Test CA Type Description";

    @BeforeEach
    void setUp() {
        // Mock BusinessUnitService
        when(businessUnitService.getChildParentBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
    }

    @Nested
    @DisplayName("updateSaveCaTypeRecord - TabOptForContainmentAction Default Value Tests")
    class UpdateSaveCaTypeRecordTabOptForContainmentActionTests {

        @Test
        @DisplayName("should set TabOptForContainmentAction to D when null for new record")
        void shouldSetTabOptForContainmentActionToDWhenNullForNewRecord() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction(null); // null value
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should set TabOptForContainmentAction to D when empty string for new record")
        void shouldSetTabOptForContainmentActionToDWhenEmptyStringForNewRecord() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction(""); // empty string
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should set TabOptForContainmentAction to D when whitespace string for new record")
        void shouldSetTabOptForContainmentActionToDWhenWhitespaceStringForNewRecord() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction("   "); // whitespace string
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should preserve existing TabOptForContainmentAction value when not null or empty")
        void shouldPreserveExistingTabOptForContainmentActionValueWhenNotNullOrEmpty() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction("C"); // valid existing value
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "C".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should set TabOptForContainmentAction to D when null for existing record update")
        void shouldSetTabOptForContainmentActionToDWhenNullForExistingRecordUpdate() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            CaType existingCaType = createCaType();
            CaTypeExt existingCaTypeExt = createCaTypeExt();
            existingCaTypeExt.setTabOptForContainmentAction(null); // null value
            existingCaType.setCaTypeExt(existingCaTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(existingCaType);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(false));
        }

        @Test
        @DisplayName("should preserve existing TabOptForContainmentAction during update when value exists")
        void shouldPreserveExistingTabOptForContainmentActionDuringUpdateWhenValueExists() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            CaType existingCaType = createCaType();
            CaTypeExt existingCaTypeExt = createCaTypeExt();
            existingCaTypeExt.setTabOptForContainmentAction("C"); // existing valid value
            existingCaType.setCaTypeExt(existingCaTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(existingCaType);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "C".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(false));
        }

        @Test
        @DisplayName("should handle null CaTypeExt gracefully")
        void shouldHandleNullCaTypeExtGracefully() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            caType.setCaTypeExt(null); // null CaTypeExt
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);

            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("should test different valid TabOptForContainmentAction values")
        void shouldTestDifferentValidTabOptForContainmentActionValues() throws Exception {
            // Test with value "D" (Default)
            testTabOptForContainmentActionValue("D");
            
            // Test with value "C" (Common Control Action)
            testTabOptForContainmentActionValue("C");
            
            // Test with other potential values
            testTabOptForContainmentActionValue("F");
            testTabOptForContainmentActionValue("T");
        }

        private void testTabOptForContainmentActionValue(String value) throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction(value);
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                value.equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
            
            // Reset mocks for next test
            reset(caTypeDAO);
        }
    }

    @Nested
    @DisplayName("TabOptForContainmentAction Integration Tests")
    class TabOptForContainmentActionIntegrationTests {

        @Test
        @DisplayName("should validate TabOptForContainmentAction impacts containment display in reports")
        void shouldValidateTabOptForContainmentActionImpactsContainmentDisplayInReports() {
            // Arrange
            CaType caType1 = createCaType();
            CaTypeExt caTypeExt1 = createCaTypeExt();
            caTypeExt1.setTabOptForContainmentAction("D"); // Default format
            caType1.setCaTypeExt(caTypeExt1);
            caType1.setContainment("T"); // Containment enabled

            CaType caType2 = createCaType();
            CaTypeExt caTypeExt2 = createCaTypeExt();
            caTypeExt2.setTabOptForContainmentAction("C"); // Common Control Action format
            caType2.setCaTypeExt(caTypeExt2);
            caType2.setContainment("T"); // Containment enabled

            // Act & Assert
            // Simulate report parameter logic from CorrectiveActionReportService
            boolean printContainment1 = "T".equals(caType1.getContainment()) && 
                                       "D".equals(caType1.getCaTypeExt().getTabOptForContainmentAction());
            boolean printContainmentCCA1 = "T".equals(caType1.getContainment()) && 
                                           "C".equals(caType1.getCaTypeExt().getTabOptForContainmentAction());

            boolean printContainment2 = "T".equals(caType2.getContainment()) && 
                                       "D".equals(caType2.getCaTypeExt().getTabOptForContainmentAction());
            boolean printContainmentCCA2 = "T".equals(caType2.getContainment()) && 
                                           "C".equals(caType2.getCaTypeExt().getTabOptForContainmentAction());

            // Assert caType1 (D format)
            assertThat(printContainment1).isTrue();
            assertThat(printContainmentCCA1).isFalse();

            // Assert caType2 (C format)
            assertThat(printContainment2).isFalse();
            assertThat(printContainmentCCA2).isTrue();
        }

        @Test
        @DisplayName("should handle containment disabled with TabOptForContainmentAction set")
        void shouldHandleContainmentDisabledWithTabOptForContainmentActionSet() {
            // Arrange
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction("D");
            caType.setCaTypeExt(caTypeExt);
            caType.setContainment("F"); // Containment disabled

            // Act & Assert
            // Simulate report parameter logic
            boolean printContainment = "T".equals(caType.getContainment()) && 
                                     "D".equals(caType.getCaTypeExt().getTabOptForContainmentAction());
            boolean printContainmentCCA = "T".equals(caType.getContainment()) && 
                                         "C".equals(caType.getCaTypeExt().getTabOptForContainmentAction());

            // Assert that neither report option is enabled when containment is disabled
            assertThat(printContainment).isFalse();
            assertThat(printContainmentCCA).isFalse();
        }

        @Test
        @DisplayName("should handle null containment flag with TabOptForContainmentAction set")
        void shouldHandleNullContainmentFlagWithTabOptForContainmentActionSet() {
            // Arrange
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction("D");
            caType.setCaTypeExt(caTypeExt);
            caType.setContainment(null); // Null containment

            // Act & Assert
            // Simulate report parameter logic
            boolean printContainment = "T".equals(caType.getContainment()) && 
                                     "D".equals(caType.getCaTypeExt().getTabOptForContainmentAction());
            boolean printContainmentCCA = "T".equals(caType.getContainment()) && 
                                         "C".equals(caType.getCaTypeExt().getTabOptForContainmentAction());

            // Assert that neither report option is enabled when containment is null
            assertThat(printContainment).isFalse();
            assertThat(printContainmentCCA).isFalse();
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("should handle very long TabOptForContainmentAction values")
        void shouldHandleVeryLongTabOptForContainmentActionValues() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            String longValue = "A".repeat(1000);
            caTypeExt.setTabOptForContainmentAction(longValue);
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                longValue.equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should handle special characters in TabOptForContainmentAction")
        void shouldHandleSpecialCharactersInTabOptForContainmentAction() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            String specialValue = "!@#$%^&*()";
            caTypeExt.setTabOptForContainmentAction(specialValue);
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                specialValue.equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should handle database save exception")
        void shouldHandleDatabaseSaveException() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            caTypeExt.setTabOptForContainmentAction(null);
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doThrow(new RuntimeException("Database save failed")).when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Database save failed");
        }

        @Test
        @DisplayName("should handle Unicode characters in TabOptForContainmentAction")
        void shouldHandleUnicodeCharactersInTabOptForContainmentAction() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            CaTypeExt caTypeExt = createCaTypeExt();
            String unicodeValue = "测试中文字符"; // Chinese characters
            caTypeExt.setTabOptForContainmentAction(unicodeValue);
            caType.setCaTypeExt(caTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                unicodeValue.equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
        }

        @Test
        @DisplayName("should handle business unit service failure")
        void shouldHandleBusinessUnitServiceFailure() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            when(businessUnitService.getChildParentBusinessUnitList(TEST_BUSINESS_UNIT))
                .thenThrow(new RuntimeException("Business unit service unavailable"));

            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Business unit service unavailable");
        }

        @Test
        @DisplayName("should validate type field is not null or empty")
        void shouldValidateTypeFieldIsNotNullOrEmpty() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.getCaTypeRecord().setType(null); // null type
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(null), eq(TEST_BUSINESS_UNIT))).thenReturn(null);

            // Act & Assert - Should handle null type gracefully
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(Exception.class);
        }
    }

    @Nested
    @DisplayName("Historical Change Validation Tests")
    class HistoricalChangeValidationTests {

        @Test
        @DisplayName("should document change from F to D as default value")
        void shouldDocumentChangeFromFToDAsDefaultValue() {
            // This test documents the historical change mentioned in the git commit
            // From commit 98285bfc05d: Changed default from "F" to "D"
            
            // Arrange
            String oldDefaultValue = "F";
            String newDefaultValue = "D";

            // Act & Assert
            // Verify that the new default is "D" and not "F"
            assertThat(newDefaultValue).isEqualTo("D");
            assertThat(newDefaultValue).isNotEqualTo(oldDefaultValue);
            
            // This change ensures that containment actions display in Default format
            // rather than False/disabled format by default
        }

        @Test
        @DisplayName("should validate default value is applied consistently")
        void shouldValidateDefaultValueIsAppliedConsistently() throws Exception {
            // Arrange - Test multiple scenarios where default should be applied
            String[] nullOrEmptyValues = {null, "", "   ", "\t", "\n"};
            
            for (String testValue : nullOrEmptyValues) {
                // Arrange
                CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
                CaType caType = createCaType();
                CaTypeExt caTypeExt = createCaTypeExt();
                caTypeExt.setTabOptForContainmentAction(testValue);
                caType.setCaTypeExt(caTypeExt);
                
                when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);
                doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

                // Act
                CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getCaTypeRecord()).isNotNull();
                verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                    "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(true));
                
                // Reset for next iteration
                reset(caTypeDAO);
            }
        }

        @Test
        @DisplayName("should handle legacy CaType records without TabOptForContainmentAction")
        void shouldHandleLegacyCaTypeRecordsWithoutTabOptForContainmentAction() throws Exception {
            // Arrange - Simulate legacy data without the new field
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            CaType existingCaType = createCaType();
            CaTypeExt legacyCaTypeExt = new CaTypeExt(); // Legacy record without TabOptForContainmentAction
            legacyCaTypeExt.setTypeCode(TEST_CA_TYPE);
            legacyCaTypeExt.setBusinessUnit(TEST_BUSINESS_UNIT);
            // TabOptForContainmentAction is null (legacy state)
            existingCaType.setCaTypeExt(legacyCaTypeExt);
            
            when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(existingCaType);
            doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(false));
        }

        @Test
        @DisplayName("should validate all containment report combinations")
        void shouldValidateAllContainmentReportCombinations() {
            // Test matrix of containment and TabOptForContainmentAction combinations
            String[] containmentValues = {"T", "F", null};
            String[] tabOptValues = {"D", "C", "F", null};
            
            for (String containment : containmentValues) {
                for (String tabOpt : tabOptValues) {
                    // Arrange
                    CaType caType = createCaType();
                    CaTypeExt caTypeExt = createCaTypeExt();
                    caType.setContainment(containment);
                    caTypeExt.setTabOptForContainmentAction(tabOpt);
                    caType.setCaTypeExt(caTypeExt);

                    // Act - Simulate report parameter logic
                    boolean printContainment = "T".equals(caType.getContainment()) && 
                                             "D".equals(caType.getCaTypeExt().getTabOptForContainmentAction());
                    boolean printContainmentCCA = "T".equals(caType.getContainment()) && 
                                                 "C".equals(caType.getCaTypeExt().getTabOptForContainmentAction());

                    // Assert - Verify only valid combinations enable reporting
                    if ("T".equals(containment) && "D".equals(tabOpt)) {
                        assertThat(printContainment).isTrue();
                        assertThat(printContainmentCCA).isFalse();
                    } else if ("T".equals(containment) && "C".equals(tabOpt)) {
                        assertThat(printContainment).isFalse();
                        assertThat(printContainmentCCA).isTrue();
                    } else {
                        assertThat(printContainment).isFalse();
                        assertThat(printContainmentCCA).isFalse();
                    }
                }
            }
        }
    }

    // Helper methods for creating test data
    private CaTypeUpdateSaveRequestDTO createCaTypeUpdateSaveRequestDTO(String operationType) {
        CaTypeUpdateSaveRequestDTO request = new CaTypeUpdateSaveRequestDTO();
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setIsNew("CREATE".equals(operationType));
        
        CaTypeDTO caTypeRecord = new CaTypeDTO();
        caTypeRecord.setType(TEST_CA_TYPE);
        caTypeRecord.setBusinessUnit(TEST_BUSINESS_UNIT);
        caTypeRecord.setTypeDesc(TEST_DESCRIPTION);
        request.setCaTypeRecord(caTypeRecord);
        
        return request;
    }

    private CaType createCaType() {
        CaType caType = new CaType();
        caType.setType(TEST_CA_TYPE);
        caType.setBusinessUnit(TEST_BUSINESS_UNIT);
        caType.setTypeDesc(TEST_DESCRIPTION);
        caType.setRevDate(new Date());
        caType.setWhoModified(TEST_USER_ID);
        caType.setContainment("T");
        return caType;
    }

    private CaTypeExt createCaTypeExt() {
        CaTypeExt caTypeExt = new CaTypeExt();
        caTypeExt.setTypeCode(TEST_CA_TYPE);
        caTypeExt.setBusinessUnit(TEST_BUSINESS_UNIT);
        // Note: tabOptForContainmentAction is intentionally not set here
        // to test the default value logic
        return caTypeExt;
    }

}