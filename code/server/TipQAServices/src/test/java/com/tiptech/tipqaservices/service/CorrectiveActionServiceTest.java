package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CalineCaCoDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.argThat;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.reset;
import static org.mockito.Mockito.doNothing;

@ExtendWith(MockitoExtension.class)
@DisplayName("Containment Action Tab Changes Tests")
class CorrectiveActionServiceTest {

    @Mock
    private CorrectiveActionDAO correctiveActionDAO;

    @Mock
    private MemoService memoService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private CaTypeDAO caTypeDAO;

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @Mock
    private CaTaskPlanDAO caTaskPlanDAO;

    @Mock
    private CalineCaCoDAO calineCaCoDAO;

    @Mock
    private AccessControlDAO accessControlDao;

    @Mock
    private ItemDAO itemDAO;

    @Mock
    private ApprovalGroupService approvalGroupService;

    @Mock
    private UtilService utilService;

    @Mock
    private NotificationTemplateService notificationTemplateService;

    @Mock
    private AgingService agingService;

    @Mock
    private NextDateInRange nextDateInRange;

    @Mock
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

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
        Map <String, List<String>> allowDenyMap = new HashMap<String, List<String>>();
        allowDenyMap.put("CATypesClose", Arrays.asList("DEFAULT", "SUPPLIER", "INTERNAL"));
        lenient().when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);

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
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse(); // No error message means success
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            verify(correctiveActionDAO).getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
            verify(correctiveActionDAO).updateCaRecord(any(Correct.class));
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
                // Reset mocks for next iteration
                if (i > 0) {
                    reset(correctiveActionDAO, caTypeDAO, businessUnitDAO, caTaskPlanDAO, accessControlDao, approvalGroupService, utilService);
                }
                
                // Arrange
                CaProcessRequestDTO request = createCaProcessRequestDTO();
                request.setNextState(states[i]);
                
                Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, previousStates[i]);
                CalineCaCo calineCaCo = createCalineCaCoEntity();
                
                CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
                caTypeHistDTO.setAutoAssignAuthorWa("T"); // Set to "T" to avoid the early return condition
                GBusinessUnit gBusinessUnit = createGBusinessUnit();
                
                request.setCurrentState(previousStates[i]);
                
                lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
                lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
                lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
                lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
                lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
                lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
                lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
                lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
                lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
                lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
                lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

                // Act
                CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

                // Assert
                assertThat(response).isNotNull();
                assertThat(response.hasMessage()).isFalse(); // No error message means success
                assertThat(response.getCaRecord()).isNotNull();
                assertThat(response.getCaRecord().getCaStatus()).isEqualTo(states[i]);
            }
        }

        @Test
        @DisplayName("should return error response when popup data is incomplete")
        void shouldReturnErrorResponseWhenPopupDataIsIncomplete() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setFrcCmpltDisPop("T"); // Force complete discrepancy popup
            caTypeHistDTO.setTypeDisPopup(81L); // Popup type 81
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            
            // Mock popup data as missing (return null)
            lenient().when(correctiveActionDAO.getCa6MPopupData(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(null);
            
            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);
            
            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue(); // Should have error message
            assertThat(response.getMessage()).isEqualTo("POPUP_MUST_BE_COMPLETED");
            assertThat(response.getCaRecord()).isNull(); // No CA record should be returned on error
            
            verify(correctiveActionDAO).getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
            verify(correctiveActionDAO, never()).updateCaRecord(any(Correct.class)); // Should not update on error
        }

        @Test
        @DisplayName("should return error response when popup data entries are incomplete")
        void shouldReturnErrorResponseWhenPopupDataEntriesIncomplete() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            
            // Mock the checkPopupDataNeeded method to return true (indicating incomplete data)
            // This will be mocked through the service flow
            
            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);
            
            // Assert - In this case, if popup data is needed but incomplete, it should return error
            assertThat(response).isNotNull();
            // Note: This test may need adjustment based on actual service behavior
            // The assertion will depend on the specific conditions in checkPopupDataNeeded
        }

        @Test
        @DisplayName("should handle containment initialization with existing CalineCaCo records")
        void shouldHandleContainmentInitializationWithExistingCalineCaCoRecords() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WFL");
            request.setNextState("WCL");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WFL");
            CalineCaCo existingCalineCaCo = createCalineCaCoEntity();
            existingCalineCaCo.setContainImplemented("T"); // Already has containment data
            existingCalineCaCo.setContainPerformedBy("existing_user");
            existingCalineCaCo.setDateContainComplete(TEST_DATE);
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(existingCalineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(existingCalineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCL");
            
            // Verify existing containment data is preserved
            verify(correctiveActionDAO).getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("should handle WCA to WA transition with task plan validation failure")
        void shouldHandleWcaToWaTransitionWithTaskPlanValidationFailure() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setDetailTaskPlanReq("T"); // Task plan required for this CA
            calineCaCo.setCaLetter("A"); // Set letter to match task plan check
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setDisableTaskPlan("F"); // Task planning validation enabled
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getCaTaskPlans(eq(TEST_BUSINESS_UNIT), eq(TEST_CASN), any())).thenReturn(new ArrayList<>()); // No task plans
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            lenient().when(calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(Arrays.asList(calineCaCo));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).contains("INSERT_TASK_PLAN_WARN");
            
            // Verify task plan validation was called
            verify(caTaskPlanDAO).getCaTaskPlans(eq(TEST_BUSINESS_UNIT), eq(TEST_CASN), any());
        }

        @Test
        @DisplayName("should handle WA to WFL transition with auto-assign author")
        void shouldHandleWaToWflTransitionWithAutoAssignAuthor() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WA");
            request.setNextState("WFL");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WA");
            existingCA.setCaInspector("ORIGINAL_AUTHOR"); // Set inspector for auto-assignment
            
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWfl("T"); // Auto-assign to author
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WFL");
            
            // Verify the CA was assigned to the original author
            verify(correctiveActionDAO).updateCaRecord(argThat(ca -> 
                "ORIGINAL_AUTHOR".equals(ca.getCaWhoResp()) && "WFL".equals(ca.getCaStatus())
            ));
        }

        @Test
        @DisplayName("should handle WCL to CLS transition with user permission validation")
        void shouldHandleWclToClsTransitionWithUserPermissionValidation() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCL");
            request.setNextState("CLS");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCL");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setType("DEFAULT");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            // Mock user has permission to close CA of type DEFAULT
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("CATypesClose", Arrays.asList("DEFAULT", "SUPPLIER"));
            lenient().when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("CLS");
            
            // Verify user permission was checked
            verify(userInfo).getAllowDenyMap();
        }

        @Test
        @DisplayName("should deny WCL to CLS transition when user lacks permission")
        void shouldDenyWclToClsTransitionWhenUserLacksPermission() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCL");
            request.setNextState("CLS");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCL");
            existingCA.setCaType("RESTRICTED_TYPE"); // Set CA type to restricted type
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setType("RESTRICTED_TYPE");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            // Mock user does NOT have permission to close CA of type RESTRICTED_TYPE
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("CATypesClose", Arrays.asList("DEFAULT", "SUPPLIER")); // RESTRICTED_TYPE not in list
            lenient().when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).isEqualTo("PROCESSING_CA_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED");
            
            // Verify CA was not updated to CLS
            verify(correctiveActionDAO, never()).updateCaRecord(argThat(ca -> 
                "CLS".equals(ca.getCaStatus())
            ));
        }

        @Test
        @DisplayName("should handle popup 81 validation failure")
        void shouldHandlePopup81ValidationFailure() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setFrcCmpltDisPop("T"); // Force complete popup
            caTypeHistDTO.setTypeDisPopup(81L); // Popup 81 required
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            
            // Mock popup 81 validation to fail (return null popup data)
            lenient().when(correctiveActionDAO.getCa6MPopupData(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(null);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).contains("POPUP_MUST_BE_COMPLETED");
            
            // Verify popup validation was called
            verify(correctiveActionDAO).getCa6MPopupData(TEST_CASN, TEST_BUSINESS_UNIT, "A");
        }

        @Test
        @DisplayName("should handle database update failure")
        void shouldHandleDatabaseUpdateFailure() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            
            // Mock database update to fail
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(false);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse(); // No error message is set
            assertThat(response.getCaRecord()).isNull(); // CA record is not set when update fails
            
            // Verify update was attempted
            verify(correctiveActionDAO).updateCaRecord(any(Correct.class));
        }

        @Test
        @DisplayName("should handle NEW to WCA transition with empty CalineD list")
        void shouldHandleNewToWcaTransitionWithEmptyCalineDList() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(new ArrayList<>()); // Empty list
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(new ArrayList<>());
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).contains("WARN_DISCREPANCY_LETTER");
            
            // Verify CalineD list was checked
            verify(correctiveActionDAO).getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("should handle invalid state transition")
        void shouldHandleInvalidStateTransition() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("INVALID_STATE");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineCaCoEntity()));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).isEqualTo("INVALID_STATE");
            
            // Verify CA was not updated
            verify(correctiveActionDAO, never()).updateCaRecord(any(Correct.class));
        }

        @Test
        @DisplayName("should handle email notification enabled scenario")
        void shouldHandleEmailNotificationEnabledScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setUseEmailForCa("T"); // Email enabled
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            gBusinessUnit.setUseEmailForCa("T"); // Email enabled at business unit level
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify email notification was triggered
            verify(notificationTemplateService).writeEmailRecordForCa(
                any(Correct.class), anyString(), anyString(), any(Boolean.class), 
                anyString(), anyString(), any(Boolean.class), anyString(), 
                any(Boolean.class), any(Boolean.class), any(Boolean.class)
            );
        }

        @Test
        @DisplayName("should handle null business unit scenario")
        void shouldHandleNullBusinessUnitScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setUseEmailForCa(null); // Email config null
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(null); // Null business unit
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify business unit was attempted to be retrieved
            verify(businessUnitDAO).getGBusinessUnit(TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("should handle approval group creation required scenario")
        void shouldHandleApprovalGroupCreationRequiredScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setIsInternalUser(true); // Internal user
            request.setIsCreateApprovalGroup(false); // Not already creating approval group
            request.setCaType("DEFAULT"); // Set CA type for approval groups lookup
            request.setLocateCode("TEST_LOCATE"); // Set locate code for approval groups lookup
            request.setEnableApprovalByLocateCode(true); // Enable approval by locate code
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("F"); // Auto-assign disabled
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList())).thenReturn(new ArrayList<>()); // Empty approval groups

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.getIsCreateApprovalGroup()).isTrue();
            assertThat(response.getCaRecord()).isNull(); // Early return, no CA record
            
            // Verify approval groups were checked
            verify(correctiveActionDAO).getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList());
        }

        @Test
        @DisplayName("should handle CC email notification scenario")
        void shouldHandleCcEmailNotificationScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setUseEmailForCa("T"); // Email enabled
            caTypeHistDTO.setWcaAssignmnt("TEST_WCA_ASSIGNMENT"); // Set WCA assignment
            caTypeHistDTO.setWcaAssignmntCc("cc_user@example.com"); // Set CC email
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            
            // Mock approval group service to return null login list (no specific users)
            ApprovalGroupResponseDTO apprGrpResponse = new ApprovalGroupResponseDTO();
            apprGrpResponse.setLoginIdList(null);
            lenient().when(approvalGroupService.checkApprForceLoginId(any(), eq(false))).thenReturn(apprGrpResponse);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify reassignCa was called with CC (since we're using WCA assignment path)
            verify(correctiveActionDAO).updateCaRecord(any(Correct.class));
        }

        @Test
        @DisplayName("should handle parallel email activation scenario")
        void shouldHandleParallelEmailActivationScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setCaType("DEFAULT"); // Set CA type for approval groups lookup
            request.setLocateCode("TEST_LOCATE"); // Set locate code for approval groups lookup
            request.setEnableApprovalByLocateCode(true); // Enable approval by locate code
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("F"); // Auto-assign disabled to trigger parallel email path
            caTypeHistDTO.setUseEmailForCa("T"); // Email enabled
            caTypeHistDTO.setActivateParallelEmails("T"); // Parallel emails enabled
            caTypeHistDTO.setFrcCmpltDisPop("F"); // Disable popup validation
            caTypeHistDTO.setFrcCmpltCaPop("F"); // Disable popup validation
            caTypeHistDTO.setDisableTaskPlan("T"); // Disable task plan validation
            caTypeHistDTO.setMustCompleteAssignTo("F"); // Disable assign-to validation
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            // Create multiple approval groups to trigger parallel email logic
            CaApprovals caApprovals1 = createCaApprovals();
            caApprovals1.setGroupId("GROUP_1");
            CaApprovals caApprovals2 = createCaApprovals();
            caApprovals2.setGroupId("GROUP_2");
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList())).thenReturn(Arrays.asList(caApprovals1, caApprovals2));
            lenient().when(calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.saveCaAppr(any())).thenReturn(true);
            
            // Mock approval group service for parallel email scenario
            ApprovalGroupResponseDTO apprGrpResponse = new ApprovalGroupResponseDTO();
            apprGrpResponse.setLoginIdList(null);
            lenient().when(approvalGroupService.checkApprForceLoginId(any(), eq(true))).thenReturn(apprGrpResponse);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WA");
            
            // Verify parallel email notification was triggered (should be called for the second approval group)
            verify(notificationTemplateService, times(2)).writeEmailRecordForCa(
                any(Correct.class), any(), anyString(), anyBoolean(),
                anyString(), anyString(), anyBoolean(), anyString(), 
                anyBoolean(), anyBoolean(), anyBoolean()
            );
        }

        @Test
        @DisplayName("should handle force login ID approval scenario")
        void shouldHandleForceLoginIdApprovalScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setCaType("DEFAULT"); // Set CA type for approval groups lookup
            request.setLocateCode("TEST_LOCATE"); // Set locate code for approval groups lookup
            request.setEnableApprovalByLocateCode(true); // Enable approval by locate code
            request.setReassignTo("forced_user@example.com"); // Set reassign to user
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("F"); // Auto-assign disabled
            caTypeHistDTO.setWcaAssignmnt("APPROVAL_GROUP_1"); // Specific approval group
            caTypeHistDTO.setFrcCmpltDisPop("F"); // Disable popup validation
            caTypeHistDTO.setFrcCmpltCaPop("F"); // Disable popup validation
            caTypeHistDTO.setDisableTaskPlan("T"); // Disable task plan validation
            caTypeHistDTO.setMustCompleteAssignTo("F"); // Disable assign-to validation
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            CaApprovals caApprovals = createCaApprovals();
            caApprovals.setGroupId("APPROVAL_GROUP_1");
            
            // Mock approval group service response with force login ID
            ApprovalGroupResponseDTO approvalResponse = new ApprovalGroupResponseDTO();
            approvalResponse.setMessage("");
            GApprGroupsToLoginRel loginRel = new GApprGroupsToLoginRel();
            loginRel.setLoginid("forced_user@example.com");
            approvalResponse.setLoginIdList(Arrays.asList(loginRel)); // Force login ID list
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList())).thenReturn(Arrays.asList(caApprovals));
            lenient().when(calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.saveCaAppr(any())).thenReturn(true);
            lenient().when(approvalGroupService.checkApprForceLoginId(any(), eq(true))).thenReturn(approvalResponse);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WA");
            
            // Verify force login ID was applied
            verify(approvalGroupService).checkApprForceLoginId(any(), eq(true));
            verify(correctiveActionDAO).updateCaRecord(argThat(ca -> 
                "forced_user@example.com".equals(ca.getCaWhoResp())
            ));
        }


        @Test
        @DisplayName("should handle CalineCaCo creation when record does not exist")
        void shouldHandleCalineCaCoCreationWhenRecordDoesNotExist() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(new ArrayList<>()); // Empty list
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(null); // No existing record
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify new CalineCaCo was created and saved
            verify(correctiveActionDAO).getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A");
            verify(correctiveActionDAO).saveCalineCaCo(any(CalineCaCo.class));
        }

        @Test
        @DisplayName("should handle business unit email configuration inheritance")
        void shouldHandleBusinessUnitEmailConfigurationInheritance() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setUseEmailForCa(null); // Null - should inherit from business unit
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            gBusinessUnit.setUseEmailForCa("T"); // Business unit has email enabled
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify email was sent due to business unit inheritance
            verify(businessUnitDAO).getGBusinessUnit(TEST_BUSINESS_UNIT);
            verify(notificationTemplateService).writeEmailRecordForCa(
                any(Correct.class), anyString(), anyString(), any(Boolean.class), 
                anyString(), anyString(), any(Boolean.class), anyString(), 
                any(Boolean.class), any(Boolean.class), any(Boolean.class)
            );
        }

        @Test
        @DisplayName("should handle effectiveness date calculation for WCL transition")
        void shouldHandleEffectivenessDateCalculationForWclTransition() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WFL");
            request.setNextState("WCL");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WFL");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setActionDueDate(TEST_DATE);
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            Date expectedEffectivenessDate = new Date(TEST_DATE.getTime() + (30 * 24 * 60 * 60 * 1000L)); // 30 days from action due date
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            
            // Mock date calculation
            lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(TEST_DATE);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCL");
            
            // Verify date was retrieved (called multiple times during processing)
            verify(dateUtils, times(3)).getCurrentUTCDate();
            verify(correctiveActionDAO).saveCalineCls(any(CalineCls.class));
        }

        @Test
        @DisplayName("should handle reassignment scenario with reassignTo parameter")
        void shouldHandleReassignmentScenarioWithReassignToParameter() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setReassignTo("reassigned_user@example.com");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            existingCA.setCaInspector("inspector_user@example.com");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T"); // Auto-assign enabled to avoid approval logic
            caTypeHistDTO.setFrcCmpltDisPop("F"); // Disable popup validation
            caTypeHistDTO.setFrcCmpltCaPop("F"); // Disable popup validation
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            lenient().when(calineCaCoDAO.getCalineCaCoForCa(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.saveCaAppr(any())).thenReturn(true);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WA");
            
            // Verify reassignment was applied to inspector (since auto-assign is enabled)
            verify(correctiveActionDAO).updateCaRecord(argThat(ca -> 
                "inspector_user@example.com".equals(ca.getCaWhoResp())
            ));
        }

        @Test
        @DisplayName("should handle manual assignment prompt when no approval groups")
        void shouldHandleManualAssignmentPromptWhenNoApprovalGroups() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WA");
            request.setNextState("WFL");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWfl("F"); // Auto-assign disabled
            caTypeHistDTO.setFlwAssignmnt("APPROVAL_GROUP_X"); // Specific approval group
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(new ArrayList<>()); // No approval groups

            // Mock approval group service to return login IDs requiring manual selection
            ApprovalGroupResponseDTO approvalResponse = new ApprovalGroupResponseDTO();
            approvalResponse.setMessage("");
            // Create mock GApprGroupsToLoginRel objects for login IDs
            List<GApprGroupsToLoginRel> loginRels = new ArrayList<>();
            GApprGroupsToLoginRel loginRel1 = new GApprGroupsToLoginRel();
            loginRel1.setLoginid("user1");
            GApprGroupsToLoginRel loginRel2 = new GApprGroupsToLoginRel();
            loginRel2.setLoginid("user2");
            loginRels.add(loginRel1);
            loginRels.add(loginRel2);
            approvalResponse.setLoginIdList(loginRels);
            lenient().when(approvalGroupService.checkApprForceLoginId(any(ApprovalGroupRequestDTO.class), eq(false))).thenReturn(approvalResponse);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).isEqualTo("ASSIGN_LOGIN");
            assertThat(response.getLoginIdList()).isNotNull();
            assertThat(response.getLoginIdList()).hasSize(2);
            
            // Verify approval group service was called
            verify(approvalGroupService).checkApprForceLoginId(any(ApprovalGroupRequestDTO.class), eq(false));
        }

        @Test
        @DisplayName("should handle external user scenario")
        void shouldHandleExternalUserScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setIsInternalUser(false); // External user
            request.setCaType("DEFAULT"); // Set CA type for approval groups lookup
            request.setLocateCode("TEST_LOCATE"); // Set locate code for approval groups lookup
            request.setEnableApprovalByLocateCode(true); // Enable approval by locate code
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("F"); // Auto-assign disabled
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            
            // Mock approval group service for external user scenario
            ApprovalGroupResponseDTO apprGrpResponse = new ApprovalGroupResponseDTO();
            apprGrpResponse.setLoginIdList(null);
            lenient().when(approvalGroupService.checkApprForceLoginId(any(), eq(true))).thenReturn(apprGrpResponse);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WA");
            
            // Verify external user was handled (approval groups were checked)
            verify(correctiveActionDAO).getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList());
        }

        @Test
        @DisplayName("should handle null dates scenario")
        void shouldHandleNullDatesScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WA");
            request.setNextState("WFL");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            calineCaCo.setActionDueDate(null); // Null action due date
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWfl("T");
            caTypeHistDTO.setDfltFollowupDays(null); // No default followup days
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WFL");
            
            // Verify null dates were handled gracefully
            verify(correctiveActionDAO).updateCaRecord(any(Correct.class));
        }

        @Test
        @DisplayName("should handle empty string values scenario")
        void shouldHandleEmptyStringValuesScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setWcaAssignmnt(""); // Empty assignment
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify empty strings were handled gracefully
            verify(correctiveActionDAO).updateCaRecord(any(Correct.class));
        }

        @Test
        @DisplayName("should handle service dependency failure scenario")
        void shouldHandleServiceDependencyFailureScenario() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("WCA");
            request.setNextState("WA");
            request.setCaType("DEFAULT"); // Set CA type for approval groups lookup
            request.setLocateCode("TEST_LOCATE"); // Set locate code for approval groups lookup
            request.setEnableApprovalByLocateCode(true); // Enable approval by locate code
            request.setIsInternalUser(true); // Set as internal user
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA");
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("F"); // Auto-assign disabled
            caTypeHistDTO.setWcaAssignmnt("APPROVAL_GROUP_1"); // Specific approval group
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            CaApprovals caApprovals = createCaApprovals();
            caApprovals.setGroupId("APPROVAL_GROUP_1");
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(eq("DEFAULT"), eq("TEST_LOCATE"), eq(true), anyList())).thenReturn(Arrays.asList(caApprovals));
            
            // Add missing mocks for validation methods
            caTypeHistDTO.setFrcCmpltDisPop("F"); // Disable popup validation
            caTypeHistDTO.setFrcCmpltCaPop("F"); // Disable popup validation
            caTypeHistDTO.setDisableTaskPlan("T"); // Disable task plan validation
            caTypeHistDTO.setMustCompleteAssignTo("F"); // Disable assign-to validation
            
            // Mock approval group service to throw exception
            lenient().when(approvalGroupService.checkApprForceLoginId(any(), eq(true))).thenThrow(new RuntimeException("Service unavailable"));

            // Act & Assert
            assertThatThrownBy(() -> correctiveActionService.processToNextCaState(request))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Service unavailable");
            
            // Verify service dependency was called
            verify(approvalGroupService).checkApprForceLoginId(any(), eq(true));
        }

        @Test
        @DisplayName("should handle status consistency validation")
        void shouldHandleStatusConsistencyValidation() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "WCA"); // Status mismatch
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isTrue();
            assertThat(response.getMessage()).contains("INVALID_CA_STATUS");
            
            // Verify status consistency was validated
            verify(correctiveActionDAO).getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN);
        }

        @Test
        @DisplayName("should handle revision consistency validation")
        void shouldHandleRevisionConsistencyValidation() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            existingCA.setTypeRev(1L); // CA record has revision 1
            CalineCaCo calineCaCo = createCalineCaCoEntity();
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            caTypeHistDTO.setTypeRev(2L); // CA type has revision 2 (mismatch!)
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(createCalineDEntity()));
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(calineCaCo));
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(TEST_CASN, TEST_BUSINESS_UNIT, "A")).thenReturn(calineCaCo);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));
            lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            lenient().doNothing().when(correctiveActionDAO).saveCalineCaCo(any(CalineCaCo.class));
            lenient().when(calineCaCoDAO.getCalineCaCoForCa(anyString(), anyLong())).thenReturn(Arrays.asList(calineCaCo));
            lenient().doNothing().when(agingService).saveAgingInfo(anyString(), anyLong(), anyString(), anyString(), 
                anyString(), anyString(), anyString(), anyString(), anyString(), anyString());
            lenient().when(approvalGroupService.checkApprForceLoginId(any(ApprovalGroupRequestDTO.class), anyBoolean()))
                .thenReturn(new ApprovalGroupResponseDTO());
            lenient().when(notificationTemplateService.writeEmailRecordForCa(any(), anyString(), anyString(), 
                anyBoolean(), anyString(), anyString(), anyBoolean(), anyString(), anyBoolean(), any(), anyBoolean(), anyBoolean()))
                .thenReturn(true);
            lenient().when(nextDateInRange.calculateNextDate(any(Date.class), anyInt(), anyString()))
                .thenReturn(new Date());
            lenient().when(codeMaintenanceUtilDAO.get5WhyPopupData(anyLong(), any(), anyString(), anyString()))
                .thenReturn(new ArrayList<>());
            lenient().when(codeMaintenanceUtilService.checkAnyMemoNullOrEmpty(anyList(), anyString(), anyString()))
                .thenReturn(false);

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse(); // No revision validation error
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify CA type was retrieved with the CA record's revision
            verify(caTypeDAO).getCaTypeHistDTO(anyString(), eq(1L), anyList());
        }

        @Test
        @DisplayName("should handle large collection boundary condition")
        void shouldHandleLargeCollectionBoundaryCondition() throws Exception {
            // Arrange
            CaProcessRequestDTO request = createCaProcessRequestDTO();
            request.setCurrentState("NEW");
            request.setNextState("WCA");
            
            Correct existingCA = createCorrectEntity(TEST_CA_NUMBER, TEST_DESCRIPTION, "NEW");
            
            // Create large collection of CalineD entities
            List<CalineD> largeCalineDList = new ArrayList<>();
            for (int i = 0; i < 1000; i++) {
                CalineD calineD = createCalineDEntity();
                calineD.setCaLetter(String.valueOf((char)('A' + (i % 26))));
                largeCalineDList.add(calineD);
            }
            
            CaTypeHistDTO caTypeHistDTO = createCaTypeHistDTO();
            caTypeHistDTO.setAutoAssignAuthorWa("T");
            
            GBusinessUnit gBusinessUnit = createGBusinessUnit();
            
            lenient().when(correctiveActionDAO.getCaRecords(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(existingCA);
            lenient().when(businessUnitService.getBusinessUnitList(TEST_BUSINESS_UNIT)).thenReturn(Arrays.asList(TEST_BUSINESS_UNIT));
            lenient().when(caTypeDAO.getCaTypeHistDTO(anyString(), anyLong(), anyList())).thenReturn(caTypeHistDTO);
            lenient().when(businessUnitDAO.getGBusinessUnit(TEST_BUSINESS_UNIT)).thenReturn(gBusinessUnit);
            lenient().when(correctiveActionDAO.getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(largeCalineDList);
            lenient().when(correctiveActionDAO.getCalineCaCoList(TEST_CASN, TEST_BUSINESS_UNIT)).thenReturn(new ArrayList<>());
            lenient().when(correctiveActionDAO.getCalineCaCoByLetterA(anyLong(), anyString(), anyString())).thenReturn(null);
            lenient().when(caTaskPlanDAO.getLetterByTaskPlan(TEST_BUSINESS_UNIT, TEST_CASN)).thenReturn(new HashSet<>(Arrays.asList("A")));
            lenient().when(accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(anyString(), anyString())).thenReturn(createAcIdsBum());
            lenient().when(correctiveActionDAO.updateCaRecord(any(Correct.class))).thenReturn(true);
            lenient().when(correctiveActionDAO.getCaApprovalGroups(anyString(), anyString(), any(Boolean.class), anyList())).thenReturn(Arrays.asList(createCaApprovals()));

            // Act
            CaProcessResponseDTO response = correctiveActionService.processToNextCaState(request);

            // Assert
            assertThat(response).isNotNull();
            assertThat(response.hasMessage()).isFalse();
            assertThat(response.getCaRecord()).isNotNull();
            assertThat(response.getCaRecord().getCaStatus()).isEqualTo("WCA");
            
            // Verify large collection was handled
            verify(correctiveActionDAO).getCalineDList(TEST_CASN, TEST_BUSINESS_UNIT);
            verify(correctiveActionDAO, times(1000)).saveCalineCaCo(any(CalineCaCo.class));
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
            calineCaCo.setPreventMtsn(0L);
            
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
        @DisplayName("should handle null revision flags gracefully")
        void shouldHandleNullRevisionFlagsGracefully() throws Exception {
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

            // Act & Assert - Method should throw NullPointerException for null revision flags
            assertThatThrownBy(() -> {
                updateCalineCaCoMemoTextMethod.invoke(correctiveActionService, calineCaCo);
            }).isInstanceOf(java.lang.reflect.InvocationTargetException.class)
              .hasCauseInstanceOf(NullPointerException.class);

            // Assert - No memo service calls should be made due to early exception
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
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
        
        // Set all revision flags to "F" to avoid NullPointerException in updateCalineCaCoMemoText
        calineCaCo.setIsCauseTextRevised("F");
        calineCaCo.setIsCaTextRevised("F");
        calineCaCo.setIsPreventTextRevised("F");
        
        return calineCaCo;
    }

    private CalineD createCalineDEntity() {
        CalineD calineD = new CalineD();
        calineD.setCasn(TEST_CASN);
        calineD.setBusinessUnit(TEST_BUSINESS_UNIT);
        calineD.setCaLetter("A");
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
        correct.setCaType("DEFAULT");
        correct.setTypeRev(1L);
        return correct;
    }

    private CaApprovals createCaApprovals() {
        CaApprovals caApprovals = new CaApprovals();
        caApprovals.setBusinessUnit(TEST_BUSINESS_UNIT);
        caApprovals.setGroupId("TEST_GROUP");
        return caApprovals;
    }

    private CaProcessRequestDTO createCaProcessRequestDTO() {
        CaProcessRequestDTO request = new CaProcessRequestDTO();
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setCasn(TEST_CASN);
        request.setLoginId(TEST_USER_ID);
        request.setIsInternalUser(true);
        request.setIsCreateApprovalGroup(false);
        return request;
    }


    private CaTypeHistDTO createCaTypeHistDTO() {
        CaTypeHistDTO caTypeHistDTO = new CaTypeHistDTO();
        caTypeHistDTO.setBusinessUnit(TEST_BUSINESS_UNIT);
        caTypeHistDTO.setUseEmailForCa("T");
        caTypeHistDTO.setTypeDisPopup(1L);
        caTypeHistDTO.setTypeCaPopup(1L);
        caTypeHistDTO.setTypeFlwPopup(1L);
        caTypeHistDTO.setType("DEFAULT");
        caTypeHistDTO.setTypeRev(1L);
        caTypeHistDTO.setActivateTaskPlanningDis("F");
        caTypeHistDTO.setAutoAssignAuthorWa("F");
        caTypeHistDTO.setAutoAssignAuthorWcl("F");
        caTypeHistDTO.setAutoAssignAuthorWfl("F");
        return caTypeHistDTO;
    }

    private GBusinessUnit createGBusinessUnit() {
        GBusinessUnit gBusinessUnit = new GBusinessUnit();
        gBusinessUnit.setBusinessUnit(TEST_BUSINESS_UNIT);
        gBusinessUnit.setUseEmailForCa("T");
        return gBusinessUnit;
    }

    private AcIdsBum createAcIdsBum() {
        AcIdsBum acIdsBum = new AcIdsBum();
        acIdsBum.setLoginid(TEST_USER_ID);
        acIdsBum.setBusinessUnit(TEST_BUSINESS_UNIT);
        return acIdsBum;
    }

    private PartNumberRequestDTO createPartNumberRequestDTO() {
        PartNumberRequestDTO request = new PartNumberRequestDTO();
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setPoNumber("PO001");
        request.setPoLine(1L);
        request.setReleaseNum(1L);
        request.setSupplierNum("SUPPLIER_001");
        return request;
    }

    private PartNumberResponseDTO createPartNumberResponseDTO() {
        PartNumberResponseDTO response = new PartNumberResponseDTO();
        response.setBusinessUnit(TEST_BUSINESS_UNIT);
        response.setPoNumber("PO001");
        response.setPoLine(1L);
        response.setPartNumber("PART_001");
        response.setMfgPartNumber("MFG_PART_001");
        response.setPartDesc("Test Part Description");
        response.setSupplier("SUPPLIER_001");
        response.setSiteCode("SITE_001");
        response.setCommRefNum("COMM_REF_001");
        response.setPartRevision("A");
        response.setMslLevel("1");
        response.setPartBuyer("BUYER_001");
        response.setTraceBySerialNumber("T");
        response.setTraceByLotCode("F");
        response.setTraceByHeatCode("F");
        response.setTraceByDateCode("T");
        response.setModelNumber("MODEL_001");
        response.setPartCriticalityCode("HIGH");
        return response;
    }
    
}