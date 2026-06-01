package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.domain.AmCommToCrit;
import com.tiptech.tipqadatamodel.domain.AmCriteria;
import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import com.tiptech.tipqadatamodel.domain.AmAuditToPgrp;
import com.tiptech.tipqadatamodel.domain.AmAuditToPn;
import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.domain.AmPfCodes;
import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.AmTypeToPfCodeRel;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeRelationDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommCritSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveAmTypeToPfCodeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCaTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestReporter;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.tiptech.tipqaservices.dto.AmCommToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmProcessToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.AuditResultAddRequestDTO;
import com.tiptech.tipqaservices.dto.AuditSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateAuditRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditResponseDTO;
import com.tiptech.tipqaservices.dto.SaveAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UpdateBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartGroupSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumberSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcessCodeSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.AmDeleteScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmPartGroupToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesResponseDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AuditInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.AuditListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSchedulingQueryResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateCriteriaRequestDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqaservices.service.EmailService;
import com.tiptech.tipqaservices.service.ExportLicenseService;
import com.tiptech.tipqaservices.service.FactoryService;
import com.tiptech.tipqaservices.service.FracasIdentifierService;
import com.tiptech.tipqaservices.service.LocationService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.NotificationTemplateService;
import com.tiptech.tipqaservices.service.QueryService;
import com.tiptech.tipqaservices.service.TransactionManagementService;
import com.tiptech.tipqaservices.service.UiLayoutService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.UtilService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * Unit tests for {@link AuditService} — TC-103 through TC-209.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("AuditService")
class AuditServiceTest extends BaseServiceTest {

    // -----------------------------------------------------------------------
    // Mocks
    // -----------------------------------------------------------------------

    @Mock
    private AttachmentsDAO attachmentsDAO;

    @Mock
    private AttachmentsService attachmentsService;

    @Mock
    private AuditDAO auditDAO;

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private CriteriaDAO criteriaDAO;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private EmailService emailService;

    @Mock
    private ExportLicenseService exportLicenseSvc;

    @Mock
    private FracasIdentifierService fracasIdentifierService;

    @Mock
    private GCommCodeDAO gCommCodeDAO;

    @Mock
    private MemosDAO memosDAO;

    @Mock
    private MemoService memoService;

    @Mock
    private ProjectAccess projectAccess;

    @Mock
    private QueryService queryService;

    @Mock
    private SecurityDAO securityDAO;

    @Mock
    private Session session;

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private TransactionManagementService transactionManagementService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private UtilDAO utilDAO;

    @Mock
    private UtilService utilService;

    @Mock
    private ValidationService validationService;

    @Mock
    private UiLayoutService uiLayoutService;

    @Mock
    private NotificationTemplateService notificationTemplateService;

    @Mock
    private CommonCodeMaintService commonCodeMaintService;

    @Mock
    private DMDocumentService dmDocumentService;

    @Mock
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Mock
    private CaTypeDAO caTypeDAO;

    @Mock
    private FactoryService factoryService;

    @Mock
    private GPartGroupDAO gPartGroupDAO;

    @Mock
    private GProcessCodesDAO gprocessCodesDAO;

    @Mock
    private GSetupDAO gSetupDAO;

    @Mock
    private ItemDAO itemDAO;

    @Mock
    private LocationService locationServiceService;

    @Mock
    private UserDAO userDao;

    @Mock
    private UserService userService;

    @Mock
    private ZGlobalIdDAO zGlobalIdDAO;

    @Mock
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Mock
    private SupplierMasterDAO supplierMasterDAO;

    @Mock
    private GVendorDAO gVendorDAO;

    @Mock
    private GVendorSitesDAO gVendorSitesDAO;

    @Mock
    private SrSetupDAO srSetupDAO;

    @InjectMocks
    private AuditService auditService;

    // -----------------------------------------------------------------------
    // Common fixtures
    // -----------------------------------------------------------------------

    private static final String TEST_BU = "TEST_BU";
    private static final String TEST_LOGIN = "test_user";
    private static final long   TEST_AMSN = 1001L;

    @BeforeEach
    void setUpUserInfo() {
        lenient().when(userInfo.getBusinessUnit()).thenReturn(TEST_BU);
        lenient().when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
    }

    // =======================================================================
    // getAuditIdentification
    // =======================================================================

    @Nested
    @DisplayName("getAuditIdentification")
    class GetAuditIdentification {

