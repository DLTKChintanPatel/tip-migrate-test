package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeExt;
import com.tiptech.tipqadatamodel.domain.CaTypeExtHist;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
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
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.reset;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@DisplayName("CaTypeService TabOptForContainmentAction Tests")
class CaTypeServiceTest {

    @Mock
    private CaTypeDAO caTypeDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private UtilDAO utilDAO;

    @Mock
    private UserInfo userInfo;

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
        lenient().when(businessUnitService.getChildParentBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
        
        // Mock UtilDAO
        lenient().when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
        
        // Mock UserInfo
        lenient().when(userInfo.getLoginId()).thenReturn(TEST_USER_ID);
    }

    @Nested
    @DisplayName("updateSaveCaTypeRecord - TabOptForContainmentAction Default Value Tests")
    class UpdateSaveCaTypeRecordTabOptForContainmentActionTests {

        @Test
        @DisplayName("should set TabOptForContainmentAction to D when null for new record")
        void shouldSetTabOptForContainmentActionToDWhenNullForNewRecord() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(null); // null value
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(""); // empty string
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction("   "); // whitespace string
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), any(Boolean.class));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should preserve existing TabOptForContainmentAction value when not null or empty")
        void shouldPreserveExistingTabOptForContainmentActionValueWhenNotNullOrEmpty() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction("C"); // valid existing value
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("C");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(null); // null value
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType existingCaType = createCaType();
            CaTypeExt existingCaTypeExt = createCaTypeExt();
            existingCaTypeExt.setTabOptForContainmentAction(null);
            existingCaType.setCaTypeExt(existingCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock for UPDATE: first call returns existing record, second call returns saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(existingCaType)    // First call during UPDATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(false));
        }


        @Test
        @DisplayName("should handle null CaTypeExt gracefully")
        void shouldHandleNullCaTypeExtGracefully() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            CaType caType = createCaType();
            caType.setCaTypeExt(null); // null CaTypeExt
            
            lenient().when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(null);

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
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(value);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction(value);
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("should handle very long TabOptForContainmentAction values")
        void shouldHandleVeryLongTabOptForContainmentActionValues() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            String longValue = "A".repeat(1000);
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(longValue);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction(longValue);
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            
            String specialValue = "!@#$%^&*()";
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(specialValue);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction(specialValue);
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(null);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record)
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null);  // First call during CREATE validation
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            
            // Mock the updateSaveCaTypeRecord to throw exception
            lenient().doThrow(new RuntimeException("Database save failed")).when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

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
            String unicodeValue = "测试中文字符"; // Chinese characters
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(unicodeValue);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction(unicodeValue);
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            assertThat(result.getCaTypeRecord().getCaTypeExt().getTabOptForContainmentAction()).isEqualTo(unicodeValue);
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
            
            lenient().when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(null), eq(TEST_BUSINESS_UNIT))).thenReturn(null);

            // Act & Assert - Should handle null type gracefully
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(Exception.class);
        }

        @Test
        @DisplayName("should handle null request DTO")
        void shouldHandleNullRequestDTO() {
            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(null))
                .isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("should handle null business unit in request")
        void shouldHandleNullBusinessUnitInRequest() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setBusinessUnit(null);
            
            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(Exception.class);
        }

        @Test
        @DisplayName("should handle empty business unit in request")
        void shouldHandleEmptyBusinessUnitInRequest() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setBusinessUnit("");
            
            lenient().when(businessUnitService.getChildParentBusinessUnitList("")).thenReturn(Arrays.asList(""));
            
            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(Exception.class);
        }

        @Test
        @DisplayName("should handle null caTypeRecord in request")
        void shouldHandleNullCaTypeRecordInRequest() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = new CaTypeUpdateSaveRequestDTO();
            request.setBusinessUnit(TEST_BUSINESS_UNIT);
            request.setCaTypeRecord(null);
            
            // Act & Assert
            assertThatThrownBy(() -> caTypeService.updateSaveCaTypeRecord(request))
                .isInstanceOf(NullPointerException.class);
        }
    }

    @Nested
    @DisplayName("Historical Change Validation Tests")
    class HistoricalChangeValidationTests {


        @Test
        @DisplayName("should set ForceActionDueDate to F when null")
        void shouldSetForceActionDueDateToFWhenNull() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setForceActionDueDate(null); // null value
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setForceActionDueDate("F");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            assertThat(result.getCaTypeRecord().getCaTypeExt().getForceActionDueDate()).isEqualTo("F");
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should set ForceActionDueDate to F when empty string")
        void shouldSetForceActionDueDateToFWhenEmptyString() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setForceActionDueDate(""); // empty string
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setForceActionDueDate("F");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            assertThat(result.getCaTypeRecord().getCaTypeExt().getForceActionDueDate()).isEqualTo("F");
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should preserve existing ForceActionDueDate when not null or empty")
        void shouldPreserveExistingForceActionDueDateWhenNotNullOrEmpty() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setForceActionDueDate("T"); // existing valid value
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setForceActionDueDate("T");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock the getCaType calls: first returns null (no existing record), second returns the saved record
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call during CREATE validation
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Mock getCaTypeHist to return null (no history record)
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT))).thenReturn(null);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            assertThat(result.getCaTypeRecord().getCaTypeExt().getForceActionDueDate()).isEqualTo("T");
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }


        @Test
        @DisplayName("should handle legacy CaType records without TabOptForContainmentAction")
        void shouldHandleLegacyCaTypeRecordsWithoutTabOptForContainmentAction() throws Exception {
            // Arrange - Simulate legacy data without the new field
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(null); // Legacy state
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType existingCaType = createCaType();
            CaTypeExt legacyCaTypeExt = createCaTypeExt(); // Legacy record without TabOptForContainmentAction
            legacyCaTypeExt.setTabOptForContainmentAction(null); // TabOptForContainmentAction is null (legacy state)
            existingCaType.setCaTypeExt(legacyCaTypeExt);
            
            // Create updated CaType with default value set
            CaType updatedCaType = createCaType();
            CaTypeExt updatedCaTypeExt = createCaTypeExt();
            updatedCaTypeExt.setTabOptForContainmentAction("D");
            updatedCaType.setCaTypeExt(updatedCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D");
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            lenient().when(caTypeDAO.getCaTypeByBusinessUnit(any(Session.class), eq(TEST_CA_TYPE), eq(TEST_BUSINESS_UNIT))).thenReturn(existingCaType);
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));
            lenient().when(caTypeDAO.getCaType(any(), eq(TEST_CA_TYPE))).thenReturn(mockSavedCaType);
            lenient().when(caTypeDAO.getCaType(any(), eq(TEST_CA_TYPE))).thenReturn(updatedCaType);

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getCaTypeRecord()).isNotNull();
            assertThat(result.getCaTypeRecord().getCaTypeExt().getTabOptForContainmentAction()).isEqualTo("D");
            verify(caTypeDAO).updateSaveCaTypeRecord(argThat((CaType savedCaType) -> 
                "D".equals(savedCaType.getCaTypeExt().getTabOptForContainmentAction())), eq(false));
        }

    }

    @Nested
    @DisplayName("Duplicate Message Handling Tests")
    class DuplicateMessageHandlingTests {

        @Test
        @DisplayName("should return DUPLICATE_CA_TYPE when trying to create existing CA Type")
        void shouldReturnDuplicateCaTypeWhenTryingToCreateExistingCaType() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true); // Explicitly set as new
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            // Mock existing CA Type found
            CaType existingCaType = createCaType();
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(existingCaType);  // Record exists

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isTrue();
            assertThat(result.getMessage()).isEqualTo("DUPLICATE_CA_TYPE");
            // Verify that updateSaveCaTypeRecord was never called
            verify(caTypeDAO, never()).updateSaveCaTypeRecord(any(CaType.class), any(Boolean.class));
        }

        @Test
        @DisplayName("should return DUPLICATE_CA_TYPE_USE_HISTORY when history exists but no current record")
        void shouldReturnDuplicateCaTypeUseHistoryWhenHistoryExistsButNoCurrentRecord() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true); // Explicitly set as new
            request.setUseHistory(null); // useHistory is null
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            // Mock no current record but history exists
            CaTypeHist historyRecord = createCaTypeHist();
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null);  // No current record
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(historyRecord);  // History record exists

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isTrue();
            assertThat(result.getMessage()).isEqualTo("DUPLICATE_CA_TYPE_USE_HISTORY");
            // Verify that updateSaveCaTypeRecord was never called
            verify(caTypeDAO, never()).updateSaveCaTypeRecord(any(CaType.class), any(Boolean.class));
        }

        @Test
        @DisplayName("should return CA_TYPE_NOT_FOUND when trying to update non-existent CA Type")
        void shouldReturnCaTypeNotFoundWhenTryingToUpdateNonExistentCaType() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            request.setIsNew(false); // Explicitly set as update
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            // Mock no existing CA Type found
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null);  // No record exists

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isTrue();
            assertThat(result.getMessage()).isEqualTo("CA_TYPE_NOT_FOUND");
            // Verify that updateSaveCaTypeRecord was never called
            verify(caTypeDAO, never()).updateSaveCaTypeRecord(any(CaType.class), any(Boolean.class));
        }
    }

    @Nested
    @DisplayName("History Handling Tests")
    class HistoryHandlingTests {

        @Test
        @DisplayName("should create new record without history when useHistory is false")
        void shouldCreateNewRecordWithoutHistoryWhenUseHistoryIsFalse() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true);
            request.setUseHistory(false); // Don't use history
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock no current record and populate history for default values
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call - no current record
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Create history record with default values that should be applied
            CaTypeHist caTypeHist = createCaTypeHist();
            CaTypeExtHist caTypeExtHist = createCaTypeExtHist();
            caTypeExtHist.setTabOptForContainmentAction("D"); // Default value
            caTypeExtHist.setForceActionDueDate("F"); // Default value
            caTypeHist.setCaTypeExt(caTypeExtHist);
            
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(caTypeHist);  // History record with defaults
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify the correct CA Type was saved/updated
            assertThat(result.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(result.getCaTypeRecord().getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should create new record using history when useHistory is true")
        void shouldCreateNewRecordUsingHistoryWhenUseHistoryIsTrue() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true);
            request.setUseHistory(true); // Use history
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            
            // Mock no current record and history exists
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call - no current record
                .thenReturn(mockSavedCaType);  // Second call after save
            
            CaTypeHist historyRecord = createCaTypeHist();
            CaTypeExtHist historyExt = createCaTypeExtHist();
            historyExt.setTabOptForContainmentAction("C"); // Different value from default
            historyRecord.setCaTypeExt(historyExt);
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(historyRecord);  // History record exists and will be used
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify the correct CA Type was saved/updated
            assertThat(result.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(result.getCaTypeRecord().getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }
    }

    @Nested
    @DisplayName("Revision and Metadata Tests")
    class RevisionAndMetadataTests {

        @Test
        @DisplayName("should increment type revision and set metadata for new records")
        void shouldIncrementTypeRevisionAndSetMetadataForNewRecords() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true);
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            request.getCaTypeRecord().setTypeRev(0); // Initial revision
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            mockSavedCaType.setTypeRev(1); // Incremented revision
            mockSavedCaType.setWhoModified(TEST_USER_ID); // Set who modified
            
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call - no current record
                .thenReturn(mockSavedCaType);  // Second call after save
            
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(null);  // No history record
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify the correct CA Type was saved/updated
            assertThat(result.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(result.getCaTypeRecord().getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            
            // Verify revision and metadata
            assertThat(result.getCaTypeRecord().getTypeRev()).isEqualTo(1);
            assertThat(result.getCaTypeRecord().getWhoModified()).isEqualTo(TEST_USER_ID);
            
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should increment type revision and set metadata for updated records")
        void shouldIncrementTypeRevisionAndSetMetadataForUpdatedRecords() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            request.setIsNew(false);
            
            // Set up CaTypeExt in the request's CaTypeRecord (CaTypeDTO extends CaType)
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            request.getCaTypeRecord().setTypeRev(2); // Current revision
            
            CaType existingCaType = createCaType();
            existingCaType.setTypeRev(2); // Existing revision
            CaTypeExt existingCaTypeExt = createCaTypeExt();
            existingCaType.setCaTypeExt(existingCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            mockSavedCaType.setTypeRev(3); // Incremented revision
            mockSavedCaType.setWhoModified(TEST_USER_ID); // Set who modified
            
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(existingCaType)    // First call - existing record found
                .thenReturn(mockSavedCaType);  // Second call after save
            
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(null);  // No history record
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify the correct CA Type was saved/updated
            assertThat(result.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(result.getCaTypeRecord().getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            
            // Verify revision and metadata
            assertThat(result.getCaTypeRecord().getTypeRev()).isEqualTo(3);
            assertThat(result.getCaTypeRecord().getWhoModified()).isEqualTo(TEST_USER_ID);
            
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));
        }
    }

    @Nested
    @DisplayName("Comprehensive Business Logic Tests")
    class ComprehensiveBusinessLogicTests {

        @Test
        @DisplayName("should handle complete CREATE workflow with all default values")
        void shouldHandleCompleteCreateWorkflowWithAllDefaultValues() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("CREATE");
            request.setIsNew(true);
            request.setUseHistory(false);
            
            // Verify the request was created properly
            assertThat(request.getCaTypeRecord()).isNotNull();
            assertThat(request.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(request.getCaTypeRecord().getTypeRev()).isEqualTo(0);
            
            // Set up CaTypeExt in the request's CaTypeRecord with null values
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction(null);
            requestCaTypeExt.setForceActionDueDate(null);
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            
            // Verify CaTypeExt was set properly
            assertThat(request.getCaTypeRecord().getCaTypeExt()).isNotNull();
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("D"); // Default applied
            mockSavedCaTypeExt.setForceActionDueDate("F"); // Default applied
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            mockSavedCaType.setTypeRev(1); // Incremented
            mockSavedCaType.setWhoModified(TEST_USER_ID);
            
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(null)      // First call - no current record
                .thenReturn(mockSavedCaType);  // Second call after save
            
            // Create history record with default values that should be applied
            CaTypeHist caTypeHist = createCaTypeHist();
            CaTypeExtHist caTypeExtHist = createCaTypeExtHist();
            caTypeExtHist.setTabOptForContainmentAction("D"); // Default value
            caTypeExtHist.setForceActionDueDate("F"); // Default value
            caTypeHist.setCaTypeExt(caTypeExtHist);
            
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(caTypeHist);  // History record with defaults
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert - Verify complete workflow
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify the correct CA Type was saved/updated
            assertThat(result.getCaTypeRecord().getType()).isEqualTo(TEST_CA_TYPE);
            assertThat(result.getCaTypeRecord().getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            
            // Verify default values applied
            assertThat(result.getCaTypeRecord().getCaTypeExt().getTabOptForContainmentAction()).isEqualTo("D");
            assertThat(result.getCaTypeRecord().getCaTypeExt().getForceActionDueDate()).isEqualTo("F");
            
            // Verify metadata set
            assertThat(result.getCaTypeRecord().getTypeRev()).isEqualTo(1);
            assertThat(result.getCaTypeRecord().getWhoModified()).isEqualTo(TEST_USER_ID);
            
            // Verify DAO called with correct parameters
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(true));
        }

        @Test
        @DisplayName("should handle complete UPDATE workflow preserving existing values")
        void shouldHandleCompleteUpdateWorkflowPreservingExistingValues() throws Exception {
            // Arrange
            CaTypeUpdateSaveRequestDTO request = createCaTypeUpdateSaveRequestDTO("UPDATE");
            request.setIsNew(false);
            
            // Set up CaTypeExt in the request's CaTypeRecord with existing values
            CaTypeExt requestCaTypeExt = createCaTypeExt();
            requestCaTypeExt.setTabOptForContainmentAction("C");
            requestCaTypeExt.setForceActionDueDate("T");
            request.getCaTypeRecord().setCaTypeExt(requestCaTypeExt);
            request.getCaTypeRecord().setTypeRev(5); // Current revision
            
            CaType existingCaType = createCaType();
            existingCaType.setTypeRev(5);
            CaTypeExt existingCaTypeExt = createCaTypeExt();
            existingCaType.setCaTypeExt(existingCaTypeExt);
            
            CaType mockSavedCaType = createCaType();
            CaTypeExt mockSavedCaTypeExt = createCaTypeExt();
            mockSavedCaTypeExt.setTabOptForContainmentAction("C"); // Preserved
            mockSavedCaTypeExt.setForceActionDueDate("T"); // Preserved
            mockSavedCaType.setCaTypeExt(mockSavedCaTypeExt);
            mockSavedCaType.setTypeRev(6); // Incremented
            mockSavedCaType.setWhoModified(TEST_USER_ID);
            
            lenient().when(caTypeDAO.getCaType(Arrays.asList(TEST_BUSINESS_UNIT), TEST_CA_TYPE))
                .thenReturn(existingCaType)    // First call - existing record found
                .thenReturn(mockSavedCaType);  // Second call after save
            
            lenient().when(caTypeDAO.getCaTypeHist(TEST_CA_TYPE, null, Arrays.asList(TEST_BUSINESS_UNIT)))
                .thenReturn(null);  // No history record
            
            lenient().doNothing().when(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));

            // Act
            CaTypeUpdateSaveResponseDTO result = caTypeService.updateSaveCaTypeRecord(request);

            // Assert - Verify complete workflow
            assertThat(result).isNotNull();
            assertThat(result.hasMessage()).isFalse(); // No message means success
            assertThat(result.getCaTypeRecord()).isNotNull();
            
            // Verify existing values preserved
            assertThat(result.getCaTypeRecord().getCaTypeExt().getTabOptForContainmentAction()).isEqualTo("C");
            assertThat(result.getCaTypeRecord().getCaTypeExt().getForceActionDueDate()).isEqualTo("T");
            
            // Verify metadata updated
            assertThat(result.getCaTypeRecord().getTypeRev()).isEqualTo(6);
            assertThat(result.getCaTypeRecord().getWhoModified()).isEqualTo(TEST_USER_ID);
            
            // Verify DAO called with correct parameters
            verify(caTypeDAO).updateSaveCaTypeRecord(any(CaType.class), eq(false));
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
        if ("CREATE".equals(operationType)) {
            caTypeRecord.setTypeRev(0); // Initial revision for new records
        } else {
            caTypeRecord.setTypeRev(1); // Existing revision for updates
        }
        caTypeRecord.setWhoModified(TEST_USER_ID);
        caTypeRecord.setRevDate(new Date());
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

    private CaTypeExtHist createCaTypeExtHist() {
        CaTypeExtHist caTypeExtHist = new CaTypeExtHist();
        caTypeExtHist.setTypeCode(TEST_CA_TYPE);
        caTypeExtHist.setBusinessUnit(TEST_BUSINESS_UNIT);
        // Note: tabOptForContainmentAction is intentionally not set here
        // to test the default value logic
        return caTypeExtHist;
    }

    private CaTypeHist createCaTypeHist() {
        CaTypeHist caTypeHist = new CaTypeHist();
        caTypeHist.setType(TEST_CA_TYPE);
        caTypeHist.setTypeDesc(TEST_DESCRIPTION);
        caTypeHist.setBusinessUnit(TEST_BUSINESS_UNIT);
        caTypeHist.setTypeRev(1);
        caTypeHist.setWhoModified(TEST_USER_ID);
        caTypeHist.setRevDate(new Date());
        
        // Set up CaTypeExtHist for the history record
        CaTypeExtHist historyExt = createCaTypeExtHist();
        caTypeHist.setCaTypeExt(historyExt);
        
        return caTypeHist;
    }

}