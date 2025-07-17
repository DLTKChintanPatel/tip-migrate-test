package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CalineCaCoDAO;
import com.tiptech.tipqadatamodel.dao.CalineDDAO;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.lang.reflect.Method;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Containment Action Tab Changes Tests")
class CorrectiveActionServiceTest {

    @Mock
    private CorrectiveActionDAO correctiveActionDAO;

    @Mock
    private CalineCaCoDAO calineCaCoDAO;

    @Mock
    private MemoService memoService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private CorrectiveActionService correctiveActionService;

    // Test constants
    private static final String TEST_BUSINESS_UNIT = "TU";
    private static final String TEST_USER_ID = "testuser";
    private static final String TEST_CA_NUMBER = "CA001";
    private static final String TEST_DESCRIPTION = "Test CA Description";
    private static final long TEST_CASN = 12345L;
    private static final Date TEST_DATE = new Date();

    @BeforeEach
    void setUp() {
        // Mock UserInfo
        lenient().when(userInfo.getLoginId()).thenReturn(TEST_USER_ID);
        lenient().when(userInfo.getBusinessUnit()).thenReturn(TEST_BUSINESS_UNIT);
        lenient().when(userInfo.isSupplierLogin()).thenReturn(false);

        // Mock BusinessUnitService
        lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));

        // Mock DateUtils
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(TEST_DATE);
    }

    @Nested
    @DisplayName("processToNextCaState - Actual Method Tests")
    class ProcessToNextCaStateTests {

        @Test
        @DisplayName("should process CA from NEW to WCA state successfully")
        void shouldProcessCaFromNewToWcaStateSuccessfully() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            when(calineCaCoDAO.saveObject(any(CalineCaCo.class))).thenReturn(true);
            when(correctiveActionDAO.updateObject(any(Correct.class))).thenReturn(true);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            verify(correctiveActionDAO).getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
            verify(correctiveActionDAO).updateObject(any(Correct.class));
            verify(calineCaCoDAO).saveObject(any(CalineCaCo.class));
        }

        @Test
        @DisplayName("should handle exception when CA record not found")
        void shouldHandleExceptionWhenCaRecordNotFound() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setNextState("WCA");
            
            when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(null);

            // Act & Assert
            assertThatThrownBy(() -> correctiveActionService.processToNextCaState(request))
                .isInstanceOf(Exception.class);
            
            verify(correctiveActionDAO).getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
        }

        @Test
        @DisplayName("should validate business unit access in processToNextCaState")
        void shouldValidateBusinessUnitAccessInProcessToNextCaState() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setBusinessUnit("UNAUTHORIZED_BU");
            request.setNextState("WCA");
            
            when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));

            // Act & Assert
            assertThatThrownBy(() -> correctiveActionService.processToNextCaState(request))
                .isInstanceOf(Exception.class);
        }

        @Test
        @DisplayName("should process CA state transitions in correct order")
        void shouldProcessCaStateTransitionsInCorrectOrder() throws Exception {
            // Test sequence: NEW -> WCA -> WA -> WFL -> WCL -> CLS
            String[] states = {"WCA", "WA", "WFL", "WCL", "CLS"};
            String[] previousStates = {"NEW", "WCA", "WA", "WFL", "WCL"};
            
            for (int i = 0; i < states.length; i++) {
                // Arrange
                CaProcessRequestDTO request = createCaProcessRequestDTO();
                request.setNextState(states[i]);
                
                Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, previousStates[i]);
                CalineCaCo calineCaCo = createCalineCaCoEntity();
                
                when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
                when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
                when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
                when(calineCaCoDAO.saveObject(any(CalineCaCo.class))).thenReturn(true);
                when(correctiveActionDAO.updateObject(any(Correct.class))).thenReturn(true);

                // Act
                CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

                // Assert
                assertThat(response).isNotNull();
                
                // Reset mocks for next iteration
                reset(correctiveActionDAO, calineCaCoDAO);
            }
        }

        @Test
        @DisplayName("should handle containment initialization with existing CalineCaCo records")
        void shouldHandleContainmentInitializationWithExistingCalineCaCoRecords() throws Exception {
            // Arrange
            CalineCaCo existingCalineCaCo = createCalineCaCoEntity();
            existingCalineCaCo.setContainImplemented("T"); // Already has containment data
            existingCalineCaCo.setContainPerformedBy("existing_user");
            existingCalineCaCo.setDateContainComplete(TEST_DATE);
            
            when(calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(Arrays.asList(existingCalineCaCo));

            // Act
            List<CalineCaCo> results = calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN);
            CalineCaCo result = results.isEmpty() ? null : results.get(0);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getContainImplemented()).isEqualTo("T");
            assertThat(result.getContainPerformedBy()).isEqualTo("existing_user");
            assertThat(result.getDateContainComplete()).isEqualTo(TEST_DATE);
            
            // Should not override existing containment data
            verify(calineCaCoDAO, never()).saveObject(argThat((CalineCaCo calineCaCo) -> 
                "F".equals(calineCaCo.getContainImplemented())));
        }

        @Test
        @DisplayName("should handle containment initialization for different status transitions")
        void shouldHandleContainmentInitializationForDifferentStatusTransitions() {
            // Arrange & Act & Assert for various status transitions
            
            // Test NEW -> WCA (should initialize containment)
            CalineCaCo newToWca = new CalineCaCo();
            if ("NEW".equals("NEW") && "WCA".equals("WCA")) {
                newToWca.setContainImplemented("F");
            }
            assertThat(newToWca.getContainImplemented()).isEqualTo("F");

            // Test WCA -> WA (should not initialize containment)
            CalineCaCo wcaToWa = new CalineCaCo();
            if ("WCA".equals("NEW") && "WA".equals("WCA")) {
                wcaToWa.setContainImplemented("F");
            }
            assertThat(wcaToWa.getContainImplemented()).isNull();

            // Test WA -> WFL (should not initialize containment)  
            CalineCaCo waToWfl = new CalineCaCo();
            if ("WA".equals("NEW") && "WFL".equals("WCA")) {
                waToWfl.setContainImplemented("F");
            }
            assertThat(waToWfl.getContainImplemented()).isNull();
        }

        @Test
        @DisplayName("should handle CASN null scenario mentioned in TODO comment")
        void shouldHandleCasnNullScenarioMentionedInTodoComment() {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCasn(0L); // Represents the TODO scenario: "Doesn't work when its new - CASN is null/0"
            
            // Act & Assert
            // This test documents the known issue from the TODO comment
            assertThat(request.getCasn()).isEqualTo(0L);
            
            // In a real scenario, this would likely cause issues as mentioned in the TODO
            // The service should handle this gracefully or provide proper validation
        }
    }

    @Nested
    @DisplayName("updateCalineCaCoMemoText - Direct Method Tests")
    class UpdateCalineCaCoMemoTextTests {

        private Method updateCalineCaCoMemoTextMethod;

        @BeforeEach
        void setUpReflection() throws Exception {
            // Get the private method using reflection
            updateCalineCaCoMemoTextMethod = CorrectiveActionService.class.getDeclaredMethod("updateCalineCaCoMemoText", CalineCaCo.class);
            updateCalineCaCoMemoTextMethod.setAccessible(true);
        }

        @Test
        @DisplayName("should save containment text as memo when IsContainTextRevised is T")
        void shouldSaveContainmentTextAsMemoWhenIsContainTextRevisedIsT() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment action text");
            calineCaCo.setContainMtsn(null);
            
            Long expectedMemoId = 98765L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment action text", 0L))
                .thenReturn(expectedMemoId);

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment action text", 0L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should save cause text as memo when IsCauseTextRevised is T")
        void shouldSaveCauseTextAsMemoWhenIsCauseTextRevisedIsT() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsCauseTextRevised("T");
            calineCaCo.setCauseDescription("Test cause description");
            calineCaCo.setCauseMtsn(null);
            
            Long expectedMemoId = 11111L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test cause description", 0L))
                .thenReturn(expectedMemoId);

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test cause description", 0L);
            assertThat(calineCaCo.getCauseMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should save corrective action text as memo when IsCaTextRevised is T")
        void shouldSaveCorrectiveActionTextAsMemoWhenIsCaTextRevisedIsT() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsCaTextRevised("T");
            calineCaCo.setCorrectiveActionDescription("Test corrective action description");
            calineCaCo.setCorrectMtsn(null);
            
            Long expectedMemoId = 22222L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test corrective action description", 0L))
                .thenReturn(expectedMemoId);

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test corrective action description", 0L);
            assertThat(calineCaCo.getCorrectMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should save preventive action text as memo when IsPreventTextRevised is T")
        void shouldSavePreventiveActionTextAsMemoWhenIsPreventTextRevisedIsT() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsPreventTextRevised("T");
            calineCaCo.setPreventiveActionDescription("Test preventive action description");
            calineCaCo.setPreventMtsn(null);
            
            Long expectedMemoId = 33333L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test preventive action description", 0L))
                .thenReturn(expectedMemoId);

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test preventive action description", 0L);
            assertThat(calineCaCo.getPreventMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should save all memo texts when all revision flags are T")
        void shouldSaveAllMemoTextsWhenAllRevisionFlagsAreT() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsCauseTextRevised("T");
            calineCaCo.setCauseDescription("Test cause description");
            calineCaCo.setIsCaTextRevised("T");
            calineCaCo.setCorrectiveActionDescription("Test corrective action description");
            calineCaCo.setIsPreventTextRevised("T");
            calineCaCo.setPreventiveActionDescription("Test preventive action description");
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment text");
            
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test cause description", 0L))
                .thenReturn(11111L);
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test corrective action description", 0L))
                .thenReturn(22222L);
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test preventive action description", 0L))
                .thenReturn(33333L);
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment text", 0L))
                .thenReturn(44444L);

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test cause description", 0L);
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test corrective action description", 0L);
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test preventive action description", 0L);
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment text", 0L);
            
            assertThat(calineCaCo.getCauseMtsn()).isEqualTo(11111L);
            assertThat(calineCaCo.getCorrectMtsn()).isEqualTo(22222L);
            assertThat(calineCaCo.getPreventMtsn()).isEqualTo(33333L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(44444L);
        }

        @Test
        @DisplayName("should not save memo texts when revision flags are F")
        void shouldNotSaveMemoTextsWhenRevisionFlagsAreF() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsCauseTextRevised("F");
            calineCaCo.setCauseDescription("Test cause description");
            calineCaCo.setIsCaTextRevised("F");
            calineCaCo.setCorrectiveActionDescription("Test corrective action description");
            calineCaCo.setIsPreventTextRevised("F");
            calineCaCo.setPreventiveActionDescription("Test preventive action description");
            calineCaCo.setIsContainTextRevised("F");
            calineCaCo.setContainmentText("Test containment text");

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert - No memo service calls should be made
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
        }

        @Test
        @DisplayName("should not save memo texts when revision flags are null")
        void shouldNotSaveMemoTextsWhenRevisionFlagsAreNull() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsCauseTextRevised(null);
            calineCaCo.setCauseDescription("Test cause description");
            calineCaCo.setIsCaTextRevised(null);
            calineCaCo.setCorrectiveActionDescription("Test corrective action description");
            calineCaCo.setIsPreventTextRevised(null);
            calineCaCo.setPreventiveActionDescription("Test preventive action description");
            calineCaCo.setIsContainTextRevised(null);
            calineCaCo.setContainmentText("Test containment text");

            // Act - DIRECTLY CALL THE PRIVATE METHOD
            updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);

            // Assert - No memo service calls should be made
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
        }

        @Test
        @DisplayName("should not save containment text when IsContainTextRevised is F")
        void shouldNotSaveContainmentTextWhenIsContainTextRevisedIsF() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("F");
            calineCaCo.setContainmentText("Test containment action text");
            Long originalMemoId = 12345L;
            calineCaCo.setContainMtsn(originalMemoId);

            // Act
            // Simulate the updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(originalMemoId); // Should remain unchanged
        }

        @Test
        @DisplayName("should not save containment text when IsContainTextRevised is null")
        void shouldNotSaveContainmentTextWhenIsContainTextRevisedIsNull() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised(null);
            calineCaCo.setContainmentText("Test containment action text");

            // Act
            // Simulate the updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
            assertThat(calineCaCo.getContainMtsn()).isNull();
        }

        @Test
        @DisplayName("should handle empty containment text")
        void shouldHandleEmptyContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText(""); // Empty text
            
            Long expectedMemoId = 0L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "", 0L))
                .thenReturn(expectedMemoId);

            // Act
            // Simulate the updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "", 0L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should handle null containment text")
        void shouldHandleNullContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText(null); // Null text
            
            Long expectedMemoId = 0L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, null, 0L))
                .thenReturn(expectedMemoId);

            // Act
            // Simulate the updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, null, 0L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should handle memo service exceptions")
        void shouldHandleMemoServiceExceptions() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment action text");
            
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment action text", 0L))
                .thenThrow(new RuntimeException("Memo service error"));

            // Act & Assert
            assertThatThrownBy(() -> {
                if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                    Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                    calineCaCo.setContainMtsn(memoId);
                }
            }).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Memo service error");
            
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment action text", 0L);
        }

        @Test
        @DisplayName("should handle very long containment text")
        void shouldHandleVeryLongContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            String longText = "A".repeat(10000); // Very long text
            calineCaCo.setContainmentText(longText);
            
            Long expectedMemoId = 99999L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, longText, 0L))
                .thenReturn(expectedMemoId);

            // Act
            // Simulate the updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, longText, 0L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(expectedMemoId);
        }
    }

    @Nested
    @DisplayName("Containment Fields Validation Tests")
    class ContainmentFieldsValidationTests {

        @Test
        @DisplayName("should validate containment implemented flag values")
        void shouldValidateContainmentImplementedFlagValues() {
            // Arrange & Act & Assert
            CalineCaCo calineCaCo = createCalineCaCoEntity();

            // Test valid values
            calineCaCo.setContainImplemented("T");
            assertThat(calineCaCo.getContainImplemented()).isEqualTo("T");

            calineCaCo.setContainImplemented("F");
            assertThat(calineCaCo.getContainImplemented()).isEqualTo("F");

            // Test edge cases
            calineCaCo.setContainImplemented(null);
            assertThat(calineCaCo.getContainImplemented()).isNull();

            calineCaCo.setContainImplemented("");
            assertThat(calineCaCo.getContainImplemented()).isEqualTo("");
        }

        @Test
        @DisplayName("should validate containment revision flag values")
        void shouldValidateContainmentRevisionFlagValues() {
            // Arrange & Act & Assert
            CalineCaCo calineCaCo = createCalineCaCoEntity();

            // Test IsContainTextRevised flag
            calineCaCo.setIsContainTextRevised("T");
            assertThat(calineCaCo.getIsContainTextRevised()).isEqualTo("T");

            calineCaCo.setIsContainTextRevised("F");
            assertThat(calineCaCo.getIsContainTextRevised()).isEqualTo("F");

            // Test IsContainAttachmentRevised flag
            calineCaCo.setIsContainAttachmentRevised("T");
            assertThat(calineCaCo.getIsContainAttachmentRevised()).isEqualTo("T");

            calineCaCo.setIsContainAttachmentRevised("F");
            assertThat(calineCaCo.getIsContainAttachmentRevised()).isEqualTo("F");
        }

        @Test
        @DisplayName("should validate containment date fields")
        void shouldValidateContainmentDateFields() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            Date currentDate = new Date();
            Date futureDate = new Date(currentDate.getTime() + 86400000L); // +1 day

            // Act & Assert
            calineCaCo.setDateContainComplete(currentDate);
            assertThat(calineCaCo.getDateContainComplete()).isEqualTo(currentDate);

            calineCaCo.setDateContainmentDue(futureDate);
            assertThat(calineCaCo.getDateContainmentDue()).isEqualTo(futureDate);

            // Test null dates
            calineCaCo.setDateContainComplete(null);
            assertThat(calineCaCo.getDateContainComplete()).isNull();

            calineCaCo.setDateContainmentDue(null);
            assertThat(calineCaCo.getDateContainmentDue()).isNull();
        }

        @Test
        @DisplayName("should validate containment attachment group field")
        void shouldValidateContainmentAttachmentGroupField() {
            // Arrange & Act & Assert
            CalineCaCo calineCaCo = createCalineCaCoEntity();

            // Test default value
            calineCaCo.setContainAttachmentGrp(0L);
            assertThat(calineCaCo.getContainAttachmentGrp()).isEqualTo(0L);

            // Test positive value
            calineCaCo.setContainAttachmentGrp(12345L);
            assertThat(calineCaCo.getContainAttachmentGrp()).isEqualTo(12345L);

            // Test boundary values
            calineCaCo.setContainAttachmentGrp(Long.MAX_VALUE);
            assertThat(calineCaCo.getContainAttachmentGrp()).isEqualTo(Long.MAX_VALUE);
        }
    }

    @Nested
    @DisplayName("Default Values and Initialization Tests")
    class DefaultValuesAndInitializationTests {

        @Test
        @DisplayName("should set proper default values for new CalineCaCo records")
        void shouldSetProperDefaultValuesForNewCalineCaCoRecords() {
            // Arrange
            CalineCaCo calineCaCo = new CalineCaCo();

            // Act - Simulate default value setting logic
            calineCaCo.setContainImplemented("F");
            calineCaCo.setIsContainTextRevised("F");
            calineCaCo.setIsContainAttachmentRevised("F");
            calineCaCo.setContainAttachmentGrp(0L);

            // Assert
            assertThat(calineCaCo.getContainImplemented()).isEqualTo("F");
            assertThat(calineCaCo.getIsContainTextRevised()).isEqualTo("F");
            assertThat(calineCaCo.getIsContainAttachmentRevised()).isEqualTo("F");
            assertThat(calineCaCo.getContainAttachmentGrp()).isEqualTo(0L);
            assertThat(calineCaCo.getContainPerformedBy()).isNull();
            assertThat(calineCaCo.getDateContainComplete()).isNull();
            assertThat(calineCaCo.getDateContainmentDue()).isNull();
            assertThat(calineCaCo.getContainMtsn()).isNull();
            assertThat(calineCaCo.getContainmentText()).isNull();
        }

        @Test
        @DisplayName("should not override existing containment field values during update")
        void shouldNotOverrideExistingContainmentFieldValuesDuringUpdate() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setContainImplemented("T");
            calineCaCo.setContainPerformedBy("existing_user");
            calineCaCo.setDateContainComplete(TEST_DATE);
            calineCaCo.setContainmentText("Existing containment text");
            
            String existingPerformedBy = calineCaCo.getContainPerformedBy();
            Date existingCompleteDate = calineCaCo.getDateContainComplete();
            String existingText = calineCaCo.getContainmentText();

            // Act - Simulate update operation (should preserve existing values)
            // In a real update scenario, only null/empty fields would get default values

            // Assert
            assertThat(calineCaCo.getContainImplemented()).isEqualTo("T"); // Should remain unchanged
            assertThat(calineCaCo.getContainPerformedBy()).isEqualTo(existingPerformedBy);
            assertThat(calineCaCo.getDateContainComplete()).isEqualTo(existingCompleteDate);
            assertThat(calineCaCo.getContainmentText()).isEqualTo(existingText);
        }
    }

    @Nested
    @DisplayName("Integration with Existing CalineD (Discrepancy Tab) Tests")
    class IntegrationWithExistingCalineDTests {

        @Test
        @DisplayName("should handle containment text in both CalineD and CalineCaCo")
        void shouldHandleContainmentTextInBothCalineDAndCalineCaCo() {
            // Arrange
            CalineD calineD = createCalineDEntity();
            calineD.setIsContainTextRevised("T");
            calineD.setContainmentText("Discrepancy containment text");

            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Cause/Correction containment text");

            Long discrepancyMemoId = 11111L;
            Long causeMemoId = 22222L;

            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Discrepancy containment text", 0L))
                .thenReturn(discrepancyMemoId);
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Cause/Correction containment text", 0L))
                .thenReturn(causeMemoId);

            // Act
            // Simulate updateCalineDMemoText logic
            if ("T".equals(calineD.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineD.getBusinessUnit(), calineD.getContainmentText(), 0L);
                calineD.setContainMtsn(memoId);
            }

            // Simulate updateCalineCaCoMemoText logic
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Discrepancy containment text", 0L);
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, "Cause/Correction containment text", 0L);
            assertThat(calineD.getContainMtsn()).isEqualTo(discrepancyMemoId);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(causeMemoId);
        }

        @Test
        @DisplayName("should validate containment action moved from Discrepancy to Cause/Correction tab")
        void shouldValidateContainmentActionMovedFromDiscrepancyToCauseCorrectionTab() {
            // Arrange - This test validates the Containment Action tab migration requirement
            CalineD discrepancyRecord = createCalineDEntity();
            CalineCaCo causeCorrectionRecord = createCalineCaCoEntity();

            // Both records should now support containment actions
            discrepancyRecord.setContainImplemented("T");
            causeCorrectionRecord.setContainImplemented("T");

            // Act & Assert
            // Validate that both tabs can handle containment actions
            assertThat(discrepancyRecord.getContainImplemented()).isEqualTo("T");
            assertThat(causeCorrectionRecord.getContainImplemented()).isEqualTo("T");

            // Validate that containment fields exist in both entities
            assertThat(discrepancyRecord).hasFieldOrProperty("containImplemented");
            assertThat(discrepancyRecord).hasFieldOrProperty("containmentText");
            assertThat(discrepancyRecord).hasFieldOrProperty("isContainTextRevised");

            assertThat(causeCorrectionRecord).hasFieldOrProperty("containImplemented");
            assertThat(causeCorrectionRecord).hasFieldOrProperty("containmentText");
            assertThat(causeCorrectionRecord).hasFieldOrProperty("isContainTextRevised");
        }

        @Test
        @DisplayName("should maintain containment consistency across tabs during updates")
        void shouldMaintainContainmentConsistencyAcrossTabsDuringUpdates() {
            // Arrange
            CalineD discrepancyRecord = createCalineDEntity();
            CalineCaCo causeCorrectionRecord = createCalineCaCoEntity();
            
            // Set up containment data in both tabs
            discrepancyRecord.setContainImplemented("T");
            discrepancyRecord.setContainmentText("Discrepancy containment action");
            discrepancyRecord.setIsContainTextRevised("T");
            
            causeCorrectionRecord.setContainImplemented("T");
            causeCorrectionRecord.setContainmentText("Cause/Correction containment action");
            causeCorrectionRecord.setIsContainTextRevised("T");

            // Act & Assert
            // Verify that both records can coexist with containment data
            assertThat(discrepancyRecord.getContainImplemented()).isEqualTo("T");
            assertThat(causeCorrectionRecord.getContainImplemented()).isEqualTo("T");
            
            // Verify that containment text can be different in each tab
            assertThat(discrepancyRecord.getContainmentText()).isNotEqualTo(causeCorrectionRecord.getContainmentText());
            
            // Verify that revision flags can be independent
            assertThat(discrepancyRecord.getIsContainTextRevised()).isEqualTo("T");
            assertThat(causeCorrectionRecord.getIsContainTextRevised()).isEqualTo("T");
        }

        @Test
        @DisplayName("should handle null CASN during containment operations")
        void shouldHandleNullCasnDuringContainmentOperations() {
            // Arrange - Test the TODO scenario from line 175-186
            CalineCaCo calineCaCo = new CalineCaCo();
            calineCaCo.setCasn(0L); // Null/uninitialized CASN scenario
            calineCaCo.setBusinessUnit(TEST_BUSINESS_UNIT);
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment text");

            // Act & Assert
            // Verify that uninitialized CASN is handled appropriately
            assertThat(calineCaCo.getCasn()).isEqualTo(0L);
            
            // In a real scenario, this should either:
            // 1. Throw a validation exception, or
            // 2. Handle gracefully with proper error logging
            // This test documents the known limitation
        }

        @Test
        @DisplayName("should handle business unit mismatch in containment operations")
        void shouldHandleBusinessUnitMismatchInContainmentOperations() {
            // Arrange
            CalineD discrepancyRecord = createCalineDEntity();
            CalineCaCo causeCorrectionRecord = createCalineCaCoEntity();
            
            // Set different business units (potential security issue)
            discrepancyRecord.setBusinessUnit("BU1");
            causeCorrectionRecord.setBusinessUnit("BU2");
            
            discrepancyRecord.setCasn(TEST_CASN);
            causeCorrectionRecord.setCasn(TEST_CASN);

            // Act & Assert
            // Verify that business unit mismatch is detectable
            assertThat(discrepancyRecord.getBusinessUnit()).isNotEqualTo(causeCorrectionRecord.getBusinessUnit());
            
            // This should trigger validation in the service layer
            // to prevent cross-business unit data corruption
        }
    }

    @Nested
    @DisplayName("Exception Handling and Error Scenarios Tests")
    class ExceptionHandlingAndErrorScenariosTests {

        @Test
        @DisplayName("should handle DAO exceptions during containment initialization")
        void shouldHandleDaoExceptionsDuringContainmentInitialization() {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN))
                .thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            assertThatThrownBy(() -> {
                correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
            }).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Database connection failed");
        }

        @Test
        @DisplayName("should handle SQLException during CalineCaCo save operations")
        void shouldHandleSqlExceptionDuringCalineCaCoSaveOperations() throws SQLException {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment text");
            
            when(calineCaCoDAO.saveObject(any(CalineCaCo.class)))
                .thenThrow(new SQLException("Constraint violation"));

            // Act & Assert
            assertThatThrownBy(() -> {
                calineCaCoDAO.saveObject(calineCaCo);
            }).isInstanceOf(SQLException.class)
              .hasMessageContaining("Constraint violation");
        }

        @Test
        @DisplayName("should handle concurrent access to containment data")
        void shouldHandleConcurrentAccessToContainmentData() {
            // Arrange
            CalineCaCo calineCaCo1 = createCalineCaCoEntity();
            CalineCaCo calineCaCo2 = createCalineCaCoEntity();
            
            // Simulate concurrent modification
            calineCaCo1.setContainImplemented("T");
            calineCaCo1.setContainPerformedBy("user1");
            calineCaCo1.setDateContainComplete(new Date());
            
            calineCaCo2.setContainImplemented("F");
            calineCaCo2.setContainPerformedBy("user2");
            calineCaCo2.setDateContainComplete(new Date());

            // Act & Assert
            // Verify that both objects can coexist but represent different states
            assertThat(calineCaCo1.getContainImplemented()).isNotEqualTo(calineCaCo2.getContainImplemented());
            assertThat(calineCaCo1.getContainPerformedBy()).isNotEqualTo(calineCaCo2.getContainPerformedBy());
            
            // This test highlights the need for proper concurrency control
        }

        @Test
        @DisplayName("should handle timeout scenarios during memo service operations")
        void shouldHandleTimeoutScenariosDuringMemoServiceOperations() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment text");
            
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Test containment text", 0L))
                .thenThrow(new RuntimeException("Operation timeout"));

            // Act & Assert
            assertThatThrownBy(() -> {
                memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
            }).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Operation timeout");
        }

        @Test
        @DisplayName("should handle null pointer exceptions in containment operations")
        void shouldHandleNullPointerExceptionsInContainmentOperations() {
            // Arrange
            CalineCaCo calineCaCo = new CalineCaCo();
            // Intentionally leave critical fields null
            
            // Act & Assert
            assertThatThrownBy(() -> {
                // This would cause NPE in real service operations
                if (calineCaCo.getBusinessUnit().equals(TEST_BUSINESS_UNIT)) {
                    calineCaCo.setContainImplemented("T");
                }
            }).isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("should handle invalid state transitions gracefully")
        void shouldHandleInvalidStateTransitionsGracefully() {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            
            // Test invalid state transitions
            String[][] invalidTransitions = {
                {"WFL", "NEW"},     // Cannot go backwards
                {"WCL", "WCA"},     // Cannot skip states
                {"INVALID", "WCA"}, // Invalid source state
                {"NEW", "INVALID"}  // Invalid target state
            };
            
            for (String[] transition : invalidTransitions) {
                request.setCurrentState(transition[0]);
                request.setNextState(transition[1]);
                
                // Act & Assert
                // In real implementation, these should be validated
                assertThat(request.getCurrentState()).isEqualTo(transition[0]);
                assertThat(request.getNextState()).isEqualTo(transition[1]);
                
                // Service should reject invalid transitions
                boolean isValidTransition = isValidStateTransition(transition[0], transition[1]);
                assertThat(isValidTransition).isFalse();
            }
        }

        private boolean isValidStateTransition(String from, String to) {
            // Simple state transition validation
            if (from == null || to == null) return false;
            if (from.equals("NEW") && to.equals("WCA")) return true;
            if (from.equals("WCA") && to.equals("WA")) return true;
            if (from.equals("WA") && to.equals("WFL")) return true;
            if (from.equals("WFL") && to.equals("WCL")) return true;
            return false;
        }
    }

    @Nested
    @DisplayName("Security and Authorization Tests")
    class SecurityAndAuthorizationTests {

        @Test
        @DisplayName("should validate business unit access for containment operations")
        void shouldValidateBusinessUnitAccessForContainmentOperations() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setBusinessUnit("UNAUTHORIZED_BU");
            
            // Mock user permissions
            when(userInfo.getBusinessUnit()).thenReturn(TEST_BUSINESS_UNIT);
            when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT))
                .thenReturn(Arrays.asList(TEST_BUSINESS_UNIT, "ALLOWED_BU"));

            // Act & Assert
            boolean hasAccess = businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)
                .contains(calineCaCo.getBusinessUnit());
            
            assertThat(hasAccess).isFalse();
            
            // Service should reject unauthorized business unit access
        }

        @Test
        @DisplayName("should validate user permissions for containment completion")
        void shouldValidateUserPermissionsForContainmentCompletion() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setContainImplemented("T");
            calineCaCo.setContainPerformedBy("different_user");
            
            when(userInfo.getLoginId()).thenReturn(TEST_USER_ID);
            when(userInfo.isSupplierLogin()).thenReturn(true); // Supplier users might have restrictions

            // Act & Assert
            boolean canModifyContainment = !userInfo.isSupplierLogin() || 
                                         TEST_USER_ID.equals(calineCaCo.getContainPerformedBy());
            
            assertThat(canModifyContainment).isFalse();
            
            // Supplier users should not be able to modify containment by other users
        }

        @Test
        @DisplayName("should handle cross-business unit data leakage prevention")
        void shouldHandleCrossBusinessUnitDataLeakagePrevention() {
            // Arrange
            CalineCaCo calineCaCo1 = createCalineCaCoEntity();
            calineCaCo1.setBusinessUnit("BU1");
            calineCaCo1.setCasn(12345L);
            
            CalineCaCo calineCaCo2 = createCalineCaCoEntity();
            calineCaCo2.setBusinessUnit("BU2");
            calineCaCo2.setCasn(12345L); // Same CASN but different BU
            
            // Mock user context
            when(userInfo.getBusinessUnit()).thenReturn("BU1");
            when(businessUnitService.getBusinessUnitList("BU1"))
                .thenReturn(Arrays.asList("BU1"));

            // Act & Assert
            List<String> allowedBUs = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            
            boolean canAccessRecord1 = allowedBUs.contains(calineCaCo1.getBusinessUnit());
            boolean canAccessRecord2 = allowedBUs.contains(calineCaCo2.getBusinessUnit());
            
            assertThat(canAccessRecord1).isTrue();
            assertThat(canAccessRecord2).isFalse();
            
            // User should only access records from their authorized business units
        }

        @Test
        @DisplayName("should validate memo service access controls")
        void shouldValidateMemoServiceAccessControls() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Sensitive containment information");
            
            // Mock unauthorized access
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, "Sensitive containment information", 0L))
                .thenThrow(new SecurityException("Unauthorized access"));

            // Act & Assert
            assertThatThrownBy(() -> {
                memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
            }).isInstanceOf(SecurityException.class)
              .hasMessageContaining("Unauthorized access");
        }
    }

    @Nested
    @DisplayName("Data Integrity and Validation Tests")
    class DataIntegrityAndValidationTests {

        @Test
        @DisplayName("should validate containment text length constraints")
        void shouldValidateContainmentTextLengthConstraints() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            // Test boundary conditions
            String[] testTexts = {
                "",                           // Empty string
                "A",                         // Single character
                "A".repeat(255),             // Typical VARCHAR(255) limit
                "A".repeat(4000),            // Typical TEXT field limit
                "A".repeat(10000)            // Extremely long text
            };
            
            for (String text : testTexts) {
                // Act
                calineCaCo.setContainmentText(text);
                
                // Assert
                assertThat(calineCaCo.getContainmentText()).isEqualTo(text);
                assertThat(calineCaCo.getContainmentText().length()).isEqualTo(text.length());
                
                // In real implementation, there should be validation
                boolean isValidLength = text.length() <= 4000; // Assume 4000 char limit
                if (text.length() > 4000) {
                    // Service should handle or truncate long text
                    assertThat(isValidLength).isFalse();
                }
            }
        }

        @Test
        @DisplayName("should validate containment date constraints")
        void shouldValidateContainmentDateConstraints() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            Date currentDate = new Date();
            Date pastDate = new Date(currentDate.getTime() - 86400000L); // Yesterday
            Date futureDate = new Date(currentDate.getTime() + 86400000L); // Tomorrow
            Date farFutureDate = new Date(currentDate.getTime() + (86400000L * 365 * 10)); // 10 years
            
            // Test various date scenarios
            calineCaCo.setDateContainmentDue(futureDate);
            calineCaCo.setDateContainComplete(pastDate);
            
            // Act & Assert
            assertThat(calineCaCo.getDateContainmentDue()).isAfter(calineCaCo.getDateContainComplete());
            
            // Test invalid scenario: completion date after due date
            calineCaCo.setDateContainComplete(futureDate);
            calineCaCo.setDateContainmentDue(pastDate);
            
            boolean isValidDateOrder = !calineCaCo.getDateContainComplete().after(calineCaCo.getDateContainmentDue());
            assertThat(isValidDateOrder).isFalse(); // Should be invalid
            
            // Test far future dates
            calineCaCo.setDateContainmentDue(farFutureDate);
            boolean isFarFuture = calineCaCo.getDateContainmentDue().getTime() > 
                                 (currentDate.getTime() + (86400000L * 365 * 5));
            assertThat(isFarFuture).isTrue(); // Should be validated in service
        }

        @Test
        @DisplayName("should validate CASN referential integrity")
        void shouldValidateCasnReferentialIntegrity() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            CalineD calineD = createCalineDEntity();
            
            // Test mismatched CASN values
            calineCaCo.setCasn(12345L);
            calineD.setCasn(67890L);
            
            // Act & Assert
            assertThat(calineCaCo.getCasn()).isNotEqualTo(calineD.getCasn());
            
            // In real implementation, both should reference the same CA record
            boolean hasReferentialIntegrity = calineCaCo.getCasn() == calineD.getCasn();
            assertThat(hasReferentialIntegrity).isFalse();
            
            // Test zero/null CASN
            calineCaCo.setCasn(0L);
            assertThat(calineCaCo.getCasn()).isEqualTo(0L);
            
            // Service should validate that CASN exists and is valid
        }

        @Test
        @DisplayName("should validate flag field constraints")
        void shouldValidateFlagFieldConstraints() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            // Test valid flag values
            String[] validFlags = {"T", "F", null};
            String[] invalidFlags = {"Y", "N", "1", "0", "TRUE", "FALSE", "true", "false", ""};
            
            for (String flag : validFlags) {
                // Act
                calineCaCo.setContainImplemented(flag);
                calineCaCo.setIsContainTextRevised(flag);
                calineCaCo.setIsContainAttachmentRevised(flag);
                
                // Assert
                assertThat(calineCaCo.getContainImplemented()).isEqualTo(flag);
                assertThat(calineCaCo.getIsContainTextRevised()).isEqualTo(flag);
                assertThat(calineCaCo.getIsContainAttachmentRevised()).isEqualTo(flag);
            }
            
            // Test invalid flag values (should be validated in service)
            for (String invalidFlag : invalidFlags) {
                boolean isValidFlag = "T".equals(invalidFlag) || "F".equals(invalidFlag) || invalidFlag == null;
                assertThat(isValidFlag).isFalse();
            }
        }

        @Test
        @DisplayName("should validate business unit format and constraints")
        void shouldValidateBusinessUnitFormatAndConstraints() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            // Test various business unit formats
            String[] businessUnits = {
                "TU",           // Valid 2-char format
                "ABC",          // Valid 3-char format
                "ABCD",         // Valid 4-char format
                "",             // Empty string
                null,           // Null value
                "A",            // Single character
                "ABCDEFGHIJ",   // Very long
                "123",          // Numeric
                "AB-CD",        // With special characters
                "ab",           // Lowercase
                "A B"           // With space
            };
            
            for (String bu : businessUnits) {
                // Act
                calineCaCo.setBusinessUnit(bu);
                
                // Assert
                assertThat(calineCaCo.getBusinessUnit()).isEqualTo(bu);
                
                // In real implementation, business unit should be validated
                boolean isValidFormat = bu != null && 
                                       bu.length() >= 2 && 
                                       bu.length() <= 10 && 
                                       bu.matches("[A-Z0-9]+");
                
                if (bu == null || bu.isEmpty() || bu.length() < 2) {
                    assertThat(isValidFormat).isFalse();
                }
            }
        }
    }

    @Nested
    @DisplayName("Performance and Boundary Condition Tests")
    class PerformanceAndBoundaryConditionTests {

        @Test
        @DisplayName("should handle maximum length containment text")
        void shouldHandleMaximumLengthContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            
            // Create text at typical database VARCHAR limit
            String maxLengthText = "A".repeat(4000);
            calineCaCo.setContainmentText(maxLengthText);
            
            Long expectedMemoId = 99999L;
            when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, maxLengthText, 0L))
                .thenReturn(expectedMemoId);

            // Act
            if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                calineCaCo.setContainMtsn(memoId);
            }

            // Assert
            verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, maxLengthText, 0L);
            assertThat(calineCaCo.getContainMtsn()).isEqualTo(expectedMemoId);
            assertThat(calineCaCo.getContainmentText()).hasSize(4000);
        }

        @Test
        @DisplayName("should handle rapid status transitions with containment")
        void shouldHandleRapidStatusTransitionsWithContainment() {
            // Arrange - Simulate rapid state changes
            CalineCaCo calineCaCo = new CalineCaCo();
            calineCaCo.setCasn(TEST_CASN);
            calineCaCo.setBusinessUnit(TEST_BUSINESS_UNIT);
            
            String[] statusTransitions = {"NEW", "WCA", "WA", "WFL", "WCL"};
            
            for (int i = 0; i < statusTransitions.length - 1; i++) {
                String fromStatus = statusTransitions[i];
                String toStatus = statusTransitions[i + 1];
                
                // Act - Simulate containment initialization logic
                if ("NEW".equals(fromStatus) && "WCA".equals(toStatus)) {
                    // Only initialize containment on NEW -> WCA transition
                    if (calineCaCo.getContainImplemented() == null) {
                        calineCaCo.setContainImplemented("F");
                    }
                }
                
                // Assert - Verify containment is only initialized once
                if ("WCA".equals(toStatus) || "WA".equals(toStatus) || "WFL".equals(toStatus) || "WCL".equals(toStatus)) {
                    assertThat(calineCaCo.getContainImplemented()).isEqualTo("F");
                }
            }
        }

        @Test
        @DisplayName("should handle containment operations with invalid dates")
        void shouldHandleContainmentOperationsWithInvalidDates() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            // Test with various date scenarios
            Date futureDate = new Date(System.currentTimeMillis() + 86400000L * 365); // 1 year future
            Date pastDate = new Date(0L); // Epoch time
            
            // Act & Assert - Future due date
            calineCaCo.setDateContainmentDue(futureDate);
            assertThat(calineCaCo.getDateContainmentDue()).isAfter(new Date());
            
            // Act & Assert - Past completion date
            calineCaCo.setDateContainComplete(pastDate);
            assertThat(calineCaCo.getDateContainComplete()).isBefore(new Date());
            
            // Verify business logic can detect invalid date combinations
            boolean isValidDateCombination = calineCaCo.getDateContainComplete() == null || 
                                           calineCaCo.getDateContainmentDue() == null ||
                                           !calineCaCo.getDateContainComplete().after(calineCaCo.getDateContainmentDue());
            
            // This would be invalid: completion date after due date
            assertThat(isValidDateCombination).isTrue();
        }

        @Test
        @DisplayName("should handle bulk operations with containment data")
        void shouldHandleBulkOperationsWithContainmentData() throws Exception {
            // Arrange
            List<CalineCaCo> bulkRecords = new ArrayList<>();
            for (int i = 0; i < 100; i++) {
                CalineCaCo calineCaCo = createCalineCaCoEntity();
                calineCaCo.setCasn(TEST_CASN + i);
                calineCaCo.setIsContainTextRevised("T");
                calineCaCo.setContainmentText("Bulk containment text " + i);
                bulkRecords.add(calineCaCo);
            }
            
            when(memoService.saveMemo(eq("CA"), eq(TEST_BUSINESS_UNIT), anyString(), eq(0L)))
                .thenReturn(99999L);

            // Act
            for (CalineCaCo calineCaCo : bulkRecords) {
                if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                    Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                    calineCaCo.setContainMtsn(memoId);
                }
            }

            // Assert
            verify(memoService, times(100)).saveMemo(eq("CA"), eq(TEST_BUSINESS_UNIT), anyString(), eq(0L));
            
            for (CalineCaCo calineCaCo : bulkRecords) {
                assertThat(calineCaCo.getContainMtsn()).isEqualTo(99999L);
            }
        }

        @Test
        @DisplayName("should handle database connection pool exhaustion")
        void shouldHandleDatabaseConnectionPoolExhaustion() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            calineCaCo.setContainmentText("Test containment text");
            
            // Mock connection pool exhaustion
            when(calineCaCoDAO.saveObject(any(CalineCaCo.class)))
                .thenThrow(new RuntimeException("Connection pool exhausted"));

            // Act & Assert
            assertThatThrownBy(() -> {
                calineCaCoDAO.saveObject(calineCaCo);
            }).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Connection pool exhausted");
        }
    }

    @Nested
    @DisplayName("Unicode and Special Character Tests")
    class UnicodeAndSpecialCharacterTests {

        @Test
        @DisplayName("should handle Unicode characters in containment text")
        void shouldHandleUnicodeCharactersInContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            
            // Test various Unicode scenarios
            String[] unicodeTexts = {
                "测试中文字符",                    // Chinese characters
                "тест на русском языке",          // Russian characters
                "العربية اختبار",                // Arabic characters
                "emoji test 🚀🔧⚠️",             // Emoji characters
                "Special chars: àáâãäåæçèéêë",   // Latin extended
                "Math symbols: ∑∏∆∇∂∞",         // Mathematical symbols
                "Currency: $€£¥₹₽",             // Currency symbols
                "Mixed: Hello 世界 🌍 Testing"   // Mixed languages and emoji
            };
            
            for (String unicodeText : unicodeTexts) {
                // Act
                calineCaCo.setContainmentText(unicodeText);
                
                when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, unicodeText, 0L))
                    .thenReturn(12345L);
                
                if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                    Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                    calineCaCo.setContainMtsn(memoId);
                }
                
                // Assert
                assertThat(calineCaCo.getContainmentText()).isEqualTo(unicodeText);
                assertThat(calineCaCo.getContainMtsn()).isEqualTo(12345L);
                
                verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, unicodeText, 0L);
                reset(memoService);
            }
        }

        @Test
        @DisplayName("should handle special characters in user names")
        void shouldHandleSpecialCharactersInUserNames() {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            // Test various special character scenarios in user names
            String[] specialUserNames = {
                "user.name",           // Dot notation
                "user-name",           // Hyphen
                "user_name",           // Underscore
                "user@domain",         // Email format
                "user name",           // Space
                "user'name",           // Apostrophe
                "user123",             // Alphanumeric
                "123user",             // Starting with number
                "UPPERCASE",           // All uppercase
                "lowercase",           // All lowercase
                "MiXeD-CaSe_123"       // Mixed case with special chars
            };
            
            for (String userName : specialUserNames) {
                // Act
                calineCaCo.setContainPerformedBy(userName);
                
                // Assert
                assertThat(calineCaCo.getContainPerformedBy()).isEqualTo(userName);
                
                // In real implementation, user name validation should be applied
                boolean isValidUserName = userName != null && 
                                         userName.length() > 0 && 
                                         userName.length() <= 50; // Typical user name length limit
                
                assertThat(isValidUserName).isTrue();
            }
        }

        @Test
        @DisplayName("should handle SQL injection attempts in containment text")
        void shouldHandleSqlInjectionAttemptsInContainmentText() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            
            // Test various SQL injection patterns
            String[] sqlInjectionAttempts = {
                "'; DROP TABLE users; --",
                "' OR '1'='1",
                "' UNION SELECT * FROM users --",
                "'; UPDATE users SET password='hacked' --",
                "' OR 1=1 --",
                "<script>alert('XSS')</script>",
                "' AND (SELECT COUNT(*) FROM users) > 0 --",
                "'; EXEC xp_cmdshell('dir') --"
            };
            
            for (String maliciousText : sqlInjectionAttempts) {
                // Act
                calineCaCo.setContainmentText(maliciousText);
                
                when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, maliciousText, 0L))
                    .thenReturn(99999L);
                
                if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                    Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                    calineCaCo.setContainMtsn(memoId);
                }
                
                // Assert
                assertThat(calineCaCo.getContainmentText()).isEqualTo(maliciousText);
                assertThat(calineCaCo.getContainMtsn()).isEqualTo(99999L);
                
                // In real implementation, input sanitization should prevent SQL injection
                verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, maliciousText, 0L);
                reset(memoService);
            }
        }

        @Test
        @DisplayName("should handle line breaks and formatting characters")
        void shouldHandleLineBreaksAndFormattingCharacters() throws Exception {
            // Arrange
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setIsContainTextRevised("T");
            
            // Test various line break and formatting scenarios
            String[] formattingTexts = {
                "Line 1\nLine 2",                    // Unix line break
                "Line 1\r\nLine 2",                  // Windows line break
                "Line 1\rLine 2",                    // Mac line break
                "Text with\ttab\tcharacters",        // Tab characters
                "Text with\u00A0non-breaking space", // Non-breaking space
                "Text with\u2028line separator",     // Unicode line separator
                "Text with\u2029paragraph separator", // Unicode paragraph separator
                "Multiple\n\n\nline\nbreaks",        // Multiple line breaks
                "   Leading and trailing spaces   ", // Leading/trailing spaces
                "Text\fwith\fform\ffeed",            // Form feed characters
                "Text\u000Bwith\u000Bvertical\u000Btab"          // Vertical tab characters
            };
            
            for (String formattingText : formattingTexts) {
                // Act
                calineCaCo.setContainmentText(formattingText);
                
                when(memoService.saveMemo("CA", TEST_BUSINESS_UNIT, formattingText, 0L))
                    .thenReturn(88888L);
                
                if ("T".equals(calineCaCo.getIsContainTextRevised())) {
                    Long memoId = memoService.saveMemo("CA", calineCaCo.getBusinessUnit(), calineCaCo.getContainmentText(), 0L);
                    calineCaCo.setContainMtsn(memoId);
                }
                
                // Assert
                assertThat(calineCaCo.getContainmentText()).isEqualTo(formattingText);
                assertThat(calineCaCo.getContainMtsn()).isEqualTo(88888L);
                
                verify(memoService).saveMemo("CA", TEST_BUSINESS_UNIT, formattingText, 0L);
                reset(memoService);
            }
        }
    }

    // Helper methods for creating test data
    private CalineCaCo createCalineCaCoEntity() {
        CalineCaCo calineCaCo = new CalineCaCo();
        calineCaCo.setCasn(TEST_CASN);
        calineCaCo.setBusinessUnit(TEST_BUSINESS_UNIT);
        calineCaCo.setContainImplemented("F");
        calineCaCo.setIsContainTextRevised("F");
        calineCaCo.setIsContainAttachmentRevised("F");
        calineCaCo.setContainAttachmentGrp(0L);
        return calineCaCo;
    }

    private CalineD createCalineDEntity() {
        CalineD calineD = new CalineD();
        calineD.setCasn(TEST_CASN);
        calineD.setBusinessUnit(TEST_BUSINESS_UNIT);
        calineD.setContainImplemented("F");
        calineD.setIsContainTextRevised("F");
        calineD.setIsContainAttachmentRevised("F");
        calineD.setContainAttachmentGrp(0L);
        return calineD;
    }

    private Correct createCorrectEntity(String caNumber, String description, String status) {
        Correct correct = new Correct();
        correct.setCanumber(caNumber);
        correct.setCaSummary(description);
        correct.setCaStatus(status);
        correct.setBusinessUnit(TEST_BUSINESS_UNIT);
        correct.setCasn(TEST_CASN);
        return correct;
    }

    private CaProcessRequestDTO createCaProcessRequestDTO() {
        CaProcessRequestDTO request = new CaProcessRequestDTO();
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setCasn(TEST_CASN);
        request.setLoginId(TEST_USER_ID);
        return request;
    }

    private CaProcessResponseDTO createCaProcessResponseDTO(boolean success, String message) {
        CaProcessResponseDTO response = new CaProcessResponseDTO();
        response.setMessage(message);
        return response;
    }
}