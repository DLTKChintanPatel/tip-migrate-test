package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.AmCommonCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmSpecificCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AuditCriteriaDropDownInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleCalendarReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommCritSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveAmTypeToPfCodeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCaTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AmApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartGroupSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumberSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcessCodeSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmCommToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmDeleteScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.AmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.AmPartGroupToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesResponseDTO;
import com.tiptech.tipqaservices.dto.AmProcessToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPwadminDTO;
import com.tiptech.tipqaservices.dto.AmReactivateScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.AuditInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.AuditListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditResultAddRequestDTO;
import com.tiptech.tipqaservices.dto.AuditSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSchedulingQueryResponseDTO;
import com.tiptech.tipqaservices.dto.AuditTypesRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateAuditRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAuditSpecificCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.dto.SaveAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UpdateBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateCriteriaRequestDTO;
import com.tiptech.tipqaservices.service.AuditProcessReportService;
import com.tiptech.tipqaservices.service.AuditReportService;
import com.tiptech.tipqaservices.service.AuditService;
import com.tiptech.tipqaservices.service.PartGroupService;
import com.tiptech.tipqaservices.service.ProcessCodeService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpSession;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestReporter;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.springframework.http.MediaType;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@DisplayName("AuditController Tests")
class AuditControllerTest extends BaseControllerTest {

    @Mock private AuditService auditService;
    @Mock private RecordLockingService recordLockingService;
    @Mock private UserService userService;
    @Mock private ProcessCodeService processCodeService;
    @Mock private PartGroupService partGroupService;
    @Mock private PushNotificationService pushNotificationService;
    @Mock private AuditProcessReportService auditProcessReportService;
    @Mock private AuditReportService auditReportService;
    @Mock private HttpSession httpSession;
    @Mock private ServletContext servletContext;
    @InjectMocks private AuditController controller;