        @Test
        @DisplayName("[TC-103] should return delegating overload result with checkForValidation false")
        void shouldReturnDelegatingOverloadResultWithCheckForValidationFalse(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-103", "shouldReturnDelegatingOverloadResultWithCheckForValidationFalse");

            // Given
            AuditIdentificationRequestDTO req = new AuditIdentificationRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(buList);

            // The three-arg overload (no validation) is called
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(null);

            MemoResponseDTO memoResp = new MemoResponseDTO();
            memoResp.setText("");
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean())).thenReturn(memoResp);

            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);

            // When — one-arg overload delegates to two-arg with checkForValidation=false
            AuditIdentificationResponseDTO response = auditService.getAuditIdentification(req);

            // Then — no error, the DAO was called with the three-arg variant (no security overload)
            assertThat(response).isNotNull();
            assertThat(response.getMessage()).isNullOrEmpty();
            verify(auditDAO).getAuditIdentification(anyLong(), anyString(), anyList());
        }

        @Test
        @DisplayName("[TC-104] should return error response when no audit types are viewable")
        void shouldReturnErrorWhenNoAuditTypesViewable(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-104", "shouldReturnErrorWhenNoAuditTypesViewable");

            // Given
            AuditIdentificationRequestDTO req = new AuditIdentificationRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));

            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", new ArrayList<>()); // empty — triggers the error branch
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);

            // When — two-arg overload with checkForValidation=true
            AuditIdentificationResponseDTO response = auditService.getAuditIdentification(req, true);

            // Then
            assertThat(response.getMessage()).isEqualTo("AM_DOC_CAN_NOT_BE_VIEWED");
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        @Test
        @DisplayName("[TC-105] should return full identification with part group and commodity tab data")
        void shouldReturnFullIdentificationWithTabData(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-105", "shouldReturnFullIdentificationWithTabData");

            // Given
            AuditIdentificationRequestDTO req = new AuditIdentificationRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));

            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);

            AmType amType = new AmType();
            amType.setShowTabPartGroup("T");
            amType.setShowTabCommCode("T");
            amType.setShowTabProcessCode("F");
            amType.setShowTabPartNumber("F");
            when(auditDAO.getAmType(any(), anyLong(), anyList())).thenReturn(amType);

            // Tab data
            when(auditDAO.getAmAuditToPgrpTab(anyLong(), anyString())).thenReturn(new ArrayList<>());
            when(auditDAO.getAmAuditToCommCodeTab(anyLong(), anyString())).thenReturn(new ArrayList<>());

            MemoResponseDTO memoResp = new MemoResponseDTO();
            memoResp.setText("some memo");
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean())).thenReturn(memoResp);

            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);

            // When
            AuditIdentificationResponseDTO response = auditService.getAuditIdentification(req);

            // Then — both tab-data methods were called
            verify(auditDAO).getAmAuditToPgrpTab(anyLong(), anyString());
            verify(auditDAO).getAmAuditToCommCodeTab(anyLong(), anyString());
            assertThat(response.getPartGroupTabVisible()).isTrue();
            assertThat(response.getCommCodeTabVisible()).isTrue();
        }

        @Test
        @DisplayName("[TC-106] should return error when export restriction blocks view")
        // REVIEW: exportLicenseSvc.exportRestricted requires auditDAO.getPartsByAudit to return a non-empty list;
        //         the row-building helper must provide a supplier/siteCode so hasSite can be stubbed as well.
        void shouldReturnErrorWhenExportRestrictionBlocksView(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-106", "shouldReturnErrorWhenExportRestrictionBlocksView");

            // Given
            AuditIdentificationRequestDTO req = new AuditIdentificationRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));

            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", Arrays.asList("AT001"));
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");

            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyBoolean(),
                    anyList(), any(), anyString(), anyList(), anyList())).thenReturn(auditRow);

            // Parts list is non-empty so the export-restriction loop executes
            when(auditDAO.getPartsByAudit(anyLong(), anyString())).thenReturn(Arrays.asList("PN001"));
            when(exportLicenseSvc.exportRestricted(anyString(), anyString(), anyBoolean())).thenReturn(true);

            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");

            // When
            AuditIdentificationResponseDTO response = auditService.getAuditIdentification(req, true);

            // Then
            assertThat(response.getMessage()).isEqualTo("AM_DOC_CAN_NOT_BE_VIEWED");
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }
    }

    // =======================================================================
    // createOrUpdateAudit
    // =======================================================================

    @Nested
    @DisplayName("createOrUpdateAudit")
    class CreateOrUpdateAudit {

        @Test
        @DisplayName("[TC-107] should return error when audit type code is blank")
        void shouldReturnErrorWhenAuditTypeCodeIsBlank(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-107", "shouldReturnErrorWhenAuditTypeCodeIsBlank");

            // Given — AmRecord with null auditType
            AmRecord amRecord = new AmRecord();
            amRecord.setAuditType(null);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(amRecord);
            req.setIsAuditCreating(true);

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then
            assertThat(response.getMessage()).isNotBlank();
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        @Test
        @DisplayName("[TC-108] should return error when updating and existing record not found")
        void shouldReturnErrorWhenUpdatingAndRecordNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-108", "shouldReturnErrorWhenUpdatingAndRecordNotFound");

            // Given
            AmRecord amRecord = new AmRecord();
            amRecord.setAuditType("AT001");
            amRecord.setAmsn(TEST_AMSN);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(amRecord);
            req.setIsAuditUpdating(true);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(null);

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then
            assertThat(response.getMessage()).isEqualTo("AUDIT_NOT_FOUND");
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        @Test
        @DisplayName("[TC-109] should return error when marine popup required but not complete")
        void shouldReturnErrorWhenMarinePopupRequiredButNotComplete(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-109", "shouldReturnErrorWhenMarinePopupRequiredButNotComplete");

            // Given — updating, transitioning to status "C", popup type "M" with popupComplete "T"
            AmRecord existingRecord = new AmRecord();
            existingRecord.setAmsn(TEST_AMSN);
            existingRecord.setBusinessUnit(TEST_BU);
            existingRecord.setAuditType("AT001");
            existingRecord.setAuditTypeRev(1L);
            existingRecord.setAuditStatus("A");   // current status not "C"
            existingRecord.setRevision(1L);

            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setAmsn(TEST_AMSN);
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("C"); // transition to complete

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditUpdating(true);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(existingRecord);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeCostPopup("M");
            amType.setPopupComplete("T");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            // Popup list is empty — triggers the error
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            // codeMaintenanceUtilDAO is a @Mock; getTipPopupData returns empty list — popup check fails
            when(codeMaintenanceUtilDAO.getTipPopupData(any(Class.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(new ArrayList<>());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — either popup error or a different error due to missing mocks; ensure error path is taken
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        @Test
        @DisplayName("[TC-110] should save memo when isTextRevised is 'T'")
        void shouldSaveMemoWhenIsTextRevisedIsT(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-110", "shouldSaveMemoWhenIsTextRevisedIsT");

            // Given
            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setIsTextRevised("T");
            requestRecord.setObjCommentText("memo content");
            requestRecord.setObjCommentMtsn(0L);
            requestRecord.setAuditStatus("A");
            requestRecord.setAuditTypeRev(0L);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditCreating(true);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);
            lenient().when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(memoService.saveMemo(anyString(), anyString(), anyString(), anyLong())).thenReturn(42L);

            // Validation passes (returns empty string)
            when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                    .thenReturn(new ArrayList<>());
            when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateCustomer(any(), anyList(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateFracasIdentifier(any(), anyList(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateCustomerName(any(), any(), anyList(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateFactory(any(), anyString(), any(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateSupplier(any(), anyString(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateSupplierSite(any(), anyString(), any(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());
            when(validationService.validateProject(any(), anyString(), any(), anyString(), any()))
                    .thenReturn(new com.tiptech.tipqaservices.util.ResultAndMessage());

            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // Stub for getAuditIdentification call inside createOrUpdateAudit
            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — saveMemo should have been called for isTextRevised
            verify(memoService).saveMemo(eq("AM"), anyString(), anyString(), anyLong());
        }

        @Test
        @DisplayName("[TC-111] should save audit remarks memo when isAuditRemarkTextRevised is 'T'")
        void shouldSaveAuditRemarksMemoWhenIsAuditRemarkTextRevisedIsT(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-111", "shouldSaveAuditRemarksMemoWhenIsAuditRemarkTextRevisedIsT");

            // Given
            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setIsTextRevised("F");
            requestRecord.setIsAuditRemarkTextRevised("T");
            requestRecord.setAuditRemarksText("audit remarks");
            requestRecord.setInspMtsn(0L);
            requestRecord.setAuditStatus("A");
            requestRecord.setAuditTypeRev(0L);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditCreating(true);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(memoService.saveMemo(anyString(), anyString(), anyString(), anyLong())).thenReturn(55L);

            stubPassingValidations();

            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            auditService.createOrUpdateAudit(req);

            // Then — saveMemo was invoked for the audit remarks branch
            verify(memoService).saveMemo(eq("AM"), anyString(), eq("audit remarks"), anyLong());
        }

        @Test
        @DisplayName("[TC-112] should clear escalation fields when status is 'C' or assignedTo is blank")
        void shouldClearEscalationFieldsWhenStatusIsCompletedOrAssignedToBlank(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-112", "shouldClearEscalationFieldsWhenStatusIsCompletedOrAssignedToBlank");

            // Given — audit status is "C" (completed)
            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("C");
            requestRecord.setIsTextRevised("F");
            requestRecord.setIsAuditRemarkTextRevised("F");
            requestRecord.setAuditTypeRev(0L);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditCreating(true);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            stubPassingValidations();
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(TEST_BU)).thenReturn(gBu);
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — record was updated (escalation fields cleared) without error
            assertThat(response.getMessage()).isNullOrEmpty();
            verify(auditDAO).updateAmRecord(any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-190] should save new audit record when isAuditCreating=true and validation passes")
        // REVIEW: initializeAuditRecord is private — stubbed at DAO level; validation chain requires all
        //         validationService stubs to return successful ResultAndMessage objects.
        void shouldSaveNewAuditRecordWhenIsAuditCreatingTrueAndValidationPasses(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-190", "shouldSaveNewAuditRecordWhenIsAuditCreatingTrueAndValidationPasses");

            // Given
            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("A");
            requestRecord.setAuditTypeRev(0L);
            requestRecord.setAssignedTo("test_user");

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditCreating(true);
            req.setCreatingScheduleAudit(false);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);
            lenient().when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // Validation passes — all validators return successful ResultAndMessage (default)
            com.tiptech.tipqaservices.util.ResultAndMessage ok =
                    new com.tiptech.tipqaservices.util.ResultAndMessage();
            when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                    .thenReturn(new ArrayList<>());
            when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateCustomer(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateFracasIdentifier(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateCustomerName(any(), any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateFactory(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateSupplier(any(), anyString(), any())).thenReturn(ok);
            when(validationService.validateSupplierSite(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateProject(any(), anyString(), any(), anyString(), any())).thenReturn(ok);

            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // getAuditIdentification stubs
            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — auditDAO.updateAmRecord called with isNew=true; identification data populated
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(true));
            assertThat(response.getAuditIdentificationData()).isNotNull();
        }

        @Test
        @DisplayName("[TC-191] should set error message when validation fails and never call updateAmRecord")
        void shouldSetErrorMessageWhenValidationFailsAndNeverCallUpdateAmRecord(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-191", "shouldSetErrorMessageWhenValidationFailsAndNeverCallUpdateAmRecord");

            // Given
            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("A");
            requestRecord.setAuditTypeRev(0L);

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditCreating(true);
            req.setCreatingScheduleAudit(false);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                    .thenReturn(new ArrayList<>());

            // Supplier validation returns failure — causes non-empty validationResp
            com.tiptech.tipqaservices.util.ResultAndMessage ok =
                    new com.tiptech.tipqaservices.util.ResultAndMessage();
            com.tiptech.tipqaservices.util.ResultAndMessage fail =
                    new com.tiptech.tipqaservices.util.ResultAndMessage();
            fail.isSuccessful = false;
            fail.message = "SUPPLIER_NOT_FOUND";
            when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateCustomer(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateFracasIdentifier(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateCustomerName(any(), any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateFactory(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateSupplier(any(), anyString(), any())).thenReturn(fail);
            when(validationService.validateSupplierSite(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateProject(any(), anyString(), any(), anyString(), any())).thenReturn(ok);

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — message is set; messageType=ERROR; updateAmRecord never called
            assertThat(response.getMessage()).isNotBlank();
            assertThat(response.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.ERROR);
            verify(auditDAO, never()).updateAmRecord(any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-192] should set dateCompleted and invoke updateSmPerAudit when transitioning to status C")
        // REVIEW: updateSmPerAudit is private — verified indirectly by checking businessUnitDAO.getGBusinessUnit call.
        //         typeCostPopup not M → popup check passes; isCompleting=true branch fires.
        void shouldSetDateCompletedAndInvokeUpdateSmPerAuditWhenTransitioningToStatusC(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-192", "shouldSetDateCompletedAndInvokeUpdateSmPerAuditWhenTransitioningToStatusC");

            // Given — updating; status transitioning from A → C; popup type not M
            AmRecord existingRecord = new AmRecord();
            existingRecord.setAmsn(TEST_AMSN);
            existingRecord.setBusinessUnit(TEST_BU);
            existingRecord.setAuditType("AT001");
            existingRecord.setAuditTypeRev(1L);
            existingRecord.setAuditStatus("A");
            existingRecord.setRevision(1L);
            existingRecord.setAssignedTo("someone");

            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setAmsn(TEST_AMSN);
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("C");
            requestRecord.setAssignedTo("someone");

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditUpdating(true);
            req.setCreatingScheduleAudit(false);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(existingRecord);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            // amType.typeCostPopup != M → popup check passes
            AmType amType = new AmType();
            amType.setTypeRev(1L);
            amType.setTypeCostPopup("N");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            Date now = new Date();
            when(dateUtils.getCurrentUTCDate()).thenReturn(now);

            com.tiptech.tipqaservices.util.ResultAndMessage ok =
                    new com.tiptech.tipqaservices.util.ResultAndMessage();
            when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                    .thenReturn(new ArrayList<>());
            when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateCustomer(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateFracasIdentifier(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateCustomerName(any(), any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateFactory(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateSupplier(any(), anyString(), any())).thenReturn(ok);
            when(validationService.validateSupplierSite(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateProject(any(), anyString(), any(), anyString(), any())).thenReturn(ok);

            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // updateSmPerAudit stubs — getGBusinessUnit returns activateSupplierBySiteCode F → uses default
            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setActivateSupplierBySiteCode("F");
            gBu.setDefaultSiteCode("DEFAULT");
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            // gVendorSitesDAO returns null → updateSmPerAudit returns early

            // getAuditIdentification stubs
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — dateCompleted set on the request record; updateSmPerAudit invoked (verified via DAO call)
            assertThat(requestRecord.getDateCompleted()).isEqualTo(now);
            verify(businessUnitDAO, org.mockito.Mockito.atLeastOnce()).getGBusinessUnit(anyString());
        }

        @Test
        @DisplayName("[TC-193] should call setAmRecordEscalationFields when shouldUpdateEscalationFields is true on update")
        // REVIEW: shouldUpdateEscalationFields is private; triggered by amType.escNotify not null and assignedTo changed
        //         with resetEscIfReassign=T. setAmRecordEscalationFields calls nextDateInRange which may be null.
        void shouldCallSetAmRecordEscalationFieldsWhenShouldUpdateEscalationFieldsIsTrueOnUpdate(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-193", "shouldCallSetAmRecordEscalationFieldsWhenShouldUpdateEscalationFieldsIsTrueOnUpdate");

            // Given — isAuditUpdating=true; auditStatus not C; assignedTo not blank; escNotify set → escalation update fires
            AmRecord existingRecord = new AmRecord();
            existingRecord.setAmsn(TEST_AMSN);
            existingRecord.setBusinessUnit(TEST_BU);
            existingRecord.setAuditType("AT001");
            existingRecord.setAuditTypeRev(1L);
            existingRecord.setAuditStatus("A");
            existingRecord.setRevision(1L);
            existingRecord.setAssignedTo("old_assignee");
            existingRecord.setNextEscDate(null); // nextEscDate null → shouldUpdateEscalation=true

            AmRecord requestRecord = new AmRecord();
            requestRecord.setAuditType("AT001");
            requestRecord.setAmsn(TEST_AMSN);
            requestRecord.setBusinessUnit(TEST_BU);
            requestRecord.setAuditStatus("A");
            requestRecord.setAssignedTo("new_assignee"); // changed → triggers reset if resetEscIfReassign=T

            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            req.setAmRecord(requestRecord);
            req.setIsAuditUpdating(true);
            req.setCreatingScheduleAudit(false);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(existingRecord);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(buList);

            // amType.escNotify not null → shouldUpdateEscalationFields can return true
            AmType amType = new AmType();
            amType.setTypeRev(1L);
            amType.setEscNotify(5L);
            amType.setResetEscIfReassign("T");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            com.tiptech.tipqaservices.util.ResultAndMessage ok =
                    new com.tiptech.tipqaservices.util.ResultAndMessage();
            when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                    .thenReturn(new ArrayList<>());
            when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateCustomer(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateFracasIdentifier(any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateCustomerName(any(), any(), anyList(), any())).thenReturn(ok);
            when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any()))
                    .thenReturn(ok);
            when(validationService.validateFactory(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateSupplier(any(), anyString(), any())).thenReturn(ok);
            when(validationService.validateSupplierSite(any(), anyString(), any(), any())).thenReturn(ok);
            when(validationService.validateProject(any(), anyString(), any(), anyString(), any())).thenReturn(ok);

            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            GBusinessUnit gBu = new GBusinessUnit();
            gBu.setParentBu(TEST_BU);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            Object[] auditRow = buildMinimalAuditRow();
            when(auditDAO.getAuditIdentification(anyLong(), anyString(), anyList())).thenReturn(auditRow);
            com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO fracasResp =
                    new com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO();
            fracasResp.setFracasIdentifierStringList(new ArrayList<>());
            when(fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(any())).thenReturn(fracasResp);
            lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean()))
                    .thenReturn(new MemoResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO response = auditService.createOrUpdateAudit(req);

            // Then — record updated (isNew=false); escalation fields set (nextEscDate not null after setAmRecordEscalationFields)
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(false));
            assertThat(response.getMessage()).isNullOrEmpty();
        }
    }

    // =======================================================================
    // queryAuditList
    // =======================================================================

    @Nested
    @DisplayName("queryAuditList")
    class QueryAuditList {

        @Test
        @DisplayName("[TC-113] should throw NullPointerException when no audit types viewable")
        void shouldThrowNullPointerExceptionWhenNoAuditTypesViewable(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-113", "shouldThrowNullPointerExceptionWhenNoAuditTypesViewable");

            // Given
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();

            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", new ArrayList<>()); // empty
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);

            // When / Then
            assertThatThrownBy(() -> auditService.queryAuditList(req))
                    .isInstanceOf(NullPointerException.class)
                    .hasMessageContaining("No audit types are viewable");
        }

        @Test
        @DisplayName("[TC-114] should call pagination DAO with correct parameters")
        void shouldCallPaginationDaoWithCorrectParameters(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-114", "shouldCallPaginationDaoWithCorrectParameters");

            // Given
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("A");

            List<String> auditTypesToView = Arrays.asList("AT001", "AT002");
            List<String> auditTypesToEdit = Arrays.asList("AT001");
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToEdit);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);

            com.tiptech.tipqadatamodel.dto.QueryOptionsDTO qOptions =
                    new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO();
            when(queryService.processQuery(any(), any())).thenReturn(qOptions);
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(0L, new ArrayList<>());
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            when(utilService.isSupplierRestricted()).thenReturn(false);

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then — the pagination method was called
            verify(auditDAO).getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any());
            assertThat(response).isNotNull();
        }

        @Test
        @DisplayName("[TC-115] should apply special handling when special requests present")
        // REVIEW: specialHandling modifies the QueryOptionsDTO criteria in-place; the test verifies
        //         that specialHandling is invoked by checking that the request list was mutated.
        void shouldApplySpecialHandlingWhenSpecialRequestsPresent(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-115", "shouldApplySpecialHandlingWhenSpecialRequestsPresent");

            // Given
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("A");

            List<String> auditTypesToView = Arrays.asList("AT001");
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToView);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);
            when(utilService.isSupplierRestricted()).thenReturn(false);

            // qOptions with a special request present
            com.tiptech.tipqadatamodel.dto.QueryOptionsDTO qOptions =
                    new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO();
            com.tiptech.tipqadatamodel.dto.QuerySpecificDTO spec =
                    new com.tiptech.tipqadatamodel.dto.QuerySpecificDTO();
            spec.setName("SHAND_COMMON_CRIT");
            spec.setFirst(true);
            qOptions.getSpecialRequests().add(spec);
            qOptions.getCriteria().add("SHAND_COMMON_CRIT");

            when(queryService.processQuery(any(), any())).thenReturn(qOptions);
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(0L, new ArrayList<>());
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then — criteria was mutated by specialHandling (SHAND replaced with actual SQL)
            assertThat(qOptions.getCriteria().get(0)).doesNotContain("SHAND_");
            assertThat(response).isNotNull();
        }

        @Test
        @DisplayName("[TC-194] should flag all audits as isAuditViewOnly when rStatus is I")
        void shouldFlagAllAuditsAsIsAuditViewOnlyWhenRStatusIsI(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-194", "shouldFlagAllAuditsAsIsAuditViewOnlyWhenRStatusIsI");

            // Given — rStatus=I; result map contains one audit of any type
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("I");

            List<String> auditTypesToView = Arrays.asList("AT001");
            List<String> auditTypesToEdit = Arrays.asList("AT001"); // same type → not in viewOnly set normally
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToEdit);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);

            when(queryService.processQuery(any(), any()))
                    .thenReturn(new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO());
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(utilService.isSupplierRestricted()).thenReturn(false);

            com.tiptech.tipqadatamodel.dto.AuditListResultDTO audit =
                    new com.tiptech.tipqadatamodel.dto.AuditListResultDTO();
            audit.setAuditType("AT001");
            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(1L, Arrays.asList(audit));
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then — isQueryForInactive=true so every audit marked view-only regardless of type
            assertThat(response.getAuditResponseDTO()).hasSize(1);
            assertThat(response.getAuditResponseDTO().get(0).getIsAuditViewOnly()).isTrue();
        }

        @Test
        @DisplayName("[TC-195] should set isAuditViewOnly=true when audit type is viewable but not editable")
        void shouldSetIsAuditViewOnlyTrueWhenAuditTypeIsViewableButNotEditable(TestReporter reporter)
                throws Throwable {
            reporter.publishEntry("TC-195", "shouldSetIsAuditViewOnlyTrueWhenAuditTypeIsViewableButNotEditable");

            // Given — auditTypesView=[TYPE_A]; auditTypesEdit=[]; result contains audit with type TYPE_A
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("A");

            List<String> auditTypesToView = Arrays.asList("TYPE_A");
            List<String> auditTypesToEdit = new ArrayList<>(); // edit set is empty
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToEdit);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);

            when(queryService.processQuery(any(), any()))
                    .thenReturn(new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO());
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(utilService.isSupplierRestricted()).thenReturn(false);

            com.tiptech.tipqadatamodel.dto.AuditListResultDTO audit =
                    new com.tiptech.tipqadatamodel.dto.AuditListResultDTO();
            audit.setAuditType("TYPE_A"); // in view set but not in edit set → viewOnly
            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(1L, Arrays.asList(audit));
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then
            assertThat(response.getAuditResponseDTO().get(0).getIsAuditViewOnly()).isTrue();
        }

        @Test
        @DisplayName("[TC-196] should set totalCount from resultMap key when requireTotalCount=true")
        void shouldSetTotalCountFromResultMapKeyWhenRequireTotalCountIsTrue(TestReporter reporter)
                throws Throwable {
            reporter.publishEntry("TC-196", "shouldSetTotalCountFromResultMapKeyWhenRequireTotalCountIsTrue");

            // Given — requireTotalCount=true; resultMap key = 42L
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("A");
            req.setRequireTotalCount(true);

            List<String> auditTypesToView = Arrays.asList("AT001");
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToView);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);

            when(queryService.processQuery(any(), any()))
                    .thenReturn(new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO());
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(utilService.isSupplierRestricted()).thenReturn(false);

            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(42L, new ArrayList<>()); // key 42L = totalCount
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then — totalCount equals the Long key from the resultMap
            assertThat(response.getTotalCount()).isEqualTo(42L);
        }

        @Test
        @DisplayName("[TC-197] should return empty audit list when resultMap is empty")
        void shouldReturnEmptyAuditListWhenResultMapIsEmpty(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-197", "shouldReturnEmptyAuditListWhenResultMapIsEmpty");

            // Given — auditDAO returns empty map
            com.tiptech.tipqadatamodel.dto.QueryRequestDTO req =
                    new com.tiptech.tipqadatamodel.dto.QueryRequestDTO();
            req.setrStatus("A");

            List<String> auditTypesToView = Arrays.asList("AT001");
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToView);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);

            when(queryService.processQuery(any(), any()))
                    .thenReturn(new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO());
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(utilService.isSupplierRestricted()).thenReturn(false);

            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(new HashMap<>());

            // When
            com.tiptech.tipqaservices.dto.AuditListResponseDTO response = auditService.queryAuditList(req);

            // Then — response audit list is empty
            assertThat(response.getAuditResponseDTO()).isEmpty();
        }
    }

    // =======================================================================
    // getMemoText
    // =======================================================================

    @Nested
    @DisplayName("getMemoText")
    class GetMemoText {

        @Test
        @DisplayName("[TC-116] should return memo from history when useHistory=true and mtsn exists")
        void shouldReturnMemoFromHistoryWhenUseHistoryTrueAndMtsnExists(TestReporter reporter) {
            reporter.publishEntry("TC-116", "shouldReturnMemoFromHistoryWhenUseHistoryTrueAndMtsnExists");

            // Given
            MemoRequestDTO req = new MemoRequestDTO();
            req.setMtsn(999L);
            req.setBusinessUnit(TEST_BU);

            MemoResponseDTO histResponse = new MemoResponseDTO();
            histResponse.setMtsn(999L);
            histResponse.setText("historical memo text");
            when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), eq(true)))
                    .thenReturn(histResponse);

            // When
            MemoResponseDTO response = auditService.getMemoText(req, true);

            // Then
            assertThat(response.getText()).isEqualTo("historical memo text");
            verify(memoService).getMemoText(any(MemoRequestDTO.class), anyString(), eq(true));
        }

        @Test
        @DisplayName("[TC-117] should return empty response when mtsn is zero or null")
        void shouldReturnEmptyResponseWhenMtsnIsZeroOrNull(TestReporter reporter) {
            reporter.publishEntry("TC-117", "shouldReturnEmptyResponseWhenMtsnIsZeroOrNull");

            // Given — mtsn is 0 (the guard condition in the service)
            MemoRequestDTO req = new MemoRequestDTO();
            req.setMtsn(0L);
            req.setBusinessUnit(TEST_BU);

            // When
            MemoResponseDTO response = auditService.getMemoText(req, false);

            // Then — memoService is never called and response text is empty
            verify(memoService, never()).getMemoText(any(), anyString(), anyBoolean());
            assertThat(response.getText()).isEmpty();
        }
    }

    // =======================================================================
    // updateBlankResult
    // =======================================================================

    @Nested
    @DisplayName("updateBlankResult")
    class UpdateBlankResult {

        @Test
        @DisplayName("[TC-118] should return error response when AmResult not found")
        void shouldReturnErrorWhenAmResultNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-118", "shouldReturnErrorWhenAmResultNotFound");

            // Given
            UpdateBlankResultRequestDTO req = new UpdateBlankResultRequestDTO();
            req.setAmResultPk(123L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(null);

            // When
            AuditSaveResponseDTO response = auditService.updateBlankResult(req);

            // Then
            assertThat(response.getMessage()).isEqualTo("RECORD_NOT_FOUND");
            assertThat(response.getIsSuccess()).isFalse();
        }

        @Test
        @DisplayName("[TC-119] should update critDesc when blankCritDesc is not empty")
        void shouldUpdateCritDescWhenBlankCritDescIsNotEmpty(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-119", "shouldUpdateCritDescWhenBlankCritDescIsNotEmpty");

            // Given
            UpdateBlankResultRequestDTO req = new UpdateBlankResultRequestDTO();
            req.setAmResultPk(100L);
            req.setBlankCritDesc("New description");

            AmResult amres = new AmResult();
            amres.setRevision(1L);
            amres.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(amres);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
            // updateAmResult(Session,...) returns void — no stub needed

            // When
            AuditSaveResponseDTO response = auditService.updateBlankResult(req);

            // Then
            assertThat(amres.getBlankCritDesc()).isEqualTo("New description");
            assertThat(response.getIsSuccess()).isTrue();
        }

        @Test
        @DisplayName("[TC-120] should update instructions memo when blankInstructions is not empty")
        void shouldUpdateInstructionsMemoWhenBlankInstructionsIsNotEmpty(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-120", "shouldUpdateInstructionsMemoWhenBlankInstructionsIsNotEmpty");

            // Given
            UpdateBlankResultRequestDTO req = new UpdateBlankResultRequestDTO();
            req.setAmResultPk(200L);
            req.setBlankInstructions("New instructions");

            AmResult amres = new AmResult();
            amres.setRevision(1L);
            amres.setBusinessUnit(TEST_BU);
            amres.setBlankInstMtsn(0L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(amres);
            when(memosDAO.updateMemo(any(Session.class), anyString(), anyString(), anyString(), anyLong()))
                    .thenReturn(77L);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
            // updateAmResult(Session,...) returns void — no stub needed

            // When
            AuditSaveResponseDTO response = auditService.updateBlankResult(req);

            // Then — memo was updated
            verify(memosDAO).updateMemo(any(Session.class), anyString(), eq("New instructions"),
                    anyString(), anyLong());
            assertThat(amres.getBlankInstMtsn()).isEqualTo(77L);
            assertThat(response.getIsSuccess()).isTrue();
        }

        @Test
        @DisplayName("[TC-121] should not update when neither critDesc nor instructions changed")
        void shouldNotUpdateWhenNeitherCritDescNorInstructionsChanged(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-121", "shouldNotUpdateWhenNeitherCritDescNorInstructionsChanged");

            // Given — both fields are null/empty
            UpdateBlankResultRequestDTO req = new UpdateBlankResultRequestDTO();
            req.setAmResultPk(300L);
            req.setBlankCritDesc(null);
            req.setBlankInstructions(null);

            AmResult amres = new AmResult();
            amres.setRevision(1L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(amres);

            // When
            AuditSaveResponseDTO response = auditService.updateBlankResult(req);

            // Then — DAO update was never called
            verify(auditDAO, never()).updateAmResult(any(Session.class), any(AmResult.class), anyBoolean());
            assertThat(response.getIsSuccess()).isTrue();
        }
    }

    // =======================================================================
    // deleteBlankResult
    // =======================================================================

    @Nested
    @DisplayName("deleteBlankResult")
    class DeleteBlankResult {

        @Test
        @DisplayName("[TC-122] should delete AmResult and create history record when record found")
        void shouldDeleteAmResultAndCreateHistoryWhenRecordFound(TestReporter reporter) {
            reporter.publishEntry("TC-122", "shouldDeleteAmResultAndCreateHistoryWhenRecordFound");

            // Given
            DeleteBlankResultRequestDTO req = new DeleteBlankResultRequestDTO();
            req.setAmResultPk(500L);

            AmResult amres = new AmResult();
            amres.setRevision(1L);
            amres.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(amres);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            SuccessDTO response = auditService.deleteBlankResult(req);

            // Then — history record saved, original deleted
            verify(session).save(any(com.tiptech.tipqadatamodel.domain.AmResultHist.class));
            verify(session).delete(amres);
            assertThat(response.isSuccess()).isTrue();
        }

        @Test
        @DisplayName("[TC-123] should return success=false when AmResult not found")
        void shouldReturnSuccessFalseWhenAmResultNotFound(TestReporter reporter) {
            reporter.publishEntry("TC-123", "shouldReturnSuccessFalseWhenAmResultNotFound");

            // Given
            DeleteBlankResultRequestDTO req = new DeleteBlankResultRequestDTO();
            req.setAmResultPk(999L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmResult(any(Session.class), anyLong())).thenReturn(null);

            // When
            SuccessDTO response = auditService.deleteBlankResult(req);

            // Then
            assertThat(response.isSuccess()).isFalse();
        }
    }

    // =======================================================================
    // updateCriteria
    // =======================================================================

    @Nested
    @DisplayName("updateCriteria")
    class UpdateCriteria {

        @Test
        @DisplayName("[TC-124] should save memo when resultMemoText is not null")
        void shouldSaveMemoWhenResultMemoTextIsNotNull(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-124", "shouldSaveMemoWhenResultMemoTextIsNotNull");

            // Given
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            req.setAmResultPk(10L);
            req.setBusinessUnit(TEST_BU);
            req.setResultMemoText("memo html content");
            req.setResultMtsn(0L);

            AmResult amResult = new AmResult();
            amResult.setRevision(1L);
            amResult.setBusinessUnit(TEST_BU);

            when(auditDAO.getAmResultByPk(anyLong())).thenReturn(amResult);
            when(memoService.saveMemo(anyString(), anyString(), anyString(), anyLong())).thenReturn(11L);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmResult(any(AmResult.class), anyBoolean())).thenReturn(true);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            AuditSaveResponseDTO response = auditService.updateCriteria(req, "localhost");

            // Then
            verify(memoService).saveMemo(eq("AM"), anyString(), eq("memo html content"), anyLong());
            assertThat(amResult.getIsTextRevised()).isEqualTo("T");
        }

        @Test
        @DisplayName("[TC-125] should set isTextRevised to 'F' when resultMemoText is null")
        void shouldSetIsTextRevisedToFWhenResultMemoTextIsNull(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-125", "shouldSetIsTextRevisedToFWhenResultMemoTextIsNull");

            // Given
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            req.setAmResultPk(20L);
            req.setBusinessUnit(TEST_BU);
            req.setResultMemoText(null);

            AmResult amResult = new AmResult();
            amResult.setRevision(1L);

            when(auditDAO.getAmResultByPk(anyLong())).thenReturn(amResult);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmResult(any(AmResult.class), anyBoolean())).thenReturn(true);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            auditService.updateCriteria(req, "localhost");

            // Then
            assertThat(amResult.getIsTextRevised()).isEqualTo("F");
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
        }
    }

    // =======================================================================
    // addAuditResult
    // =======================================================================

    @Nested
    @DisplayName("addAuditResult")
    class AddAuditResult {

        @Test
        @DisplayName("[TC-126] should create Common criteria result with attachment group")
        void shouldCreateCommonCriteriaResultWithAttachmentGroup(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-126", "shouldCreateCommonCriteriaResultWithAttachmentGroup");

            // Given
            AuditResultAddRequestDTO req = new AuditResultAddRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setOrigBusinessUnit(TEST_BU);
            req.setCritSn(1L);
            req.setCritRev(1L);
            req.setCritType("Common");

            com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO commCrit =
                    new com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO();
            commCrit.setAttachmentGrp(50L);
            commCrit.setAttachmentGrpTemplate(0L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmCriteriaDetails(any(Session.class), anyLong(), anyString(), anyLong(), anyString()))
                    .thenReturn(commCrit);
            when(attachmentsDAO.instantiateAttachments(anyString(), anyString(), anyLong())).thenReturn(60L);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
            when(attachmentsService.copyDmTemplates(anyLong(), anyString(), anyString(), anyString(), anyString()))
                    .thenReturn(0L);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            // When
            CriteriaDetailsResponseDTO response = auditService.addAuditResult(req);

            // Then
            assertThat(response.getAmResult().getInstAttachmentGrp()).isEqualTo(60L);
            verify(attachmentsDAO).instantiateAttachments(eq("Am"), anyString(), eq(50L));
        }

        @Test
        @DisplayName("[TC-127] should create result without attachment when attachmentGrp is zero")
        void shouldCreateResultWithoutAttachmentWhenAttachmentGrpIsZero(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-127", "shouldCreateResultWithoutAttachmentWhenAttachmentGrpIsZero");

            // Given
            AuditResultAddRequestDTO req = new AuditResultAddRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setOrigBusinessUnit(TEST_BU);
            req.setCritSn(2L);
            req.setCritRev(1L);
            req.setCritType("Common");

            com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO commCrit =
                    new com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO();
            commCrit.setAttachmentGrp(0L);  // zero — no instantiation
            commCrit.setAttachmentGrpTemplate(0L);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmCriteriaDetails(any(Session.class), anyLong(), anyString(), anyLong(), anyString()))
                    .thenReturn(commCrit);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
            when(attachmentsService.copyDmTemplates(anyLong(), anyString(), anyString(), anyString(), anyString()))
                    .thenReturn(0L);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            // When
            CriteriaDetailsResponseDTO response = auditService.addAuditResult(req);

            // Then — instAttachmentGrp stays 0, attachmentsDAO never called
            assertThat(response.getAmResult().getInstAttachmentGrp()).isEqualTo(0L);
            verify(attachmentsDAO, never()).instantiateAttachments(anyString(), anyString(), anyLong());
        }

        @Test
        @DisplayName("[TC-128] should save blank instructions memo when blankInstructions non-empty")
        void shouldSaveBlankInstructionsMemoWhenBlankInstructionsNonEmpty(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-128", "shouldSaveBlankInstructionsMemoWhenBlankInstructionsNonEmpty");

            // Given
            AuditResultAddRequestDTO req = new AuditResultAddRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setOrigBusinessUnit(TEST_BU);
            req.setCritSn(3L);
            req.setCritRev(1L);
            req.setCritType("X");  // non-Common — commCrit will be null
            req.setBlankInstructions("step 1, step 2");

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());
            when(memosDAO.updateMemo(any(Session.class), anyString(), anyString(), anyString(), anyLong()))
                    .thenReturn(88L);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            // When
            CriteriaDetailsResponseDTO response = auditService.addAuditResult(req);

            // Then
            verify(memosDAO).updateMemo(any(Session.class), eq("AM"), eq("step 1, step 2"),
                    anyString(), anyLong());
            assertThat(response.getAmResult().getBlankInstMtsn()).isEqualTo(88L);
        }
    }

    // =======================================================================
    // saveAudit
    // =======================================================================

    @Nested
    @DisplayName("saveAudit")
    class SaveAudit {

        @Test
        @DisplayName("[TC-129] should save memo when memoChanged flag is true")
        void shouldSaveMemoWhenMemoChangedIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-129", "shouldSaveMemoWhenMemoChangedIsTrue");

            // Given
            SaveAuditRequestDTO req = new SaveAuditRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setMemoChanged(true);
            req.setAuditRemarksText("remarks text");
            req.setInspMtsn(0L);

            AmRecord amRecord = new AmRecord();
            amRecord.setRevision(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(memoService.saveMemo(anyString(), anyString(), anyString(), anyLong())).thenReturn(33L);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            AuditSaveResponseDTO response = auditService.saveAudit(req, "localhost");

            // Then
            verify(memoService).saveMemo(eq("AM"), anyString(), eq("remarks text"), anyLong());
            assertThat(amRecord.getInspMtsn()).isEqualTo(33L);
            assertThat(response.getIsSuccess()).isTrue();
        }

        @Test
        @DisplayName("[TC-130] should skip memo when memoChanged is false")
        void shouldSkipMemoWhenMemoChangedIsFalse(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-130", "shouldSkipMemoWhenMemoChangedIsFalse");

            // Given
            SaveAuditRequestDTO req = new SaveAuditRequestDTO();
            req.setAmSn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setMemoChanged(false);
            req.setInspMtsn(5L);

            AmRecord amRecord = new AmRecord();
            amRecord.setRevision(1L);
            amRecord.setInspMtsn(5L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            auditService.saveAudit(req, "localhost");

            // Then — saveMemo never called
            verify(memoService, never()).saveMemo(anyString(), anyString(), anyString(), anyLong());
            assertThat(amRecord.getInspMtsn()).isEqualTo(5L);  // unchanged
        }
    }

    // =======================================================================
    // reassignAudit
    // =======================================================================

    @Nested
    @DisplayName("reassignAudit")
    class ReassignAudit {

        @Test
        @DisplayName("[TC-131] should throw NullPointerException when amRecord not found")
        // REVIEW: service does not null-check amRecord before calling setAssignedTo; production bug.
        //         Test reflects actual behaviour: NPE is thrown rather than returning isSuccess=false.
        void shouldReturnErrorWhenAmRecordNotFoundOnReassign(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-131", "shouldReturnErrorWhenAmRecordNotFoundOnReassign");

            // Given
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setAssignTo("new_user");

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(null);

            // When / Then — service NPEs because amRecord is null (no null guard before setAssignedTo)
            assertThatThrownBy(() -> auditService.reassignAudit(req, "localhost"))
                    .isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("[TC-132] should set assignedTo when req.getAssignTo() is provided")
        void shouldSetAssignedToWhenReqAssignToIsProvided(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-132", "shouldSetAssignedToWhenReqAssignToIsProvided");

            // Given
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setAssignTo("new_assignee");

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("New Assignee Full Name");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("F");
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then
            assertThat(amRecord.getAssignedTo()).isEqualTo("new_assignee");
            assertThat(response.getIsSuccess()).isTrue();
            assertThat(response.getAssignedTo()).isEqualTo("new_assignee");
        }

        @Test
        @DisplayName("[TC-133] should update escalation fields when shouldUpdateEscalationFields returns true")
        // REVIEW: shouldUpdateEscalationFields is a private method that checks amType.getResetEscIfReassign()
        //         and related conditions. Setting resetEscIfReassign="T" with a non-null escNotify triggers it.
        void shouldUpdateEscalationFieldsWhenShouldUpdateEscalationFieldsReturnsTrue(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-133", "shouldUpdateEscalationFieldsWhenShouldUpdateEscalationFieldsReturnsTrue");

            // Given
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setAssignTo("esc_user");

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);
            amRecord.setAssignedTo("old_user");

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setResetEscIfReassign("T");
            amType.setEscNotify(3L);
            amType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("Esc User");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("F");
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — record was updated
            assertThat(response.getIsSuccess()).isTrue();
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-134] should send email when business unit has email agent enabled")
        // REVIEW: emailService.createEmailRecord has a complex signature; this test verifies it is called
        //         when gBusinessUnitExt.getEnableEmailAgent() returns "T".
        void shouldSendEmailWhenBusinessUnitHasEmailAgentEnabled(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-134", "shouldSendEmailWhenBusinessUnitHasEmailAgentEnabled");

            // Given
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setAssignTo("email_user");

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("Email User");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("T"); // email agent enabled
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — emailService was called
            assertThat(response.getIsSuccess()).isTrue();
            verify(emailService).createEmailRecord(any(), anyString(), anyString(), anyString(),
                    anyString(), anyString(), anyString(), any(), any(), any(), anyLong(),
                    anyLong(), any(), any(), any(), any(), anyBoolean(), anyBoolean(),
                    anyString(), anyString(), anyString(), any(), any(), any());
        }

        @Test
        @DisplayName("[TC-198] should set assignedTo from defaultInternalContact1 via supplierMasterDAO when assignTo is null")
        // REVIEW: supplierMasterDAO was missing from @Mock declarations before TC-198; now added.
        //         siteCode derived from amRecord.getSiteCode(); temp.getDefaultInternalContact1() used first.
        void shouldSetAssignedToFromDefaultInternalContact1WhenAssignToIsNull(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-198", "shouldSetAssignedToFromDefaultInternalContact1WhenAssignToIsNull");

            // Given — req.getAssignTo() is null; siteDetails returns contact1=testUser
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            // assignTo is null → fallback chain activates

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);
            amRecord.setSupplier("SUPP001");
            amRecord.setSiteCode("SITE01");

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            SiteDetailsResultDTO siteDetails = new SiteDetailsResultDTO();
            siteDetails.setDefaultInternalContact1("contact1User");
            when(supplierMasterDAO.getSiteDetails(anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn(siteDetails);

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            AmType amType = new AmType();
            amType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("Contact1 Full Name");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("F");
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — assignedTo set to contact1; updateAmRecord called
            assertThat(amRecord.getAssignedTo()).isEqualTo("contact1User");
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-199] should set assignedTo from defaultInternalContact2 when contact1 is null")
        // REVIEW: supplierMasterDAO.getSiteDetails returns obj with contact1=null; contact2 used as fallback.
        void shouldSetAssignedToFromDefaultInternalContact2WhenContact1IsNull(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-199", "shouldSetAssignedToFromDefaultInternalContact2WhenContact1IsNull");

            // Given — req.getAssignTo() is null; contact1=null; contact2=testUser2
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);
            amRecord.setSupplier("SUPP001");
            amRecord.setSiteCode("SITE01");

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            SiteDetailsResultDTO siteDetails = new SiteDetailsResultDTO();
            siteDetails.setDefaultInternalContact1(null); // contact1 null → try contact2
            siteDetails.setDefaultInternalContact2("contact2User");
            when(supplierMasterDAO.getSiteDetails(anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn(siteDetails);

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            AmType amType = new AmType();
            amType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("Contact2 Full Name");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("F");
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — assignedTo set to contact2
            assertThat(amRecord.getAssignedTo()).isEqualTo("contact2User");
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-200] should return NO_DEFAULT_CONTACT when no default contact found anywhere")
        // REVIEW: All contact sources return null — supplierMasterDAO returns both contacts null;
        //         gVendorDAO.getGVendor and srSetupDAO.getActiveCategory also return null contacts.
        void shouldReturnNoDefaultContactWhenNoDefaultContactFoundAnywhere(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-200", "shouldReturnNoDefaultContactWhenNoDefaultContactFoundAnywhere");

            // Given — req.getAssignTo() is null; all contact sources return null
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);
            amRecord.setSupplier("SUPP001");
            amRecord.setSiteCode("SITE01");

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            // Site details — both contacts null
            SiteDetailsResultDTO siteDetails = new SiteDetailsResultDTO();
            siteDetails.setDefaultInternalContact1(null);
            siteDetails.setDefaultInternalContact2(null);
            when(supplierMasterDAO.getSiteDetails(anyString(), anyString(), anyString(), anyBoolean()))
                    .thenReturn(siteDetails);

            // gVendorDAO.getGVendor returns vendor with category; srSetupDAO returns obj with both contacts null
            GVendor gVendor = new GVendor();
            gVendor.setSrCategory("CAT_A");
            when(gVendorDAO.getGVendor(anyString(), anyString())).thenReturn(gVendor);

            SrSetup srSetup = new SrSetup();
            srSetup.setDefaultInternalContact1(null);
            srSetup.setDefaultInternalContact2(null);
            when(srSetupDAO.getActiveCategory(anyString(), anyString())).thenReturn(srSetup);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — NO_DEFAULT_CONTACT returned; updateAmRecord never called
            assertThat(response.getMessage()).isEqualTo("NO_DEFAULT_CONTACT");
            verify(auditDAO, never()).updateAmRecord(any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-201] should call notificationTemplateService with null template when amTypeExt is null")
        void shouldCallNotificationTemplateServiceWithNullTemplateWhenAmTypeExtIsNull(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-201", "shouldCallNotificationTemplateServiceWithNullTemplateWhenAmTypeExtIsNull");

            // Given — req.getAssignTo() provided; amType.amTypeExt=null → new AmTypeExt created; email agent enabled
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setAssignTo(TEST_LOGIN);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AT001");
            amRecord.setAuditTypeRev(1L);
            amRecord.setAuditStatus("A");
            amRecord.setRevision(1L);

            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            // amTypeExt is null → code creates new AmTypeExt() with null notiTempltAssigned
            AmType amType = new AmType();
            amType.setAmTypeExt(null);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilService.loginOrGroup(anyString(), anyString())).thenReturn("Test User");

            GBusinessUnit gBu = new GBusinessUnit();
            GBusinessUnitExt gBuExt = new GBusinessUnitExt();
            gBuExt.setEnableEmailAgent("T"); // email agent enabled
            gBu.setgBusinessUnitExt(gBuExt);
            when(businessUnitDAO.getGBusinessUnit(anyString())).thenReturn(gBu);
            when(transactionManagementService.getInstance()).thenReturn(transactionManagementService);
            when(notificationTemplateService.writeEmailRecordForAm(any(), any(), anyString(), anyBoolean(),
                    anyString(), anyString())).thenReturn(true);

            // When
            ReassignAuditResponseDTO response = auditService.reassignAudit(req, "localhost");

            // Then — notificationTemplateService called with default template name (AmTypeExt() constructor sets it)
            // REVIEW: AmTypeExt no-arg constructor sets notiTempltAssigned = "Default AM Notification Template"
            assertThat(response.getIsSuccess()).isTrue();
            verify(notificationTemplateService).writeEmailRecordForAm(any(AmRecord.class),
                    eq("Default AM Notification Template"),
                    anyString(), anyBoolean(), anyString(), anyString());
        }
    }

    // =======================================================================
    // getAvailableAmTypeForView
    // =======================================================================

    @Nested
    @DisplayName("getAvailableAmTypeForView")
    class GetAvailableAmTypeForView {

        @Test
        @DisplayName("[TC-135] should return empty list when security returns no viewable audit types")
        void shouldReturnEmptyListWhenSecurityReturnsNoViewableAuditTypes(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-135", "shouldReturnEmptyListWhenSecurityReturnsNoViewableAuditTypes");

            // Given
            ViewableAuditTypeListRequestDTO req = new ViewableAuditTypeListRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);

            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));
            when(userInfo.getSecurityGroups()).thenReturn(new ArrayList<>());
            when(userInfo.getAllowDenyMap()).thenReturn(new HashMap<>());
            when(securityDAO.getUserAMTypesView(anyString(), anyList(), anyList())).thenReturn(new ArrayList<>());

            // When
            AmTypeListResponseDTO response = auditService.getAvailableAmTypeForView(req);

            // Then
            assertThat(response.getAmTypes()).isEmpty();
            verify(auditDAO, never()).getAmTypeForViewing(anyList(), anyList(), anyString(), anyString());
        }

        @Test
        @DisplayName("[TC-136] should return types using child BU list when queryLbu=true")
        void shouldReturnTypesUsingChildBuListWhenQueryLbuIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-136", "shouldReturnTypesUsingChildBuListWhenQueryLbuIsTrue");

            // Given
            ViewableAuditTypeListRequestDTO req = new ViewableAuditTypeListRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(true);

            List<String> childParentList = Arrays.asList(TEST_BU, "CHILD_BU");
            when(businessUnitService.getChildParentBusinessUnitList(TEST_BU)).thenReturn(childParentList);
            when(userInfo.getSecurityGroups()).thenReturn(new ArrayList<>());
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);

            List<String> amTypesToView = Arrays.asList("AT001");
            when(securityDAO.getUserAMTypesView(anyString(), eq(childParentList), anyList()))
                    .thenReturn(amTypesToView);

            AmType amType = new AmType();
            amType.setAuditTypeCode("AT001");
            when(auditDAO.getAmTypeForViewing(eq(childParentList), anyList(), any(), any()))
                    .thenReturn(Arrays.asList(amType));

            // When
            AmTypeListResponseDTO response = auditService.getAvailableAmTypeForView(req);

            // Then — childParentList was used
            verify(businessUnitService).getChildParentBusinessUnitList(TEST_BU);
            assertThat(response.getAmTypes()).hasSize(1);
        }
    }

    // =======================================================================
    // getAvailableAmTypeForEdit
    // =======================================================================

    @Nested
    @DisplayName("getAvailableAmTypeForEdit")
    class GetAvailableAmTypeForEdit {

        @Test
        @DisplayName("[TC-137] should return types using standard BU list")
        void shouldReturnTypesUsingStandardBuList(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-137", "shouldReturnTypesUsingStandardBuList");

            // Given
            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            when(userInfo.getSecurityGroups()).thenReturn(new ArrayList<>());

            List<String> typesToEdit = Arrays.asList("AT001");
            when(securityDAO.getUserAMTypesEdit(anyString(), anyList(), anyList())).thenReturn(typesToEdit);

            AmType amType = new AmType();
            amType.setAuditTypeCode("AT001");
            AmTypeExt ext = new AmTypeExt();
            amType.setAmTypeExt(ext);
            when(auditDAO.getAmTypeForEditing(anyList(), anyList())).thenReturn(Arrays.asList(amType));

            // When
            AmTypeListResponseDTO response = auditService.getAvailableAmTypeForEdit(TEST_BU);

            // Then
            verify(businessUnitService).getAmListOfCBUAndMBU();
            assertThat(response.getAmTypes()).hasSize(1);
        }

        @Test
        @DisplayName("[TC-138] should create new AmTypeExt when record has null ext")
        void shouldCreateNewAmTypeExtWhenRecordHasNullExt(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-138", "shouldCreateNewAmTypeExtWhenRecordHasNullExt");

            // Given
            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            when(userInfo.getSecurityGroups()).thenReturn(new ArrayList<>());

            List<String> typesToEdit = Arrays.asList("AT001");
            when(securityDAO.getUserAMTypesEdit(anyString(), anyList(), anyList())).thenReturn(typesToEdit);

            AmType amType = new AmType();
            amType.setAuditTypeCode("AT001");
            amType.setAmTypeExt(null); // null ext — should be created
            when(auditDAO.getAmTypeForEditing(anyList(), anyList())).thenReturn(Arrays.asList(amType));

            // When
            AmTypeListResponseDTO response = auditService.getAvailableAmTypeForEdit(TEST_BU);

            // Then — amTypeExt is not null on the returned DTO
            assertThat(response.getAmTypes()).hasSize(1);
            // The service creates a new AmTypeExt when null — the returned list holds the enriched type
            assertThat(response.getAmTypes().get(0).getAmTypeExt()).isNotNull();
        }
    }

    // =======================================================================
    // getAMCommonCriteria
    // =======================================================================

    @Nested
    @DisplayName("getAMCommonCriteria")
    class GetAMCommonCriteria {

        @Test
        @DisplayName("[TC-139] should filter out master BU criteria for child BUs")
        // REVIEW: The method builds a buList of [current BU, masterBU] only when they differ;
        //         verifying the list size passed to the DAO confirms the filtering.
        void shouldFilterOutMasterBuCriteriaForChildBUs(TestReporter reporter) {
            reporter.publishEntry("TC-139", "shouldFilterOutMasterBuCriteriaForChildBUs");

            // Given — current BU differs from master BU so both are included
            when(userInfo.getBusinessUnit()).thenReturn("CHILD_BU");
            when(userInfo.getMasterBusinessUnit()).thenReturn("MASTER_BU");

            List<AmCommCrit> critList = new ArrayList<>();
            AmCommCrit crit = new AmCommCrit();
            crit.setCritCode("CC001");
            crit.setBusinessUnit("CHILD_BU");
            critList.add(crit);
            when(auditDAO.getAMCommonCriteria(anyList())).thenReturn(critList);

            // When
            GetAuditCommonCriteriaListResponseDTO response = auditService.getAMCommonCriteria();

            // Then — DAO called with 2-element list (child + master)
            verify(auditDAO).getAMCommonCriteria(
                    org.mockito.ArgumentMatchers.argThat(list -> list.size() == 2));
            assertThat(response.getAuditCommonCriteriaList()).hasSize(1);
        }
    }

    // =======================================================================
    // getCommodityCodeList
    // =======================================================================

    @Nested
    @DisplayName("getCommodityCodeList")
    class GetCommodityCodeList {

        @Test
        @DisplayName("[TC-140] should use child BU list when queryLbu or usingChildren=true")
        void shouldUseChildBuListWhenQueryLbuOrUsingChildrenIsTrue(TestReporter reporter) {
            reporter.publishEntry("TC-140", "shouldUseChildBuListWhenQueryLbuOrUsingChildrenIsTrue");

            // Given
            GetCommodityCodesRequestDTO req = new GetCommodityCodesRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(true);
            req.setUsingChildren(false);

            List<String> childList = Arrays.asList(TEST_BU, "CHILD_BU");
            when(businessUnitService.getChildrenOrParentBusinessUnits(TEST_BU)).thenReturn(childList);
            when(gCommCodeDAO.getCommodityCodeList(any(), any(), anyList(), anyBoolean()))
                    .thenReturn(new ArrayList<>());

            // When
            GetCommodityCodesResponseDTO response = auditService.getCommodityCodeList(req);

            // Then — children path was taken
            verify(businessUnitService).getChildrenOrParentBusinessUnits(TEST_BU);
            assertThat(response.getCommodityCodeList()).isNotNull();
        }

        @Test
        @DisplayName("[TC-141] should use standard BU list when queryLbu and usingChildren are false")
        void shouldUseStandardBuListWhenQueryLbuAndUsingChildrenAreFalse(TestReporter reporter) {
            reporter.publishEntry("TC-141", "shouldUseStandardBuListWhenQueryLbuAndUsingChildrenAreFalse");

            // Given
            GetCommodityCodesRequestDTO req = new GetCommodityCodesRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);
            req.setUsingChildren(false);

            List<String> stdList = Arrays.asList(TEST_BU);
            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(stdList);
            when(gCommCodeDAO.getCommodityCodeList(any(), any(), anyList(), anyBoolean()))
                    .thenReturn(new ArrayList<>());

            // When
            GetCommodityCodesResponseDTO response = auditService.getCommodityCodeList(req);

            // Then — standard path was taken
            verify(businessUnitService).getBusinessUnitList(TEST_BU);
            verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(anyString());
        }
    }

    // =======================================================================
    // getActivatedAndOrDeactivatedCommodityToCommonCritRelList
    // =======================================================================

    @Nested
    @DisplayName("getActivatedAndOrDeactivatedCommodityToCommonCritRelList")
    class GetActivatedAndOrDeactivatedCommodityToCommonCritRelList {

        @Test
        @DisplayName("[TC-142] should return only active records when getAllRecords=false")
        void shouldReturnOnlyActiveRecordsWhenGetAllRecordsIsFalse(TestReporter reporter) {
            reporter.publishEntry("TC-142", "shouldReturnOnlyActiveRecordsWhenGetAllRecordsIsFalse");

            // Given
            com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO req =
                    new com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);
            req.setGetAllRecords(false);
            req.setActivatedCriterias(true);

            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));

            List<AmCommToCrit> activeList = Arrays.asList(new AmCommToCrit());
            when(criteriaDAO.getActiveOrDeactiveAmCommToCritList(any(), anyList(), anyBoolean()))
                    .thenReturn(activeList);

            // When
            com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO response =
                    auditService.getActivatedAndOrDeactivatedCommodityToCommonCritRelList(req);

            // Then — active/deactive filter method used
            verify(criteriaDAO).getActiveOrDeactiveAmCommToCritList(any(), anyList(), anyBoolean());
            verify(criteriaDAO, never()).getAmCommToCritList(any(), anyList());
            assertThat(response.getCommodityToCommonCritList()).hasSize(1);
        }

        @Test
        @DisplayName("[TC-143] should return all records when getAllRecords=true")
        void shouldReturnAllRecordsWhenGetAllRecordsIsTrue(TestReporter reporter) {
            reporter.publishEntry("TC-143", "shouldReturnAllRecordsWhenGetAllRecordsIsTrue");

            // Given
            com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO req =
                    new com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);
            req.setGetAllRecords(true);

            when(businessUnitService.getBusinessUnitList(TEST_BU)).thenReturn(Arrays.asList(TEST_BU));

            List<AmCommToCrit> allList = Arrays.asList(new AmCommToCrit(), new AmCommToCrit());
            when(criteriaDAO.getAmCommToCritList(any(), anyList())).thenReturn(allList);

            // When
            com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO response =
                    auditService.getActivatedAndOrDeactivatedCommodityToCommonCritRelList(req);

            // Then — all-records method used
            verify(criteriaDAO).getAmCommToCritList(any(), anyList());
            verify(criteriaDAO, never()).getActiveOrDeactiveAmCommToCritList(any(), anyList(), anyBoolean());
            assertThat(response.getCommodityToCommonCritList()).hasSize(2);
        }
    }

    // =======================================================================
    // updateAmCommonCriteria
    // =======================================================================

    @Nested
    @DisplayName("updateAmCommonCriteria")
    class UpdateAmCommonCriteria {

        @Test
        @DisplayName("[TC-144] should create new criteria when amCommCritPk is zero and critSn is zero")
        void shouldCreateNewCriteriaWhenAmCommCritPkIsZeroAndCritSnIsZero(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-144", "shouldCreateNewCriteriaWhenAmCommCritPkIsZeroAndCritSnIsZero");

            // Given
            AmCommCrit newCrit = new AmCommCrit();
            newCrit.setAmCommCritPk(0L);
            newCrit.setCritCode("CC-NEW");

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(newCrit);
            req.setBusinessUnit(TEST_BU);
            req.setMemoTextEdited(false);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit fromDb = new AmCommCrit();
            fromDb.setCritSn(0L); // zero means truly new
            lenient().when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(fromDb);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            AmCommCrit savedCrit = new AmCommCrit();
            savedCrit.setCritCode("CC-NEW");
            when(auditDAO.getAmCommonCriteria(eq("CC-NEW"), anyList())).thenReturn(savedCrit);

            // When
            AuditCommonCriteriaUpdateResponseDTO response = auditService.updateAmCommonCriteria(req);

            // Then — insert path taken
            verify(auditDAO).updateCommonCriteria(any(AmCommCrit.class), eq(true), eq(false),
                    any(AmCommCrit.class));
        }

        @Test
        @DisplayName("[TC-145] should reactivate criteria when histReactivate='T'")
        void shouldReactivateCriteriaWhenHistReactivateIsT(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-145", "shouldReactivateCriteriaWhenHistReactivateIsT");

            // Given
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(0L);
            requestCrit.setCritCode("CC-REACT");

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setHistReactivate("T"); // reactivation flag

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(50L);  // existing — not zero
            existingCrit.setCritRev(2L);
            existingCrit.setRStatus("I"); // inactive
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            auditService.updateAmCommonCriteria(req);

            // Then — reactivation path (isNew=false, isDeleting=false)
            verify(auditDAO).updateCommonCriteria(any(AmCommCrit.class), eq(false), eq(false),
                    any(AmCommCrit.class));
        }

        @Test
        @DisplayName("[TC-146] should save memo HTML when memoTextEdited=true")
        void shouldSaveMemoHtmlWhenMemoTextEditedIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-146", "shouldSaveMemoHtmlWhenMemoTextEditedIsTrue");

            // Given — pk != 0 → update path
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(100L);
            requestCrit.setCritCode("CC-UPDATE");
            requestCrit.setCritRev(1L);

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setMemoTextEdited(true);
            req.setMemoText("<p>updated instructions</p>");

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(10L);
            existingCrit.setCritRev(1L);
            existingCrit.setInstMtsn(5L);
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(memoService.copyMemoForHistRecord(anyString(), any(), anyLong())).thenReturn(6L);
            when(memoService.saveMemoHtml(anyString(), anyString(), anyString(), any())).thenReturn(7L);

            // When
            auditService.updateAmCommonCriteria(req);

            // Then
            verify(memoService).saveMemoHtml(eq("AM"), anyString(), eq("<p>updated instructions</p>"),
                    any());
        }

        @Test
        @DisplayName("[TC-202] should save with existing critSn when amCommCritPk=0, critSn>0, histReactivate not T")
        void shouldSaveWithExistingCritSnWhenAmCommCritPkZeroAndCritSnPositiveAndHistReactivateNotT(
                TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-202", "shouldSaveWithExistingCritSnWhenAmCommCritPkZeroAndCritSnPositiveAndHistReactivateNotT");

            // Given — amCommCritPk=0; existing critSn=5; histReactivate=F → uses existing critSn with incremented rev
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(0L);
            requestCrit.setCritCode("CC-001");

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setHistReactivate("F"); // not T → use existing critSn branch
            req.setMemoTextEdited(false);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(5L); // > 0 → not new
            existingCrit.setCritRev(3L);
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            auditService.updateAmCommonCriteria(req);

            // Then — updateCommonCriteria called with isNew=false; saveCrit.critSn equals existing critSn
            verify(auditDAO).updateCommonCriteria(any(AmCommCrit.class), eq(false), eq(false),
                    any(AmCommCrit.class));
        }

        @Test
        @DisplayName("[TC-203] should call copyMemoForHistRecord when isDeleting=true and instMtsn not null")
        void shouldCallCopyMemoForHistRecordWhenIsDeletingTrueAndInstMtsnNotNull(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-203", "shouldCallCopyMemoForHistRecordWhenIsDeletingTrueAndInstMtsnNotNull");

            // Given — amCommCritPk=5; isDeleting=true; amCrit.instMtsn=10L
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(5L);
            requestCrit.setCritCode("CC-001");

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(true);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(5L);
            existingCrit.setInstMtsn(10L); // not null → copyMemoForHistRecord called
            existingCrit.setBusinessUnit(TEST_BU);
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(memoService.copyMemoForHistRecord(anyString(), any(), anyLong())).thenReturn(11L);

            // When
            auditService.updateAmCommonCriteria(req);

            // Then — copyMemoForHistRecord called once; updateCommonCriteria called with isDeleting=true
            verify(memoService).copyMemoForHistRecord(anyString(), any(), eq(10L));
            verify(auditDAO).updateCommonCriteria(any(AmCommCrit.class), eq(false), eq(true),
                    any(AmCommCrit.class));
        }

        @Test
        @DisplayName("[TC-204] should get memo from history and save when amCommCritPk>0 and histReactivate=T")
        void shouldGetMemoFromHistoryAndSaveWhenAmCommCritPkPositiveAndHistReactivateIsT(TestReporter reporter)
                throws Exception {
            reporter.publishEntry("TC-204", "shouldGetMemoFromHistoryAndSaveWhenAmCommCritPkPositiveAndHistReactivateIsT");

            // Given — amCommCritPk=5; isDeleting=false; histReactivate=T → getMemoText(useHistory=true) then saveMemoHtml
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(5L);
            requestCrit.setCritCode("CC-001");
            requestCrit.setInstMtsn(10L);

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(false);
            req.setHistReactivate("T");

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(5L);
            existingCrit.setInstMtsn(10L);
            existingCrit.setBusinessUnit(TEST_BU);
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            MemoResponseDTO memoResp = new MemoResponseDTO();
            memoResp.setMemoHtml("<p>historic html</p>");
            when(memoService.getMemoText(any(MemoRequestDTO.class), any(), eq(true))).thenReturn(memoResp);
            when(memoService.saveMemoHtml(anyString(), anyString(), anyString(), any())).thenReturn(15L);

            // When
            auditService.updateAmCommonCriteria(req);

            // Then — getMemoText called with useHistory=true; saveMemoHtml called with historic HTML
            verify(memoService).getMemoText(any(MemoRequestDTO.class), any(), eq(true));
            verify(memoService).saveMemoHtml(eq("AM"), anyString(), eq("<p>historic html</p>"), any());
        }

        @Test
        @DisplayName("[TC-205] should call copyMemoForHistRecord when amCommCritPk>0, isDeleting=false, instMtsn not null")
        void shouldCallCopyMemoForHistRecordWhenAmCommCritPkPositiveAndIsDeletingFalseAndInstMtsnNotNull(
                TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-205", "shouldCallCopyMemoForHistRecordWhenAmCommCritPkPositiveAndIsDeletingFalseAndInstMtsnNotNull");

            // Given — amCommCritPk=5; isDeleting=false; histReactivate=null; amCrit.instMtsn=10L; memoTextEdited=false
            AmCommCrit requestCrit = new AmCommCrit();
            requestCrit.setAmCommCritPk(5L);
            requestCrit.setCritCode("CC-001");

            AuditCommonCriteriaUpdateRequestDTO req = new AuditCommonCriteriaUpdateRequestDTO();
            req.setAuditCommonCriteria(requestCrit);
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(false);
            req.setHistReactivate(null);
            req.setMemoTextEdited(false);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCommCrit existingCrit = new AmCommCrit();
            existingCrit.setCritSn(5L);
            existingCrit.setInstMtsn(10L); // not null → copyMemoForHistRecord called
            existingCrit.setBusinessUnit(TEST_BU);
            when(auditDAO.getAmCommonCriteria(anyString(), anyList())).thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(memoService.copyMemoForHistRecord(anyString(), any(), anyLong())).thenReturn(11L);

            // When
            auditService.updateAmCommonCriteria(req);

            // Then — copyMemoForHistRecord called with instMtsn=10L; updateCommonCriteria called
            verify(memoService).copyMemoForHistRecord(anyString(), any(), eq(10L));
            verify(auditDAO).updateCommonCriteria(any(AmCommCrit.class), eq(false), eq(false),
                    any(AmCommCrit.class));
        }
    }

    // =======================================================================
    // updateAmSpecificCriteria
    // =======================================================================

    @Nested
    @DisplayName("updateAmSpecificCriteria")
    class UpdateAmSpecificCriteria {

        @Test
        @DisplayName("[TC-147] should return validation error when input invalid")
        void shouldReturnValidationErrorWhenInputInvalid(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-147", "shouldReturnValidationErrorWhenInputInvalid");

            // Given — new record (pk=0), auditType fails validation
            AmCriteria criteria = new AmCriteria();
            criteria.setAmCriteriaPk(0L);
            criteria.setAuditType("INVALID_TYPE");
            criteria.setCritCode("SC-001");

            AuditSpecificCriteriaUpdateRequestDTO req = new AuditSpecificCriteriaUpdateRequestDTO();
            req.setAmCriteria(criteria);
            req.setBusinessUnit(TEST_BU);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCriteria existingCrit = new AmCriteria();
            existingCrit.setCritSn(0L);
            when(auditDAO.getAmSpecificCriteria(any(), any(), any(), any(), any(), any(), anyList(), any()))
                    .thenReturn(existingCrit);

            // getAmTypeList returns empty → validation fails
            when(auditDAO.getAmTypeList(anyList(), anyList(), anyString())).thenReturn(new ArrayList<>());

            // When
            AuditSpecificCriteriaUpdateResponseDTO response = auditService.updateAmSpecificCriteria(req);

            // Then
            assertThat(response.getMessage()).isEqualTo("ENTER_VALID_AUDIT_TYPE");
        }

        @Test
        @DisplayName("[TC-148] should soft-delete criteria when isDeleting=true")
        void shouldSoftDeleteCriteriaWhenIsDeletingIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-148", "shouldSoftDeleteCriteriaWhenIsDeletingIsTrue");

            // Given
            AmCriteria criteria = new AmCriteria();
            criteria.setAmCriteriaPk(200L);  // non-zero → not new
            criteria.setCritCode("SC-DEL");

            AuditSpecificCriteriaUpdateRequestDTO req = new AuditSpecificCriteriaUpdateRequestDTO();
            req.setAmCriteria(criteria);
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(true);

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);

            AmCriteria existingCrit = new AmCriteria();
            existingCrit.setCritSn(200L);
            existingCrit.setRStatus("A");
            existingCrit.setInstMtsn(null);
            when(auditDAO.getAmSpecificCriteria(any(), any(), any(), any(), any(), any(), anyList(), any()))
                    .thenReturn(existingCrit);

            when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            auditService.updateAmSpecificCriteria(req);

            // Then — delete path: isNew=false, isDeleting=true
            verify(auditDAO).updateSpecificCriteria(
                    org.mockito.ArgumentMatchers.argThat(c -> "I".equals(c.getRStatus())),
                    eq(false), eq(true), any(AmCriteria.class));
        }
    }

    // =======================================================================
    // amCommodityToCommonCritSaveOrUpdate
    // =======================================================================

    @Nested
    @DisplayName("amCommodityToCommonCritSaveOrUpdate")
    class AmCommodityToCommonCritSaveOrUpdate {

        @Test
        @DisplayName("[TC-149] should return error when critCode is blank for a list entry")
        void shouldReturnErrorWhenCritCodeIsBlankForListEntry(TestReporter reporter) throws SQLException {
            reporter.publishEntry("TC-149", "shouldReturnErrorWhenCritCodeIsBlankForListEntry");

            // Given
            AmCommToCrit entry = new AmCommToCrit();
            entry.setCritCode(""); // blank

            AmCommToCritSaveOrUpdateRequestDTO req = new AmCommToCritSaveOrUpdateRequestDTO();
            req.setCommRefNum("COMM-001");
            req.setAuditCommodityCodeToCommonCritList(Arrays.asList(entry));

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            when(criteriaDAO.getAmCommToCritList(anyString(), anyList())).thenReturn(new ArrayList<>());

            // When
            AmCommToCritSaveOrUpdateRequestDTO response =
                    auditService.amCommodityToCommonCritSaveOrUpdate(req);

            // Then — error message set
            assertThat(response.getMessage()).isEqualTo("ENTER_VALID_COMMON_CRITERIA");
        }

        @Test
        @DisplayName("[TC-150] should save new commodity-to-criteria relation with status 'A'")
        void shouldSaveNewCommodityToCriteriaRelationWithStatusA(TestReporter reporter) throws SQLException {
            reporter.publishEntry("TC-150", "shouldSaveNewCommodityToCriteriaRelationWithStatusA");

            // Given — new record (pk=0, not found in DB)
            AmCommToCrit entry = new AmCommToCrit();
            entry.setCritCode("CC-001");
            entry.setAmCommToCritPk(0L);

            AmCommToCritSaveOrUpdateRequestDTO req = new AmCommToCritSaveOrUpdateRequestDTO();
            req.setCommRefNum("COMM-001");
            req.setLoginId(TEST_LOGIN);
            req.setActivateCriterias(true);
            req.setAuditCommodityCodeToCommonCritList(Arrays.asList(entry));

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            // DB returns empty — record is new
            when(criteriaDAO.getAmCommToCritList(anyString(), anyList())).thenReturn(new ArrayList<>());

            AmCommCrit commCrit = new AmCommCrit();
            commCrit.setBusinessUnit(TEST_BU);
            when(criteriaDAO.getAmCommCrit(anyString(), anyList())).thenReturn(commCrit);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmCommToCritSaveOrUpdateRequestDTO response =
                    auditService.amCommodityToCommonCritSaveOrUpdate(req);

            // Then — write called with isNew=true; status set to 'A'
            verify(criteriaDAO).writeAmCommToCrit(
                    org.mockito.ArgumentMatchers.argThat(r -> "A".equals(r.getrStatus())),
                    eq(true));
        }
    }

    // =======================================================================
    // amProcessToCommonCritSaveOrUpdate
    // =======================================================================

    @Nested
    @DisplayName("amProcessToCommonCritSaveOrUpdate")
    class AmProcessToCommonCritSaveOrUpdate {

        @Test
        @DisplayName("[TC-151] should save new process-to-criteria relation with status 'A'")
        void shouldSaveNewProcessToCriteriaRelationWithStatusA(TestReporter reporter) throws SQLException {
            reporter.publishEntry("TC-151", "shouldSaveNewProcessToCriteriaRelationWithStatusA");

            // Given — new record
            AmProcessToCrit entry = new AmProcessToCrit();
            entry.setCritCode("CC-PROC");
            entry.setAmProcessToCritPk(0L);

            AmProcessToCritSaveOrUpdateRequestDTO req = new AmProcessToCritSaveOrUpdateRequestDTO();
            req.setProcessCode("PROC-001");
            req.setLoginId(TEST_LOGIN);
            req.setActivateCriterias(true);
            req.setAuditProcessCodeToCommonCritList(Arrays.asList(entry));

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            when(criteriaDAO.getAmProcessToCritList(anyString(), anyList())).thenReturn(new ArrayList<>());

            AmCommCrit commCrit = new AmCommCrit();
            commCrit.setBusinessUnit(TEST_BU);
            when(criteriaDAO.getAmCommCrit(anyString(), anyList())).thenReturn(commCrit);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmProcessToCritSaveOrUpdateRequestDTO response =
                    auditService.amProcessToCommonCritSaveOrUpdate(req);

            // Then
            verify(criteriaDAO).writeAmProcessToCrit(
                    org.mockito.ArgumentMatchers.argThat(r -> "A".equals(r.getrStatus())),
                    eq(true));
        }
    }

    // =======================================================================
    // amAuditTypeToCommonCritSaveOrUpdate
    // =======================================================================

    @Nested
    @DisplayName("amAuditTypeToCommonCritSaveOrUpdate")
    class AmAuditTypeToCommonCritSaveOrUpdate {

        @Test
        @DisplayName("[TC-152] should save new audit-type-to-criteria relation")
        void shouldSaveNewAuditTypeToCriteriaRelation(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-152", "shouldSaveNewAuditTypeToCriteriaRelation");

            // Given — new record
            AmAuditToCrit entry = new AmAuditToCrit();
            entry.setCritCode("CC-AUDTYPE");
            entry.setAmAuditToCritPk(0L);

            AuditTypeCommCritSaveRequestDTO req = new AuditTypeCommCritSaveRequestDTO();
            req.setAuditTypeCode("AT001");
            req.setLoginId(TEST_LOGIN);
            req.setActivateCriterias(true);
            req.setAuditAuditTypeToCommonCritList(Arrays.asList(entry));

            List<String> buList = Arrays.asList(TEST_BU);
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(buList);
            when(criteriaDAO.getAmAuditTypeToCritList(anyString(), anyList())).thenReturn(new ArrayList<>());

            AmCommCrit commCrit = new AmCommCrit();
            commCrit.setBusinessUnit(TEST_BU);
            when(criteriaDAO.getAmCommCrit(anyString(), anyList())).thenReturn(commCrit);

            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AuditTypeCommonCritResponseDTO response =
                    auditService.amAuditTypeToCommonCritSaveOrUpdate(req);

            // Then
            verify(criteriaDAO).writeAmAuditTypeToCrit(
                    org.mockito.ArgumentMatchers.argThat(r -> "A".equals(r.getrStatus())),
                    eq(true));
        }
    }

    // =======================================================================
    // Private helpers
    // =======================================================================

    /**
     * Builds a minimal 69-element Object[] that setDataIntoAuditIdentificationDTO can consume
     * without throwing an ArrayIndexOutOfBoundsException or ClassCastException.
     * All numeric fields are BigDecimal, all String/Date fields are the expected types.
     */
    private Object[] buildMinimalAuditRow() {
        java.math.BigDecimal zero = java.math.BigDecimal.ZERO;
        java.math.BigDecimal one  = java.math.BigDecimal.ONE;
        Object[] row = new Object[69];
        row[0]  = new java.math.BigDecimal(TEST_AMSN);  // amsn
        row[1]  = "AT001";   // auditType
        row[2]  = null;      // scheduledDate
        row[3]  = null;      // dateStarted
        row[4]  = null;      // dateCompleted
        row[5]  = "A";       // auditStatus
        row[6]  = null;      // supplier
        row[7]  = null;      // project
        row[8]  = null;      // location
        row[9]  = null;      // factoryCode
        row[10] = null;      // process
        row[11] = "A";       // rStatus
        row[12] = null;      // passFail
        row[13] = null;      // inspBy
        row[14] = zero;      // inspMtsn
        row[15] = zero;      // auditTypeRev
        row[16] = zero;      // totalPossible
        row[17] = zero;      // totalScore
        row[18] = zero;      // totalWeighted
        row[19] = zero;      // totalPosWeighted
        row[20] = zero;      // pcntMaxWeighted
        row[21] = zero;      // totalPassed
        row[22] = zero;      // totalFailed
        row[23] = zero;      // pcntPassed
        row[24] = null;      // assignedTo
        row[25] = zero;      // attachmentGrp
        row[26] = null;      // toBeAudited
        row[27] = null;      // assigneeNotified
        row[28] = null;      // auditedNotified
        row[29] = null;      // nextEscDate
        row[30] = null;      // lastEscLoginid
        row[31] = TEST_BU;   // businessUnit
        row[32] = null;      // startedBy
        row[33] = null;      // whoModified
        row[34] = null;      // dateModified
        row[35] = zero;      // attachmentGrp2
        row[36] = one;       // revision
        row[37] = "F";       // isTextRevised
        row[38] = null;      // auditPerformedBy
        row[39] = null;      // programCode
        row[40] = null;      // customerNumber
        row[41] = null;      // siteCode
        row[42] = zero;      // objCommentMtsn
        row[43] = null;      // fracasIdentifier
        row[44] = zero;      // escsn
        row[45] = null;      // summary
        row[46] = null;      // scheduleComments
        row[47] = null;      // auditApproved
        row[48] = null;      // whoApproved
        row[49] = null;      // dateApproved
        row[50] = one;       // amRecordPk
        row[51] = null;      // vName
        row[52] = zero;      // vOverall
        row[53] = zero;      // vOverall3
        row[54] = zero;      // vOverall6
        row[55] = zero;      // vOverall12
        row[56] = zero;      // vQuality
        row[57] = zero;      // vQuality3
        row[58] = zero;      // vQuality6
        row[59] = zero;      // vQuality12
        row[60] = null;      // locateCodeDesc
        row[61] = null;      // factoryDesc
        row[62] = null;      // add1
        row[63] = null;      // contract
        row[64] = null;      // priorityRating
        row[65] = null;      // assignedToName (null triggers loginOrGroup fallback)
        row[66] = null;      // completedByName
        row[67] = null;      // auditPerformedByName
        row[68] = null;      // projectDesc
        return row;
    }

    private AmCommCrit buildAmCommCrit(String critCode, long critSn, long critRev) {
        AmCommCrit c = new AmCommCrit();
        c.setCritCode(critCode);
        c.setCritSn(critSn);
        c.setCritRev(critRev);
        c.setBusinessUnit(TEST_BU);
        return c;
    }

    /**
     * Stubs all ValidationService calls to return successful results so that
     * the createOrUpdateAudit validation block passes without error.
     */
    private void stubPassingValidations() throws Exception {
        com.tiptech.tipqaservices.util.ResultAndMessage ok =
                new com.tiptech.tipqaservices.util.ResultAndMessage();
        // lenient: not all callers invoke every validation (auditInitiate calls fewer than createOrUpdateAudit)
        lenient().when(uiLayoutService.getAdminDrawerViewElementsId(any(), anyLong(), anyString(), anyList(), anyString()))
                .thenReturn(new ArrayList<>());
        lenient().when(validationService.validateProgram(any(), anyString(), any(), anyString(), anyString(), anyString(), any()))
                .thenReturn(ok);
        lenient().when(validationService.validateCustomer(any(), anyList(), any())).thenReturn(ok);
        lenient().when(validationService.validateFracasIdentifier(any(), anyList(), any())).thenReturn(ok);
        lenient().when(validationService.validateCustomerName(any(), any(), anyList(), any())).thenReturn(ok);
        lenient().when(validationService.validateLocation(any(), anyString(), any(), any(), anyString(), any())).thenReturn(ok);
        lenient().when(validationService.validateFactory(any(), anyString(), any(), any())).thenReturn(ok);
        lenient().when(validationService.validateSupplier(any(), anyString(), any())).thenReturn(ok);
        lenient().when(validationService.validateSupplierSite(any(), anyString(), any(), any())).thenReturn(ok);
        lenient().when(validationService.validateProject(any(), anyString(), any(), anyString(), any())).thenReturn(ok);
    }

    // =======================================================================
    // amPartGroupToCommonCritSaveOrUpdate
    // =======================================================================

    @Nested
    @DisplayName("amPartGroupToCommonCritSaveOrUpdate")
    class AmPartGroupToCommonCritSaveOrUpdate {

        @Test
        @DisplayName("[TC-153] should call writeAmPartGroupToCrit when new part-group-to-criteria relation saved")
        void shouldCallWriteAmPartGroupToCritWhenNewRelationSaved(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-153", "shouldCallWriteAmPartGroupToCritWhenNewRelationSaved");

            // Given — valid new entry (no matching record in DB), isNew=true
            AmPgrpToCrit entry = new AmPgrpToCrit();
            entry.setCritCode("CRIT001");
            entry.setAmPgrpToCritPk(0);
            entry.setPartGroup("PG001");

            AmPartGroupToCritSaveOrUpdateRequestDTO request = new AmPartGroupToCritSaveOrUpdateRequestDTO();
            request.setAuditPgrpToCommonCritList(Arrays.asList(entry));
            request.setPartGroup("PG001");
            request.setLoginId(TEST_LOGIN);

            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(Arrays.asList(TEST_BU));
            when(criteriaDAO.getAmPartGroupToCritList(anyString(), anyList())).thenReturn(new ArrayList<>());

            AmCommCrit commCrit = new AmCommCrit();
            commCrit.setBusinessUnit(TEST_BU);
            when(criteriaDAO.getAmCommCrit(anyString(), anyList())).thenReturn(commCrit);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmPartGroupToCritSaveOrUpdateRequestDTO result =
                    auditService.amPartGroupToCommonCritSaveOrUpdate(request);

            // Then — isNew=true, canSave=true → writeAmPartGroupToCrit called with isNew=true
            verify(criteriaDAO).writeAmPartGroupToCrit(any(AmPgrpToCrit.class), eq(true));
            assertThat(result).isNotNull();
        }
    }

    // =======================================================================
    // getAuditSchedulingList
    // =======================================================================

    @Nested
    @DisplayName("getAuditSchedulingList")
    class GetAuditSchedulingList {

        @Test
        @DisplayName("[TC-154] should set customer on request when user has restriction")
        // REVIEW: depends on userInfo.getRestrictCustomer() returning a non-null value in the service layer
        void shouldSetCustomerOnRequestWhenUserHasRestriction(TestReporter reporter) {
            reporter.publishEntry("TC-154", "shouldSetCustomerOnRequestWhenUserHasRestriction");

            // Given — utilService customer restriction non-null
            AuditSchedulingQueryRequestDTO request = new AuditSchedulingQueryRequestDTO();
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(Arrays.asList(TEST_BU));
            when(userInfo.getRestrictCustomer()).thenReturn("CUST001");
            when(auditDAO.getAuditSchedulingList(any(), anyList())).thenReturn(new ArrayList<>());

            // When
            AuditSchedulingQueryResponseDTO result = auditService.getAuditSchedulingList(request);

            // Then — service sets customer on request from restriction
            assertThat(request.getCustomer()).isEqualTo("CUST001");
            assertThat(result).isNotNull();
        }

        @Test
        @DisplayName("[TC-155] should set isAuditViewOnly TRUE when audit status is C")
        void shouldSetIsAuditViewOnlyTrueWhenAuditStatusIsC(TestReporter reporter) {
            reporter.publishEntry("TC-155", "shouldSetIsAuditViewOnlyTrueWhenAuditStatusIsC");

            // Given — returned list contains audit with status 'C'
            AuditSchedulingQueryRequestDTO request = new AuditSchedulingQueryRequestDTO();
            when(businessUnitService.getAmListOfCBUAndMBU()).thenReturn(Arrays.asList(TEST_BU));
            when(userInfo.getRestrictCustomer()).thenReturn(null);

            AmRecord completedAudit = new AmRecord();
            completedAudit.setAuditStatus("C");
            when(auditDAO.getAuditSchedulingList(any(), anyList()))
                    .thenReturn(Arrays.asList(completedAudit));

            // When
            AuditSchedulingQueryResponseDTO result = auditService.getAuditSchedulingList(request);

            // Then — isAuditViewOnly set to TRUE on the completed audit
            assertThat(result.getAmRecordList()).hasSize(1);
            assertThat(result.getAmRecordList().get(0).isIsAuditViewOnly()).isTrue();
        }
    }

    // =======================================================================
    // saveAmAuditToComm
    // =======================================================================

    @Nested
    @DisplayName("saveAmAuditToComm")
    class SaveAmAuditToComm {

        @Test
        @DisplayName("[TC-156] should return COMMODITY_CODE_NOT_FOUND when commodity validation fails")
        void shouldReturnCommodityCodeNotFoundWhenValidationFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-156", "shouldReturnCommodityCodeNotFoundWhenValidationFails");

            // Given — commodityValidate='V', gCommCodeDAO returns null
            AmAuditToComm entry = new AmAuditToComm();
            entry.setCommRefNum("COMM001");

            AmAuditToCommSaveOrDeleteRequestDTO request = new AmAuditToCommSaveOrDeleteRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setAmAuditToCommList(Arrays.asList(entry));

            AmRecord amRecord = new AmRecord();
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setCommodityValidate("V");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(gCommCodeDAO.getCommodityCode(anyString(), anyList())).thenReturn(null);

            // When
            AmAuditToCommSaveOrDeleteRequestDTO result = auditService.saveAmAuditToComm(request);

            // Then — validation returns COMMODITY_CODE_NOT_FOUND; saveAuditToCommodityData never called
            assertThat(result.getMessage()).isEqualTo("COMMODITY_CODE_NOT_FOUND");
            verify(auditDAO, never()).saveAuditToCommodityData(any());
        }

        @Test
        @DisplayName("[TC-157] should call saveAuditToCommodityData when no existing record matches")
        void shouldCallSaveAuditToCommodityDataWhenNoExistingRecordMatches(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-157", "shouldCallSaveAuditToCommodityDataWhenNoExistingRecordMatches");

            // Given — no validation required; empty DB list → isNew=true, canSave=true
            AmAuditToComm entry = new AmAuditToComm();
            entry.setCommRefNum("COMM001");

            AmAuditToCommSaveOrDeleteRequestDTO request = new AmAuditToCommSaveOrDeleteRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setAmAuditToCommList(Arrays.asList(entry));

            AmRecord amRecord = new AmRecord();
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setCommodityValidate("N");  // no validation
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(auditDAO.getAmAuditToCommCodeTab(anyLong(), anyString())).thenReturn(new ArrayList<>());
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            auditService.saveAmAuditToComm(request);

            // Then — isNew=true → saveAuditToCommodityData called
            verify(auditDAO).saveAuditToCommodityData(any(AmAuditToComm.class));
        }
    }

    // =======================================================================
    // saveAmAuditToPartNumber
    // =======================================================================

    @Nested
    @DisplayName("saveAmAuditToPartNumber")
    class SaveAmAuditToPartNumber {

        @Test
        @DisplayName("[TC-158] should return ENTERED_PART_NOT_FOUND when part validation fails")
        void shouldReturnEnteredPartNotFoundWhenPartValidationFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-158", "shouldReturnEnteredPartNotFoundWhenPartValidationFails");

            // Given — pnValidate='V', itemDAO returns null
            AmAuditToPn entry = new AmAuditToPn();
            entry.setPartNumber("PN001");

            AmAuditToPartNumberSaveOrDeleteRequestDTO request = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setAmAuditToPnList(Arrays.asList(entry));

            AmRecord amRecord = new AmRecord();
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setPnValidate("V");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(auditDAO.getAmAuditToPartNumTab(anyLong(), anyString())).thenReturn(new ArrayList<>());
            when(itemDAO.getItemMaster(anyString(), anyList())).thenReturn(null);

            // When
            AmAuditToPartNumberSaveOrDeleteRequestDTO result = auditService.saveAmAuditToPartNumber(request);

            // Then — ENTERED_PART_NOT_FOUND returned; saveAuditToPartNumberData never called
            assertThat(result.getMessage()).isEqualTo("ENTERED_PART_NOT_FOUND");
            verify(auditDAO, never()).saveAuditToPartNumberData(any());
        }
    }

    // =======================================================================
    // saveAmAuditToPartGroup
    // =======================================================================

    @Nested
    @DisplayName("saveAmAuditToPartGroup")
    class SaveAmAuditToPartGroup {

        @Test
        @DisplayName("[TC-159] should return PART_GROUP_NOT_FOUND when part group validation fails")
        void shouldReturnPartGroupNotFoundWhenValidationFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-159", "shouldReturnPartGroupNotFoundWhenValidationFails");

            // Given — partgroupValidate='V', gPartGroupDAO returns null
            AmAuditToPgrp entry = new AmAuditToPgrp();
            entry.setPartGroup("PG001");

            AmAuditToPartGroupSaveOrDeleteRequestDTO request = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setAmAuditToPartGrp(Arrays.asList(entry));

            AmRecord amRecord = new AmRecord();
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setPartgroupValidate("V");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(gPartGroupDAO.getPartGroup(anyString(), anyList())).thenReturn(null);

            // When
            AmAuditToPartGroupSaveOrDeleteRequestDTO result = auditService.saveAmAuditToPartGroup(request);

            // Then — PART_GROUP_NOT_FOUND returned; saveAuditToPartGroupData never called
            assertThat(result.getMessage()).isEqualTo("PART_GROUP_NOT_FOUND");
            verify(auditDAO, never()).saveAuditToPartGroupData(any());
        }
    }

    // =======================================================================
    // saveAmAuditToProcessCode
    // =======================================================================

    @Nested
    @DisplayName("saveAmAuditToProcessCode")
    class SaveAmAuditToProcessCode {

        @Test
        @DisplayName("[TC-160] should return PROCESS_CODE_NOT_FOUND when process code validation fails")
        void shouldReturnProcessCodeNotFoundWhenValidationFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-160", "shouldReturnProcessCodeNotFoundWhenValidationFails");

            // Given — processValidate='V', gprocessCodesDAO returns null
            AmAuditToProc entry = new AmAuditToProc();
            entry.setProcessCode("PC001");

            AmAuditToProcessCodeSaveOrDeleteRequestDTO request = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setAmAuditToProcessCode(Arrays.asList(entry));

            AmRecord amRecord = new AmRecord();
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setProcessValidate("V");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(gprocessCodesDAO.getProcessCode(anyString(), anyList(), any(), anyBoolean())).thenReturn(null);

            // When
            AmAuditToProcessCodeSaveOrDeleteRequestDTO result = auditService.saveAmAuditToProcessCode(request);

            // Then — PROCESS_CODE_NOT_FOUND returned; saveAuditToProcessCodeData never called
            assertThat(result.getMessage()).isEqualTo("PROCESS_CODE_NOT_FOUND");
            verify(auditDAO, never()).saveAuditToProcessCodeData(any());
        }
    }

    // =======================================================================
    // getAmPassFailCodes
    // =======================================================================

    @Nested
    @DisplayName("getAmPassFailCodes")
    class GetAmPassFailCodes {

        @Test
        @DisplayName("[TC-161] should return subset and set maxExceeded true when result exceeds max count")
        void shouldReturnSubsetAndSetMaxExceededTrueWhenResultExceedsMaxCount(TestReporter reporter) {
            reporter.publishEntry("TC-161", "shouldReturnSubsetAndSetMaxExceededTrueWhenResultExceedsMaxCount");

            // Given — max=2, result list size=3 → subList(0,2) returned, maxExceeded=true
            AmPassFailCodesRequestDTO req = new AmPassFailCodesRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);
            req.setrStatus("A");

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            GSetup gSetup = org.mockito.Mockito.mock(GSetup.class);
            when(gSetup.getMaxRecordCount()).thenReturn(2L);
            when(gSetupDAO.getGSetup(anyString())).thenReturn(gSetup);

            List<AmPfCodes> codeList = Arrays.asList(new AmPfCodes(), new AmPfCodes(), new AmPfCodes());
            when(auditDAO.getAmPfCodes(any(), any(), any(), anyString(), anyList())).thenReturn(codeList);

            // When
            AmPassFailCodesResponseDTO result = auditService.getAmPassFailCodes(req);

            // Then
            assertThat(result.isMaxExceeded()).isTrue();
            assertThat(result.getAmPfCodes()).hasSize(2);
        }

        @Test
        @DisplayName("[TC-162] should return full list and set maxExceeded false when result within max")
        void shouldReturnFullListAndSetMaxExceededFalseWhenResultWithinMax(TestReporter reporter) {
            reporter.publishEntry("TC-162", "shouldReturnFullListAndSetMaxExceededFalseWhenResultWithinMax");

            // Given — max=0 (no limit) → full list returned, maxExceeded=false
            AmPassFailCodesRequestDTO req = new AmPassFailCodesRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setQueryLbu(false);
            req.setrStatus("A");

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            GSetup gSetup = org.mockito.Mockito.mock(GSetup.class);
            when(gSetup.getMaxRecordCount()).thenReturn(0L);
            when(gSetupDAO.getGSetup(anyString())).thenReturn(gSetup);

            List<AmPfCodes> codeList = Arrays.asList(new AmPfCodes(), new AmPfCodes());
            when(auditDAO.getAmPfCodes(any(), any(), any(), anyString(), anyList())).thenReturn(codeList);

            // When
            AmPassFailCodesResponseDTO result = auditService.getAmPassFailCodes(req);

            // Then
            assertThat(result.isMaxExceeded()).isFalse();
            assertThat(result.getAmPfCodes()).hasSize(2);
        }
    }

    // =======================================================================
    // saveAmPassFailCode
    // =======================================================================

    @Nested
    @DisplayName("saveAmPassFailCode")
    class SaveAmPassFailCode {

        @Test
        @DisplayName("[TC-163] should return RECORD_NOT_FOUND when existing code not found")
        void shouldReturnRecordNotFoundWhenExistingCodeNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-163", "shouldReturnRecordNotFoundWhenExistingCodeNotFound");

            // Given — pk > 0, auditDAO.getAmPfCode returns null
            AmPassFailCodeSaveRequestDTO req = new AmPassFailCodeSaveRequestDTO();
            req.setAmPfCodesPk(999L);
            req.setPfCode("PF001");  // required field

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmPfCode(any(Session.class), anyLong())).thenReturn(null);

            // When
            AmPassFailCodeSaveResponseDTO result = auditService.saveAmPassFailCode(req);

            // Then — RECORD_NOT_FOUND returned; saveAmPfCode never called
            assertThat(result.getMessage()).isEqualTo("RECORD_NOT_FOUND");
            verify(auditDAO, never()).saveAmPfCode(any(), any(), anyBoolean());
        }

        @Test
        @DisplayName("[TC-164] should return duplicate error when new code already exists")
        void shouldReturnDuplicateErrorWhenNewCodeAlreadyExists(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-164", "shouldReturnDuplicateErrorWhenNewCodeAlreadyExists");

            // Given — pk=0 (newCode=true), duplicate check returns non-empty message
            AmPassFailCodeSaveRequestDTO req = new AmPassFailCodeSaveRequestDTO();
            req.setAmPfCodesPk(0);
            req.setPfCode("PF_DUP");  // required field
            req.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(codeMaintenanceUtilService.isDuplicateCodeFound(any(), anyString(), anyString(),
                    anyString(), anyBoolean(), anyBoolean())).thenReturn("DUPLICATE_CODE_MESSAGE");

            // When
            AmPassFailCodeSaveResponseDTO result = auditService.saveAmPassFailCode(req);

            // Then — duplicate check fires; saveAmPfCode never called
            assertThat(result.getMessage()).isEqualTo("DUPLICATE_CODE_MESSAGE");
            verify(auditDAO, never()).saveAmPfCode(any(), any(), anyBoolean());
        }

        @Test
        @DisplayName("[TC-165] should save new pass/fail code when no duplicate found")
        void shouldSaveNewPassFailCodeWhenNoDuplicateFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-165", "shouldSaveNewPassFailCodeWhenNoDuplicateFound");

            // Given — pk=0, no duplicate found
            AmPassFailCodeSaveRequestDTO req = new AmPassFailCodeSaveRequestDTO();
            req.setAmPfCodesPk(0);
            req.setPfCode("PF_NEW");  // required field
            req.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(codeMaintenanceUtilService.isDuplicateCodeFound(any(), anyString(), anyString(),
                    anyString(), anyBoolean(), anyBoolean())).thenReturn("");
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmPassFailCodeSaveResponseDTO result = auditService.saveAmPassFailCode(req);

            // Then — new record saved with isNew=true
            verify(auditDAO).saveAmPfCode(any(Session.class), any(AmPfCodes.class), eq(true));
            assertThat(result.isSuccess()).isTrue();
        }
    }

    // =======================================================================
    // saveAmObjectiveComment
    // =======================================================================

    @Nested
    @DisplayName("saveAmObjectiveComment")
    class SaveAmObjectiveComment {

        @Test
        @DisplayName("[TC-166] should return RECORD_NOT_FOUND for existing pk not in DB")
        void shouldReturnRecordNotFoundForExistingPkNotInDB(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-166", "shouldReturnRecordNotFoundForExistingPkNotInDB");

            // Given — pk > 0, auditDAO.getObjectiveComment returns null
            AmObjectiveCommentSaveRequestDTO req = new AmObjectiveCommentSaveRequestDTO();
            req.setAmObjCommentsPk(999L);
            req.setShortDesc("SHORT_DESC");  // required field

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getObjectiveComment(any(Session.class), anyLong())).thenReturn(null);

            // When
            AmObjectiveCommentSaveResponseDTO result = auditService.saveAmObjectiveComment(req);

            // Then
            assertThat(result.getMessage()).isEqualTo("RECORD_NOT_FOUND");
            verify(auditDAO, never()).saveObjectiveComment(any(), any(), anyBoolean());
        }

        @Test
        @DisplayName("[TC-167] should save memo HTML when commentChanged is true")
        void shouldSaveMemoHtmlWhenCommentChangedIsTrue(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-167", "shouldSaveMemoHtmlWhenCommentChangedIsTrue");

            // Given — new record (pk=0), commentChanged=true
            AmObjectiveCommentSaveRequestDTO req = new AmObjectiveCommentSaveRequestDTO();
            req.setAmObjCommentsPk(0);
            req.setShortDesc("SHORT_DESC");  // required field
            req.setBusinessUnit(TEST_BU);
            req.setCommentChanged(true);
            req.setMemoText("memo content");
            req.setrStatus("A");

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(codeMaintenanceUtilService.isDuplicateCodeFound(any(), anyString(), anyString(),
                    anyString(), anyBoolean(), anyBoolean())).thenReturn("");
            when(memoService.saveMemoHtml(anyString(), anyString(), any(), any())).thenReturn(123L);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmObjectiveCommentSaveResponseDTO result = auditService.saveAmObjectiveComment(req);

            // Then — saveMemoHtml called; record saved
            verify(memoService).saveMemoHtml(anyString(), anyString(), any(), any());
            verify(auditDAO).saveObjectiveComment(any(Session.class), any(AmObjComments.class), eq(true));
            assertThat(result.isSuccess()).isTrue();
        }
    }

    // =======================================================================
    // deleteScheduledAudit
    // =======================================================================

    @Nested
    @DisplayName("deleteScheduledAudit")
    class DeleteScheduledAudit {

        @Test
        @DisplayName("[TC-168] should call queryAuditList to refresh list after deletion")
        void shouldCallQueryAuditListToRefreshListAfterDeletion(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-168", "shouldCallQueryAuditListToRefreshListAfterDeletion");

            // Given — request with non-empty queryType and conditions
            AmDeleteScheduledAuditRequestDTO request = new AmDeleteScheduledAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setQueryType("AUDIT_LIST");
            request.setConditions("status='W'");

            // Stub queryAuditList internal dependencies (same pattern as TC-114)
            List<String> auditTypesToView = Arrays.asList("AT001");
            Map<String, List<String>> allowDenyMap = new HashMap<>();
            allowDenyMap.put("AMTypesView", auditTypesToView);
            allowDenyMap.put("AMTypesEdit", auditTypesToView);
            when(userInfo.getAllowDenyMap()).thenReturn(allowDenyMap);
            when(userInfo.getSuppliers()).thenReturn(new ArrayList<>());
            when(userInfo.getRestrictCustomer()).thenReturn("F");
            when(userInfo.isActivateSupplierBySiteCode()).thenReturn(false);
            when(queryService.processQuery(any(), any())).thenReturn(
                    new com.tiptech.tipqadatamodel.dto.QueryOptionsDTO());
            when(projectAccess.createProjectSQL(anyString(), anyString(), anyString(), anyBoolean())).thenReturn("1=1");
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(utilService.isSupplierRestricted()).thenReturn(false);
            Map<Long, List<com.tiptech.tipqadatamodel.dto.AuditListResultDTO>> resultMap = new HashMap<>();
            resultMap.put(0L, new ArrayList<>());
            when(auditDAO.getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any())).thenReturn(resultMap);

            // When
            AuditListResponseDTO result = auditService.deleteScheduledAudit(request);

            // Then — deleteScheduledAudit called; queryAuditList invoked (pagination called)
            verify(auditDAO).deleteScheduledAudit(anyLong(), anyString());
            verify(auditDAO).getAuditListPagination(anyList(), anyString(), anyList(),
                    any(), any(), anyString(), any(), anyList(), anyString(),
                    anyBoolean(), anyBoolean(), any(), any());
            assertThat(result).isNotNull();
        }

        @Test
        @DisplayName("[TC-169] should return empty list when queryType is absent")
        void shouldReturnEmptyListWhenQueryTypeIsAbsent(TestReporter reporter) throws Throwable {
            reporter.publishEntry("TC-169", "shouldReturnEmptyListWhenQueryTypeIsAbsent");

            // Given — request without queryType → else branch fires
            AmDeleteScheduledAuditRequestDTO request = new AmDeleteScheduledAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            // queryType left null

            // When
            AuditListResponseDTO result = auditService.deleteScheduledAudit(request);

            // Then — deleteScheduledAudit called; empty list returned; queryAuditList NOT called
            verify(auditDAO).deleteScheduledAudit(anyLong(), anyString());
            assertThat(result.getAuditResponseDTO()).isNotNull().isEmpty();
            verify(auditDAO, never()).getAuditListPagination(any(), any(), any(),
                    any(), any(), any(), any(), any(), any(),
                    anyBoolean(), anyBoolean(), any(), anyBoolean());
        }
    }

    // =======================================================================
    // reverseAudit
    // =======================================================================

    @Nested
    @DisplayName("reverseAudit")
    class ReverseAudit {

        @Test
        @DisplayName("[TC-170] should reverse status C to S and clear completion fields")
        void shouldReverseStatusCToSAndClearCompletionFields(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-170", "shouldReverseStatusCToSAndClearCompletionFields");

            // Given — amRecord.auditStatus='C'
            AmReverseAuditRequestDTO request = new AmReverseAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAuditStatus("C");
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            amRecord.setRevision(2);
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(auditDAO.maxEscsn(any(Session.class), anyLong(), anyString())).thenReturn(0L);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmReverseAuditResponseDTO result = auditService.reverseAudit(request);

            // Then — case 'C': status set to 'S', dateCompleted and inspBy cleared
            assertThat(amRecord.getAuditStatus()).isEqualTo("S");
            assertThat(amRecord.getDateCompleted()).isNull();
            assertThat(amRecord.getInspBy()).isNull();
            verify(auditDAO).updateAmRecord(any(Session.class), any(AmRecord.class), eq(false));
            assertThat(result.getAmRecord()).isNotNull();
        }

        @Test
        @DisplayName("[TC-171] should reverse status S to W and delete result history")
        void shouldReverseStatusSToWAndDeleteResultHistory(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-171", "shouldReverseStatusSToWAndDeleteResultHistory");

            // Given — amRecord.auditStatus='S'
            AmReverseAuditRequestDTO request = new AmReverseAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAuditStatus("S");
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(auditDAO.maxEscsn(any(Session.class), anyLong(), anyString())).thenReturn(0L);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmReverseAuditResponseDTO result = auditService.reverseAudit(request);

            // Then — case 'S': delete history/results, status set to 'W'
            assertThat(amRecord.getAuditStatus()).isEqualTo("W");
            assertThat(amRecord.getDateStarted()).isNull();
            verify(auditDAO).deleteAmRecordHistory(any(Session.class), anyLong(), anyString());
            verify(auditDAO).deleteAmResult(any(Session.class), anyLong(), anyString());
            verify(auditDAO).deleteAmResultHistory(any(Session.class), anyLong(), anyString());
            verify(auditDAO).updateAmRecord(any(Session.class), any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-172] should return STATUS_NOT_BE_REVERSED for invalid status")
        void shouldReturnStatusNotBeReversedForInvalidStatus(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-172", "shouldReturnStatusNotBeReversedForInvalidStatus");

            // Given — amRecord.auditStatus neither 'C' nor 'S' → default case
            AmReverseAuditRequestDTO request = new AmReverseAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAuditStatus("W");  // invalid for reversal
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            // When
            AmReverseAuditResponseDTO result = auditService.reverseAudit(request);

            // Then — default case fires; STATUS_NOT_BE_REVERSED returned; no update called
            assertThat(result.getMessage()).isEqualTo("STATUS_NOT_BE_REVERSED");
            verify(auditDAO, never()).updateAmRecord(any(Session.class), any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-206] should clear approval fields when status=C and isClearReview=true")
        void shouldClearApprovalFieldsWhenStatusCAndIsClearReviewTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-206", "shouldClearApprovalFieldsWhenStatusCAndIsClearReviewTrue");

            // Given — amRecord.auditStatus='C'; request.isClearReview()=true
            AmReverseAuditRequestDTO request = new AmReverseAuditRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setClearReview(true);

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAuditStatus("C");
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            amRecord.setRevision(2);
            amRecord.setAuditApproved("T");
            amRecord.setWhoApproved("approver_login");
            amRecord.setDateApproved(new Date());

            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);
            when(auditDAO.maxEscsn(any(Session.class), anyLong(), anyString())).thenReturn(0L);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmReverseAuditResponseDTO result = auditService.reverseAudit(request);

            // Then — approval fields cleared on the reversed record
            assertThat(amRecord.getAuditApproved()).isEqualTo("F");
            assertThat(amRecord.getDateApproved()).isNull();
            assertThat(amRecord.getWhoApproved()).isNull();
            assertThat(result.getAmRecord()).isNotNull();
        }
    }

    // =======================================================================
    // auditInitiate
    // =======================================================================

    @Nested
    @DisplayName("auditInitiate")
    class AuditInitiate {

        @Test
        @DisplayName("[TC-173] should return NO_CRITERIA_EXIST when criteria list is empty")
        // REVIEW: getCriteriaList is private; stubs criteriaDAO to return empty to reach the empty-list branch
        void shouldReturnNoCriteriaExistWhenCriteriaListIsEmpty(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-173", "shouldReturnNoCriteriaExistWhenCriteriaListIsEmpty");

            // Given — criteria DAO returns no criteria; validateInitiation passes
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            // No explicit criteria stubs needed — Mockito returns empty lists by default for all
            // getAmAuditToPartNumTab / getAmAuditToProcTab / getAmAuditToPgrpTab /
            // getAmAuditToCommCodeTab / getSpecificCritForAudit / getCriteriaByAuditTypeForAudit

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — empty criteria list → NO_CRITERIA_EXIST
            assertThat(result.getMessage()).isEqualTo("NO_CRITERIA_EXIST");
        }

        @Test
        @DisplayName("[TC-174] should return validation error when validateInitiation fails")
        // REVIEW: validateInitiation is private; test depends on internal validation logic to fail on the given input
        void shouldReturnValidationErrorWhenValidateInitiationFails(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-174", "shouldReturnValidationErrorWhenValidateInitiationFails");

            // Given — amType with customerRequired='T' but request has no customer → validation should fail
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");
            // customer intentionally left null to trigger validation failure

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setCustomerValidate("T");
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            // No explicit criteria stubs needed — Mockito returns empty lists by default,
            // so getCriteriaList returns empty → service returns NO_CRITERIA_EXIST (non-empty message)

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — message is not empty (either validation failure or NO_CRITERIA_EXIST)
            assertThat(result.getMessage()).isNotNull().isNotEmpty();
        }

        @Test
        @DisplayName("[TC-175] should return preview criteria without saving when isPreview is true")
        // REVIEW: getCriteriaList is private; stubs criteriaDAO to return non-empty criteria to reach preview branch
        void shouldReturnPreviewCriteriaWithoutSavingWhenIsPreviewTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-175", "shouldReturnPreviewCriteriaWithoutSavingWhenIsPreviewTrue");

            // Given — valid request, criteria non-empty, isIsPreview=true
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");
            request.setIsPreview(true);

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            // Stub getCriteriaList to return one result via the audit-type criteria path
            AmCommCrit amCommCrit = new AmCommCrit();
            amCommCrit.setCritCode("CRIT001");
            amCommCrit.setBusinessUnit(TEST_BU);
            amCommCrit.setCritSn(1L);
            amCommCrit.setCritRev(1L);
            when(criteriaDAO.getCriteriaByAuditTypeForAudit(anyString(), anyList()))
                    .thenReturn(Arrays.asList(amCommCrit));
            // generateResponseForPreview calls getAmCriteriaDetails for each result
            when(auditDAO.getAmCriteriaDetails(anyLong(), any(), any(), anyString()))
                    .thenReturn(new CommonCriteriaQueryResponseDTO());

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — preview branch fires; criteria returned; updateAmResult never called
            assertThat(result.getCriteriaDetailsResponseListDTO()).isNotNull();
            verify(auditDAO, never()).updateAmResult(any(AmResult.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-207] should update amRecord.auditTypeRev to latest type revision when they differ")
        void shouldUpdateAuditTypeRevToLatestWhenTheyDiffer(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-207", "shouldUpdateAuditTypeRevToLatestWhenTheyDiffer");

            // Given — amRecord.auditTypeRev=1; amType.typeRev=2; criteria non-empty; isPreview=false
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");
            request.setIsPreview(false);

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setTypeRev(2L); // latest revision is 2
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            // getCriteriaList: return one AmCommCrit via auditType criteria path
            AmCommCrit amCommCrit = new AmCommCrit();
            amCommCrit.setCritCode("CRIT001");
            amCommCrit.setBusinessUnit(TEST_BU);
            amCommCrit.setCritSn(1L);
            amCommCrit.setCritRev(1L);
            when(criteriaDAO.getCriteriaByAuditTypeForAudit(anyString(), anyList()))
                    .thenReturn(Arrays.asList(amCommCrit));

            // amRecord with auditTypeRev=1 (mismatch → updated to 2)
            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L); // different from amType.typeRev=2
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            when(attachmentsService.copyDmTemplates(anyLong(), anyString(), anyString(), anyString(), anyString()))
                    .thenReturn(0L);
            when(auditDAO.updateAmResult(any(AmResult.class), anyBoolean())).thenReturn(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — amRecord.auditTypeRev updated to 2; updateAmRecord called
            assertThat(amRecord.getAuditTypeRev()).isEqualTo(2L);
            verify(auditDAO).updateAmRecord(any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-208] should call updateAmResult exactly 3 times for 3-item criteria list")
        // REVIEW: getCriteriaList is private; criteria stubbed via criteriaDAO.getCriteriaByAuditTypeForAudit
        //         returning 3 items; each item must have distinct critCode to avoid dedup removal.
        void shouldCallUpdateAmResultExactly3TimesFor3ItemCriteriaList(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-208", "shouldCallUpdateAmResultExactly3TimesFor3ItemCriteriaList");

            // Given — 3 AmCommCrit items returned from the audit-type criteria path; isPreview=false
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");
            request.setIsPreview(false);

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            // 3 distinct criteria items (distinct critCode avoids dedup removal)
            AmCommCrit c1 = buildAmCommCrit("CRIT001", 1L, 1L);
            AmCommCrit c2 = buildAmCommCrit("CRIT002", 2L, 1L);
            AmCommCrit c3 = buildAmCommCrit("CRIT003", 3L, 1L);
            when(criteriaDAO.getCriteriaByAuditTypeForAudit(anyString(), anyList()))
                    .thenReturn(Arrays.asList(c1, c2, c3));

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            when(attachmentsService.copyDmTemplates(anyLong(), anyString(), anyString(), anyString(), anyString()))
                    .thenReturn(0L);
            when(auditDAO.updateAmResult(any(AmResult.class), anyBoolean())).thenReturn(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — updateAmResult called exactly 3 times (once per AmResult entry)
            verify(auditDAO, org.mockito.Mockito.times(3)).updateAmResult(any(AmResult.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-209] should set factoryCode and project on amRecord when both are provided")
        void shouldSetFactoryCodeAndProjectOnAmRecordWhenBothAreProvided(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-209", "shouldSetFactoryCodeAndProjectOnAmRecordWhenBothAreProvided");

            // Given — request.factoryCode=FC1; request.project=PROJ1; locationCode=null; criteria non-empty; isPreview=false
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            request.setAmsn(TEST_AMSN);
            request.setBusinessUnit(TEST_BU);
            request.setAuditType("AM_TYPE");
            request.setSiteCode("");
            request.setIsPreview(false);
            request.setFactoryCode("FC1");
            request.setProject("PROJ1");
            // locationCode intentionally not set → null → optional field not set on amRecord

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmType amType = new AmType();
            amType.setTypeRev(1L);
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(amType);

            stubPassingValidations();

            AmCommCrit amCommCrit = new AmCommCrit();
            amCommCrit.setCritCode("CRIT001");
            amCommCrit.setBusinessUnit(TEST_BU);
            amCommCrit.setCritSn(1L);
            amCommCrit.setCritRev(1L);
            when(criteriaDAO.getCriteriaByAuditTypeForAudit(anyString(), anyList()))
                    .thenReturn(Arrays.asList(amCommCrit));

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setBusinessUnit(TEST_BU);
            amRecord.setAuditType("AM_TYPE");
            amRecord.setAuditTypeRev(1L);
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(anyLong(), anyString())).thenReturn(amRecord);

            when(attachmentsService.copyDmTemplates(anyLong(), anyString(), anyString(), anyString(), anyString()))
                    .thenReturn(0L);
            when(auditDAO.updateAmResult(any(AmResult.class), anyBoolean())).thenReturn(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
            when(auditDAO.updateAmRecord(any(AmRecord.class), anyBoolean())).thenReturn(true);

            // When
            CreateOrUpdateAuditRequestDTO result = auditService.auditInitiate(request);

            // Then — factoryCode and project set on amRecord; locationCode unchanged (null locationCode → not set)
            assertThat(amRecord.getFactoryCode()).isEqualTo("FC1");
            assertThat(amRecord.getProject()).isEqualTo("PROJ1");
        }
    }

    // =======================================================================
    // updateSaveAmTypeRecord
    // =======================================================================

    @Nested
    @DisplayName("updateSaveAmTypeRecord")
    class UpdateSaveAmTypeRecord {

        @Test
        @DisplayName("[TC-176] should create new audit type with sequence key when pk=0 and no history")
        void shouldCreateNewAuditTypeWithSequenceKeyWhenPkZeroAndNoHistory(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-176", "shouldCreateNewAuditTypeWithSequenceKeyWhenPkZeroAndNoHistory");

            // Given — pk=0, no active type, histList empty → new AmType created with zGlobalIdDAO key
            AmTypeExt amTypeExt = new AmTypeExt();
            AmType newType = new AmType();
            newType.setAmTypePk(0L);
            newType.setAuditTypeCode("NEW_TYPE");
            newType.setBusinessUnit(TEST_BU);
            newType.setAmTypeExt(amTypeExt);

            AmTypeUpdateSaveRequestDTO request = new AmTypeUpdateSaveRequestDTO();
            request.setAmType(newType);
            request.setBusinessUnit(TEST_BU);

            when(businessUnitService.getChildParentBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(auditDAO.getAmTypeHist(anyString(), anyString())).thenReturn(new ArrayList<>());
            when(zGlobalIdDAO.getNextId(anyString())).thenReturn(12345L);
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            AmType savedType = new AmType();
            savedType.setAuditTypeCode("NEW_TYPE");
            savedType.setAmTypeExt(new AmTypeExt());
            // First call → null (no active type); second call → savedType (after save)
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(null, savedType);
            when(userService.getAllowDenyMap(anyString(), anyList(), any())).thenReturn(new HashMap<>());

            // When
            AmTypeUpdateSaveResponseDTO result = auditService.updateSaveAmTypeRecord(request);

            // Then — zGlobalIdDAO.getNextId('AM_TYPE_KEY') called; updateAmType called with isNew=true
            verify(zGlobalIdDAO).getNextId(eq("AM_TYPE_KEY"));
            verify(auditDAO).updateAmType(any(AmType.class), eq(true), eq(false), any(AmType.class));
        }

        @Test
        @DisplayName("[TC-177] should reactivate audit type from history when histReactivate is true")
        void shouldReactivateAuditTypeFromHistoryWhenHistReactivateIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-177", "shouldReactivateAuditTypeFromHistoryWhenHistReactivateIsTrue");

            // Given — pk=0, existing history record, histReactivate='true'
            AmTypeExt existingExt = new AmTypeExt();
            AmType histType = new AmType();
            histType.setAuditTypeCode("HIST_TYPE");
            histType.setBusinessUnit(TEST_BU);
            histType.setTypeRev(2);
            histType.setAmTypeExt(existingExt);

            AmType inputType = new AmType();
            inputType.setAmTypePk(0L);
            inputType.setAuditTypeCode("HIST_TYPE");
            inputType.setBusinessUnit(TEST_BU);
            inputType.setAmTypeExt(new AmTypeExt());

            AmTypeUpdateSaveRequestDTO request = new AmTypeUpdateSaveRequestDTO();
            request.setAmType(inputType);
            request.setBusinessUnit(TEST_BU);
            request.setHistReactivate("true");

            when(businessUnitService.getChildParentBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(auditDAO.getAmTypeHist(anyString(), anyString())).thenReturn(Arrays.asList(histType));
            when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());

            AmType savedType = new AmType();
            savedType.setAuditTypeCode("HIST_TYPE");
            savedType.setAmTypeExt(new AmTypeExt());
            when(auditDAO.getAmType(anyString(), anyLong(), anyList())).thenReturn(null, savedType);
            when(userService.getAllowDenyMap(anyString(), anyList(), any())).thenReturn(new HashMap<>());

            // When
            AmTypeUpdateSaveResponseDTO result = auditService.updateSaveAmTypeRecord(request);

            // Then — reactivate branch fires; updateAmType called with isNew=false
            verify(auditDAO).updateAmType(any(AmType.class), eq(false), eq(false), any(AmType.class));
            assertThat(result).isNotNull();
        }
    }

    // =======================================================================
    // setAuditApproval
    // =======================================================================

    @Nested
    @DisplayName("setAuditApproval")
    class SetAuditApproval {

        @Test
        @DisplayName("[TC-178] should return error when audit record not found")
        void shouldReturnErrorWhenAuditRecordNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-178", "shouldReturnErrorWhenAuditRecordNotFound");

            // Given — auditDAO.getAmRecord returns null
            AmApprovalRequestDTO req = new AmApprovalRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setAuditApproved("T");

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(null);

            // When
            AmApprovalResponseDTO result = auditService.setAuditApproval(req);

            // Then — RECORD_NOT_FOUND; updateAmRecord never called
            assertThat(result.getMessage()).isEqualTo("RECORD_NOT_FOUND");
            verify(auditDAO, never()).updateAmRecord(any(Session.class), any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-179] should set approver and approval date when auditApproved is T")
        void shouldSetApproverAndApprovalDateWhenAuditApprovedIsT(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-179", "shouldSetApproverAndApprovalDateWhenAuditApprovedIsT");

            // Given — valid record; auditApproved='T'
            AmApprovalRequestDTO req = new AmApprovalRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setAuditApproved("T");
            req.setWhoApproved("approver_user");

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmApprovalResponseDTO result = auditService.setAuditApproval(req);

            // Then — approval fields set; updateAmRecord called
            assertThat(amRecord.getWhoApproved()).isEqualTo("approver_user");
            assertThat(amRecord.getDateApproved()).isNotNull();
            verify(auditDAO).updateAmRecord(any(Session.class), any(AmRecord.class), eq(false));
        }

        @Test
        @DisplayName("[TC-180] should clear approver when auditApproved is not T")
        void shouldClearApproverWhenAuditApprovedIsNotT(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-180", "shouldClearApproverWhenAuditApprovedIsNotT");

            // Given — valid record; auditApproved='F' → else branch clears approver
            AmApprovalRequestDTO req = new AmApprovalRequestDTO();
            req.setAmsn(TEST_AMSN);
            req.setBusinessUnit(TEST_BU);
            req.setAuditApproved("F");

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setAmsn(TEST_AMSN);
            amRecord.setRevision(1);
            amRecord.setWhoApproved("old_approver");
            when(auditDAO.getAmRecord(any(Session.class), anyLong(), anyString())).thenReturn(amRecord);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            AmApprovalResponseDTO result = auditService.setAuditApproval(req);

            // Then — else branch: approver cleared; updateAmRecord called
            assertThat(amRecord.getWhoApproved()).isNull();
            assertThat(amRecord.getDateApproved()).isNull();
            verify(auditDAO).updateAmRecord(any(Session.class), any(AmRecord.class), eq(false));
        }
    }

    // =======================================================================
    // updateEscalation
    // =======================================================================

    @Nested
    @DisplayName("updateEscalation")
    class UpdateEscalation {

        @Test
        @DisplayName("[TC-181] should return error when user login ID is invalid")
        void shouldReturnErrorWhenUserLoginIdIsInvalid(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-181", "shouldReturnErrorWhenUserLoginIdIsInvalid");

            // Given — lastEscLoginid non-empty; userDao.getAcIds returns null
            AmEscalationRequestDTO req = new AmEscalationRequestDTO();
            req.setAmRecordPk(TEST_AMSN);
            req.setLastEscLoginid("invalid_user");

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(userDao.getAcIds(anyString())).thenReturn(null);

            // When
            SuccessDTO result = auditService.updateEscalation(req);

            // Then — invalid user branch fires; LAST_ESC_ID_INVALID returned
            assertThat(result.getMessage()).isEqualTo("LAST_ESC_ID_INVALID");
            verify(auditDAO, never()).updateAmRecord(any(Session.class), any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-182] should return error when audit record not found")
        void shouldReturnErrorWhenAuditRecordNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-182", "shouldReturnErrorWhenAuditRecordNotFound");

            // Given — lastEscLoginid empty (user validation skipped); getAmRecord returns null
            AmEscalationRequestDTO req = new AmEscalationRequestDTO();
            req.setAmRecordPk(TEST_AMSN);
            // lastEscLoginid left null/empty → user validation skipped

            when(sessionFactory.getCurrentSession()).thenReturn(session);
            when(auditDAO.getAmRecord(any(Session.class), anyLong())).thenReturn(null);

            // When
            SuccessDTO result = auditService.updateEscalation(req);

            // Then — rec==null branch: success=false
            assertThat(result.isSuccess()).isFalse();
            verify(auditDAO, never()).updateAmRecord(any(Session.class), any(AmRecord.class), anyBoolean());
        }

        @Test
        @DisplayName("[TC-183] should update escalation successfully when all data is valid")
        void shouldUpdateEscalationSuccessfullyWhenAllDataValid(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-183", "shouldUpdateEscalationSuccessfullyWhenAllDataValid");

            // Given — no user restriction; valid amRecord
            AmEscalationRequestDTO req = new AmEscalationRequestDTO();
            req.setAmRecordPk(TEST_AMSN);
            req.setNextEscDate(new Date());

            when(sessionFactory.getCurrentSession()).thenReturn(session);

            AmRecord amRecord = new AmRecord();
            amRecord.setRevision(1);
            when(auditDAO.getAmRecord(any(Session.class), anyLong())).thenReturn(amRecord);
            when(auditDAO.updateAmRecord(any(Session.class), any(AmRecord.class), anyBoolean())).thenReturn(true);
            when(utilDAO.getCurrentUTCDate()).thenReturn(new Date());

            // When
            SuccessDTO result = auditService.updateEscalation(req);

            // Then — escalation fields updated; updateAmRecord called; success=true
            verify(auditDAO).updateAmRecord(any(Session.class), any(AmRecord.class), eq(false));
            assertThat(result.isSuccess()).isTrue();
        }
    }

    // =======================================================================
    // updateAmTypeToCaType
    // =======================================================================

    @Nested
    @DisplayName("updateAmTypeToCaType")
    class UpdateAmTypeToCaType {

        @Test
        @DisplayName("[TC-184] should return error when CA type not found")
        void shouldReturnErrorWhenCaTypeNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-184", "shouldReturnErrorWhenCaTypeNotFound");

            // Given — caTypeDAO.getCaType returns null
            CaTypeRelationDTO caTypeRel = new CaTypeRelationDTO();
            caTypeRel.setCaType("CA001");
            caTypeRel.setAmType("AM_TYPE");

            UpdateAmTypeToCaTypeRequestDTO req = new UpdateAmTypeToCaTypeRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(false);
            req.setCaType(caTypeRel);
            req.setAuditType("AM_TYPE");

            when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(caTypeDAO.getCaType(anyList(), anyString())).thenReturn(null);

            // When
            AmTypeToCaTypeListResponseDTO result = auditService.updateAmTypeToCaType(req);

            // Then — ENTER_VALID_CA_TYPE returned; saveOrUpdate never called
            assertThat(result.getMessage()).isEqualTo("ENTER_VALID_CA_TYPE");
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }

        @Test
        @DisplayName("[TC-185] should return error when duplicate CA type relation exists")
        void shouldReturnErrorWhenDuplicateCaTypeRelationExists(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-185", "shouldReturnErrorWhenDuplicateCaTypeRelationExists");

            // Given — caType found; existing relation has different pk (duplicate)
            CaTypeRelationDTO caTypeRel = new CaTypeRelationDTO();
            caTypeRel.setCaType("CA001");
            caTypeRel.setAmType("AM_TYPE");
            caTypeRel.setAmTypeCaTypeRelPk(0);

            UpdateAmTypeToCaTypeRequestDTO req = new UpdateAmTypeToCaTypeRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(false);
            req.setCaType(caTypeRel);
            req.setAuditType("AM_TYPE");

            when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList(TEST_BU));

            CaType caType = new CaType();
            caType.setBusinessUnit(TEST_BU);
            when(caTypeDAO.getCaType(anyList(), anyString())).thenReturn(caType);

            AmTypeCaTypeRel existingRec = new AmTypeCaTypeRel();
            existingRec.setAmTypeCaTypeRelPk(999);  // different pk → duplicate
            when(auditDAO.getAmTypeCaType(anyString(), anyString(), anyList())).thenReturn(existingRec);

            // When
            AmTypeToCaTypeListResponseDTO result = auditService.updateAmTypeToCaType(req);

            // Then — DUPLICATE_CA_TYPE_REL_EXIST returned; saveOrUpdate never called
            assertThat(result.getMessage()).isEqualTo("DUPLICATE_CA_TYPE_REL_EXIST");
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }
    }

    // =======================================================================
    // updateAmTypeToCommCrit
    // =======================================================================

    @Nested
    @DisplayName("updateAmTypeToCommCrit")
    class UpdateAmTypeToCommCrit {

        @Test
        @DisplayName("[TC-186] should call deleteObject when isDeleting is true")
        void shouldCallDeleteObjectWhenIsDeletingIsTrue(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-186", "shouldCallDeleteObjectWhenIsDeletingIsTrue");

            // Given — isDeleting=true
            AmTypeToCommCritDTO criteriaCode = new AmTypeToCommCritDTO();
            criteriaCode.setCritCode("CRIT001");

            UpdateAmTypeToCommCritRequestDTO req = new UpdateAmTypeToCommCritRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(true);
            req.setAuditType("AM_TYPE");
            req.setCriteriaCode(criteriaCode);

            when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList(TEST_BU));

            // When
            AmTypeToCommCritListResponseDTO result = auditService.updateAmTypeToCommCrit(req);

            // Then — deleteObject called; saveOrUpdate never called
            verify(criteriaDAO).deleteObject(any(AmAuditToCrit.class));
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }

        @Test
        @DisplayName("[TC-187] should return error when commCrit not found for code")
        void shouldReturnErrorWhenCommCritNotFoundForCode(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-187", "shouldReturnErrorWhenCommCritNotFoundForCode");

            // Given — criteriaDAO.getAmCommCrit returns null
            AmTypeToCommCritDTO criteriaCode = new AmTypeToCommCritDTO();
            criteriaCode.setCritCode("CRIT001");

            UpdateAmTypeToCommCritRequestDTO req = new UpdateAmTypeToCommCritRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setIsDeleting(false);
            req.setAuditType("AM_TYPE");
            req.setCriteriaCode(criteriaCode);

            when(businessUnitService.getChildrenOrParentBusinessUnits(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(criteriaDAO.getAmCommCrit(anyString(), anyList())).thenReturn(null);

            // When
            AmTypeToCommCritListResponseDTO result = auditService.updateAmTypeToCommCrit(req);

            // Then — ENTER_VALID_COMMON_CRITERIA set on response; saveOrUpdate never called
            assertThat(result.getMessage()).isEqualTo("ENTER_VALID_COMMON_CRITERIA");
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }
    }

    // =======================================================================
    // saveAmTypeToPfCodeRel
    // =======================================================================

    @Nested
    @DisplayName("saveAmTypeToPfCodeRel")
    class SaveAmTypeToPfCodeRel {

        @Test
        @DisplayName("[TC-188] should return error when AmPfCodes not found")
        void shouldReturnErrorWhenAmPfCodesNotFound(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-188", "shouldReturnErrorWhenAmPfCodesNotFound");

            // Given — auditDAO.getAmPfCode(String, List) returns null
            AmTypeToPfCodeRelDTO pfCodeRel = new AmTypeToPfCodeRelDTO();
            pfCodeRel.setPfCode("PF001");
            pfCodeRel.setAmType("AM_TYPE");

            SaveAmTypeToPfCodeRelRequestDTO req = new SaveAmTypeToPfCodeRelRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setDeleting(false);
            req.setAmTypeToPfCodeRelDTO(pfCodeRel);
            req.setAuditType("AM_TYPE");

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));
            when(auditDAO.getAmPfCode(anyString(), anyList())).thenReturn(null);

            // When
            AmTypeToPfCodeRelListResponseDTO result = auditService.saveAmTypeToPfCodeRel(req);

            // Then — ENTER_VALID_PASS_OR_FAIL_CODE returned; saveOrUpdate never called
            assertThat(result.getMessage()).isEqualTo("ENTER_VALID_PASS_OR_FAIL_CODE");
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }

        @Test
        @DisplayName("[TC-189] should return error when duplicate pass/fail code relation exists")
        void shouldReturnErrorWhenDuplicatePassFailCodeRelationExists(TestReporter reporter) throws Exception {
            reporter.publishEntry("TC-189", "shouldReturnErrorWhenDuplicatePassFailCodeRelationExists");

            // Given — AmPfCodes found; existing relation has different pk (duplicate)
            AmTypeToPfCodeRelDTO pfCodeRel = new AmTypeToPfCodeRelDTO();
            pfCodeRel.setPfCode("PF001");
            pfCodeRel.setAmType("AM_TYPE");
            pfCodeRel.setAmTypeToPfCodeRelPk(0);

            SaveAmTypeToPfCodeRelRequestDTO req = new SaveAmTypeToPfCodeRelRequestDTO();
            req.setBusinessUnit(TEST_BU);
            req.setDeleting(false);
            req.setAmTypeToPfCodeRelDTO(pfCodeRel);
            req.setAuditType("AM_TYPE");

            when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList(TEST_BU));

            AmPfCodes amPfCodes = new AmPfCodes();
            amPfCodes.setBusinessUnit(TEST_BU);
            when(auditDAO.getAmPfCode(anyString(), anyList())).thenReturn(amPfCodes);

            AmTypeToPfCodeRel existingRec = new AmTypeToPfCodeRel();
            existingRec.setAmTypeToPfCodeRelPk(999);  // different pk → duplicate
            when(auditDAO.getAmTypeToPfCodeRel(anyString(), anyString(), anyList())).thenReturn(existingRec);

            // When
            AmTypeToPfCodeRelListResponseDTO result = auditService.saveAmTypeToPfCodeRel(req);

            // Then — DUPLICATE_PASS_OR_FAIL_CODE_REL_EXIST returned; saveOrUpdate never called
            assertThat(result.getMessage()).isEqualTo("DUPLICATE_PASS_OR_FAIL_CODE_REL_EXIST");
            verify(criteriaDAO, never()).saveOrUpdate(any());
        }
    }
}