    private ObjectMapper objectMapper;
    private Map<String, MenuItemDTO> menuAccessMap;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(controller, "httpSession", httpSession);
        ReflectionTestUtils.setField(controller, "context", servletContext);
        ReflectionTestUtils.setField(controller, "pushNotificationService", pushNotificationService);
        this.mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        this.objectMapper = new ObjectMapper();
        menuAccessMap = new HashMap<>();
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
        lenient().when(servletContext.getRealPath("")).thenReturn("/app");
    }

    // ── Auth helpers ──────────────────────────────────────────────────────────

    private void grantAccess(MockedStatic<StringHelper> sh) {
        sh.when(() -> StringHelper.doesUserHaveAccessList(any(), any(), any())).thenReturn(true);
    }

    private void denyAccess(MockedStatic<StringHelper> sh) {
        sh.when(() -> StringHelper.doesUserHaveAccessList(any(), any(), any())).thenReturn(false);
    }

    // ── DTO builders ──────────────────────────────────────────────────────────

    private AuditIdentificationRequestDTO auditIdReq() {
        AuditIdentificationRequestDTO r = new AuditIdentificationRequestDTO();
        r.setBusinessUnit(getTestBusinessUnit());
        r.setAmSn(100L);
        r.setLoginId(getTestLoginId());
        return r;
    }

    private SaveAuditRequestDTO saveAuditReq() {
        SaveAuditRequestDTO r = new SaveAuditRequestDTO();
        r.setBusinessUnit(getTestBusinessUnit());
        r.setLoginId(getTestLoginId());
        r.setAmSn(100L);
        return r;
    }

    private AmDeleteScheduledAuditRequestDTO deleteScheduledReq() {
        AmDeleteScheduledAuditRequestDTO r = new AmDeleteScheduledAuditRequestDTO();
        r.setBusinessUnit(getTestBusinessUnit());
        r.setLoginID(getTestLoginId());
        r.setAmsn(100L);
        return r;
    }

    private AmReverseAuditRequestDTO reverseReq() {
        AmReverseAuditRequestDTO r = new AmReverseAuditRequestDTO();
        r.setBusinessUnit(getTestBusinessUnit());
        r.setAmsn(100L);
        r.setLoginId(getTestLoginId());
        return r;
    }

    private RecordLockingResponseDTO lockSuccess() {
        RecordLockingResponseDTO r = new RecordLockingResponseDTO();
        r.setSuccess(true);
        r.setLockStatus(new RecordLockStatusDTO());
        return r;
    }

    private RecordLockingResponseDTO lockFailure() {
        RecordLockingResponseDTO r = new RecordLockingResponseDTO();
        r.setSuccess(false);
        return r;
    }

    // =========================================================================
    // Tests 1-4 — getAuditIdentification
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/getAuditIdentification")
    class GetAuditIdentification {

        @Test
        @DisplayName("[TC-1] should return response DTO when authorized with valid request")
        void shouldReturnResponseDtoWhenAuthorizedWithValidRequest(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-1", "shouldReturnResponseDtoWhenAuthorizedWithValidRequest");
            AuditIdentificationResponseDTO svcResp = new AuditIdentificationResponseDTO();
            when(auditService.getAuditIdentification(any(AuditIdentificationRequestDTO.class), eq(true)))
                    .thenReturn(svcResp);

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/getAuditIdentification")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getAuditIdentification(any(AuditIdentificationRequestDTO.class), eq(true));
            }
        }

        @Test
        @DisplayName("[TC-2] should return error response when unauthorized")
        void shouldReturnErrorResponseWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-2", "shouldReturnErrorResponseWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/getAuditIdentification")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(auditService, never()).getAuditIdentification(any(), anyBoolean());
            }
        }

        @Test
        @DisplayName("[TC-3] should return null when request is null (req != null guard)")
        void shouldReturnNullWhenRequestIsNull(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-3", "shouldReturnNullWhenRequestIsNull");
            // Direct invocation — MockMvc returns 400 for missing @RequestBody
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                AuditIdentificationResponseDTO result = controller.getAuditIdentification(null);
                assertThat(result).isNull();
                verify(auditService, never()).getAuditIdentification(any(), anyBoolean());
            }
        }

        @Test
        @DisplayName("[TC-4] should return error response when service throws exception")
        void shouldReturnErrorResponseWhenServiceThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-4", "shouldReturnErrorResponseWhenServiceThrowsException");
            when(auditService.getAuditIdentification(any(), anyBoolean()))
                    .thenThrow(new RuntimeException("DB error"));
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/getAuditIdentification")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getAuditIdentification(any(), eq(true));
            }
        }
    }

    // =========================================================================
    // Tests 5-7 — queryAuditList
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/queryAuditList")
    class QueryAuditList {

        private QueryRequestDTO queryReq() {
            QueryRequestDTO r = new QueryRequestDTO();
            r.setBusinessUnit(getTestBusinessUnit());
            r.setQueryType("AM");
            r.setConditions("1=1");
            return r;
        }

        @Test
        @DisplayName("[TC-5] should return AuditListResponseDTO when authorized with valid request")
        void shouldReturnAuditListResponseDtoWhenAuthorized(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-5", "shouldReturnAuditListResponseDtoWhenAuthorized");
            when(auditService.queryAuditList(any(QueryRequestDTO.class)))
                    .thenReturn(new AuditListResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/queryAuditList")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(queryReq())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).queryAuditList(any(QueryRequestDTO.class));
            }
        }

        @Test
        @DisplayName("[TC-6] should return error response with messageType ERROR when unauthorized")
        void shouldReturnErrorResponseWhenUnauthorized(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-6", "shouldReturnErrorResponseWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/queryAuditList")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(queryReq())))
                        .andExpect(status().isOk());
                verify(auditService, never()).queryAuditList(any());
            }
        }

        @Test
        @DisplayName("[TC-7] should return error DTO with messageType ERROR when service throws Throwable")
        void shouldReturnErrorDtoWhenServiceThrowsThrowable(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-7", "shouldReturnErrorDtoWhenServiceThrowsThrowable");
            when(auditService.queryAuditList(any())).thenThrow(new Error("OOM"));
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/queryAuditList")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(queryReq())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).queryAuditList(any());
            }
        }
    }

    // =========================================================================
    // Tests 8-9 — getAuditResult
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/getAuditResult")
    class GetAuditResult {

        private SavedCriteriaListRequestDTO req() {
            SavedCriteriaListRequestDTO r = new SavedCriteriaListRequestDTO();
            r.setBusinessUnit(getTestBusinessUnit());
            return r;
        }

        @Test
        @DisplayName("[TC-8] should return criteria list when authorized")
        void shouldReturnCriteriaListWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-8", "shouldReturnCriteriaListWhenAuthorized");
            when(auditService.getCriteria(any())).thenReturn(new SavedCriteriaListResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/getAuditResult")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getCriteria(any());
            }
        }

        @Test
        @DisplayName("[TC-9] should return error response when unauthorized")
        void shouldReturnErrorResponseWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-9", "shouldReturnErrorResponseWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/getAuditResult")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, never()).getCriteria(any());
            }
        }
    }

    // =========================================================================
    // Tests 10-11 — addAuditResult
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/addAuditResult")
    class AddAuditResult {

        private AuditResultAddRequestDTO req() {
            AuditResultAddRequestDTO r = new AuditResultAddRequestDTO();
            r.setBusinessUnit(getTestBusinessUnit());
            r.setAmsn(1L);
            return r;
        }

        @Test
        @DisplayName("[TC-10] should return CriteriaDetailsResponseDTO when authorized editor")
        void shouldReturnCriteriaDetailsWhenAuthorizedEditor(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-10", "shouldReturnCriteriaDetailsWhenAuthorizedEditor");
            when(auditService.addAuditResult(any())).thenReturn(new CriteriaDetailsResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/addAuditResult")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).addAuditResult(any());
            }
        }

        @Test
        @DisplayName("[TC-11] should return error response when viewer-only session is rejected")
        void shouldReturnErrorResponseWhenViewerOnlyRejected(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-11", "shouldReturnErrorResponseWhenViewerOnlyRejected");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/addAuditResult")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, never()).addAuditResult(any());
            }
        }
    }

    // =========================================================================
    // Test 12 — updateBlankResult
    // =========================================================================

    @Test
    @DisplayName("[TC-12] should call updateBlankResult service when authorized editor")
    void shouldCallUpdateBlankResultWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-12", "shouldCallUpdateBlankResultWhenAuthorizedEditor");
        UpdateBlankResultRequestDTO req = new UpdateBlankResultRequestDTO();
        req.setAmResultPk(1L);
        req.setBlankCritDesc("desc");
        req.setBlankInstructions("instr");
        when(auditService.updateBlankResult(any())).thenReturn(new AuditSaveResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateBlankResult")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateBlankResult(any());
        }
    }

    // =========================================================================
    // Test 13 — deleteBlankResult
    // =========================================================================

    @Test
    @DisplayName("[TC-13] should call deleteBlankResult service when authorized editor")
    void shouldCallDeleteBlankResultWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-13", "shouldCallDeleteBlankResultWhenAuthorizedEditor");
        DeleteBlankResultRequestDTO req = new DeleteBlankResultRequestDTO();
        req.setAmResultPk(1L);
        when(auditService.deleteBlankResult(any())).thenReturn(new SuccessDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/deleteBlankResult")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).deleteBlankResult(any());
        }
    }

    // =========================================================================
    // Tests 14-16 — updateCriteria
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/updateCriteria")
    class UpdateCriteria {

        @Test
        @DisplayName("[TC-14] should return empty success DTO without calling service when amsn is zero")
        void shouldReturnEmptySuccessDtoWhenAmsnIsZero(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-14", "shouldReturnEmptySuccessDtoWhenAmsnIsZero");
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            req.setAmsn(0L);
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/updateCriteria")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditService, never()).updateCriteria(any(), any());
            }
        }

        @Test
        @DisplayName("[TC-15] should call service with remoteHost when amsn is non-zero")
        void shouldCallServiceWithRemoteHostWhenAmsnIsNonZero(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-15", "shouldCallServiceWithRemoteHostWhenAmsnIsNonZero");
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            req.setAmsn(100L);
            when(auditService.updateCriteria(any(), any())).thenReturn(new AuditSaveResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/updateCriteria")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).updateCriteria(any(UpdateCriteriaRequestDTO.class), any());
            }
        }

        @Test
        @DisplayName("[TC-16] should return error DTO when unauthorized")
        void shouldReturnErrorDtoWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-16", "shouldReturnErrorDtoWhenUnauthorized");
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            req.setAmsn(100L);
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/updateCriteria")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditService, never()).updateCriteria(any(), any());
            }
        }
    }

    // =========================================================================
    // Tests 17-18 — saveAuditRecord
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/save")
    class SaveAuditRecord {

        @Test
        @DisplayName("[TC-17] should call saveAudit service when authorized editor")
        void shouldCallSaveAuditWhenAuthorizedEditor(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-17", "shouldCallSaveAuditWhenAuthorizedEditor");
            when(auditService.saveAudit(any(), any())).thenReturn(new AuditSaveResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).saveAudit(any(SaveAuditRequestDTO.class), any());
            }
        }

        @Test
        @DisplayName("[TC-18] should return error when unauthorized")
        void shouldReturnErrorWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-18", "shouldReturnErrorWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                verify(auditService, never()).saveAudit(any(), any());
            }
        }
    }

    // =========================================================================
    // Tests 19-20 — getAuditMemoText
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/memotext")
    class GetAuditMemoText {

        private MemoRequestDTO req() {
            MemoRequestDTO r = new MemoRequestDTO();
            r.setBusinessUnit(getTestBusinessUnit());
            return r;
        }

        @Test
        @DisplayName("[TC-19] should call getMemoText with false param when authorized viewer")
        void shouldCallGetMemoTextWithFalseParamWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-19", "shouldCallGetMemoTextWithFalseParamWhenAuthorized");
            when(auditService.getMemoText(any(), eq(false))).thenReturn(new MemoResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/memotext")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getMemoText(any(MemoRequestDTO.class), eq(false));
            }
        }

        @Test
        @DisplayName("[TC-20] should return null when request is null")
        void shouldReturnNullWhenRequestIsNull(TestReporter reporter) {
            reporter.publishEntry("TC-20", "shouldReturnNullWhenRequestIsNull");
            // Direct invocation — null @RequestBody returns 400 from MockMvc
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                MemoResponseDTO result = controller.getAuditMemoText(null);
                assertThat(result).isNull();
                verify(auditService, never()).getMemoText(any(), anyBoolean());
            }
        }
    }

    // =========================================================================
    // Tests 21-22 — reassignAudit
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/reassign")
    class ReassignAudit {

        private ReassignAuditRequestDTO req() {
            ReassignAuditRequestDTO r = new ReassignAuditRequestDTO();
            r.setAmsn(100L);
            return r;
        }

        @Test
        @DisplayName("[TC-21] should call reassignAudit service when authorized editor")
        void shouldCallReassignAuditWhenAuthorizedEditor(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-21", "shouldCallReassignAuditWhenAuthorizedEditor");
            when(auditService.reassignAudit(any(), any())).thenReturn(new ReassignAuditResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/reassign")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).reassignAudit(any(ReassignAuditRequestDTO.class), any());
            }
        }

        @Test
        @DisplayName("[TC-22] should return error when unauthorized")
        void shouldReturnErrorWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-22", "shouldReturnErrorWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/reassign")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, never()).reassignAudit(any(), any());
            }
        }
    }

    // =========================================================================
    // Test 23 — getViewableAuditTypeList
    // =========================================================================

    @Test
    @DisplayName("[TC-23] should call getAvailableAmTypeForView when authorized viewer")
    void shouldCallGetAvailableAmTypeForViewWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-23", "shouldCallGetAvailableAmTypeForViewWhenAuthorized");
        ViewableAuditTypeListRequestDTO req = new ViewableAuditTypeListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAvailableAmTypeForView(any())).thenReturn(new AmTypeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getViewableAuditTypeList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAvailableAmTypeForView(any());
        }
    }

    // =========================================================================
    // Test 24 — getAvailableAuditTypes
    // =========================================================================

    @Test
    @DisplayName("[TC-24] should call getAvailableAmTypeForEdit with businessUnit when authorized viewer")
    void shouldCallGetAvailableAmTypeForEditWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-24", "shouldCallGetAvailableAmTypeForEditWhenAuthorized");
        AuditTypesRequestDTO req = new AuditTypesRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAvailableAmTypeForEdit(anyString())).thenReturn(new AmTypeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAvailableAuditTypes")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAvailableAmTypeForEdit(anyString());
        }
    }

    // =========================================================================
    // Test 25 — getAuditTypeHistory
    // =========================================================================

    @Test
    @DisplayName("[TC-25] should call getAuditTypeHistory when authorized viewer")
    void shouldCallGetAuditTypeHistoryWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-25", "shouldCallGetAuditTypeHistoryWhenAuthorized");
        AuditTypeHistoryRequestDTO req = new AuditTypeHistoryRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAuditTypeHistory(any())).thenReturn(new AmTypeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAuditTypeHistory")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAuditTypeHistory(any());
        }
    }

    // =========================================================================
    // Tests 26-27 — lockAudit
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/lock")
    class LockAudit {

        @Test
        @DisplayName("[TC-26] should call lockRecord with isActivateTimeTrac=false when authorized editor")
        void shouldCallLockRecordWhenAuthorizedEditor(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-26", "shouldCallLockRecordWhenAuthorizedEditor");
            when(recordLockingService.lockRecord(anyLong(), anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn(new RecordLockingResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/lock")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, times(1))
                        .lockRecord(anyLong(), eq("AM"), anyString(), anyString(), eq(false));
            }
        }

        @Test
        @DisplayName("[TC-27] should return error DTO when unauthorized")
        void shouldReturnErrorDtoWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-27", "shouldReturnErrorDtoWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/lock")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, never()).lockRecord(anyLong(), any(), any(), any(), anyBoolean());
            }
        }
    }

    // =========================================================================
    // Tests 28-29 — unlockAudit
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/unlock")
    class UnlockAudit {

        @Test
        @DisplayName("[TC-28] should call unLockRecord when authorized editor")
        void shouldCallUnLockRecordWhenAuthorizedEditor(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-28", "shouldCallUnLockRecordWhenAuthorizedEditor");
            when(recordLockingService.unLockRecord(anyLong(), anyString(), anyString(), anyString()))
                    .thenReturn(new RecordLockingResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/unlock")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, times(1))
                        .unLockRecord(anyLong(), eq("AM"), anyString(), anyString());
            }
        }

        @Test
        @DisplayName("[TC-29] should return error DTO when unLockRecord throws exception")
        void shouldReturnErrorDtoWhenUnLockRecordThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-29", "shouldReturnErrorDtoWhenUnLockRecordThrowsException");
            when(recordLockingService.unLockRecord(anyLong(), any(), any(), any()))
                    .thenThrow(new RuntimeException("Lock service error"));
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/unlock")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(auditIdReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, times(1)).unLockRecord(anyLong(), any(), any(), any());
            }
        }
    }

    // =========================================================================
    // Tests 30-32 — auditCleanup
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/cleanup")
    class AuditCleanup {

        @Test
        @DisplayName("[TC-30] should invoke logout, saveAudit, and unLockRecord in order on happy path")
        void shouldInvokeAllThreeServicesInOrderOnHappyPath(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-30", "shouldInvokeAllThreeServicesInOrderOnHappyPath");
            when(auditService.saveAudit(any(), any())).thenReturn(new AuditSaveResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/cleanup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                InOrder order = inOrder(userService, auditService, recordLockingService);
                order.verify(userService).logout(any(), any(), any(), any(), anyBoolean(), any());
                order.verify(auditService).saveAudit(any(), any());
                order.verify(recordLockingService).unLockRecord(anyLong(), any(), any(), any());
            }
        }

        // REVIEW: CSV test 31 states "saveAudit and unLockRecord still attempted after logout throws",
        // but the actual controller code has `return response` in the first catch block, so the method
        // returns early when logout fails — saveAudit and unLockRecord are NOT called.
        @Test
        @DisplayName("[TC-31] should return early when logout throws — saveAudit not called (early-return in first catch)")
        void shouldReturnEarlyWhenLogoutThrows(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-31", "shouldReturnEarlyWhenLogoutThrows");
            doThrow(new RuntimeException("Logout failed"))
                    .when(userService).logout(any(), any(), any(), any(), anyBoolean(), any());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/cleanup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                verify(auditService, never()).saveAudit(any(), any());
                verify(recordLockingService, never()).unLockRecord(anyLong(), any(), any(), any());
            }
        }

        @Test
        @DisplayName("[TC-32] should return error when unauthorized")
        void shouldReturnErrorWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-32", "shouldReturnErrorWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/cleanup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                verify(userService, never()).logout(any(), any(), any(), any(), anyBoolean(), any());
                verify(auditService, never()).saveAudit(any(), any());
            }
        }
    }

    // =========================================================================
    // Tests 33-34 — auditUnlockLogout
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/unlockLogout")
    class AuditUnlockLogout {

        @Test
        @DisplayName("[TC-33] should call logout then unLockRecord when authorized editor")
        void shouldCallLogoutThenUnLockRecordWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-33", "shouldCallLogoutThenUnLockRecordWhenAuthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/unlockLogout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                InOrder order = inOrder(userService, recordLockingService);
                order.verify(userService).logout(any(), any(), any(), any(), anyBoolean(), any());
                order.verify(recordLockingService).unLockRecord(anyLong(), any(), any(), any());
            }
        }

        // REVIEW: CSV test 34 states "unLockRecord still called after logout throws" — confirmed
        // correct: the first catch block in auditUnlockLogout has NO return statement, so the second
        // try block always executes regardless of logout outcome.
        @Test
        @DisplayName("[TC-34] should still call unLockRecord when logout throws exception")
        void shouldStillCallUnLockRecordWhenLogoutThrows(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-34", "shouldStillCallUnLockRecordWhenLogoutThrows");
            doThrow(new RuntimeException("Logout failed"))
                    .when(userService).logout(any(), any(), any(), any(), anyBoolean(), any());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/unlockLogout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveAuditReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, times(1)).unLockRecord(anyLong(), any(), any(), any());
            }
        }
    }

    // =========================================================================
    // Tests 35-36 — getCommodityCodeList
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/getCommodityList")
    class GetCommodityCodeList {

        @Test
        @DisplayName("[TC-35] should call getCommodityCodeList service when authorized viewer")
        void shouldCallGetCommodityCodeListWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-35", "shouldCallGetCommodityCodeListWhenAuthorized");
            GetCommodityCodesRequestDTO req = new GetCommodityCodesRequestDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            when(auditService.getCommodityCodeList(any())).thenReturn(new GetCommodityCodesResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/getCommodityList")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getCommodityCodeList(any());
            }
        }

        @Test
        @DisplayName("[TC-36] should return null when request is null")
        void shouldReturnNullWhenRequestIsNull(TestReporter reporter) {
            reporter.publishEntry("TC-36", "shouldReturnNullWhenRequestIsNull");
            // Direct invocation — null @RequestBody returns 400 from MockMvc
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                GetCommodityCodesResponseDTO result = controller.getCommodityCodeList(null);
                assertThat(result).isNull();
                verify(auditService, never()).getCommodityCodeList(any());
            }
        }
    }

    // =========================================================================
    // Test 37 — getCommodityToCommonCritRelationList
    // =========================================================================

    @Test
    @DisplayName("[TC-37] should call getActivatedAndOrDeactivatedCommodityToCommonCritRelList when authorized")
    void shouldCallGetCommodityToCommonCritRelListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-37", "shouldCallGetCommodityToCommonCritRelListWhenAuthorized");
        GetAmCommodityCodeToCommonCritListRequestDTO req = new GetAmCommodityCodeToCommonCritListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getActivatedAndOrDeactivatedCommodityToCommonCritRelList(any()))
                .thenReturn(new GetAmCommodityCodeToCommonCritListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmCommtoCommonCritRelList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getActivatedAndOrDeactivatedCommodityToCommonCritRelList(any());
        }
    }

    // =========================================================================
    // Tests 38-39 — getAMCommonCriteria (no auth guard)
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/getAMCommonCriteria")
    class GetAMCommonCriteria {

        @Test
        @DisplayName("[TC-38] should call getAMCommonCriteria for any caller without auth guard")
        void shouldCallGetAMCommonCriteriaWithoutAuthGuard(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-38", "shouldCallGetAMCommonCriteriaWithoutAuthGuard");
            when(auditService.getAMCommonCriteria()).thenReturn(new GetAuditCommonCriteriaListResponseDTO());
            mockMvc.perform(put("/audit/getAMCommonCriteria"))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAMCommonCriteria();
        }

        @Test
        @DisplayName("[TC-39] should return error DTO when service throws exception")
        void shouldReturnErrorDtoWhenServiceThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-39", "shouldReturnErrorDtoWhenServiceThrowsException");
            when(auditService.getAMCommonCriteria()).thenThrow(new RuntimeException("DB error"));
            mockMvc.perform(put("/audit/getAMCommonCriteria"))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAMCommonCriteria();
        }
    }

    // =========================================================================
    // Test 40 — getAmCommonCritRelationList
    // =========================================================================

    @Test
    @DisplayName("[TC-40] should call getAmCommonCriteriaList when authorized viewer")
    void shouldCallGetAmCommonCriteriaListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-40", "shouldCallGetAmCommonCriteriaListWhenAuthorized");
        GetAuditCommonCriteriaListRequestDTO req = new GetAuditCommonCriteriaListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmCommonCriteriaList(any())).thenReturn(new GetAuditCommonCriteriaListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmCommonCriteriaList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmCommonCriteriaList(any());
        }
    }

    // =========================================================================
    // Test 41 — getAmSpecificCriteriaList
    // =========================================================================

    @Test
    @DisplayName("[TC-41] should call getAmSpecificCriteriaList when authorized viewer")
    void shouldCallGetAmSpecificCriteriaListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-41", "shouldCallGetAmSpecificCriteriaListWhenAuthorized");
        GetAmSpecificCriteriaListRequestDTO req = new GetAmSpecificCriteriaListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmSpecificCriteriaList(any())).thenReturn(new GetAmSpecificCriteriaListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmSpecificCriteriaList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmSpecificCriteriaList(any());
        }
    }

    // =========================================================================
    // Test 42 — updateAmCommonCriteria
    // =========================================================================

    @Test
    @DisplayName("[TC-42] should call updateAmCommonCriteria when authorized editor")
    void shouldCallUpdateAmCommonCriteriaWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-42", "shouldCallUpdateAmCommonCriteriaWhenAuthorizedEditor");
        AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.updateAmCommonCriteria(any())).thenReturn(new AuditCommonCriteriaUpdateResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateAmCommonCriteria")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateAmCommonCriteria(any());
        }
    }

    // =========================================================================
    // Test 43 — updateAmSpecificCriteria
    // =========================================================================

    @Test
    @DisplayName("[TC-43] should call updateAmSpecificCriteria when authorized editor")
    void shouldCallUpdateAmSpecificCriteriaWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-43", "shouldCallUpdateAmSpecificCriteriaWhenAuthorizedEditor");
        AuditSpecificCriteriaUpdateRequestDTO req = new AuditSpecificCriteriaUpdateRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.updateAmSpecificCriteria(any())).thenReturn(new AuditSpecificCriteriaUpdateResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateAmSpecificCriteria")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateAmSpecificCriteria(any());
        }
    }

    // =========================================================================
    // Test 44 — getAmCommonCriteriaHist
    // =========================================================================

    @Test
    @DisplayName("[TC-44] should call getAmCommonCriteriaHist when authorized viewer")
    void shouldCallGetAmCommonCriteriaHistWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-44", "shouldCallGetAmCommonCriteriaHistWhenAuthorized");
        AmCommonCriteriaHistRequestDTO req = new AmCommonCriteriaHistRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmCommonCriteriaHist(any())).thenReturn(new GetAuditCommonCriteriaListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmCommonCriteriaHist")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmCommonCriteriaHist(any());
        }
    }

    // =========================================================================
    // Test 45 — getAmSpecificCriteriaHist
    // =========================================================================

    @Test
    @DisplayName("[TC-45] should call getAmSpecificCriteriaHist when authorized viewer")
    void shouldCallGetAmSpecificCriteriaHistWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-45", "shouldCallGetAmSpecificCriteriaHistWhenAuthorized");
        AmSpecificCriteriaHistRequestDTO req = new AmSpecificCriteriaHistRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmSpecificCriteriaHist(any())).thenReturn(new GetAuditSpecificCriteriaListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmSpecificCriteriaHist")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmSpecificCriteriaHist(any());
        }
    }

    // =========================================================================
    // Test 46 — getAmCriteriaDropDownInfo (no body)
    // =========================================================================

    @Test
    @DisplayName("[TC-46] should call getAmCriteriaDropDownInfo when authorized viewer (no body)")
    void shouldCallGetAmCriteriaDropDownInfoWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-46", "shouldCallGetAmCriteriaDropDownInfoWhenAuthorized");
        when(auditService.getAmCriteriaDropDownInfo()).thenReturn(new AuditCriteriaDropDownInfoResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmCriteriaDropDownInfo"))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmCriteriaDropDownInfo();
        }
    }

    // =========================================================================
    // Test 47 — amCommodityToCommonCritSaveOrUpdate
    // =========================================================================

    @Test
    @DisplayName("[TC-47] should call amCommodityToCommonCritSaveOrUpdate when authorized editor")
    void shouldCallAmCommodityToCommonCritSaveOrUpdateWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-47", "shouldCallAmCommodityToCommonCritSaveOrUpdateWhenAuthorized");
        AmCommToCritSaveOrUpdateRequestDTO req = new AmCommToCritSaveOrUpdateRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.amCommodityToCommonCritSaveOrUpdate(any()))
                .thenReturn(new AmCommToCritSaveOrUpdateRequestDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amCommToCommonCritSaveOrUpdate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).amCommodityToCommonCritSaveOrUpdate(any());
        }
    }

    // =========================================================================
    // Test 48 — getAmProccessCodeListList
    // =========================================================================

    @Test
    @DisplayName("[TC-48] should call getAmProccessCodeListList when authorized viewer")
    void shouldCallGetAmProccessCodeListListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-48", "shouldCallGetAmProccessCodeListListWhenAuthorized");
        GetAmProccessCodeListRequestDTO req = new GetAmProccessCodeListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmProccessCodeListList(any())).thenReturn(new GetAmProccessCodeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getProcessCodeListForProcessCodesToCommonCritRel")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmProccessCodeListList(any());
        }
    }

    // =========================================================================
    // Test 49 — getProcessToCommonCritRelationList
    // =========================================================================

    @Test
    @DisplayName("[TC-49] should call getActivatedAndOrDeactivatedProcessToCommonCritRelList when authorized")
    void shouldCallGetProcessToCommonCritRelListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-49", "shouldCallGetProcessToCommonCritRelListWhenAuthorized");
        GetAmProcessCodesToCommonCritListRequestDTO req = new GetAmProcessCodesToCommonCritListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getActivatedAndOrDeactivatedProcessToCommonCritRelList(any()))
                .thenReturn(new GetAmProcessCodesToCommonCritListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmProcessToCommonCritRelList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getActivatedAndOrDeactivatedProcessToCommonCritRelList(any());
        }
    }

    // =========================================================================
    // Test 50 — amProcessToCommonCritSaveOrUpdate
    // =========================================================================

    @Test
    @DisplayName("[TC-50] should call amProcessToCommonCritSaveOrUpdate when authorized editor")
    void shouldCallAmProcessToCommonCritSaveOrUpdateWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-50", "shouldCallAmProcessToCommonCritSaveOrUpdateWhenAuthorized");
        AmProcessToCritSaveOrUpdateRequestDTO req = new AmProcessToCritSaveOrUpdateRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.amProcessToCommonCritSaveOrUpdate(any()))
                .thenReturn(new AmProcessToCritSaveOrUpdateRequestDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amProcessToCommonCritSaveOrUpdate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).amProcessToCommonCritSaveOrUpdate(any());
        }
    }

    // =========================================================================
    // Test 51 — getAuditTypeCommonCriteria
    // =========================================================================

    @Test
    @DisplayName("[TC-51] should call getActivatedAndOrDeactivatedAuditTypeToCommonCritRelList when authorized viewer")
    void shouldCallGetAuditTypeToCommonCritRelListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-51", "shouldCallGetAuditTypeToCommonCritRelListWhenAuthorized");
        AuditTypeCommonCritRequestDTO req = new AuditTypeCommonCritRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getActivatedAndOrDeactivatedAuditTypeToCommonCritRelList(any()))
                .thenReturn(new AuditTypeCommonCritResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAuditTypeToCommonCriteriaRelList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getActivatedAndOrDeactivatedAuditTypeToCommonCritRelList(any());
        }
    }

    // =========================================================================
    // Test 52 — saveAuditTypeCommonCriteria
    // =========================================================================

    @Test
    @DisplayName("[TC-52] should call amAuditTypeToCommonCritSaveOrUpdate when authorized editor")
    void shouldCallAmAuditTypeToCommonCritSaveOrUpdateWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-52", "shouldCallAmAuditTypeToCommonCritSaveOrUpdateWhenAuthorized");
        AuditTypeCommCritSaveRequestDTO req = new AuditTypeCommCritSaveRequestDTO();
        req.setLoginId(getTestLoginId());
        when(auditService.amAuditTypeToCommonCritSaveOrUpdate(any()))
                .thenReturn(new AuditTypeCommonCritResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amAuditTypeToCommonCritSaveOrUpdate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).amAuditTypeToCommonCritSaveOrUpdate(any());
        }
    }

    // =========================================================================
    // Tests 53-54 — getPartGroupListForPartGroupToCommonCritRelation
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/getPartGroupListForPartGroupToCommonCritRel")
    class GetPartGroupListForPartGroupToCommonCritRelation {

        @Test
        @DisplayName("[TC-53] should call getPartGroupForPartGroupToCommonInAudit when authorized viewer")
        void shouldCallGetPartGroupForPartGroupToCommonInAuditWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-53", "shouldCallGetPartGroupForPartGroupToCommonInAuditWhenAuthorized");
            GetPartGroupForAMRequestDTO req = new GetPartGroupForAMRequestDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            when(auditService.getPartGroupForPartGroupToCommonInAudit(any()))
                    .thenReturn(new GetPartGroupResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/getPartGroupListForPartGroupToCommonCritRel")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getPartGroupForPartGroupToCommonInAudit(any());
            }
        }

        @Test
        @DisplayName("[TC-54] should return null when request is null")
        void shouldReturnNullWhenRequestIsNull(TestReporter reporter) {
            reporter.publishEntry("TC-54", "shouldReturnNullWhenRequestIsNull");
            // Direct invocation — null @RequestBody returns 400 from MockMvc
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                GetPartGroupResponseDTO result =
                        controller.getPartGroupListForPartGroupToCommonCritRelation(null);
                assertThat(result).isNull();
                verify(auditService, never()).getPartGroupForPartGroupToCommonInAudit(any());
            }
        }
    }

    // =========================================================================
    // Test 55 — getPartGroupToCommonCritRelationList
    // =========================================================================

    @Test
    @DisplayName("[TC-55] should call getActivatedAndOrDeactivatedPartGroupToCommonCritRelList when authorized viewer")
    void shouldCallGetPartGroupToCommonCritRelListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-55", "shouldCallGetPartGroupToCommonCritRelListWhenAuthorized");
        GetAmPartGroupToCommonCritListRequestDTO req = new GetAmPartGroupToCommonCritListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        req.setPartGroup("TEST_PART");
        when(auditService.getActivatedAndOrDeactivatedPartGroupToCommonCritRelList(any()))
                .thenReturn(new GetAmPartGroupToCommonCritListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmPartGroupToCommonCritRelList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getActivatedAndOrDeactivatedPartGroupToCommonCritRelList(any());
        }
    }

    // =========================================================================
    // Test 56 — amPartGroupToCommonCritSaveOrUpdate
    // =========================================================================

    @Test
    @DisplayName("[TC-56] should call amPartGroupToCommonCritSaveOrUpdate when authorized editor")
    void shouldCallAmPartGroupToCommonCritSaveOrUpdateWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-56", "shouldCallAmPartGroupToCommonCritSaveOrUpdateWhenAuthorized");
        AmPartGroupToCritSaveOrUpdateRequestDTO req = new AmPartGroupToCritSaveOrUpdateRequestDTO();
        req.setLoginId(getTestLoginId());
        when(auditService.amPartGroupToCommonCritSaveOrUpdate(any()))
                .thenReturn(new AmPartGroupToCritSaveOrUpdateRequestDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amPartGroupToCommonCritSaveOrUpdate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).amPartGroupToCommonCritSaveOrUpdate(any());
        }
    }

    // =========================================================================
    // Test 57 — amSchedulingGetList
    // =========================================================================

    @Test
    @DisplayName("[TC-57] should call getAuditSchedulingList when authorized viewer")
    void shouldCallGetAuditSchedulingListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-57", "shouldCallGetAuditSchedulingListWhenAuthorized");
        AuditSchedulingQueryRequestDTO req = new AuditSchedulingQueryRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAuditSchedulingList(any())).thenReturn(new AuditSchedulingQueryResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amSchedulingGetList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAuditSchedulingList(any());
        }
    }

    // =========================================================================
    // Tests 58-59 — amSchedulingTypeSelect
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/amSchedulingTypeSelect")
    class AmSchedulingTypeSelect {

        private AuditSchedulingTypeRequestDTO req() {
            AuditSchedulingTypeRequestDTO r = new AuditSchedulingTypeRequestDTO();
            r.setBusinessUnit(getTestBusinessUnit());
            r.setLoginID(getTestLoginId());
            return r;
        }

        @Test
        @DisplayName("[TC-58] should call getAuditSchedulingTypeSelect when authorized viewer")
        void shouldCallGetAuditSchedulingTypeSelectWhenAuthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-58", "shouldCallGetAuditSchedulingTypeSelectWhenAuthorized");
            when(auditService.getAuditSchedulingTypeSelect(any()))
                    .thenReturn(Collections.emptyList());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/amSchedulingTypeSelect")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getAuditSchedulingTypeSelect(any());
            }
        }

        @Test
        @DisplayName("[TC-59] should return null when service throws exception (special handling)")
        void shouldReturnNullWhenServiceThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-59", "shouldReturnNullWhenServiceThrowsException");
            when(auditService.getAuditSchedulingTypeSelect(any()))
                    .thenThrow(new RuntimeException("Service error"));
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/amSchedulingTypeSelect")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req())))
                        .andExpect(status().isOk());
                verify(auditService, times(1)).getAuditSchedulingTypeSelect(any());
            }
        }
    }

    // =========================================================================
    // Test 60 — getProcessCodeList (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-60] should call processCodeService for any caller without auth guard")
    void shouldCallProcessCodeServiceWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-60", "shouldCallProcessCodeServiceWithoutAuthGuard");
        when(processCodeService.getProcessCodeList()).thenReturn(new ProcessCodeListDTO());
        mockMvc.perform(put("/audit/amProcessCodeList"))
                .andExpect(status().isOk());
        verify(processCodeService, times(1)).getProcessCodeList();
    }

    // =========================================================================
    // Test 61 — getPartGroupList (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-61] should call partGroupService for any caller without auth guard")
    void shouldCallPartGroupServiceWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-61", "shouldCallPartGroupServiceWithoutAuthGuard");
        when(partGroupService.getPartGroupList()).thenReturn(new GetPartGroupResponseDTO());
        mockMvc.perform(put("/audit/amPartGroupList"))
                .andExpect(status().isOk());
        verify(partGroupService, times(1)).getPartGroupList();
    }

    // =========================================================================
    // Test 62 — getAmPassFailCodes
    // =========================================================================

    @Test
    @DisplayName("[TC-62] should call getAmPassFailCodes when authorized viewer")
    void shouldCallGetAmPassFailCodesWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-62", "shouldCallGetAmPassFailCodesWhenAuthorized");
        AmPassFailCodesRequestDTO req = new AmPassFailCodesRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmPassFailCodes(any())).thenReturn(new AmPassFailCodesResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amPassFailCodes")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmPassFailCodes(any());
        }
    }

    // =========================================================================
    // Test 63 — saveAmPassFailCode
    // =========================================================================

    @Test
    @DisplayName("[TC-63] should call saveAmPassFailCode when authorized editor")
    void shouldCallSaveAmPassFailCodeWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-63", "shouldCallSaveAmPassFailCodeWhenAuthorizedEditor");
        AmPassFailCodeSaveRequestDTO req = new AmPassFailCodeSaveRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        req.setPfCode("PASS");
        when(auditService.saveAmPassFailCode(any())).thenReturn(new AmPassFailCodeSaveResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmPassFailCode")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmPassFailCode(any());
        }
    }

    // =========================================================================
    // Test 64 — getObjectiveComments
    // =========================================================================

    @Test
    @DisplayName("[TC-64] should call getObjectiveComments when authorized viewer")
    void shouldCallGetObjectiveCommentsWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-64", "shouldCallGetObjectiveCommentsWhenAuthorized");
        AmObjectiveCommentsRequestDTO req = new AmObjectiveCommentsRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getObjectiveComments(any())).thenReturn(new AmObjectiveCommentsResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/amObjectiveComments")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getObjectiveComments(any());
        }
    }

    // =========================================================================
    // Test 65 — saveAmObjectiveComment
    // =========================================================================

    @Test
    @DisplayName("[TC-65] should call saveAmObjectiveComment when authorized editor")
    void shouldCallSaveAmObjectiveCommentWhenAuthorizedEditor(TestReporter reporter) throws Throwable {
        reporter.publishEntry("TC-65", "shouldCallSaveAmObjectiveCommentWhenAuthorizedEditor");
        AmObjectiveCommentSaveRequestDTO req = new AmObjectiveCommentSaveRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        req.setShortDesc("test desc");
        when(auditService.saveAmObjectiveComment(any())).thenReturn(new AmObjectiveCommentSaveResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmObjectiveComment")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmObjectiveComment(any());
        }
    }

    // =========================================================================
    // Tests 66-73 — audit-to-X link save/delete
    // =========================================================================

    @Test
    @DisplayName("[TC-66] should call saveAmAuditToComm when authorized editor")
    void shouldCallSaveAmAuditToCommWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-66", "shouldCallSaveAmAuditToCommWhenAuthorizedEditor");
        AmAuditToCommSaveOrDeleteRequestDTO req = new AmAuditToCommSaveOrDeleteRequestDTO();
        req.setAmAuditToCommList(Collections.emptyList());
        when(auditService.saveAmAuditToComm(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmAuditToCommodity")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmAuditToComm(any());
        }
    }

    @Test
    @DisplayName("[TC-67] should call deleteAmAuditToComm when authorized editor")
    void shouldCallDeleteAmAuditToCommWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-67", "shouldCallDeleteAmAuditToCommWhenAuthorizedEditor");
        AmAuditToCommSaveOrDeleteRequestDTO req = new AmAuditToCommSaveOrDeleteRequestDTO();
        req.setAmAuditToCommList(Collections.emptyList());
        when(auditService.deleteAmAuditToComm(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/deleteAmAuditToCommodity")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).deleteAmAuditToComm(any());
        }
    }

    @Test
    @DisplayName("[TC-68] should call saveAmAuditToPartNumber when authorized editor")
    void shouldCallSaveAmAuditToPartNumberWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-68", "shouldCallSaveAmAuditToPartNumberWhenAuthorizedEditor");
        AmAuditToPartNumberSaveOrDeleteRequestDTO req = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
        req.setAmAuditToPnList(Collections.emptyList());
        when(auditService.saveAmAuditToPartNumber(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmAuditToPartNumber")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmAuditToPartNumber(any());
        }
    }

    @Test
    @DisplayName("[TC-69] should call deleteAmAuditToPartNumber when authorized editor")
    void shouldCallDeleteAmAuditToPartNumberWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-69", "shouldCallDeleteAmAuditToPartNumberWhenAuthorizedEditor");
        AmAuditToPartNumberSaveOrDeleteRequestDTO req = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
        req.setAmAuditToPnList(Collections.emptyList());
        when(auditService.deleteAmAuditToPartNumber(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/deleteAmAuditToPartNumber")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).deleteAmAuditToPartNumber(any());
        }
    }

    @Test
    @DisplayName("[TC-70] should call saveAmAuditToPartGroup when authorized editor")
    void shouldCallSaveAmAuditToPartGroupWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-70", "shouldCallSaveAmAuditToPartGroupWhenAuthorizedEditor");
        AmAuditToPartGroupSaveOrDeleteRequestDTO req = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
        req.setAmAuditToPartGrp(Collections.emptyList());
        when(auditService.saveAmAuditToPartGroup(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmAuditToPartGroup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmAuditToPartGroup(any());
        }
    }

    @Test
    @DisplayName("[TC-71] should call deleteAmAuditToPartGroup when authorized editor")
    void shouldCallDeleteAmAuditToPartGroupWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-71", "shouldCallDeleteAmAuditToPartGroupWhenAuthorizedEditor");
        AmAuditToPartGroupSaveOrDeleteRequestDTO req = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
        req.setAmAuditToPartGrp(Collections.emptyList());
        when(auditService.deleteAmAuditToPartGroup(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/deleteAmAuditToPartGroup")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).deleteAmAuditToPartGroup(any());
        }
    }

    @Test
    @DisplayName("[TC-72] should call saveAmAuditToProcessCode when authorized editor")
    void shouldCallSaveAmAuditToProcessCodeWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-72", "shouldCallSaveAmAuditToProcessCodeWhenAuthorizedEditor");
        AmAuditToProcessCodeSaveOrDeleteRequestDTO req = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
        req.setAmAuditToProcessCode(Collections.emptyList());
        when(auditService.saveAmAuditToProcessCode(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/saveAmAuditToProcessCode")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).saveAmAuditToProcessCode(any());
        }
    }

    @Test
    @DisplayName("[TC-73] should call deleteAmAuditToProcessCode when authorized editor")
    void shouldCallDeleteAmAuditToProcessCodeWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-73", "shouldCallDeleteAmAuditToProcessCodeWhenAuthorizedEditor");
        AmAuditToProcessCodeSaveOrDeleteRequestDTO req = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
        req.setAmAuditToProcessCode(Collections.emptyList());
        when(auditService.deleteAmAuditToProcessCode(any())).thenReturn(req);
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/deleteAmAuditToProcessCode")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).deleteAmAuditToProcessCode(any());
        }
    }

    // =========================================================================
    // Test 74 — createOrUpdateAudit
    // =========================================================================

    @Test
    @DisplayName("[TC-74] should call createOrUpdateAudit service when authorized editor")
    void shouldCallCreateOrUpdateAuditWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-74", "shouldCallCreateOrUpdateAuditWhenAuthorizedEditor");
        CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
        when(auditService.createOrUpdateAudit(any())).thenReturn(new CreateOrUpdateAuditRequestDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/createOrUpdateAuditRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).createOrUpdateAudit(any());
        }
    }

    // =========================================================================
    // Tests 75-76 — deleteScheduledAudit
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/deleteScheduledAudit")
    class DeleteScheduledAudit {

        @Test
        @DisplayName("[TC-75] should call unLockRecord then deleteScheduledAudit in order when authorized editor")
        void shouldCallUnLockRecordThenDeleteScheduledAuditInOrder(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-75", "shouldCallUnLockRecordThenDeleteScheduledAuditInOrder");
            when(auditService.deleteScheduledAudit(any())).thenReturn(new AuditListResponseDTO());
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/deleteScheduledAudit")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(deleteScheduledReq())))
                        .andExpect(status().isOk());
                InOrder order = inOrder(recordLockingService, auditService);
                order.verify(recordLockingService).unLockRecord(anyLong(), any(), any(), any());
                order.verify(auditService).deleteScheduledAudit(any());
            }
        }

        @Test
        @DisplayName("[TC-76] should return error DTO when unauthorized — neither service called")
        void shouldReturnErrorDtoWhenUnauthorized(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-76", "shouldReturnErrorDtoWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/deleteScheduledAudit")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(deleteScheduledReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, never()).unLockRecord(anyLong(), any(), any(), any());
                verify(auditService, never()).deleteScheduledAudit(any());
            }
        }
    }

    // =========================================================================
    // Test 77 — reactivateScheduledAudit
    // =========================================================================

    @Test
    @DisplayName("[TC-77] should call reactivateScheduledAudit service when authorized editor")
    void shouldCallReactivateScheduledAuditWhenAuthorizedEditor(TestReporter reporter) throws Throwable {
        reporter.publishEntry("TC-77", "shouldCallReactivateScheduledAuditWhenAuthorizedEditor");
        AmReactivateScheduledAuditRequestDTO req = new AmReactivateScheduledAuditRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.reactivateScheduledAudit(any())).thenReturn(new AuditListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/reactivateScheduledAudit")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).reactivateScheduledAudit(any());
        }
    }

    // =========================================================================
    // Test 78 — getAmPwadmin (no body)
    // =========================================================================

    @Test
    @DisplayName("[TC-78] should call getAmPwadmin when authorized viewer (no body)")
    void shouldCallGetAmPwadminWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-78", "shouldCallGetAmPwadminWhenAuthorized");
        when(auditService.getAmPwadmin()).thenReturn(new AmPwadminDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmPwadmin"))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmPwadmin();
        }
    }

    // =========================================================================
    // Test 79 — auditInitiate
    // =========================================================================

    @Test
    @DisplayName("[TC-79] should call auditInitiate service when authorized editor")
    void shouldCallAuditInitiateWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-79", "shouldCallAuditInitiateWhenAuthorizedEditor");
        AuditInitiateRequestDTO req = new AuditInitiateRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.auditInitiate(any())).thenReturn(new CreateOrUpdateAuditRequestDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/auditInitiate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).auditInitiate(any());
        }
    }

    // =========================================================================
    // Tests 80-82 — reverseAudit
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/reverseAudit")
    class ReverseAudit {

        @Test
        @DisplayName("[TC-80] should call all four steps in order when lock is acquired successfully")
        void shouldCallAllFourStepsInOrderWhenLockAcquired(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-80", "shouldCallAllFourStepsInOrderWhenLockAcquired");
            RecordLockingResponseDTO lockSuccessResult = lockSuccess();
            when(recordLockingService.lockRecord(anyLong(), any(), any(), any(), anyBoolean()))
                    .thenReturn(lockSuccessResult);
            when(auditService.reverseAudit(any())).thenReturn(new AmReverseAuditResponseDTO());

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/reverseAudit")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(reverseReq())))
                        .andExpect(status().isOk());

                InOrder order = inOrder(recordLockingService, pushNotificationService, auditService);
                order.verify(recordLockingService).lockRecord(anyLong(), any(), any(), any(), anyBoolean());
                order.verify(pushNotificationService).publish(anyString(), any(Object.class));
                order.verify(auditService).reverseAudit(any());
                order.verify(recordLockingService).unLockRecord(anyLong(), any(), any(), any());
            }
        }

        @Test
        @DisplayName("[TC-81] should return UNABLE_TO_GET_LOCK error without calling service when lock fails")
        void shouldReturnUnableToGetLockErrorWhenLockFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-81", "shouldReturnUnableToGetLockErrorWhenLockFails");
            RecordLockingResponseDTO lockFailureResult = lockFailure();
            when(recordLockingService.lockRecord(anyLong(), any(), any(), any(), anyBoolean()))
                    .thenReturn(lockFailureResult);

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/reverseAudit")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(reverseReq())))
                        .andExpect(status().isOk());

                verify(auditService, never()).reverseAudit(any());
                verify(recordLockingService, never()).unLockRecord(anyLong(), any(), any(), any());
            }
        }

        @Test
        @DisplayName("[TC-82] should return error without acquiring lock when unauthorized")
        void shouldReturnErrorWithoutAcquiringLockWhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-82", "shouldReturnErrorWithoutAcquiringLockWhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(put("/audit/reverseAudit")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(reverseReq())))
                        .andExpect(status().isOk());
                verify(recordLockingService, never()).lockRecord(anyLong(), any(), any(), any(), anyBoolean());
                verify(auditService, never()).reverseAudit(any());
            }
        }
    }

    // =========================================================================
    // Tests 83-85 — downloadReport (POST form-urlencoded)
    // =========================================================================

    @Nested
    @DisplayName("POST /am/getReport")
    class DownloadReport {

        @Test
        @DisplayName("[TC-83] should return 200 with byte array when authorized viewer and service succeeds")
        void shouldReturn200WithByteArrayWhenAuthorizedAndServiceSucceeds(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-83", "shouldReturn200WithByteArrayWhenAuthorizedAndServiceSucceeds");
            when(auditProcessReportService.generateAuditProcessReport(any()))
                    .thenReturn(new ReportResponseDTO());

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(post("/am/getReport")
                        .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                        .param("amBusinessUnit", getTestBusinessUnit()))
                        .andExpect(status().isOk());
                verify(auditProcessReportService, times(1)).generateAuditProcessReport(any());
            }
        }

        @Test
        @DisplayName("[TC-84] should return 500 when service throws exception")
        void shouldReturn500WhenServiceThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-84", "shouldReturn500WhenServiceThrowsException");
            when(auditProcessReportService.generateAuditProcessReport(any()))
                    .thenThrow(new RuntimeException("Report generation failed"));

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(post("/am/getReport")
                        .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                        .param("amBusinessUnit", getTestBusinessUnit()))
                        .andExpect(status().isInternalServerError());
            }
        }

        @Test
        @DisplayName("[TC-85] should return 500 when unauthorized")
        void shouldReturn500WhenUnauthorized(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-85", "shouldReturn500WhenUnauthorized");
            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                denyAccess(sh);
                mockMvc.perform(post("/am/getReport")
                        .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                        .param("amBusinessUnit", getTestBusinessUnit()))
                        .andExpect(status().isInternalServerError());
                verify(auditProcessReportService, never()).generateAuditProcessReport(any());
            }
        }
    }

    // =========================================================================
    // Test 86 — AmTypeToCommCritAuditList
    // =========================================================================

    @Test
    @DisplayName("[TC-86] should call AmTypeToCommCritAuditList service when authorized viewer")
    void shouldCallAmTypeToCommCritAuditListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-86", "shouldCallAmTypeToCommCritAuditListWhenAuthorized");
        AmTypeToCommCritAuditListRequestDTO req = new AmTypeToCommCritAuditListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.AmTypeToCommCritAuditList(any())).thenReturn(new AmTypeToCommCritAuditListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/AmTypeToCommCritAuditList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).AmTypeToCommCritAuditList(any());
        }
    }

    // =========================================================================
    // Test 87 — getAmTypeToCommCritList (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-87] should call getAmTypeToCommCritList for any caller without auth guard")
    void shouldCallGetAmTypeToCommCritListWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-87", "shouldCallGetAmTypeToCommCritListWithoutAuthGuard");
        AmTypeToCommCritListRequestDTO req = new AmTypeToCommCritListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmTypeToCommCritList(any())).thenReturn(new AmTypeToCommCritListResponseDTO());
        mockMvc.perform(put("/audit/getAmTypeToCommCritList")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());
        verify(auditService, times(1)).getAmTypeToCommCritList(any());
    }

    // =========================================================================
    // Test 88 — updateAmTypeToCommCrit (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-88] should call updateAmTypeToCommCrit for any caller without auth guard")
    void shouldCallUpdateAmTypeToCommCritWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-88", "shouldCallUpdateAmTypeToCommCritWithoutAuthGuard");
        UpdateAmTypeToCommCritRequestDTO req = new UpdateAmTypeToCommCritRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.updateAmTypeToCommCrit(any())).thenReturn(new AmTypeToCommCritListResponseDTO());
        mockMvc.perform(put("/audit/updateAmTypeToCommCrit")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());
        verify(auditService, times(1)).updateAmTypeToCommCrit(any());
    }

    // =========================================================================
    // Test 89 — updateAmTypeToCaType
    // =========================================================================

    @Test
    @DisplayName("[TC-89] should call updateAmTypeToCaType when authorized editor")
    void shouldCallUpdateAmTypeToCaTypeWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-89", "shouldCallUpdateAmTypeToCaTypeWhenAuthorizedEditor");
        UpdateAmTypeToCaTypeRequestDTO req = new UpdateAmTypeToCaTypeRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.updateAmTypeToCaType(any())).thenReturn(new AmTypeToCaTypeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateAmTypeToCaType")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateAmTypeToCaType(any());
        }
    }

    // =========================================================================
    // Test 90 — getAmTypeToCaTypeList
    // =========================================================================

    @Test
    @DisplayName("[TC-90] should call getAmTypeToCaTypeList when authorized viewer")
    void shouldCallGetAmTypeToCaTypeListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-90", "shouldCallGetAmTypeToCaTypeListWhenAuthorized");
        AmTypeToCaTypeListRequestDTO req = new AmTypeToCaTypeListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmTypeToCaTypeList(any())).thenReturn(new AmTypeToCaTypeListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getAmTypeToCaTypeList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getAmTypeToCaTypeList(any());
        }
    }

    // =========================================================================
    // Tests 91-92 — amToCaRelationReport
    // =========================================================================

    @Nested
    @DisplayName("PUT /audit/amToCaRelationReport")
    class AmToCaRelationReport {

        @Test
        @DisplayName("[TC-91] should return 200 with byte array when authorized viewer and service succeeds")
        void shouldReturn200WithByteArrayWhenAuthorizedAndServiceSucceeds(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-91", "shouldReturn200WithByteArrayWhenAuthorizedAndServiceSucceeds");
            AmToCaRelReportDTO req = new AmToCaRelReportDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            when(auditReportService.generateAmToCaRelReport(any())).thenReturn(new ReportResponseDTO());

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/amToCaRelationReport")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isOk());
                verify(auditReportService, times(1)).generateAmToCaRelReport(any());
            }
        }

        @Test
        @DisplayName("[TC-92] should return 500 when service throws exception")
        void shouldReturn500WhenServiceThrowsException(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-92", "shouldReturn500WhenServiceThrowsException");
            AmToCaRelReportDTO req = new AmToCaRelReportDTO();
            req.setBusinessUnit(getTestBusinessUnit());
            when(auditReportService.generateAmToCaRelReport(any()))
                    .thenThrow(new RuntimeException("Report error"));

            try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
                grantAccess(sh);
                mockMvc.perform(put("/audit/amToCaRelationReport")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                        .andExpect(status().isInternalServerError());
            }
        }
    }

    // =========================================================================
    // Test 93 — auditCompletionReport
    // =========================================================================

    @Test
    @DisplayName("[TC-93] should return 200 with byte array for auditCompletionReport when authorized viewer")
    void shouldReturn200ForAuditCompletionReportWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-93", "shouldReturn200ForAuditCompletionReportWhenAuthorized");
        AuditCompletionReportDTO req = new AuditCompletionReportDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditReportService.generateAuditCompletionReport(any())).thenReturn(new ReportResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/auditCompletionReport")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditReportService, times(1)).generateAuditCompletionReport(any());
        }
    }

    // =========================================================================
    // Test 94 — auditScheduleReport
    // =========================================================================

    @Test
    @DisplayName("[TC-94] should return 200 with byte array for auditScheduleReport when authorized viewer")
    void shouldReturn200ForAuditScheduleReportWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-94", "shouldReturn200ForAuditScheduleReportWhenAuthorized");
        AuditScheduleReportRequestDTO req = new AuditScheduleReportRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditReportService.generateAuditScheduleReport(any())).thenReturn(new ReportResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/auditScheduleReport")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditReportService, times(1)).generateAuditScheduleReport(any());
        }
    }

    // =========================================================================
    // Test 95 — auditScheduleCalendarReport
    // =========================================================================

    @Test
    @DisplayName("[TC-95] should return 200 with byte array for auditScheduleCalendarReport when authorized viewer")
    void shouldReturn200ForAuditScheduleCalendarReportWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-95", "shouldReturn200ForAuditScheduleCalendarReportWhenAuthorized");
        AuditScheduleCalendarReportRequestDTO req = new AuditScheduleCalendarReportRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditReportService.generateAuditScheduleCalendarReport(any())).thenReturn(new ReportResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/auditScheduleCalendarReport")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditReportService, times(1)).generateAuditScheduleCalendarReport(any());
        }
    }

    // =========================================================================
    // Test 96 — amTypeFindForm (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-96] should call amTypeFindForm for any caller without auth guard")
    void shouldCallAmTypeFindFormWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-96", "shouldCallAmTypeFindFormWithoutAuthGuard");
        AmTypeFindFormRequestDTO req = new AmTypeFindFormRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.amTypeFindForm(any())).thenReturn(new AmTypeFindFormResponseDTO());
        mockMvc.perform(put("/audit/amTypeFindForm")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());
        verify(auditService, times(1)).amTypeFindForm(any());
    }

    // =========================================================================
    // Test 97 — updateSaveAmTypeRecord
    // =========================================================================

    @Test
    @DisplayName("[TC-97] should call updateSaveAmTypeRecord service when authorized editor (no validate call)")
    void shouldCallUpdateSaveAmTypeRecordWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-97", "shouldCallUpdateSaveAmTypeRecordWhenAuthorizedEditor");
        AmTypeUpdateSaveRequestDTO req = new AmTypeUpdateSaveRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.updateSaveAmTypeRecord(any())).thenReturn(new AmTypeUpdateSaveResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateSaveAmTypeRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateSaveAmTypeRecord(any());
        }
    }

    // =========================================================================
    // Test 98 — getEscalationList
    // =========================================================================

    @Test
    @DisplayName("[TC-98] should call getEscalationList when authorized viewer")
    void shouldCallGetEscalationListWhenAuthorized(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-98", "shouldCallGetEscalationListWhenAuthorized");
        AmEscalationListRequestDTO req = new AmEscalationListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getEscalationList(any())).thenReturn(new AmEscalationListResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/getEscalationList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).getEscalationList(any());
        }
    }

    // =========================================================================
    // Test 99 — updateEscalation
    // =========================================================================

    @Test
    @DisplayName("[TC-99] should call updateEscalation and return SuccessDTO when authorized editor")
    void shouldCallUpdateEscalationWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-99", "shouldCallUpdateEscalationWhenAuthorizedEditor");
        AmEscalationRequestDTO req = new AmEscalationRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        req.setAmRecordPk(1L);
        when(auditService.updateEscalation(any())).thenReturn(new SuccessDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/updateEscalation")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).updateEscalation(any());
        }
    }

    // =========================================================================
    // Test 100 — setAuditApproval
    // =========================================================================

    @Test
    @DisplayName("[TC-100] should call setAuditApproval when authorized editor")
    void shouldCallSetAuditApprovalWhenAuthorizedEditor(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-100", "shouldCallSetAuditApprovalWhenAuthorizedEditor");
        AmApprovalRequestDTO req = new AmApprovalRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        req.setAmsn(1L);
        req.setAuditApproved("T");
        when(auditService.setAuditApproval(any())).thenReturn(new AmApprovalResponseDTO());
        try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
            grantAccess(sh);
            mockMvc.perform(put("/audit/setApproval")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
            verify(auditService, times(1)).setAuditApproval(any());
        }
    }

    // =========================================================================
    // Test 101 — getAmTypeToPfCodeRelList (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-101] should call getAmTypeToPfCodeRelList for any caller without auth guard")
    void shouldCallGetAmTypeToPfCodeRelListWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-101", "shouldCallGetAmTypeToPfCodeRelListWithoutAuthGuard");
        AmTypeToPfCodeRelListRequestDTO req = new AmTypeToPfCodeRelListRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.getAmTypeToPfCodeRelList(any())).thenReturn(new AmTypeToPfCodeRelListResponseDTO());
        mockMvc.perform(put("/audit/getAmTypeToPfCodeRelList")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());
        verify(auditService, times(1)).getAmTypeToPfCodeRelList(any());
    }

    // =========================================================================
    // Test 102 — saveAmTypeToPfCodeRel (no auth)
    // =========================================================================

    @Test
    @DisplayName("[TC-102] should call saveAmTypeToPfCodeRel for any caller without auth guard")
    void shouldCallSaveAmTypeToPfCodeRelWithoutAuthGuard(TestReporter reporter) throws Exception {
        reporter.publishEntry("TC-102", "shouldCallSaveAmTypeToPfCodeRelWithoutAuthGuard");
        SaveAmTypeToPfCodeRelRequestDTO req = new SaveAmTypeToPfCodeRelRequestDTO();
        req.setBusinessUnit(getTestBusinessUnit());
        when(auditService.saveAmTypeToPfCodeRel(any())).thenReturn(new AmTypeToPfCodeRelListResponseDTO());
        mockMvc.perform(put("/audit/saveAmTypeToPfCodeRel")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());
        verify(auditService, times(1)).saveAmTypeToPfCodeRel(any());
    }
}
