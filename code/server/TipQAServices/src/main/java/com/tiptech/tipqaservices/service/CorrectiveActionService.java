// LINT_TAG D2A479D874720242CF8AF0D8E550A2ED14F9DF9EAFABD9A67216C26B0CA86895
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaCategoryDAO;
import com.tiptech.tipqadatamodel.dao.CaHumanFactorCategoryDAO;
import com.tiptech.tipqadatamodel.dao.CaLinkedDocumentsDAO;
import com.tiptech.tipqadatamodel.dao.CaTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CalineCaCoDAO;
import com.tiptech.tipqadatamodel.dao.CalineClsDAO;
import com.tiptech.tipqadatamodel.dao.CalineDDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GRiskAssessmentLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.CA5WhyPopup;
import com.tiptech.tipqadatamodel.domain.Ca6MPopup;
import com.tiptech.tipqadatamodel.domain.Ca6MPopupCodesRel;
import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentWitness;
import com.tiptech.tipqadatamodel.domain.CaAssociatedParts;
import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaConclusionPopup;
import com.tiptech.tipqadatamodel.domain.CaConclusionPopupHist;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaHumanFactorCategory;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.domain.CaMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetail;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetailAudit;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeader;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeaderAudit;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDllCodes;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BetterQueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CACategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAHumanFactoryCategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.Ca6MPopupDTO;
import com.tiptech.tipqadatamodel.dto.Ca6MPopupDataDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaClsLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaClsLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaHumanFactoryCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaHumanFactoryCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSupplierRecoveryDataDTO;
import com.tiptech.tipqadatamodel.dto.CaSuprecPopDetailDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanCaCodeTemplateDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanCaCodeTemplateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateLowerDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.CaTemplateNameListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTemplateDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaVoidDTO;
import com.tiptech.tipqadatamodel.dto.CalineDDTO;
import com.tiptech.tipqadatamodel.dto.CorrectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCaEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.caSupplierRecoverySaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.CaActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CaActionHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CaBaseDTO;
import com.tiptech.tipqaservices.dto.CaCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CaCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqaservices.dto.CaRequestDTO;
import com.tiptech.tipqaservices.dto.CaReverseRequestDTO;
import com.tiptech.tipqaservices.dto.CaReverseResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.CaTemplateNameListRequestDTO;
import com.tiptech.tipqaservices.dto.CaVoidDataRequestDTO;
import com.tiptech.tipqaservices.dto.CaVoidDataResponseDTO;
import com.tiptech.tipqaservices.dto.CalineCaCoListDTO;
import com.tiptech.tipqaservices.dto.CalineClsListDTO;
import com.tiptech.tipqaservices.dto.CalineDListDTO;
import com.tiptech.tipqaservices.dto.CorrectHistListRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CreateLinkedCAFromAMRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaReesponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaRequestObj;
import com.tiptech.tipqaservices.dto.MassReassignCommNcCaRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelIdRecordResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignCaRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.enums.CorrectiveActionStatus;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static java.util.stream.Collectors.groupingBy;


@Service(value = "CorrectiveActionService")
@Scope("singleton")
public class CorrectiveActionService extends BaseDAO {

    final static org.apache.logging.log4j.Logger logger = LogManager.getLogger(CorrectiveActionService.class);

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private CaTaskPlanDAO caTaskPlanDAO;

    @Autowired
    private CalineClsDAO calineClsDAO;

    @Autowired
    private CalineCaCoDAO calineCaCoDAO;

    @Autowired
    private CalineDDAO calineDDAO;

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private GCaCodeDAO gCaCodeDAO;

    @Autowired
    private CaLinkedDocumentsDAO caLinkedDocumentsDAO;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private CaCategoryDAO caCategoryDAO;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private AgingService agingService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    AgingDAO agingDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SrSetupDAO srSetupDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private GRiskAssessmentLevelDAO gRiskAssessmentLevelDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private AuditDAO auditDAO;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private UtilService utilService;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;

    @Autowired
    private PartCriticalityDAO partCriticalityDAO;

    @Autowired
    private CaHumanFactorCategoryDAO caHumanFactorCategoryDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private WorkCenterDAO workCenterDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private ProjectAccess projectAccess;
    
    @Autowired
    private GDllCodesDAO gDllCodesDao;
    
    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

    @Autowired
    private RiskManagementDAO riskManagementDAO;
    
    @Autowired
    private AccessControlDAO accessControlDao;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    @Autowired
    private ProjectDAO projectDAO;
    
    @Autowired
    private UserSettingsService userSettingsService;

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private ChTypeDAO chTypeDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private AttachmentsService attachmentsService;


    public List<PortalCorrectiveActionResponseDTO> getPortalCorrectiveActionRecords(PortalRequestDTO dto) throws Exception {
//        String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
//        RecordStatus recordStatus = null;
//        businessUnit = dto.getBusinessUnit();
//        custNum = dto.getCustomer();
//        supplier = dto.getSupplier();
//        supplierSite = dto.getSiteCode();
//        caWhoResp = dto.getLoginId();
//        recordStatus = dto.getRecordStatus();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypes = allowDenyMap.get("CATypesView");

        List<Correct> receivingCorrectiveActions = correctiveActionDAO.getPortalCorrectiveActions(dto, caTypes);
        List<PortalCorrectiveActionResponseDTO> receivingCorrectiveActionResponseDTOList = new ArrayList(receivingCorrectiveActions.size());
        for (Correct correct : receivingCorrectiveActions) {
            if (!exportLicenseSvc.exportRestricted(correct.getCaPn(), "", true)) {
                PortalCorrectiveActionResponseDTO receivingCorrectiveActionResponseDTO = new PortalCorrectiveActionResponseDTO();
                BeanUtils.copyProperties(receivingCorrectiveActionResponseDTO, correct);
                receivingCorrectiveActionResponseDTOList.add(receivingCorrectiveActionResponseDTO);
            }
        }
        return receivingCorrectiveActionResponseDTOList;
    }

    private void appToFracas(StringBuilder sql) {
        sql.append("((EXISTS (SELECT CASN FROM CALINE_CA_CO \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = CALINE_CA_CO.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT \n");
        sql.append("WHERE CALINE_CA_CO.CASN = CORRECT.CASN AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CASN FROM CALINE_CA_CO \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = CALINE_CA_CO.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT \n");
        sql.append("WHERE CALINE_CA_CO.CASN = CORRECT.CASN AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CA_CONTRACT IN (SELECT CONTRACT FROM G_PROJECT \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CA_PROJECT IN (SELECT PROJECT FROM G_PROJECT \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CA_SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CUSTOMER_NUMBER IN (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CA_PN IN (SELECT PART_NUMBER FROM G_ITEM_MASTER \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (CORRECT.CA_PROGRAMCODE IN (SELECT PROGRAM_CODE FROM G_PROGRAM_CODE \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')))");
    }

    private void notAppToFracas(StringBuilder sql) {
        sql.append("((NOT EXISTS (SELECT CASN FROM CALINE_CA_CO \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = CALINE_CA_CO.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT \n");
        sql.append("WHERE CALINE_CA_CO.CASN = CORRECT.CASN AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CASN FROM CALINE_CA_CO \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = CALINE_CA_CO.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT \n");
        sql.append("WHERE CALINE_CA_CO.CASN = CORRECT.CASN AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CA_CONTRACT NOT IN (SELECT CONTRACT FROM G_PROJECT \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CA_PROJECT NOT IN (SELECT PROJECT FROM G_PROJECT \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CA_SUPPLIER NOT IN (SELECT V_NUMBER FROM G_VENDOR \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CUSTOMER_NUMBER NOT IN (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CA_PN NOT IN (SELECT PART_NUMBER FROM G_ITEM_MASTER \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (CORRECT.CA_PROGRAMCODE NOT IN (SELECT PROGRAM_CODE FROM G_PROGRAM_CODE \n");
        sql.append("WHERE BUSINESS_UNIT = CORRECT.BUSINESS_UNIT AND APPLIES_TO_FRACAS = 'T')))");
    }

    private void revisedBy(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("CORRECT_HIST.WHO_MODIFIED");
        columns.add("CORRECT_HIST.FLW_WHO_MODIFIED");
        columns.add("CA_TASK_PLAN_HIST.WHO_MODIFIED");
        columns.add("CALINE_D_HIST.REVISED_BY");
        columns.add("CALINE_CA_CO_HIST.REVISED_BY");
        columns.add("CALINE_CLS_HIST.REVISED_BY");
        String key = "QBCArevisedBy";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    private void revisedDate(StringBuilder sql, QuerySpecificDTO curr, Map<String, Date> dates) throws Throwable {
        List<String> columns = new ArrayList<>();
        columns.add("CORRECT_HIST.DATE_MODIFIED");
        columns.add("CORRECT_HIST.FLW_DATE_MODIFIED");
        columns.add("CA_TASK_PLAN_HIST.DATE_MODIFIED");
        columns.add("CALINE_D_HIST.REVISED_DATE");
        columns.add("CALINE_CA_CO_HIST.REVISED_DATE");
        columns.add("CALINE_CLS_HIST.REVISED_DATE");
        String template = curr.getOp().getTemplate();
        List vals = curr.getValues();
        Date today = org.apache.commons.lang3.time.DateUtils.truncate(dateUtils.getCurrentUTCDate(), java.util.Calendar.DAY_OF_MONTH);
        List<String> dateres = queryService.processDate(dates, curr.getOp(), vals, today, "QBCAdateMod", 0);
        //
        String temp = "";
        String temp2 = "";
        switch (dateres.size()) {
            case 2:
                temp2 = dateres.get(1);
            case 1:
                temp = dateres.get(0);
            default:
                break;
        }
        //
        boolean isFirst = true;
        for (String col : columns) {
            String crit = template.replace("col", col);
            crit = crit.replace("snip2", temp2);
            crit = crit.replace("snip", temp);
            if (!isFirst) {
                sql.append("\n OR ");
            }
            sql.append("(").append(crit).append(")");
            isFirst = false;
        }
    }

    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();

        for (QuerySpecificDTO entry : specs) {

            switch (entry.getName()) {
                case "SHAND_DATE_REVISED":
                case "SHAND_REVISED_BY":
                    if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CORRECT_HIST ")) {
                        String join = "LEFT JOIN CORRECT_HIST ON CORRECT_HIST.CASN = CORRECT.CASN AND  CORRECT_HIST.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CA_TASK_PLAN_HIST ")) {
                        String join = "LEFT JOIN CA_TASK_PLAN_HIST ON CA_TASK_PLAN_HIST.CASN = CORRECT.CASN AND  CA_TASK_PLAN_HIST.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_D_HIST ")) {
                        String join = "LEFT JOIN CALINE_D_HIST ON CALINE_D_HIST.CASN = CORRECT.CASN AND  CALINE_D_HIST.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CA_CO_HIST ")) {
                        String join = "LEFT JOIN CALINE_CA_CO_HIST ON CALINE_CA_CO_HIST.CASN = CORRECT.CASN AND  CALINE_CA_CO_HIST.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CLS_HIST ")) {
                        String join = "LEFT JOIN CALINE_CLS_HIST ON CALINE_CLS_HIST.CASN = CORRECT.CASN AND  CALINE_CLS_HIST.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_CA_MEMO":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_D ")) {
                        String join = "LEFT JOIN CALINE_D CALINE_D ON CORRECT.CASN = CALINE_D.CASN AND CALINE_D.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CA_CO")) {
                        String join = "LEFT JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CALINE_D.CA_LETTER = CALINE_CA_CO.CA_LETTER AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CLS ")) {
                        String join = "LEFT JOIN CALINE_CLS CALINE_CLS ON CORRECT.CASN = CALINE_CLS.CASN AND CALINE_D.CA_LETTER = CALINE_CLS.CA_LETTER AND CALINE_CLS.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CA_MEMO_TEXT ")) {
                        String join = " LEFT JOIN ( SELECT CA_TASK_PLAN.CASN, CA_TASK_PLAN.TASK_PLAN_MTSN, CA_TASK_PLAN.FOLLOWUP_MTSN, CA_TASK_PLAN.CA_LETTER, CA_TASK_PLAN.BUSINESS_UNIT FROM CA_TASK_PLAN) CAT" +
                                " ON CALINE_D.CASN = CAT.CASN AND CALINE_D.CA_LETTER = CAT.CA_LETTER AND CALINE_D.BUSINESS_UNIT = CAT.BUSINESS_UNIT" +
                                " LEFT JOIN CA_MEMO_TEXT CA_MEMO_TEXT ON " +
                                " CA_MEMO_TEXT.R_STATUS = 'A' " +
                                " AND CA_MEMO_TEXT.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT" +
                                " AND (CALINE_CA_CO.CAUSE_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_CA_CO.CORRECT_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_CA_CO.PREVENT_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_CLS.CLOSURE_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_D.CONTAIN_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_D.DISCREP_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_D.ERA_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CALINE_D.RISK_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CORRECT.APPROVAL_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CORRECT.EFFECT_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CORRECT.FOLLOWUP_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CAT.TASK_PLAN_MTSN = CA_MEMO_TEXT.MTSN " +
                                " OR CAT.FOLLOWUP_MTSN = CA_MEMO_TEXT.MTSN )";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    // specialHandling method From utilService may be used instead of this method
    public void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for (String crit : criteria) {
            critIdx++;
            if (!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if (!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
//            List<String> arrList = new ArrayList<>();
//            String key;
            switch (crit) {
                case "SHAND_APP_TO_FRACAS":
                    if (!"E".equals(curr.getValues().get(0).toString())) {
                        if ("T".equals(curr.getValues().get(0).toString())) {
                            appToFracas(sql);
                        } else {
                            notAppToFracas(sql);
                        }
                        criteria.set(critIdx, sql.toString());
                    } else {
                        sql.append("(1 = 1)");
                        criteria.set(critIdx, sql.toString());
                    }
                    break;
                case "SHAND_DATE_REVISED":
                    sql.append("(");
                    revisedDate(sql, curr, qOptions.getDates());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_REVISED_BY":
                    sql.append("(");
                    revisedBy(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_CA_MEMO":
//                    sql.append("(");
                    queryService.buildCriteriaString("CA_MEMO_TEXT.MEMO_TEXT", curr.getOp(), curr.getValues(), curr.getOp().getTemplate(), sql);
//                    if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
//                        sql.append("CATSEARCH(CA_MEMO_TEXT.MEMO_TEXT, " + StringHelper.stringToSQLString(curr.getValues().get(0).toString()) + ")");
//                    } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
//                        sql.append("CONTAINS(CA_MEMO_TEXT.MEMO_TEXT, " + StringHelper.stringToSQLString(curr.getValues().get(0).toString()) + ")");
//                    } else {
//                        sql.append("1 = 1");
//                    }
//                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if (specIdx > -1) {
            specialHandlingJoins(qOptions);
        }

    }

    public CaListResponseDTO queryCAList(QueryRequestDTO request) throws Throwable {
        CaListResponseDTO response = new CaListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        if (!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        //Project access
        String cond = projectAccess.createProjectSQL("CORRECT.CA_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToView = allowDenyMap.get("CATypesView");
        List<String> caTypesToEdit = allowDenyMap.get("CATypesEdit");

        Map<Long, List<CAListResultDTO>> resultMap = correctiveActionDAO.queryCaListPagination(
                userInfo.getSuppliers(),
                userInfo.getRestrictCustomer(),
                userInfo.getBusinessUnit(),
                businessUnitList,
                caTypesToView,
                qOptions,
                maxplus,
                request.getSupplierSiteCodeMap(),
                userInfo.getLoginId(),
                utilService.isSupplierRestricted(),
                userInfo.isActivateSupplierBySiteCode(),
                request.getLoadOptions(),
                request.getExportingData(),
                !isNullorEmpty(userInfo.getRestrictSupplier()),
                request.getShowLine()
        );

        List<CAListResultDTO> resultList = new ArrayList<>();
        Long totalCount = 0L;
        if(!resultMap.isEmpty()){
            Map.Entry<Long, List<CAListResultDTO>> entry = resultMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            resultList = entry.getValue();
        }

        response.setCAResponseDTO(resultList);
        if(request.getRequireTotalCount() != null && request.getRequireTotalCount()) {
            response.setTotalCount(totalCount);
        }

        HashMap<String, String> caTypesAvailableToViewOnly = new HashMap<>();

        //CATypes which are available to view and/or edit
        for (String key : caTypesToView) {
            caTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
        }

        //Keep CATypes which are available to view only(not available for edit)
        for (String key : caTypesToEdit) {
            caTypesAvailableToViewOnly.remove(key);    //Key and value both are same
        }

        //Mark flag in read only CAs.
        for (CAListResultDTO caRecord : resultList) {
            if (caTypesAvailableToViewOnly.containsKey(caRecord.getCaType())) {
                caRecord.setIsCaViewOnly(Boolean.TRUE);
            } else {
                caRecord.setIsCaViewOnly(Boolean.FALSE);
            }
        }

        CaPwadmin caPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), CaPwadmin.class);
        response.setCaPwadmin(caPwAdmin);



        return response;
    }
    
    public boolean isCaRecordBeDisplayedForSupplierRestrictedBasedOnCurrentAssignee(CAListResultDTO caRecord, GBusinessUnit businessUnitObj, boolean hasSite) {
        if(!isNullorEmpty(userInfo.getRestrictSupplier()) && hasSite) {
            return userInfo.getLoginId().equals(caRecord.getCaWhoResp()) || userSettingsService.isSameLoginIdOrValidApprGrpMember(userInfo.getLoginId(), caRecord.getCaWhoResp(), "CA", 
                    userInfo.getBusinessUnit()) || userSettingsService.isValidRecordForSupplierRestrictedUser(caRecord.getCaSupplier(), caRecord.getSiteCode(), caRecord.getCaWhoResp(), userInfo.getBusinessUnit(),
                    businessUnitObj.getActivateSupplierBySiteCode());       
        }
        return false;
    }

    public CaApprovalsListResponseDTO getCAApprovalsList(CaApprovalsListRequestDTO request) throws Exception {
        CaApprovalsListResponseDTO response = new CaApprovalsListResponseDTO();
        List<CaAppr> approvalGroups = correctiveActionDAO.getCaApprovals(request.getCasn(), request.getBusinessUnit());
        response.setApprovalsResponseDTO(approvalGroups);
        return response;
    }

    public CorrectiveActionResponseDTO getCorrectiveAction(CorrectiveActionRequestDTO request) throws Exception {
        CorrectiveActionResponseDTO response = new CorrectiveActionResponseDTO();
        Date caDateReq = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String projectAccessCondition = projectAccess.createProjectSQL("CORRECT.CA_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        Correct caRecords = correctiveActionDAO.getCaRecordsNative(request.getBusinessUnit(), request.getCasn(), projectAccessCondition);
        CaTypeHist caTypes;
        if (request.getCaType() != null) {
            caTypes = caTypeDAO.getCaType(businessUnitList, request.getTypeRev(), request.getCaType());
        } else {
            caTypes = caTypeDAO.getCaType(businessUnitList,
                    ((caRecords.getTypeRev() !=null) ? caRecords.getTypeRev():-1L),
                    caRecords.getCaType());
        }
        // TWJ-9621 -  needs to populate CA Date response Due on CA Creation before save
        if (caTypes.getDfltRespDays() != null) {
            if (caTypes.getCalcRespWWrkday() != null && caTypes.getCalcRespWWrkday().equals("T")) {
                caDateReq = nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), caTypes.getDfltRespDays().intValue(), request.getBusinessUnit());
            } else {
                caDateReq = DateUtils.addDay(dateUtils.getCurrentUTCDate(), caTypes.getDfltRespDays().intValue());
            }

            response.setCaDateReq(caDateReq);
        }

        if(isNull(caRecords)) {
            response.setMessage("ACCESS_TO_THIS_RECORD_IS_NOT_ALLOWED_AT_THIS_TIME");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return response;
        }

        List<CaLinkedDocuments> caDocuments = caLinkedDocumentsDAO.getCaDocuments(request.getBusinessUnit(), request.getCasn());

        List<GCategory> caCategory = gCategoryDAO.getCaCategories(businessUnitList, caTypes.getType(), caTypes.getUseCaToCategory());
        if(!isNull(caCategory) && caCategory.size() > 0){
            GCategory caCat = new GCategory(0, "", "", "A", "");
            caCategory.add(caCat);
        }
        List<CaCategory> caCategories = caCategoryDAO.getCaCategories(businessUnitList, caTypes.getType(), caTypes.getUseCaToCategory());
        if(!isNull(caCategories) && caCategories.size() > 0){
            CaCategory caCat2 = new CaCategory(0, "", "", "A", "");
            caCategories.add(caCat2);
        }

        List<GProcessCodes> caProcessCodes = gProcessCodesDAO.getCaProcessCodes(businessUnitList, caTypes.getType(), caTypes.getUseCaToProcess());
        if(!isNull(caProcessCodes) && caProcessCodes.size() > 0){
            GProcessCodes  gProc = new GProcessCodes(0, "", "");
            caProcessCodes.add(gProc);
        }
        List<GDefectLocation> caDefectLocation = defectLocationDAO.getCaDefectLocation(businessUnitList, caTypes.getType(), caTypes.getUseCaToDefectLocation());
        if(!isNull(caDefectLocation) && caDefectLocation.size() > 0){
            GDefectLocation  gDef = new GDefectLocation(0, "", "");
            caDefectLocation.add(gDef);
        }
        List<GCaCode> caCode = gCaCodeDAO.getCaCodeForCa(businessUnitList, caTypes.getType(), caTypes.getUseCaToCa());
        if(!isNull(caCode) && caCode.size() > 0){
            GCaCode caCodeObj = new GCaCode(0, "", "");
            caCode.add(caCodeObj);
        }
        List<GCauseCodes> caCauseCodes = gCauseCodesDAO.getCaCauseCodesForCa(businessUnitList, caTypes.getType(), caTypes.getUseCaToCc());
        if(!isNull(caCauseCodes) && caCauseCodes.size() > 0){
            GCauseCodes causeCodeObj = new GCauseCodes(0, "", "");
            caCauseCodes.add(causeCodeObj);
        }
        List<GRiskAssessmentLevel> riskAssessmentLevel = gRiskAssessmentLevelDAO.getRiskAssessmentLevel(businessUnitList);
        if(!isNull(riskAssessmentLevel) && riskAssessmentLevel.size() > 0){
            GRiskAssessmentLevel riskAsses = new GRiskAssessmentLevel(0, "", "");
            riskAssessmentLevel.add(riskAsses);
        }
        List<String> subtierSuppliers = new ArrayList<>();
        List<CalineD> calineD = (request.getCasn() != 0) ? calineDDAO.getCalineDForCa(request.getBusinessUnit(), request.getCasn()) : new ArrayList<>();
        List<CalineCaCo> calineCaCo = (request.getCasn() != 0) ? calineCaCoDAO.getCalineCaCoForCa(request.getBusinessUnit(), request.getCasn()) : new ArrayList<>();
//        List<CaTaskPlan> caTaskPlan = caTaskPlanDAO.getCaTaskPlanForCa(request.getBusinessUnit(), request.getCasn());
        List<CalineCls> CaClosure = (request.getCasn() != 0) ? calineClsDAO.getCaClosureForCa(request.getBusinessUnit(), request.getCasn()) : new ArrayList<>();
        //Set Pwadmin object for CA in response
        CaPwadmin caPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), CaPwadmin.class);
        response.setCaPwadmin(caPwAdmin);
        if (!isNull(caRecords)) {
            subtierSuppliers = gVendorDAO.getSubtierSuppliers(caRecords.getCaSupplier(), caRecords.getSiteCode(), request.getBusinessUnit());

            if (!isNull(caRecords.getCaPn())) {
                GItemMaster gItem = itemDAO.getItemMaster(caRecords.getCaPn(), businessUnitList);
                if (gItem != null) {
                    caRecords.setPartDescription(gItem.getPartDesc());
                    caRecords.setMslLevel(gItem.getMslLevel());
                    caRecords.setPartStdCost(gItem.getPartStdCost());
                }
            }

            if (!isNull(caRecords.getCaProject())) {
                GProject gProject = projectDAO.getProject(caRecords.getCaProject(), businessUnitList);
                if(gProject != null) {
                    caRecords.setCaProjectDesc(gProject.getProjectDesc());
                }
            }

            if (!isNull(caRecords.getWorkOrder())) {
                GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(caRecords.getWorkOrder(), businessUnitList);
                if (!isNull(gWorkOrder)) {
                    caRecords.setWorkOrderCost(gWorkOrder.getActualCost());
                }
            }
            
            if (!isNull(caRecords.getWorkCenter())) {
                GWorkCenter gWorkCenter = workCenterDAO.getWorkCenter(caRecords.getWorkCenter(), businessUnitList);
                if (!isNull(gWorkCenter)) {
                    caRecords.setWorkCenterDesc(gWorkCenter.getWcDesc());
                }
            }

            if (!isNull(caRecords.getCustomerNumber())) {
                GCustomer gCustomer = customerDAO.getCustomerRecord(caRecords.getCustomerNumber(), businessUnitList);
                if (!isNull(gCustomer)) {
                    caRecords.setCustomerName(gCustomer.getCustomerName());
                }
            }
        }
        List<GFracasIdentifier> fracasIdentifierList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnitList, "A");
        if(!isNull(fracasIdentifierList) && fracasIdentifierList.size() > 0){
            GFracasIdentifier fracasObj = new GFracasIdentifier(0, "", "");
            fracasIdentifierList.add(fracasObj);
        }
        List<GPartCriticality> partCriticalityList = partCriticalityDAO.getPartCriticalityList(businessUnitList);
        if(!isNull(partCriticalityList) && partCriticalityList.size() > 0){
            GPartCriticality partCrit = new GPartCriticality(0, "", "");
            partCriticalityList.add(partCrit);
        }
        List<CaHumanFactorCategory> humanFactorCategoryList = caHumanFactorCategoryDAO.getCaHumanFactorCategories(businessUnitList);
        if(!isNull(humanFactorCategoryList) && humanFactorCategoryList.size() > 0){
            CaHumanFactorCategory humanFactCat = new CaHumanFactorCategory(0, "", "");
            humanFactorCategoryList.add(humanFactCat);
        }

        response.setCaClosure(CaClosure);
//        response.setCaTaskPlan(caTaskPlan);
        response.setCalineCaCo(calineCaCo);
        response.setCalineD(calineD);
        response.setCaCauseCodes(caCauseCodes);
        response.setRiskAssessmentLevels(riskAssessmentLevel);
        response.setCaCode(caCode);
        response.setCaCategories(caCategories);
        response.setCaDefectLocation(caDefectLocation);
        response.setCaProcessCodes(caProcessCodes);
        response.setGCategories(caCategory);
        response.setCaDocuments(caDocuments);
        response.setCaTypes(caTypes);
        response.setSubtierSuppliers(subtierSuppliers);
        response.setCaResults(caRecords);
        response.setGFracasIdentifierList(fracasIdentifierList);
        response.setGPartCriticalityList(partCriticalityList);
        response.setCaHumanFactorCategoryList(humanFactorCategoryList);

        //Lock the record only if user is viewing on screen. Do not need to lock the record if user is in list screen
//        if (!request.getIsCaViewOnly()) {
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(request.getCasn(), "CA", request.getLoginId(), request.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                response.setRecordAlreadyLocked(true);
//                response.setMessage(lockResponse.getMessage());
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            } else {
//                response.setRecordAlreadyLocked(false);
//            }
//        }
        return response;
    }

    public CaCategoryListResponseDTO getCaCategoryList(BaseRequestDTO request) {
        CaCategoryListResponseDTO response = new CaCategoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaCategory> caCategoryList = caCategoryDAO.getCaCategories(businessUnitList, null, "F");
        response.setCaCategoryList(caCategoryList);
        return response;
    }

    public CaTypesResponseDTO getCaTypesToCreate(CaTypesRequestDTO request) throws Exception {
        CaTypesResponseDTO response = new CaTypesResponseDTO();
        String module = "";
        if (StringUtils.isNotEmpty(userInfo.getRestrictSupplier())) {
            module = "PS";
        }

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        List<String> caTypesToCreate = securityDAO.getUserCATypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("CATypesCreate", caTypesToCreate);
            
        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caTypesToCreate, businessUnitList, module);

        response.setCaTypes(caTypes);
        return response;
    }

    public CaTaskPlanListDTO getCaTaskPlan(CaTaskPlanRequestDTO request) throws Exception {
        CaTaskPlanListDTO response = new CaTaskPlanListDTO();
        List<CaTaskPlan> caTaskPlansResult = caTaskPlanDAO.getCaTaskPlans(request.getBusinessUnit(), request.getCasn(), request.getLetters());
        List<CaTaskPlanDTO> caTaskPlans = new ArrayList<>();
        for (CaTaskPlan taskPlan : caTaskPlansResult) {
            CaTaskPlanDTO caTaskPlan = new CaTaskPlanDTO();
            BeanUtils.copyProperties(taskPlan, caTaskPlan);
            caTaskPlans.add(caTaskPlan);
        }
        response.setCaTaskPlans(caTaskPlans);
        return response;
    }

    public CaTaskPlanListDTO updateCaTaskPlan(CaTaskPlanUpdateDTO request) throws Exception {
        CaTaskPlanListDTO response = new CaTaskPlanListDTO();
        List<CaTaskPlanDTO> responseList = new ArrayList<>();
        List<CaTaskPlanDTO> caTaskPlans = request.getCaTaskPlans();
        Correct caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), request.getCasn());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeHistDTO caTypeHistObj = caTypeDAO.getCaTypeHistDTO(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
        
        // For consolidated task plans, fetch ALL task plans (not just current letter)
        // This allows proper matching and completion of tasks across all letters
        boolean isConsolidated = "T".equals(caTypeHistObj.getConsolidateTaskPlan());
        List<String> lettersToFetch = isConsolidated ? new ArrayList<>() : request.getLetters();
        List<CaTaskPlan> caTaskPlansFromDb = caTaskPlanDAO.getCaTaskPlans(request.getBusinessUnit(), request.getCasn(), lettersToFetch);

        if (!isNull(caTaskPlansFromDb)) {
            for (int j = 0; j < caTaskPlansFromDb.size(); j++) {
                boolean found = false;
                for (int i = 0; i < caTaskPlans.size() && !found; i++) {
                    found = (caTaskPlans.get(i).getTpsn() == caTaskPlansFromDb.get(j).getTpsn());
                    if (found) {
                        caTaskPlans.get(i).setIsExistInDb(true);
                        caTaskPlans.get(i).setIndex(j);
                    }
                }
                if (!found) {
                    try {
                            caTaskPlanDAO.deleteTaskPlan(caTaskPlansFromDb.get(j));
                    } catch (Exception ex) {
                            Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
        }

        boolean priorTaskCompleted = true;  //for 1st row all prior task are completed
        for (CaTaskPlanDTO caTaskPlanDTO : caTaskPlans) {
            boolean isNew = !caTaskPlanDTO.isIsExistInDb();
            boolean canSave = false;
            boolean taskComplete = false;
            CaTaskPlan caTaskPlan = new CaTaskPlan();

            if (isNew) {
                canSave = true;
                caTaskPlanDTO.setRevision(1);
                updateTaskPlan(caTaskPlanDTO, caTaskPlan, request, response, caRecord, caTypeHistObj);
                this.updateTaskPlanMemoText(caTaskPlanDTO);
                BeanUtils.copyProperties(caTaskPlanDTO, caTaskPlan);
            } else {
                CaTaskPlan caTaskPlanOrig = caTaskPlansFromDb.get(caTaskPlanDTO.getIndex());
                BeanUtils.copyProperties(caTaskPlanOrig, caTaskPlan);
                String[] excludedProperties = {"caTaskPlanPk", "nextEscDate", "dateModified", "isFollowupTextRevised", "isTaskPlanTextRevised", "revision"};
                updateTaskPlan(caTaskPlanDTO, caTaskPlanOrig, request, response, caRecord, caTypeHistObj);
                this.updateTaskPlanMemoText(caTaskPlanDTO);
                BeanUtils.copyProperties(caTaskPlanDTO, caTaskPlan);
                canSave = (PropertyHelper.isModified(caTaskPlanOrig, caTaskPlan, false, excludedProperties)
                        || ("T".equalsIgnoreCase(caTaskPlanDTO.getIsFollowupTextRevised()))
                        || ("T".equalsIgnoreCase(caTaskPlanDTO.getIsTaskPlanTextRevised())));
                caTaskPlan.setRevision(canSave ? caTaskPlanOrig.getRevision() + 1 : caTaskPlanOrig.getRevision());
            }
            taskComplete = caTaskPlanDTO.isIsTaskCompleting();
            CaTaskPlan caTaskPlanCpy = new CaTaskPlan();
            copyProperties(caTaskPlanDTO,caTaskPlanCpy);
            //Send email when previous task is completed
            if(priorTaskCompleted && "T".equals(caTypeHistObj.getSendTaskEmailPrior())
                    && (("P".equals(caTypeHistObj.getStatusForTaskEmail()) && !"WCL".equals(caRecord.getCaStatus()))
                    || ("W".equals(caTypeHistObj.getStatusForTaskEmail()) && "WCL".equals(caRecord.getCaStatus())))
                    && !isNullorEmpty(caTaskPlanDTO.getAssignTo())) {
                notificationTemplateService.writeEmailRecordForCa(caRecord, caTypeHistObj.getNotiTempltAssigned(), null, false, caTaskPlanDTO.getAssignTo(), "", true, caTaskPlanDTO.getAssignTo(),
                        false, caTaskPlanCpy, false, false);
            }
            if (canSave) {
                caTaskPlan.setWhoModified(request.getLoginId());
                caTaskPlan.setDateModified(dateUtils.getCurrentUTCDate());
                caTaskPlanDAO.saveTaskPlan(caTaskPlan);
            }
            priorTaskCompleted = taskComplete;
            BeanUtils.copyProperties(caTaskPlan, caTaskPlanDTO);
            //reset isTaskCompleteing flag
            caTaskPlanDTO.setIsTaskCompleting(false);
            responseList.add(caTaskPlanDTO);
            response.setCaTaskPlans(responseList);
        }

        // For consolidated CAs, always update revisedBy/revisedDate for all letters on any save
        if (isConsolidated) {
            Date dateToday = dateUtils.getCurrentUTCDate();
            List<CalineCaCo> allLetters = calineCaCoDAO.getCalineCaCoForCa(caRecord.getBusinessUnit(), caRecord.getCasn());
            if (!isNull(allLetters)) {
                for (CalineCaCo letter : allLetters) {
                    letter.setRevisedBy(request.getLoginId());
                    letter.setRevisedDate(dateToday);
                    letter.setRevision(letter.getRevision() + 1);
                    try {
                        correctiveActionDAO.updateCalineCaCo(letter);
                    } catch (Exception ex) {
                        Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
        }

        return response;
    }

    private void updateTaskPlan(CaTaskPlanDTO caTaskPlanDTO, CaTaskPlan caTaskPlanOrig, CaTaskPlanUpdateDTO request, CaTaskPlanListDTO response, Correct caRecord, CaTypeHistDTO caTypeHistObj) throws SQLException, Exception {
        Date dateToday = dateUtils.getCurrentUTCDate();

        //Change in date extended
        if((!isNull(caTaskPlanDTO.getDateExtended()) && isNull(caTaskPlanOrig.getDateExtended())) || (( !isNull(caTaskPlanDTO.getDateExtended()) && !caTaskPlanDTO.getDateExtended().equals(caTaskPlanOrig.getDateExtended())))){
            caTaskPlanDTO.setExtendedBy(request.getLoginId());
        }else if(isNull(caTaskPlanDTO.getDateExtended())){
            caTaskPlanDTO.setExtendedBy(null);
            caTaskPlanDTO.setReasonDateExtended("");
        }

        //Clear last escalation id on assignedTo field change
        if ((caTaskPlanDTO.getAssignTo() != null && caTaskPlanOrig.getAssignTo() != null) && !caTaskPlanDTO.getAssignTo().equals(caTaskPlanOrig.getAssignTo())) {
            caTaskPlanDTO.setLastEscLoginid(null);
        }
        //set new escalation date on assigned to value change
        if (caTaskPlanDTO.getAssignTo() != null && (caTaskPlanDTO.getDateActionDue() != null || caTaskPlanDTO.getDateExtended() != null) && (!caTaskPlanDTO.getAssignTo().equals(caTaskPlanOrig.getAssignTo()) || caTaskPlanOrig.getNextEscDate() == null || ((caTaskPlanDTO.getDateActionDue() != null && !caTaskPlanDTO.getDateActionDue().equals(caTaskPlanOrig.getDateActionDue())) || (caTaskPlanDTO.getDateActionDue() == null && caTaskPlanOrig.getDateActionDue() != null)) || ((caTaskPlanDTO.getDateExtended() != null && !caTaskPlanDTO.getDateExtended().equals(caTaskPlanOrig.getDateExtended())) || (caTaskPlanDTO.getDateExtended() == null && caTaskPlanOrig.getDateExtended() != null)))
                && request.getEscNotifyWfl() != null && !isNullorEmpty(caTaskPlanDTO.getAssignTo())) {
            Date indexDate = caTaskPlanDTO.getDateExtended() != null ? caTaskPlanDTO.getDateExtended() : caTaskPlanDTO.getDateActionDue();
            caTaskPlanDTO.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, request.getEscNotifyWfl(), caTaskPlanDTO.getBusinessUnit()));
        }
        //Send email on assignedTo field change - DISABLED to prevent duplicate emails
        // Email sending is now handled by the bulk email API (TaskPlanService.sendTaskPlanAssigneeEmailForCa)
        // Called from client after save completes via /sendTaskPlanAssignEmails endpoint
//        if((("WFL".equals(caRecord.getCaStatus()) && "W".equals(caTypeHistObj.getStatusForTaskEmail())) || ("WCA".equals(caRecord.getCaStatus()) && "P".equals(caTypeHistObj.getStatusForTaskEmail())))
//                && (((!isNullorEmpty(caTaskPlanDTO.getAssignTo()) && caTaskPlanOrig.getAssignTo() !=null)
//                && !caTaskPlanDTO.getAssignTo().equals(caTaskPlanOrig.getAssignTo()))
//                || (!isNullorEmpty(caTaskPlanDTO.getAssignTo()) && isNullorEmpty(caTaskPlanOrig.getAssignTo())))
//                && "T".equals(caTypeHistObj.getSendTaskEmailAssigned())){
//            CaTaskPlan caTaskPlanCpy = new CaTaskPlan();
//            copyProperties(caTaskPlanDTO,caTaskPlanCpy);
//            notificationTemplateService.writeEmailRecordForCa(caRecord, caTypeHistObj.getNotiTempltAssigned(), "", false, caTaskPlanDTO.getAssignTo(), "", true,
//                    caTaskPlanDTO.getAssignTo(), false, caTaskPlanCpy, false, false);
//        }
        //Clear escalation fields on clear of assigned to field
        if (isNullorEmpty(caTaskPlanDTO.getAssignTo()) && !isNullorEmpty(caTaskPlanOrig.getAssignTo())) {
            caTaskPlanDTO.setLastEscLoginid(null);
            caTaskPlanDTO.setNextEscDate(null);
        }
        //Clear last escalation id on task completion
        if (caTaskPlanDTO.isIsTaskCompleting()) {
            caTaskPlanDTO.setLastEscLoginid(null);
            caTaskPlanDTO.setNextEscDate(null);
            if ("T".equals(request.getRestrictTaskCompletion())) {
                response.setMessage("RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            } else {
                caTaskPlanDTO.setVerifiedBy(request.getLoginId());
                caTaskPlanDTO.setDateVerified(dateToday);

                // Update CalineCaCo REVISED_BY and REVISED_DATE
                // For consolidated plans, complete corresponding tasks for all letters
                boolean isConsolidated = "T".equals(caTypeHistObj.getConsolidateTaskPlan());
                List<CalineCaCo> allLetters = calineCaCoDAO.getCalineCaCoForCa(caRecord.getBusinessUnit(), caRecord.getCasn());

                if (isConsolidated) {
                    // For consolidated plans: Find and complete corresponding tasks by matching TASK_SEQUENCE and CORRECT_CODE
                    List<CaTaskPlan> allTasksForCA = caTaskPlanDAO.getCaTaskPlans(caRecord.getBusinessUnit(), caRecord.getCasn(), new ArrayList<>());

                    for (CaTaskPlan otherTask : allTasksForCA) {
                        // Find tasks with same TASK_SEQUENCE and CORRECT_CODE but different letter
                        if (!otherTask.getCaLetter().equals(caTaskPlanDTO.getCaLetter())
                            && otherTask.getTaskSequence().equals(caTaskPlanDTO.getTaskSequence())
                            && otherTask.getCorrectCode().equals(caTaskPlanDTO.getCorrectCode())) {

                            // Complete this corresponding task
                            otherTask.setVerifiedBy(request.getLoginId());
                            otherTask.setDateVerified(dateToday);
                            otherTask.setLastEscLoginid(null);
                            otherTask.setNextEscDate(null);
                            otherTask.setWhoModified(request.getLoginId());
                            otherTask.setDateModified(dateToday);
                            otherTask.setRevision(otherTask.getRevision() + 1);
                            caTaskPlanDAO.saveTaskPlan(otherTask);
                        }
                    }

                    // Update REVISED_BY and REVISED_DATE for ALL letters
                    for (CalineCaCo letter : allLetters) {
                        letter.setRevisedBy(request.getLoginId());
                        letter.setRevisedDate(dateToday);
                        letter.setRevision(letter.getRevision() + 1);
                        correctiveActionDAO.updateCalineCaCo(letter);
                    }
                } else {
                    // For non-consolidated plans, update only the specific letter
                    for (CalineCaCo letter : allLetters) {
                        if (letter.getCaLetter().equals(caTaskPlanDTO.getCaLetter())) {
                            letter.setRevisedBy(request.getLoginId());
                            letter.setRevisedDate(dateToday);
                            letter.setRevision(letter.getRevision() + 1);
                            correctiveActionDAO.updateCalineCaCo(letter);
                            break;
                        }
                    }
                }
            }
        }
        //Fill in action due date if null   - 07/12/19 - njp - 37261 - it should not auto populate the due date
//        if (caTaskPlanDTO.getDateActionDue() == null && request.getEscNotifyWfl() != null) {
//            caTaskPlanDTO.setDateActionDue(nextDateInRange.calculateNextDate(dateToday, request.getEscNotifyWfl(), caTaskPlanDTO.getBusinessUnit()));
//        }
        //Clear copleted date and completed by field on reopening
        if (caTaskPlanDTO.isIsTaskReopening()) {
            caTaskPlanDTO.setDateVerified(null);
            caTaskPlanDTO.setVerifiedBy(null);
            if (request.getEscNotifyWfl() != null && caTaskPlanDTO.getDateActionDue() != null && !isNullorEmpty(caTaskPlanDTO.getAssignTo())) {
                Date indexDate = caTaskPlanDTO.getDateExtended() != null ? caTaskPlanDTO.getDateExtended() : caTaskPlanDTO.getDateActionDue();
                caTaskPlanDTO.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, request.getEscNotifyWfl(), caTaskPlanDTO.getBusinessUnit()));
            }
        }
    }
    
    public List<CaTaskPlanTemplateResponseDTO> getTaskPlanTemplate(CaTaskPlanTemplateRequestDTO request) throws Exception {
        CaTaskPlanTemplateResponseDTO temp;
        List<CaTaskPlanTemplateLowerDTO> TaskPlanLower;
        List<CaTaskPlanTemplateUpperDTO> CaTaskPlanTemplateUpperDTO;
        //lgh - 1/29/2018: We have no CA Type associated templates, so we need to find templates from the current business unit and any parent business unit.
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeTaskPlanTemplateDTO> CaTypeTaskPlanTemplateDTO = caTaskPlanDAO.getTypeTaskPlanTemplate(request.getCaType(), businessUnitList);

        List<CaTaskPlanTemplateResponseDTO> response = new ArrayList();

        if (CaTypeTaskPlanTemplateDTO.size() > 0) {

            for (CaTypeTaskPlanTemplateDTO CaTypeTaskPlanTemplateDTO1 : CaTypeTaskPlanTemplateDTO) {
                //lgh - 1/29/2018: We only need the specific business unit from the CA Type associated template we are currently working with.
                List<String> businessUnits = new ArrayList<>();
                businessUnits.add(CaTypeTaskPlanTemplateDTO1.getBusinessUnit());

                CaTaskPlanTemplateUpperDTO = caTaskPlanDAO.getTaskPlanTemplateUpper(CaTypeTaskPlanTemplateDTO1.getTemplateName(), businessUnits);

                for (CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpperDTO1 : CaTaskPlanTemplateUpperDTO) {
                    temp = new CaTaskPlanTemplateResponseDTO();

                    TaskPlanLower = caTaskPlanDAO.getTaskPlanTemplateLower(CaTaskPlanTemplateUpperDTO1.getTemplateUlsn(), CaTaskPlanTemplateUpperDTO1.getBusinessUnit());

                    temp.setTaskPlanTemplateUpper(CaTaskPlanTemplateUpperDTO1);
                    temp.setTaskPlanTemplateLower(TaskPlanLower);

                    response.add(temp);
                }
            }
        } else {
            CaTaskPlanTemplateUpperDTO = caTaskPlanDAO.getTaskPlanTemplateUpper(null, businessUnitList);

            for (CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpperDTO1 : CaTaskPlanTemplateUpperDTO) {
                temp = new CaTaskPlanTemplateResponseDTO();

                TaskPlanLower = caTaskPlanDAO.getTaskPlanTemplateLower(CaTaskPlanTemplateUpperDTO1.getTemplateUlsn(), CaTaskPlanTemplateUpperDTO1.getBusinessUnit());

                temp.setTaskPlanTemplateUpper(CaTaskPlanTemplateUpperDTO1);
                temp.setTaskPlanTemplateLower(TaskPlanLower);

                response.add(temp);
            }
        }

        return response;
    }

    public List<CaTaskPlanTemplateResponseDTO> getTaskPlanTemplateList(CaTaskPlanTemplateListRequestDTO request) throws Exception {
        List<CaTaskPlanTemplateResponseDTO> response = new ArrayList<>();
        CaTaskPlanTemplateResponseDTO temp;
        List<CaTaskPlanTemplateLowerDTO> TaskPlanLower;
        List<CaTaskPlanTemplateUpperDTO> CaTaskPlanTemplateUpperDTO;
        //lgh - 1/29/2018: We have no CA Type associated templates, so we need to find templates from the current business unit and any parent business unit.
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        CaTaskPlanTemplateUpperDTO = caTaskPlanDAO.getTaskPlanTemplateUpper(request.getTemplateName(), request.getTemplateDesc(), businessUnitList);

        for (CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpperDTO1 : CaTaskPlanTemplateUpperDTO) {
            temp = new CaTaskPlanTemplateResponseDTO();

            TaskPlanLower = caTaskPlanDAO.getTaskPlanTemplateLower(CaTaskPlanTemplateUpperDTO1.getTemplateUlsn(), CaTaskPlanTemplateUpperDTO1.getBusinessUnit());

            temp.setTaskPlanTemplateUpper(CaTaskPlanTemplateUpperDTO1);
            temp.setTaskPlanTemplateLower(TaskPlanLower);

            response.add(temp);
        }

        return response;
    }

    public PartNumberResponseDTO getPartNumber(PartNumberRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        PartNumberResponseDTO response = itemDAO.getPartNumByPO(businessUnitList, request.getPoNumber(), request.getPoLine(), request.getReleaseNum(), request.getSupplierNum());
        boolean hasAccessToPo = false;
        if (userInfo.isSupplierLogin() && response != null) {
            Map<String, Set<String>> siteCodesBySupplierNum = userInfo.getSiteCodesBySupplierNum();
            Set<String> supplierList = siteCodesBySupplierNum.keySet();
            if (!isNullorEmpty(response.getSupplier()) && supplierList.contains(response.getSupplier())) {
                if (!userInfo.isActivateSupplierBySiteCode()) {
                    hasAccessToPo = true;
                } else {
                    Set<String> siteCodes = siteCodesBySupplierNum.get(response.getSupplier());
                    if (!isNullorEmpty(response.getSiteCode()) && siteCodes.contains(response.getSiteCode())) {
                        hasAccessToPo = true;
                    }
                }
            }
        } else if (response != null) {
            hasAccessToPo = true;
        }
        if (response == null || !hasAccessToPo) {
            response = new PartNumberResponseDTO();
            response.setMessage("PART_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public CaCreateOrUpdateResponseDTO createOrUpdate(CaCreateOrUpdateRequestDTO request) throws Exception {
        CaCreateOrUpdateResponseDTO response = new CaCreateOrUpdateResponseDTO();
        //CaCreateOrUpdateRequestDTO req = new CaCreateOrUpdateRequestDTO();
        boolean isSuccess = false;
        boolean canSave = false;
        boolean updateAging = false;

        Correct requestCaRecord = !isNull(request.getCorrect()) ? request.getCorrect() : null;

        boolean validSupplier = (isNullorEmpty(userInfo.getRestrictSupplier()) || (!isNullorEmpty(userInfo.getRestrictSupplier()) && requestCaRecord != null && !isNullorEmpty(requestCaRecord.getCaSupplier())));
        if (requestCaRecord != null && !isNullorEmpty(requestCaRecord.getCaType()) && requestCaRecord.getTypeRev() != 0 && validSupplier) {
            Correct caRecord = null;
            Correct originalCaRecord = new Correct();
            if (request.isIsCaUpdating()) {
                caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), requestCaRecord.getCasn());
                BeanUtils.copyProperties(caRecord, originalCaRecord);
                this.updateCaMemoText(request);
                updateAging = (!TipUtils.dateEqual(caRecord.getCaExtension(), requestCaRecord.getCaExtension()) && !isNullorEmpty(request.getDateExtendedComments()));

                if (caRecord == null) {
                    response.setMessage("CORRECTIVE_ACTION_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            } else if (request.isIsCaCreating()) {
                caRecord = new Correct();
                canSave = true;
            }
            if ((request.isIsCaUpdating() || request.isIsCaCreating()) && isNullorEmpty(response.getMessage())) {
                CaLinkedDocuments createdCaLinkedDocumentFromNC = null;
                String[] excludedProperties1 = {"correctPk"};
                BeanUtils.copyProperties(requestCaRecord, caRecord, excludedProperties1);
                this.initializeOrUpdateCA(request, caRecord);
                if (request.isIsCaUpdating()) {
                    String[] excludedProperties = {"correctPk", "whoModified", "revision", "dateModified", "isFollowupTextRevised", "isApprovalTextRevised", "isEffectTextRevised"};
                    canSave = (PropertyHelper.isModified(originalCaRecord, caRecord, false, excludedProperties)
                            || ("T".equalsIgnoreCase(caRecord.getIsFollowupTextRevised()))
                            || ("T".equalsIgnoreCase(caRecord.getIsApprovalTextRevised()))
                            || ("T".equalsIgnoreCase(caRecord.getIsEffectTextRevised()))
                            || request.getCaLinkedDocumentModified());
                    
                }
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

                CaType caType = null;
                if (request.isIsCaCreating()) {
                    caType = caTypeDAO.getCaType(requestCaRecord.getCaType(), 0, businessUnitList);
                } else {
                    caType = caTypeDAO.getCaType(requestCaRecord.getCaType(), requestCaRecord.getTypeRev(), businessUnitList);
                }
                
                
                if((request.isIsCaCreating() || request.isIsCaUpdating())
                    && (isNullorEmpty(caRecord.getModLinkFrom()) || !("AM").equals(caRecord.getModLinkFrom()))){ // #37304 : Ignore validation when creating CA from AM, perform validation in all other cases
                    String resp = validateCorrectiveActionData(caRecord, caType, request.getUserAcceptedAllWarnings());
                    if (!isNullorEmpty(resp)) {
                        response.setMessage(resp);
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }

                if(request.getInitialLinkedDocuments() != null && !request.getInitialLinkedDocuments().isEmpty()){
                    String resp = validateInitialAssociateDocuments(request.getInitialLinkedDocuments(), request.getBusinessUnit());
                    if (!isNullorEmpty(resp)) {
                        response.setAttachedDocumentInvalidMessage(resp);
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }

                if("WCA".equals(caRecord.getCaStatus()) && ((caRecord.getCaDateReq() != null && !caRecord.getCaDateReq().equals(originalCaRecord.getCaDateReq())) || (caRecord.getCaDateReq() == null && originalCaRecord.getCaDateReq() != null) || (caRecord.getCaExtension() != null && !caRecord.getCaExtension().equals(originalCaRecord.getCaExtension())) || (caRecord.getCaExtension() == null && originalCaRecord.getCaExtension() != null))) {
                    Date date = null;
                    if (caRecord.getCaExtension() != null) {
                        date = caRecord.getCaExtension();
                    } else if (caRecord.getCaDateReq() != null) {
                        date = caRecord.getCaDateReq();
                    }
                    Integer escNotifyWCA = caType.getEscNotifyWca();
                    if (escNotifyWCA != null && date != null) {
                        caRecord.setNextEscDate(nextDateInRange.calculateNextDate(date, escNotifyWCA, caRecord.getBusinessUnit()));
                    } else {
                        caRecord.setLastEscLoginid("");
                        caRecord.setNextEscDate(null);
                    }
                } else if ("WFL".equals(caRecord.getCaStatus()) && caRecord.getCaFlwActionDue() != null) {
                    Integer escNotifyWFL = caType.getEscNotifyWfl();
                    if (escNotifyWFL != null ) {
                        caRecord.setNextEscDate(nextDateInRange.calculateNextDate(caRecord.getCaFlwActionDue(), escNotifyWFL, caRecord.getBusinessUnit()));
                    } else {
                        caRecord.setLastEscLoginid("");
                        caRecord.setNextEscDate(null);
                    }
                }


                //changed caType
                if(originalCaRecord != null && originalCaRecord.getCaType() != null && !originalCaRecord.getCaType().equals(caRecord.getCaType())) {
                    //change esc date
                    if(("NEW").equals(originalCaRecord.getCaStatus()) && caType.getEscNotifyNew() != null) {
                        caRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), caType.getEscNotifyNew(), caType.getBusinessUnit()));
                    }
                    //change modlinks
                    if(!isNullorEmpty(caRecord.getModLinkFrom()) && ("AM").equals(caRecord.getModLinkFrom())){
                        List<AmResult> amResults = auditDAO.getAmResultForCa(originalCaRecord.getModLinkSn(), originalCaRecord.getBusinessUnit(), originalCaRecord.getCanumber());
                        for (AmResult amResult : amResults){
                            amResult.setCaNumber(caRecord.getCanumber());
                            auditDAO.saveOrUpdate(amResult);
                        }
                    } else if(!isNullorEmpty(caRecord.getModLinkFrom()) && ("NC").equals(caRecord.getModLinkFrom())) {
                        List<Ncline> nclines = nonconformanceDAO.getNclineForCa(originalCaRecord.getCanumber(), originalCaRecord.getModLinkSn(), originalCaRecord.getBusinessUnit());
                        for (Ncline ncline : nclines){
                            ncline.setCanumber(caRecord.getCanumber());
                            nonconformanceDAO.saveOrUpdate((ncline));
                        }
                    }
                }
                
                // Insert/updateRelation record into CORRECT/history table.
                if (canSave) {
                    isSuccess = correctiveActionDAO.updateCaRecord(caRecord);
                    if (isSuccess) {
                        response.setCaRecord(caRecord);
                        if (request.isIsCaUpdating() && updateAging) {
                            this.updateActionHistory(caRecord, request.getBusinessUnit(), request.getLoginId(), caRecord.getCaStatus(), originalCaRecord.getCaStatus(), request.getDateExtendedComments());
                        } else if(request.isIsCaCreating()) {
                            this.updateActionHistory(caRecord, request.getBusinessUnit(), request.getLoginId(), caRecord.getCaStatus(), "-", "");
                        }
                        if (request.isIsCaCreating() && caRecord.getCaNcnumber() != null ) {
                            String substr = StringHelper.extractEndingNumber(caRecord.getCaNcnumber());
                            if(substr != null) {
                                long ncsn = 0;
                                try {
                                    ncsn = Long.parseLong(substr);
                                } catch (NumberFormatException e) {
                                    logger.debug("Unable to parse: " + substr, e);
                                    ncsn = 0;
                                }
                                if(ncsn > 0) {
                                    createdCaLinkedDocumentFromNC = prepareAndSaveCaLinkedDocuments(caRecord,
                                            "NC", ncsn, request.getModLinkNum());
                                }
                            }
                        }
                        if ("CH".equals(caRecord.getModLinkFrom()) && !isNull(caRecord.getModLinkSn()) && caRecord.getModLinkSn() > 0L) {
                            createdCaLinkedDocumentFromNC = prepareAndSaveCaLinkedDocuments(caRecord,
                                    caRecord.getModLinkFrom(), caRecord.getModLinkSn(), request.getModLinkNum());
                        }
                    }
                } else {
                    response.setCaRecord(originalCaRecord);
                }
                if (isSuccess) {
                    CorrectiveActionRequestDTO params = new CorrectiveActionRequestDTO(
                            caRecord.getBusinessUnit(), caRecord.getCasn(), caRecord.getTypeRev(), caRecord.getCaType(), caRecord.getCaSupplier(), caRecord.getSiteCode(), false, request.getLoginId());
                    CorrectiveActionResponseDTO caData = getCorrectiveAction(params);
                    response.setCaCauseCodes(caData.getCaCauseCodes());
                    response.setRiskAssessmentLevels(caData.getRiskAssessmentLevels());
                    response.setCaCode(caData.getCaCode());
                    response.setCaDefectLocation(caData.getCaDefectLocation());
                    response.setCaProcessCodes(caData.getCaProcessCodes());
                    response.setCaCategories(caData.getCaCategories());
                    response.setGCategories(caData.getGCategories());
                    response.setSubtierSuppliers(caData.getSubtierSuppliers());
                    response.getCaRecord().setPartDescription(caData.getCaResults().getPartDescription());
                    response.getCaRecord().setMslLevel(caData.getCaResults().getPartDescription());
                    response.getCaRecord().setCaProjectDesc(caData.getCaResults().getCaProjectDesc());
                    
                    if(request.isIsCaCreating()) {
                        //Lock custom element revisions
                        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                        customElementRequest.setModuleFk(caType.getCaTypePk());
                        customElementRequest.setModuleRev(caType.getTypeRev());
                        customElementRequest.setModuleName("CA");
                        //Get all elements regardless of screen name
                        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
                        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
                            for (int i = 0; i < customElementsForForOtherScreen.getElements().size(); i++) {
                                GUiElementsRevisions elementRev = new GUiElementsRevisions("CA", response.getCaRecord().getCasn(), customElementsForForOtherScreen.getElements().get(i).getElementId(), customElementsForForOtherScreen.getElements().get(i).getGUiElementsPk(), customElementsForForOtherScreen.getElements().get(i).getRevision(), response.getCaRecord().getBusinessUnit());
                                customElementDao.saveOrUpdateElementRevision(elementRev);
                            }
                        }
                    }

                    //Save the associated documents
                    List<CaLinkedDocuments> caLinkedDocList = new ArrayList<>();
                    if(request.getInitialLinkedDocuments() != null) {
                        for(int i=0; i < request.getInitialLinkedDocuments().size(); i++) {
                            CaLinkedDocumentsRequestDTO linkedDocumentFromRequest = request.getInitialLinkedDocuments().get(i);
                            linkedDocumentFromRequest.setCasn(caRecord.getCasn());
                            linkedDocumentFromRequest.setBusinessUnit(caRecord.getBusinessUnit());
                            CaLinkedDocuments linkedDocument = new CaLinkedDocuments();
                            copyProperties(linkedDocumentFromRequest, linkedDocument);
                            if("I".equals(linkedDocumentFromRequest.getrStatus()) && linkedDocumentFromRequest.getCaLinkedDocumentsPk() != 0) {
                                correctiveActionDAO.deleteObject(linkedDocument);
                            } else {
                                //while creating CA from NC module, Link Document for NC has been already created i.e createdCaLinkedDocumentFromNC and should not save it again.
                                if (createdCaLinkedDocumentFromNC != null && isSameDocument(createdCaLinkedDocumentFromNC, linkedDocument)) {
                                    linkedDocument = createdCaLinkedDocumentFromNC;
                                } else {
                                    correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
                                    updateAssociatedCaLinkedDocument(linkedDocumentFromRequest);
                                }
                                caLinkedDocList.add(linkedDocument);
                            }
                        }
                    }
                    response.setCaLinkedDocuments(caLinkedDocList);
                }
            }
        } else {
            response.setMessage(PropertyUtil.getString("CATYPE_CAREVESION_CASUPPLIER_NOT_BE_BLANK"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            isSuccess = false;
        }
        response.setIsSuccess(isSuccess);
        return response;
    }

    private boolean isSameDocument(CaLinkedDocuments createdCaLinkedDocumentFromNC, CaLinkedDocuments linkedDocument) {
        boolean response = false;
        if(createdCaLinkedDocumentFromNC.getCasn() == linkedDocument.getCasn()
            && createdCaLinkedDocumentFromNC.getModLinkFrom().equals(linkedDocument.getModLinkFrom())
            && createdCaLinkedDocumentFromNC.getModLinkSn() == linkedDocument.getModLinkSn()
            && createdCaLinkedDocumentFromNC.getBusinessUnit().equals(linkedDocument.getBusinessUnit())) {
            response = true;
        }
        return response;
    }

    private void initializeOrUpdateCA(CaCreateOrUpdateRequestDTO req, Correct caRecord) throws SQLException {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CaTypeHist caType = caTypeDAO.getCaType(businessUnitList, req.getCorrect().getTypeRev(), req.getCorrect().getCaType());
        Date dateNow = dateUtils.getCurrentUTCDate();
        if (req.isIsCaCreating()) {
            AcIdsBum acIdsBum = accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(req.getLoginId(), req.getBusinessUnit());
            caRecord.setCaStatus("NEW");
            caRecord.setCaWhoResp(req.getLoginId());
            caRecord.setCaDeptResp(acIdsBum.getDeptNum());
            caRecord.setCaDateCreat(dateNow);
            caRecord.setCaInspector(req.getLoginId());
            caRecord.setCaFlwOk("F");
            caRecord.setPopupCompleteFlw("F");
            if (caType.getDfltRespDays() != null && caRecord.getCaDateReq() == null) {
                caRecord.setCaDateReq(nextDateInRange.calculateNextDate(dateNow, caType.getDfltRespDays().intValue(), req.getBusinessUnit()));
            }
            //Set next escalation date
            if (caType.getEscNotifyNew() != null) {
                caRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateNow, caType.getEscNotifyNew(), req.getBusinessUnit()));
            }
            caRecord.setBusinessUnit(req.getCorrect().getBusinessUnit());
            caRecord.setIsFollowupTextRevised("F");
            caRecord.setTaskPlanComplete("F");
            caRecord.setIsIdentPopupRevised("F");
            caRecord.setIsFollowupPopupRevised("F");
            caRecord.setIsFollowupAttachmentRevised("F");
            caRecord.setIsFollowupTextRevised("F");
            caRecord.setIsApprovalTextRevised("F");
            caRecord.setIsApprovalAttachmentRevised("F");
            caRecord.setEffectVerified("F");
            caRecord.setIsEffectTextRevised("F");
            caRecord.setIsEffectAttachmentRevised("F");
            caRecord.setPcaEffectivityVerified("F");
            caRecord.setCaRev("A");
            caRecord.setFollowupMtsn( Long.valueOf(0));
            caRecord.setApprovalMtsn(Long.valueOf(0));
            caRecord.setEffectMtsn(Long.valueOf(0));
            caRecord.setEscsn(Long.parseLong("1"));
            caRecord.setFirstPassYield("U");
            caRecord.setAttachGrpFlw(0);
            caRecord.setPopupCompleteFlw("F");
            caRecord.setPopupCompleteIdn("F");
            caRecord.setAttachGrpAppr(0);
            caRecord.setTaskPlanComplete("F");
            caRecord.setIsIdentPopupRevised("F");
            caRecord.setIsFollowupAttachmentRevised("F");
            caRecord.setIsFollowupPopupRevised("F");
            caRecord.setIsApprovalTextRevised("F");
            caRecord.setIsApprovalAttachmentRevised("F");
            caRecord.setEffectAttachmentGrp(0);
            caRecord.setIsEffectTextRevised("F");
            caRecord.setIsEffectAttachmentRevised("F");
            caRecord.setPcaEffectivityVerified("F");
            caRecord.setEffectVerified("F");
            caRecord.setRepeatDiscrepancy("F");
            caRecord.setFirstPassYield("U");
            //TODO Set ca date required (due date) based on default response days parameter of CA Type.// need to discuss more about the parameter for the workdays count....
        }
        if ("WFL".equals(caRecord.getCaStatus())) {
            caRecord.setFlwWhoModified(req.getLoginId());
            caRecord.setFlwDateModified(dateNow);
        } else {
            caRecord.setWhoModified(req.getLoginId());
            caRecord.setDateModified(dateNow);
        }
        caRecord.setRevision(caRecord.getRevision() + 1);
    }

    // This function will record each Corrective Action as the progression of actions through the status steps within the CA processing flow.
    // It stores what the status was, who processed it to the next status and when it was processed.
    private void updateActionHistory(Correct caRecords, String businessUnit, String loginId, String afterStatus, String beforeStatus, String agingMemo) throws SQLException, Exception {
        agingService.saveAgingInfo("CA", caRecords.getCasn(), beforeStatus, afterStatus, caRecords.getCaWhoResp(), caRecords.getCaDeptResp(), 
                caRecords.getCaRev(), agingMemo, loginId, businessUnit);
    }

    public long calcAgingDelay(Date aPrevActionDate, Date anActionDate, String businessUnit) {
        if (isNull(aPrevActionDate) || isNull(anActionDate) || anActionDate.equals(aPrevActionDate)) {
            return 0;
        }
        return agingDAO.getAgingDelayMinutes(anActionDate, aPrevActionDate, businessUnit);
    }

    public CorrectHistListResponseDTO getCorrectHistList(CorrectHistListRequestDTO req) throws Exception {
        CorrectHistListResponseDTO response = new CorrectHistListResponseDTO();
        response.setCorrectHistList(correctiveActionDAO.getCorrectHistList(req.getCasn(), req.getBusinessUnit()));
        return response;
    }

    public CalineDListDTO saveDiscrepancy(CalineDListDTO req) throws Exception {
        CalineDListDTO response = new CalineDListDTO();
        List<CalineDDTO> calineDListResponse = new ArrayList<>();
        List<CalineDDTO> calineDList = req.getCaLineDList();
        List<CalineD> calineDListFromDb = correctiveActionDAO.getCalineDList(req.getCasn(), req.getBusinessUnit());

        if (!isNull(calineDListFromDb)) {
            calineDListFromDb.forEach((calineDFromDb) -> {
                boolean found = false;
                for (int i = 0; i < calineDList.size() && !found; i++) {
                    found = calineDList.get(i).getCaLetter().equals(calineDFromDb.getCaLetter());
                }
                if (!found) {
                    try {
                        correctiveActionDAO.deleteCaLetter(calineDFromDb);
                        CalineCls calineCls = correctiveActionDAO.getCalineClsByLetterA(calineDFromDb.getCasn(),calineDFromDb.getBusinessUnit(),calineDFromDb.getCaLetter());
                        CalineCaCo calineCaCo = correctiveActionDAO.getCalineCaCoByLetterA(calineDFromDb.getCasn(), calineDFromDb.getBusinessUnit(), calineDFromDb.getCaLetter());
                        if(!isNull(calineCls)){
                            correctiveActionDAO.deleteClsLetter(calineCls);
                        }
                        if(!isNull(calineCaCo)){
                            correctiveActionDAO.deleteCaCoLetter(calineCaCo);
                        }

                        // Bug 2532902: Delete CA custom element data for this letter
                        // This prevents data from deleted letters from appearing on other letters
                        try {
                            int deletedCount = customElementDao.deleteCaCustomDataBySnAndLetter(
                                calineDFromDb.getCasn(),
                                calineDFromDb.getCaLetter(),
                                calineDFromDb.getBusinessUnit()
                            );
                            Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.INFO,
                                "Bug 2532902: Deleted " + deletedCount + " CA custom element data records for CA letter " +
                                calineDFromDb.getCaLetter() + " (CASN: " + calineDFromDb.getCasn() + ")");
                        } catch (Exception deleteEx) {
                            Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE,
                                "Bug 2532902: Failed to delete CA custom element data for CA letter " +
                                calineDFromDb.getCaLetter(), deleteEx);
                        }

                    } catch (Exception ex) {
                        Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            });
        }

        // Validate fields
        CalineDDTO currentCalineD = calineDList.stream().filter(x -> x.getCaLetter().equals(req.getCurrentLetter())).findFirst().orElse(null);
        if (!isNull(currentCalineD) && !req.isUserAcceptedAllWarnings()) {
            Correct caRecord = req.getCorrect();
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            CaType caType = caTypeDAO.getCaType(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
            String message = validateCaDiscrepancyData(currentCalineD, caType);
            if (!isNullorEmpty(message)) {
                response.setMessage(message);
                return response;
            }
        }

        for (CalineDDTO calineD : calineDList) {
            CalineD calineDUpdate = null;
            CalineD fetchedCalineD = null;
            calineD.setCasn(req.getCasn());
            //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            boolean found = false;
            for (int i = 0; i < calineDListFromDb.size() && !found; i++) {
                if (calineDListFromDb.get(i).getCaLetter().equals(calineD.getCaLetter())) {
                    fetchedCalineD = calineDListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedCalineD);
            boolean canSave = false;

            CalineD updatesCalineD = new CalineD();
            BeanUtils.copyProperties(calineD, updatesCalineD);

            if (isNew) {
                canSave = true;
                calineDUpdate = updatesCalineD;
                //SET DEFAULT PEOPERTIES
                setDefaultCalineDFields(calineDUpdate);
                // Copy memo if passed
                if (calineD.getDiscrepSourceMtsn() != null && calineD.getDiscrepSourceMtsn() > 0) {
                    long newMtsn = memosDAO.copyMemo(calineD.getDiscrepSourceModule(), calineD.getDiscrepSourceMtsn(), calineD.getDiscrepSourceBU(), "CA", req.getBusinessUnit());
                    calineDUpdate.setDiscrepMtsn(newMtsn);
                }
            } else {
                updatesCalineD.setRevision(fetchedCalineD.getRevision());
                String[] excludedProperties = {"revisedDate", "dateEraComplete", "dateContainComplete", "dateContainmentDue", "dateRiskCompleted", "descriptionText", "eraText", "containmentText", "riskAssessmentText", "isAttachmentRevised", "isEraAttachmentRevised", "isContainAttachmentRevised", "isRiskAttachmentRevised"};
                canSave = (PropertyHelper.isModified(fetchedCalineD, updatesCalineD, false, excludedProperties)
                        || ("T".equalsIgnoreCase(calineD.getIsTextRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsContainTextRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsEraTextRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsRiskTextRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsAttachmentRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsEraAttachmentRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsContainAttachmentRevised()))
                        || ("T".equalsIgnoreCase(calineD.getIsRiskAttachmentRevised()))
                        //added if risk is flipped on and off wont reconize a change but user might have changed the type.
                        || req.isRiskInitiated()
                        || (calineD.getClosureCommentsEdited() != null && calineD.getClosureCommentsEdited()));
                calineDUpdate = fetchedCalineD;
            }
            if (!canSave) {
                CalineDDTO rdto = new CalineDDTO();
                BeanUtils.copyProperties(calineDUpdate, rdto);
                calineDListResponse.add(rdto);
            }
            if (!canSave) {
                continue;
            }
            
            //update type if risk changed ca type
            if(req.isRiskInitiated()){
                CaCreateOrUpdateRequestDTO updatedCa = new CaCreateOrUpdateRequestDTO(userInfo.getLoginId(), false, true, false, false, userInfo.getBusinessUnit(), req.getCorrect());
                CaCreateOrUpdateResponseDTO updateCaResponse = createOrUpdate(updatedCa);
                response.setCorrect(updateCaResponse.getCaRecord());
            }

            calineDUpdate.setRevisedDate(dateUtils.getCurrentUTCDate());
            calineDUpdate.setRevisedBy(req.getLoginId());
            if (isNew) {
                calineDUpdate.setRevision(1);
                this.updateCalineDMemoText(calineDUpdate);
                correctiveActionDAO.saveCalineD(calineDUpdate);
            } else {
                updatesCalineD.setCalineDPk(calineDUpdate.getCalineDPk());
                String[] exclude = {"calineDPk", "revisedBy", "revisedDate", "revision"};
                BeanUtils.copyProperties(updatesCalineD, calineDUpdate, exclude);
                this.updateCalineDMemoText(calineDUpdate);
                calineDUpdate.setRevision(calineDUpdate.getRevision() + 1);
                correctiveActionDAO.updateCalineD(calineDUpdate);
            }
            CalineDDTO rdto = new CalineDDTO();
            BeanUtils.copyProperties(calineDUpdate, rdto);
            calineDListResponse.add(rdto);
            
            if(calineD.getClosureCommentsEdited() != null && calineD.getClosureCommentsEdited()){
                //check if calineCls exists 
                CalineCls calineCls = correctiveActionDAO.getCalineClsByLetterA(calineD.getCasn(),calineD.getBusinessUnit(),calineD.getCaLetter());
                if(isNull(calineCls)){
                    calineCls = new CalineCls();
                    calineCls.setCasn(calineD.getCasn());
                    calineCls.setCaLetter(calineD.getCaLetter());
                    calineCls.setBusinessUnit(calineD.getBusinessUnit());
                    calineCls.setRevision(1);
                    setDefaultValuesCalineCls(calineCls);
                    calineCls.setClosureComment(calineD.getClosureComments());
                    calineCls.setRevisedDate(dateUtils.getCurrentUTCDate());
                    calineCls.setRevisedBy(req.getLoginId());
                    calineCls.setIsTextRevised("T");
                    this.updateCaClosureMemoText(calineCls);
                    calineCls.setIsTextRevised("F");
                    calineCls.setAttachmentGrp(calineD.getClsAttachmentGrp());
                    correctiveActionDAO.saveCalineCls(calineCls);
                } else {
                    calineCls.setRevision(calineCls.getRevision() + 1);
                    calineCls.setClosureComment(calineD.getClosureComments());
                    calineCls.setRevisedDate(dateUtils.getCurrentUTCDate());
                    calineCls.setRevisedBy(req.getLoginId());
                    calineCls.setIsTextRevised("T");
                    this.updateCaClosureMemoText(calineCls);
                    calineCls.setIsTextRevised("F");
                    calineCls.setAttachmentGrp(calineD.getClsAttachmentGrp());
                    correctiveActionDAO.saveOrUpdate(calineCls);
                }
            }
        }
        response.setCaLineCls(calineClsDAO.getCaClosureForCa(req.getBusinessUnit(), req.getCasn()));
        response.setCaLineDList(calineDListResponse);
        return response;
    }

    private void setDefaultCalineDFields(CalineD calineDUpdate) {
        calineDUpdate.setPopupComplete("F");
        calineDUpdate.setIsPopupRevised("F");
        if (isNullorEmpty(calineDUpdate.getEraImplemented())) {
            calineDUpdate.setEraImplemented("F");
        }
        if (isNull(calineDUpdate.getEraAttachmentGrp())) {
            calineDUpdate.setEraAttachmentGrp(0);
        }
        if (isNullorEmpty(calineDUpdate.getIsEraTextRevised())) {
            calineDUpdate.setIsEraTextRevised("F");
        }
        if (isNullorEmpty(calineDUpdate.getIsEraAttachmentRevised())) {
            calineDUpdate.setIsEraAttachmentRevised("F");
        }
        if (isNullorEmpty(calineDUpdate.getContainImplemented())) {
            calineDUpdate.setContainImplemented("F");
        }
        if (isNull(calineDUpdate.getContainAttachmentGrp())) {
            calineDUpdate.setContainAttachmentGrp(0);
        }
        if (isNullorEmpty(calineDUpdate.getIsContainTextRevised())) {
            calineDUpdate.setIsContainTextRevised("F");
        }
        if (isNullorEmpty(calineDUpdate.getIsContainAttachmentRevised())) {
            calineDUpdate.setIsContainAttachmentRevised("F");
        }
        if (isNullorEmpty(calineDUpdate.getD2ProblemDefined())) {
            calineDUpdate.setD2ProblemDefined("F");
        }
        if (isNullorEmpty(calineDUpdate.getRiskCompleted())) {
            calineDUpdate.setRiskCompleted("F");
        }
        if (isNull(calineDUpdate.getRiskAttachmentGrp())) {
            calineDUpdate.setRiskAttachmentGrp(0);
        }
        if (isNullorEmpty(calineDUpdate.getIsRiskTextRevised())) {
            calineDUpdate.setIsRiskTextRevised("F");
        }
        if (isNullorEmpty(calineDUpdate.getIsRiskAttachmentRevised())) {
            calineDUpdate.setIsRiskAttachmentRevised("F");
        }
    }

    public CalineCaCoListDTO saveCauseCorrectiveAction(CalineCaCoListDTO req) throws Exception {
        List<CalineCaCo> calineCaCoList = req.getCalineCaCoList();
        List<CalineCaCo> calineCaCoRespList = new ArrayList<>();
        List<CalineCaCo> calineCaCoListFromDb = correctiveActionDAO.getCalineCaCoList(req.getCasn(), req.getBusinessUnit());
        if (!isNull(calineCaCoListFromDb)) {
            calineCaCoListFromDb.forEach((calineCaCoFromDb) -> {
                boolean found = false;
                for (int i = 0; i < calineCaCoList.size() && !found; i++) {
                    found = calineCaCoList.get(i).getCaLetter().equals(calineCaCoFromDb.getCaLetter());
                }
                if (!found) {
                    try {
                        correctiveActionDAO.deleteCaCoLetter(calineCaCoFromDb);
                    } catch (Exception ex) {
                        Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            });
        }

        for (CalineCaCo calineCaCo : calineCaCoList) {
            CalineCaCo calineCaCoUpdate = null;
            CalineCaCo fetchedCalineCaCo = null;
            calineCaCo.setCasn(req.getCasn());
            boolean found = false;
            for (int i = 0; i < calineCaCoListFromDb.size() && !found; i++) {
                if (calineCaCoListFromDb.get(i).getCaLetter().equals(calineCaCo.getCaLetter())) {
                    fetchedCalineCaCo = calineCaCoListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedCalineCaCo);
            boolean canSave = false;

            CalineCaCo updatesCalineCaCo = new CalineCaCo();
            BeanUtils.copyProperties(calineCaCo, updatesCalineCaCo);

//            String[] excludedProperties = {"calineCaCoPk", "popupComplete", "isPopupRevised", "isAttachmentRevised", "revision"};
            if (isNew) {
                canSave = true;
                calineCaCoUpdate = updatesCalineCaCo;
                //SET DEFAULT PEOPERTIES
                setDeafultValuesCalineCaCo(calineCaCoUpdate);
            } else {
                updatesCalineCaCo.setRevision(fetchedCalineCaCo.getRevision());
                String[] excludedProperties = {"calineCaCoPk", "revisedDate", "revisedBy", "dateRcaDefined", "datePcaDefined", "causeDescription", "correctiveActionDescription", "preventiveActionDescription", "isCauseAttachmentRevised", "isCaAttachmentRevised", "isPaAttachmentRevised", "isCurrentlyBeingModified"};
                canSave = PropertyHelper.isModified(fetchedCalineCaCo, updatesCalineCaCo, false, excludedProperties)
                        || ("T".equalsIgnoreCase(calineCaCo.getIsCauseTextRevised()))
                        || ("T".equalsIgnoreCase(calineCaCo.getIsCaTextRevised()))
                        || ("T".equalsIgnoreCase(calineCaCo.getIsPreventTextRevised()))
                        || ("T".equalsIgnoreCase(calineCaCo.getIsCauseAttachmentRevised()))
                        || ("T".equalsIgnoreCase(calineCaCo.getIsCaAttachmentRevised()))
                        || ("T".equalsIgnoreCase(calineCaCo.getIsPaAttachmentRevised()));
                calineCaCoUpdate = fetchedCalineCaCo;
            }
            if (!canSave) {
                calineCaCoRespList.add(calineCaCoUpdate);
                continue;
            }
            String shouldUpdateRevisionInfo = "F";

            if (isNew) {
                shouldUpdateRevisionInfo = "T";
            } else if (calineCaCo.getIsCurrentlyBeingModified() != null) {
                shouldUpdateRevisionInfo = calineCaCo.getIsCurrentlyBeingModified();
            } else {
                if(canSave){
                    shouldUpdateRevisionInfo = "T";
                }
                else{
                    shouldUpdateRevisionInfo = "F";
                }
            }
            if ("T".equals(shouldUpdateRevisionInfo)) {
                calineCaCoUpdate.setRevisedDate(dateUtils.getCurrentUTCDate());
                calineCaCoUpdate.setRevisedBy(req.getLoginId());
            } else if (!isNew) {
                calineCaCoUpdate.setRevisedDate(fetchedCalineCaCo.getRevisedDate());
                calineCaCoUpdate.setRevisedBy(fetchedCalineCaCo.getRevisedBy());
            }
            if (isNew) {
                calineCaCoUpdate.setRevision(1);
                this.updateCalineCaCoMemoText(calineCaCoUpdate);
                correctiveActionDAO.saveCalineCaCo(calineCaCoUpdate);
            } else {
//                excludedProperties = (String[]) ArrayUtils.addAll(excludedProperties, PropertyHelper.getNullPropertyNames(updatesCalineCaCo));
                String[] exclude = {"calineCaCoPk", "revisedBy", "revisedDate", "revision"};
                BeanUtils.copyProperties(updatesCalineCaCo, calineCaCoUpdate, exclude);
                calineCaCoUpdate.setRevision(calineCaCoUpdate.getRevision() + 1);
                this.updateCalineCaCoMemoText(calineCaCoUpdate);
                correctiveActionDAO.updateCalineCaCo(calineCaCoUpdate);
            }

            autoFillTaskPlan(calineCaCoUpdate, req.getLoginId());
            calineCaCoRespList.add(calineCaCoUpdate);
            BeanUtils.copyProperties(calineCaCoUpdate, calineCaCo, PropertyHelper.getNullPropertyNames(calineCaCoUpdate));
        }
        CalineCaCoListDTO response = new CalineCaCoListDTO();
        response.setCalineCaCoList(calineCaCoRespList);
        return response;
    }

    private void setDeafultValuesCalineCaCo(CalineCaCo calineCaCoUpdate) {
        if (isNullorEmpty(calineCaCoUpdate.getPopupComplete())) {
            calineCaCoUpdate.setPopupComplete("F");
        }
        if (isNull(calineCaCoUpdate.getPreventMtsn())) {
            calineCaCoUpdate.setPreventMtsn(0);
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsPopupRevised())) {
            calineCaCoUpdate.setIsPopupRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsCauseAttachmentRevised())) {
            calineCaCoUpdate.setIsCauseAttachmentRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsCaAttachmentRevised())) {
            calineCaCoUpdate.setIsCaAttachmentRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsPaAttachmentRevised())) {
            calineCaCoUpdate.setIsPaAttachmentRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getRcaDefined())) {
            calineCaCoUpdate.setRcaDefined("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getPcaDefined())) {
            calineCaCoUpdate.setPcaDefined("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getDetailTaskPlanReq())) {
            calineCaCoUpdate.setDetailTaskPlanReq("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getPreventiveAction())) {
            calineCaCoUpdate.setPreventiveAction("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getCorrectiveAction())) {
            calineCaCoUpdate.setCorrectiveAction("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsLetterDeleted())) {
            calineCaCoUpdate.setIsLetterDeleted("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getFirstPassYield())) {
            calineCaCoUpdate.setFirstPassYield("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getHumanFactorContribution())) {
            calineCaCoUpdate.setHumanFactorContribution("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsCauseTextRevised())) {
            calineCaCoUpdate.setIsCauseTextRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsCaTextRevised())) {
            calineCaCoUpdate.setIsCaTextRevised("F");
        }
        if (isNullorEmpty(calineCaCoUpdate.getIsPreventTextRevised())) {
            calineCaCoUpdate.setIsPreventTextRevised("F");
        }
    }

    public CalineClsListDTO saveClosure(CalineClsListDTO req) throws Exception {
        List<CalineCls> calineClsList = req.getCalineClsList();
        List<CalineCls> calineClsListResponse = new ArrayList<>();
        List<CalineCls> calineClsListFromDb = correctiveActionDAO.getCalineClsList(req.getCasn(), req.getBusinessUnit());
        if (!isNull(calineClsListFromDb)) {
            calineClsListFromDb.forEach((calineClsFromDb) -> {
                boolean found = false;
                for (int i = 0; i < calineClsList.size() && !found; i++) {
                    found = calineClsList.get(i).getCaLetter().equals(calineClsFromDb.getCaLetter());
                }
                if (!found) {
                    try {
                        correctiveActionDAO.deleteClsLetter(calineClsFromDb);
                    } catch (Exception ex) {
                        Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            });
        }

        for (CalineCls calineCls : calineClsList) {
            CalineCls calineClsUpdate = null;
            CalineCls fetchedCalineCls = null;
            calineCls.setCasn(req.getCasn());
            //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            boolean found = false;
            for (int i = 0; i < calineClsListFromDb.size() && !found; i++) {
                if (calineClsListFromDb.get(i).getCaLetter().equals(calineCls.getCaLetter())) {
                    fetchedCalineCls = calineClsListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedCalineCls);
            boolean canSave = false;

            CalineCls updatesCalineCls = new CalineCls();
            BeanUtils.copyProperties(calineCls, updatesCalineCls, PropertyHelper.getNullPropertyNames(calineCls));

            if (isNew) {
                canSave = true;
                calineClsUpdate = updatesCalineCls;
                //SET DEFAULT PEOPERTIES
                setDefaultValuesCalineCls(calineClsUpdate);
            } else {
                updatesCalineCls.setRevision(fetchedCalineCls.getRevision());
                String[] excludedProperties = {"calineClsPk", "revision", "closureComment", "isTextRevised", "isAttachmentRevised", "revisedDate"};
                canSave = PropertyHelper.isModified(fetchedCalineCls, updatesCalineCls, false, excludedProperties)
                        || ("T".equalsIgnoreCase(calineCls.getIsTextRevised()))
                        || ("T".equalsIgnoreCase(calineCls.getIsAttachmentRevised()));
                calineClsUpdate = fetchedCalineCls;
            }

            if (!canSave) {
                calineClsListResponse.add(calineClsUpdate);
            }
            if (!canSave) {
                continue;
            }

            calineClsUpdate.setRevisedDate(dateUtils.getCurrentUTCDate());
            calineClsUpdate.setRevisedBy(req.getLoginId());
            if (isNew) {
                calineClsUpdate.setRevision(1);
                this.updateCaClosureMemoText(calineClsUpdate);
                correctiveActionDAO.saveCalineCls(calineClsUpdate);
            } else {
                String[] exclude = {"calineClsPk", "revisedBy", "revisedDate", "revision"};
                BeanUtils.copyProperties(updatesCalineCls, calineClsUpdate, exclude);
                calineClsUpdate.setRevision(calineClsUpdate.getRevision() + 1);
                this.updateCaClosureMemoText(calineClsUpdate);
                correctiveActionDAO.updateCalineCls(calineClsUpdate);
            }
            calineClsUpdate.setIsTextRevised("F");
            calineClsUpdate.setIsAttachmentRevised("F");
            calineClsListResponse.add(calineClsUpdate);
        }
        CalineClsListDTO response = new CalineClsListDTO();
        response.setCalineClsList(calineClsListResponse);
        return response;
    }

    private void setDefaultValuesCalineCls(CalineCls calineClsUpdate) {
        if (isNullorEmpty(calineClsUpdate.getIsAttachmentRevised())) {
            calineClsUpdate.setIsAttachmentRevised("F");
        }
        if (isNull(calineClsUpdate.getAttachmentGrp())) {
            calineClsUpdate.setAttachmentGrp(0);
        }
        if (isNullorEmpty(calineClsUpdate.getIsTextRevised())) {
            calineClsUpdate.setIsTextRevised("F");
        }
        if (isNull(calineClsUpdate.getClosureMtsn())) {
            calineClsUpdate.setClosureMtsn(Long.valueOf(0));
        }
        if (isNullorEmpty(calineClsUpdate.getTeamRecognized())) {
            calineClsUpdate.setTeamRecognized("F");
        }
        if (isNullorEmpty(calineClsUpdate.getIsLetterDeleted())) {
            calineClsUpdate.setIsLetterDeleted("F");
        }
    }

    public CaProcessResponseDTO processToNextCaState(CaProcessRequestDTO req) throws Exception {
//        CaProcessRequestDTO response = new CaProcessRequestDTO();
        //TODO Badri - Doesnt work when its new - CASN is null
        Correct correctObj = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
        CaProcessResponseDTO response = new CaProcessResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CaTypeHistDTO caTypeObj = caTypeDAO.getCaTypeHistDTO(correctObj.getCaType(), correctObj.getTypeRev(), businessUnitList);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(caTypeObj.getBusinessUnit());
        if((caTypeObj.getUseEmailForCa() == null || caTypeObj.getUseEmailForCa().isEmpty()) && gBusinessUnit != null) {
            caTypeObj.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
        }
        Date date = null;
        if (correctObj.getCaExtension() != null) {
            date = correctObj.getCaExtension();
        } else if (correctObj.getCaDateReq() != null) {
            date = correctObj.getCaDateReq();
        }
        String previousStatus = correctObj.getCaStatus();
        if (!this.isPopup81Valid(previousStatus, correctObj, response, caTypeObj)) {
            return response;
        }
        if (!this.isPopup78Valid(previousStatus, correctObj, response, caTypeObj)) {
            return response;
        }
        String ccLoginId = "";
        List<CalineD> calineDList = correctiveActionDAO.getCalineDList(req.getCasn(), req.getBusinessUnit());
        int caLetterCnt = calineDList.stream()
                .filter(caLine -> caLine.getCaLetter().length() == 1).toList().size();
        if (checkPopupDataNeeded(caTypeObj, previousStatus, correctObj.getCasn(), req.getBusinessUnit(), caLetterCnt)) {
            response.setMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES");
            return response;
        }
        switch (req.getNextState()) {
            case "WCA":
                //server check to make sure processing from right state
                if(!("NEW").equals(correctObj.getCaStatus())) {
                    response.setMessage("INVALID_CA_STATUS");
                    return response;
                }

                if (calineDList == null || calineDList.isEmpty()) {
                    response.setMessage("WARN_DISCREPANCY_LETTER");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    return response;
                } else {
                    List<CalineCaCo> calineCaCoList = new ArrayList<>();
                    for (CalineD calineD : calineDList) {
                        CalineCaCo calineCaCo = correctiveActionDAO.getCalineCaCoByLetterA(req.getCasn(), req.getBusinessUnit(), calineD.getCaLetter());
                        if (isNull(calineCaCo)) {
                            CalineCaCo calineCaCoTemp = new CalineCaCo();
                            setFildsInCaCoTemp(calineCaCoTemp, calineD, caTypeObj);
                            calineCaCoTemp.setContainImplemented("F");
                            correctiveActionDAO.saveCalineCaCo(calineCaCoTemp);
                            calineCaCoList.add(calineCaCoTemp);
                            autoFillTaskPlan(calineCaCoTemp, req.getLoginId());
                        } else {
                            calineCaCoList.add(calineCaCo);
                        }

                    }
                    response.setCalineCaCo(calineCaCoList);
                }
                Integer escNotifyWCA = caTypeObj.getEscNotifyWca();
                if (escNotifyWCA != null && date != null) {
                    correctObj.setLastEscLoginid("");
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(date, escNotifyWCA, req.getBusinessUnit()));
                } else {
                    correctObj.setLastEscLoginid("");
                    correctObj.setNextEscDate(null);
                }
                correctObj.setProcessDateDis(dateUtils.getCurrentUTCDate());
                updateCaRecordObjFields(correctObj, req.getNextState());
                if (!isNullorEmpty(caTypeObj.getWcaAssignmnt())) {
                    ccLoginId = caTypeObj.getWcaAssignmntCc();
                    if(ccLoginId == null) {
                        ccLoginId = "";
                    }
                    ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(caTypeObj.getWcaAssignmnt(),"CA", req.getBusinessUnit()), false);
                    //added in for incorrect setup
                    if(!isNullorEmpty(apprGrpResponse.getMessage())){
                        response.setMessage(apprGrpResponse.getMessage());
                        return response;
                    }
                    if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(req.getReassignTo())){
                        reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, caTypeObj.getWcaAssignmnt(), true, ccLoginId, true);
                    } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(req.getReassignTo())) {
                        reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, req.getReassignTo(), true, ccLoginId, true);
                    } else {
                        response.setMessage("ASSIGN_LOGIN");
                        response.setLoginIdList(apprGrpResponse.getLoginIdList());
                        return response;
                    }
                } else {
                    //Update the subscribers of CA, it doesn't matter what we pass as loginIdToNotify
                    if("T".equals(caTypeObj.getUseEmailForCa())) {
                        notificationTemplateService.writeEmailRecordForCa(correctObj, "", "", false, "", "", false, "", true, false, false);
                    }
                    
                }
                break;
            case "WA":
                //server check to make sure processing from right state
                if(!("WCA").equals(correctObj.getCaStatus())) {
                    response.setMessage("INVALID_CA_STATUS");
                    return response;
                }
                BaseDTO baseObj = new BaseDTO();
                baseObj = hasTaskPlans(correctObj, caTypeObj);
                if (isNullorEmpty(baseObj.getMessage())) {
                    CaBaseDTO apprResponse = new CaBaseDTO();
                    addApprovalAftereProcessOrReversetoWA(correctObj, caTypeObj, businessUnitList, req, apprResponse, true);
                    if(apprResponse.getIsCreateApprovalGroup() != null && apprResponse.getIsCreateApprovalGroup()) {
                        response.setIsCreateApprovalGroup(apprResponse.getIsCreateApprovalGroup());
                        return response;
                    }
                    if(apprResponse.getLoginIdList() != null && apprResponse.getLoginIdList().size() > 0) {
                        response.setLoginIdList(apprResponse.getLoginIdList());
                    }
                    if(!isNullorEmpty(apprResponse.getMessage())) {
                        response.setMessage(apprResponse.getMessage());
                        return response;
                    }

                } else {
                    response.setMessage(baseObj.getMessage());
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
                break;
            case "WFL":
                //server check to make sure processing from right state
                if(!("WA").equals(correctObj.getCaStatus())) {
                    response.setMessage("INVALID_CA_STATUS");
                    return response;
                }
                CalineCaCo calineCaCoByA = correctiveActionDAO.getCalineCaCoByLetterA(req.getCasn(), req.getBusinessUnit(), "A");
                correctObj.setProcessDateAppr(dateUtils.getCurrentUTCDate());
                updateCaRecordObjFields(correctObj, req.getNextState());
                //BB
                if (calineCaCoByA.getActionDueDate() != null) {
                    correctObj.setCaFlwActionDue(calineCaCoByA.getActionDueDate());
                } else if (caTypeObj.getDfltFollowupDays() != null) {
                    Integer DfltFollowupDays = (int) (long) caTypeObj.getDfltFollowupDays();
                    correctObj.setCaFlwActionDue(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), DfltFollowupDays, req.getBusinessUnit()));
                }
                String assignedTo = null;
                ccLoginId = "";
                if ("T".equals(caTypeObj.getAutoAssignAuthorWfl())) {
                    assignedTo = correctObj.getCaInspector();
                } else if (!isNullorEmpty(caTypeObj.getFlwAssignmnt())) {
                    ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(caTypeObj.getFlwAssignmnt(),"CA", req.getBusinessUnit()), false);
                    ccLoginId = caTypeObj.getFlwAssignmntCc();
                    if(ccLoginId == null) {
                        ccLoginId = "";
                    }
                    //added in for incorrect setup
                    if(!isNullorEmpty(apprGrpResponse.getMessage())){
                        response.setMessage(apprGrpResponse.getMessage());
                        return response;
                    }
                    if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(req.getReassignTo())){
                        assignedTo = caTypeObj.getFlwAssignmnt();
                    } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(req.getReassignTo())) {
                        assignedTo = req.getReassignTo();
                    } else {
                        response.setMessage("ASSIGN_LOGIN");
                        response.setLoginIdList(apprGrpResponse.getLoginIdList());
                        return response;
                    } 
                } else {
                    //keep assigned to same user, just updateRelation the escalation dates
                    assignedTo = correctObj.getCaWhoResp();
                }
                reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, assignedTo, true, ccLoginId, true);
                //Send email when assigned and waiting follow up
                if ("WA".equals(previousStatus) && "WFL".equals(correctObj.getCaStatus())
                        && "T".equals(caTypeObj.getSendTaskEmailAssigned()) && "W".equals(caTypeObj.getStatusForTaskEmail())) {
                    notifyTaskAssignee(correctObj);
                }
                break;
            case "WCL":
                //server check to make sure processing from right state
                if(!("WFL").equals(correctObj.getCaStatus())) {
                    response.setMessage("INVALID_CA_STATUS");
                    return response;
                }
                correctObj.setProcessDateFlw(dateUtils.getCurrentUTCDate());
                updateCaRecordObjFields(correctObj, req.getNextState());
                String assignedToWcl = null;
                ccLoginId = "";
                if ("T".equals(caTypeObj.getAutoAssignAuthorWcl())) {
                    assignedToWcl = correctObj.getCaInspector();
                } else if (!isNullorEmpty(caTypeObj.getWaitClsAssignmnt())) {
                    ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(caTypeObj.getWaitClsAssignmnt(),"CA", req.getBusinessUnit()), false);
                    ccLoginId = caTypeObj.getWaitClsAssignmntCc();
                    if(ccLoginId == null) {
                        ccLoginId = "";
                    }
                    //added in for incorrect setup
                    if(!isNullorEmpty(apprGrpResponse.getMessage())){
                        response.setMessage(apprGrpResponse.getMessage());
                        return response;
                    }
                    if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(req.getReassignTo())){
                        assignedToWcl = caTypeObj.getWaitClsAssignmnt();
                    } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(req.getReassignTo())) {
                        assignedToWcl = req.getReassignTo();
                    } else {
                        response.setMessage("ASSIGN_LOGIN");
                        response.setLoginIdList(apprGrpResponse.getLoginIdList());
                        return response;
                    } 
                } else {
                    //keep assigned to same user, just updateRelation the escalation dates
                    assignedToWcl = correctObj.getCaWhoResp();
                }
                reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, assignedToWcl, true, ccLoginId, true);

                // Send task plan assignment emails when transitioning to WCL status
                List<CaTaskPlan> caTaskPlansFromDb = caTaskPlanDAO.getCaTaskPlans(correctObj.getBusinessUnit(), correctObj.getCasn(), null);
                if (caTaskPlansFromDb != null && !caTaskPlansFromDb.isEmpty()) {
                    List<CaTaskPlanDTO> caTaskPlanDTOs = new ArrayList<>();
                    for (CaTaskPlan caTaskPlan : caTaskPlansFromDb) {
                        CaTaskPlanDTO caTaskPlanDTO = new CaTaskPlanDTO();
                        copyProperties(caTaskPlan, caTaskPlanDTO);
                        caTaskPlanDTOs.add(caTaskPlanDTO);
                    }
                    initiateAssigneeEmailNotification(caTaskPlanDTOs, correctObj, caTypeObj);
                }

                List<CalineCaCo> calineCaCoList = correctiveActionDAO.getCalineCaCoList(req.getCasn(), req.getBusinessUnit());
                if (!isTaskPlansCompleted(correctObj)) {
                    response.setMessage("COMPLETE_TASK_PLAN_WARN");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                } else {
                    List<CalineCls> calineCls = new ArrayList<>();
                    for (CalineCaCo calineCaCo : calineCaCoList) {
                        CalineCls calineClsExisting = correctiveActionDAO.getCalineClsByLetterA(req.getCasn(), req.getBusinessUnit(), calineCaCo.getCaLetter());
                        if(isNull(calineClsExisting)) {
                            CalineCls calineClsTemp = new CalineCls();
                            setFildsInClsTemp(calineClsTemp, calineCaCo);
                            calineClsTemp.setRevisedBy(req.getLoginId());
                            calineClsTemp.setRevisedDate(dateUtils.getCurrentUTCDate());
                            correctiveActionDAO.saveCalineCls(calineClsTemp);
                            calineCls.add(calineClsTemp);
                        } else {
                            calineCls.add(calineClsExisting);
                        }
                    }
                    response.setCalineCls(calineCls);
                }
                if ("T".equals(caTypeObj.getEffectiveness()) && "T".equals(caTypeObj.getUseDateEffectivenessDue())) {
                    Date currentDate = dateUtils.getCurrentUTCDate();
                    int dfltEffectivenessDays = caTypeObj.getDfltEffectivenessDays() != null ? caTypeObj.getDfltEffectivenessDays().intValue(): 0;
                    currentDate.setDate(currentDate.getDate() + dfltEffectivenessDays);
                    correctObj.setDateEffectivenessDue(currentDate);
                    correctObj.setNextEscDate(currentDate);
                    correctObj.setLastEscLoginid(null);
                }
                break;
            case "CLS":
                Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
                if (!isNull(allowDenyMap)) {
                    boolean userHasCloseAccess = allowDenyMap.get("CATypesClose").contains(correctObj.getCaType());
                    if (!userHasCloseAccess) {
                        response.setMessage("PROCESSING_CA_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED");
                        return response;
                    }
                }
                correctObj.setProcessDateCls(dateUtils.getCurrentUTCDate());
                updateCaRecordObjFields(correctObj, req.getNextState());
                //Update the subscribers of CA, it doesn't matter what we pass as loginIdToNotify
                if ("T".equals(caTypeObj.getUseEmailForCa())) {
                    notificationTemplateService.writeEmailRecordForCa(correctObj, "", "", false, "", "", false, "", true, false, false);
                }
                break;
            default:
                response.setMessage("INVALID_STATE");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
        }

        Boolean isCaUpdated = false;
        isCaUpdated = correctiveActionDAO.updateCaRecord(correctObj);
        if (isCaUpdated) {
            response.setCaRecord(correctObj);
            updateActionHistory(correctObj, req.getBusinessUnit(), req.getLoginId(), req.getNextState(), req.getCurrentState(), "");
            //Send email when approved
            if ("WA".equals(previousStatus) && "WFL".equals(correctObj.getCaStatus())
                    && "T".equals(caTypeObj.getSendTaskEmailApproved()) && "W".equals(caTypeObj.getStatusForTaskEmail())) {
                List<CaTaskPlan> caTaskPlansFromDb = caTaskPlanDAO.getCaTaskPlans(correctObj.getBusinessUnit(), correctObj.getCasn(), null);
                for(CaTaskPlan caTaskPlan : caTaskPlansFromDb) {
                    if(!isNullorEmpty(caTaskPlan.getAssignTo())) {
                        notificationTemplateService.writeEmailRecordForCa(correctObj, caTypeObj.getNotiTempltAssigned(), null, false, caTaskPlan.getAssignTo(), "", true, caTaskPlan.getAssignTo(),
                                false, caTaskPlan, false, false);
                    }
                }
            }
        }
        return response;
    }

    public void autoFillTaskPlan(CalineCaCo calineCaCo, String loginId) throws Exception {

        if("F".equals(calineCaCo.getDetailTaskPlanReq())) {
            return;
        }

        Correct correct = correctiveActionDAO.getCaRecords(calineCaCo.getBusinessUnit(), calineCaCo.getCasn());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(calineCaCo.getBusinessUnit());
        CaTypeHistDTO caTypeHist = caTypeDAO.getCaTypeHistDTO(correct.getCaType(), correct.getTypeRev(), businessUnitList);

        List<CaTypeTaskPlanTemplate> caTypeTaskPlanTemplate = caTypeDAO.getCaTypeRelDataByCaTypes(Arrays.asList(caTypeHist.getType()), businessUnitList, CaTypeTaskPlanTemplate.class);

        List<CaTaskPlanDTO> taskPlans = new ArrayList<>();
        List<String > letterList = new ArrayList<>();
        boolean isConsolidated = "T".equals(caTypeHist.getConsolidateTaskPlan());

        // Get all letters for this CA when consolidated
        List<String> lettersToProcess = new ArrayList<>();
        if (isConsolidated) {
            List<CalineCaCo> allLetters = calineCaCoDAO.getCalineCaCoForCa(correct.getBusinessUnit(), correct.getCasn());
            for (CalineCaCo letter : allLetters) {
                if ("T".equals(letter.getDetailTaskPlanReq())) {
                    lettersToProcess.add(letter.getCaLetter());
                }
            }
        } else {
            lettersToProcess.add(calineCaCo.getCaLetter());
        }

        if (caTypeTaskPlanTemplate != null && caTypeTaskPlanTemplate.size() == 1) {

            if("T".equals(caTypeHist.getConsolidateTaskPlan())){
                letterList.addAll(lettersToProcess);
            } else {
                letterList.add(calineCaCo.getCaLetter());
            }

            List<CaTaskPlan> caTaskPlanFromDb = caTaskPlanDAO.getCaTaskPlans(correct.getBusinessUnit(), correct.getCasn(), letterList);
            // For consolidated task plans, only check if plans exist for the current letter (not all)
            // For non-consolidated, check if plans exist for this specific letter
            if(!isConsolidated && !caTaskPlanFromDb.isEmpty()) {
                return ;
            }
            if(isConsolidated) {
                List<CaTaskPlan> anyExistingPlans = caTaskPlanDAO.getCaTaskPlans(correct.getBusinessUnit(), correct.getCasn(), new ArrayList<>());
                if(!anyExistingPlans.isEmpty()) {
                    return ;
                }
            }

            List<CaTaskPlanTemplateUpperDTO> caTaskPlanTemplateUpperList = caTaskPlanDAO.getTaskPlanTemplateUpper(caTypeTaskPlanTemplate.get(0).getTemplateName(),
                    Arrays.asList(caTypeTaskPlanTemplate.get(0).getBusinessUnit()));

            List<CaTaskPlanTemplateLowerDTO> lowerTaskPlanList = new ArrayList<>();

            if(!caTaskPlanTemplateUpperList.isEmpty()) {
                lowerTaskPlanList = caTaskPlanDAO.getTaskPlanTemplateLower(caTaskPlanTemplateUpperList.get(0).getTemplateUlsn(), caTaskPlanTemplateUpperList.get(0).getBusinessUnit());
            }

            // For consolidated plans: create identical full task plans for ALL letters
            // For non-consolidated: create task plans for the current letter only
            for (String letterToCreate : lettersToProcess) {
                for(CaTaskPlanTemplateLowerDTO caTaskPlanTemplateLower: lowerTaskPlanList) {

                    MemoRequestDTO memoRequestDTO = new MemoRequestDTO("CA", "A", caTaskPlanTemplateLower.getTaskPlanMtsn(), caTaskPlanTemplateLower.getBusinessUnit());
                    MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequestDTO, memoRequestDTO.getBusinessUnit());

                    AttachmentRequestDTO copyFromAttachment = new AttachmentRequestDTO("G", "A", caTaskPlanTemplateLower.getAttachGrpTaskPlan(), caTaskPlanTemplateLower.getBusinessUnit());
                    AttachmentRequestDTO copyToAttachment = new AttachmentRequestDTO("CA", "A", 0L, caTaskPlanTemplateLower.getBusinessUnit());
                    AttachmentCopyRequestDTO attachmentCopyRequestDTO = new AttachmentCopyRequestDTO(copyFromAttachment, copyToAttachment);

                    Long attachGrp = attachmentsService.copyAttachments(attachmentCopyRequestDTO);

                    CaTaskPlanDTO taskPlan = new CaTaskPlanDTO(
                            0,                                                         // index
                            0L,                                                             // caTaskPlanPk
                            0L,                                                             // tpsn
                            0L,                                                             // parentTpsn
                            calineCaCo.getCasn(),                                          // casn
                            letterToCreate,                                                // caLetter - create for each letter
                            caTypeHist.getBusinessUnit(),                                  // businessUnit
                            caTaskPlanTemplateLower.getCorrectCode(),                      // correctCode
                            caTaskPlanTemplateLower.getCorrectLongDesc(),                  // correctLongDesc
                            0L,                                                             // taskPlanMtsn
                            attachGrp,                                                     // attachGrpTaskPlan
                            memoResponseDTO.getText() != null && !memoResponseDTO.getText().isEmpty() ? "T" : "F", // isTaskPlanTextRevised
                            "C",                                                            // correctOrPrevent
                            null,                                                           // assignTo
                            (short) 0,                                                      // daysRequired
                            null,                                                           // dateActionDue
                            null,                                                           // dateExtended
                            null,                                                           // extendedBy
                            null,                                                           // dateVerified
                            null,                                                           // verifiedBy
                            null,                                                           // nextEscDate
                            null,                                                           // lastEscLoginid
                            1,                                                              // revision
                            loginId,                                                        // whoModified
                            null,                                                           // dateModified
                            1L,                                                             // taskId
                            0L,                                                             // predecessorId
                            null,                                                           // caLetterOrd
                            0L,                                                             // followupMtsn
                            0L,                                                             // attachGrpFollowup
                            "F",                                                            // isFollowupTextRevised
                            1L,                                                             // escsn
                            caTaskPlanTemplateLower.getTaskSequence(),                      // taskSequence
                            null,                                                           // followupText
                            memoResponseDTO.getMemoHtml(),                                 // taskPlanText
                            ""                                                              // reasonDateExtended
                    );
                    taskPlans.add(taskPlan);
                }
            }

            CaTaskPlanUpdateDTO caTaskPlanUpdateDTO = new CaTaskPlanUpdateDTO();
            caTaskPlanUpdateDTO.setBusinessUnit(caTypeHist.getBusinessUnit());
            caTaskPlanUpdateDTO.setLoginId(loginId);
            caTaskPlanUpdateDTO.setLetters(letterList);
            caTaskPlanUpdateDTO.setCasn(calineCaCo.getCasn());

            if(!taskPlans.isEmpty()) {
                caTaskPlanUpdateDTO.setCaTaskPlans(taskPlans);
                updateCaTaskPlan(caTaskPlanUpdateDTO);
            }
        }
    }

    public void addApprovalAftereProcessOrReversetoWA( Correct correctObj, CaTypeHistDTO caTypeObj, List<String>businessUnitList, CaProcessRequestDTO req, CaBaseDTO response, Boolean isProcessing) throws Exception {
            correctObj.setProcessDateCca(dateUtils.getCurrentUTCDate());
            updateCaRecordObjFields(correctObj, req.getNextState());
            if (correctObj.getDateResponseReceived() == null) {
                correctObj.setDateResponseReceived(dateUtils.getCurrentUTCDate());
            }
            List<CaApprovals> approvalGroups = correctiveActionDAO.getCaApprovalGroups(req.getCaType(), req.getLocateCode(), req.getEnableApprovalByLocateCode(), businessUnitList);
            if (approvalGroups.isEmpty() && req.getIsInternalUser() && "F".equals(caTypeObj.getAutoAssignAuthorWa()) && (req.getIsCreateApprovalGroup() == null || !req.getIsCreateApprovalGroup())) {
                response.setIsCreateApprovalGroup(true);
                return ;
            }
            for (int i = 0; i < approvalGroups.size(); i++) {
                //Reassign to fist approval group in list
                if (i == 0 && "F".equals(caTypeObj.getAutoAssignAuthorWa())) {
                    ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(approvalGroups.get(i).getGroupId(),"CA", req.getBusinessUnit()), true);
                    //added in for incorrect setup
                    if(!isNullorEmpty(apprGrpResponse.getMessage())){
                        response.setMessage(apprGrpResponse.getMessage());
                        return ;
                    }
                    if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(req.getReassignTo())){
                        reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, approvalGroups.get(i).getGroupId(), isProcessing, "", true);
                    } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(req.getReassignTo())) {
                        reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, req.getReassignTo(),isProcessing, "", true);
                    } else {
                        response.setMessage("ASSIGN_LOGIN");
                        response.setLoginIdList(apprGrpResponse.getLoginIdList());
                        return ;
                    }
                } else if (i == 0 && "T".equals(caTypeObj.getAutoAssignAuthorWa())) {
                    reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, correctObj.getCaInspector(), isProcessing, "", true);
                    // 37041: Request by customer cause Legacy does this
                    CaAppr caAppr = new CaAppr();
                    caAppr.setCasn(req.getCasn());
                    caAppr.setPresp(correctObj.getCaInspector());
                    caAppr.setRevision(correctObj.getCaRev());
                    caAppr.setBusinessUnit(correctObj.getBusinessUnit());
                    caAppr.setAsmntOrder(Long.valueOf(0));
                    correctiveActionDAO.saveCaAppr(caAppr);
                } else if ("T".equals(caTypeObj.getActivateParallelEmails()) && "T".equals(caTypeObj.getUseEmailForCa())) {
                    if(i == 0) { //prevent sending subscription emails
                        notificationTemplateService.writeEmailRecordForCa(correctObj, caTypeObj.getNotiTempltReassigned(), "", false, "", "", false, "", true, true, true);
                    } else {
                        notificationTemplateService.writeEmailRecordForCa(correctObj, caTypeObj.getNotiTempltReassigned(), "", false,  approvalGroups.get(i).getGroupId(), "", false, "", false, true, true);
                    }
                }
                CaAppr caAppr = new CaAppr();
                caAppr.setCasn(req.getCasn());
                caAppr.setPresp(approvalGroups.get(i).getGroupId());
                caAppr.setRevision(correctObj.getCaRev());
                caAppr.setBusinessUnit(correctObj.getBusinessUnit());
                caAppr.setAsmntOrder(Long.valueOf(0));
                correctiveActionDAO.saveCaAppr(caAppr);
            }
            if (approvalGroups.isEmpty()) {
                CaAppr caAppr = new CaAppr();
                caAppr.setCasn(req.getCasn());
                if (req.getIsCreateApprovalGroup()) {
                    caAppr.setPresp(req.getGroupId());
                } else {
                    caAppr.setPresp(correctObj.getCaInspector());
                }
                caAppr.setRevision(correctObj.getCaRev());
                caAppr.setBusinessUnit(correctObj.getBusinessUnit());
                caAppr.setAsmntOrder(Long.valueOf(0));
                correctiveActionDAO.saveCaAppr(caAppr);
                String assignedTo = null;
                if ("T".equals(caTypeObj.getAutoAssignAuthorWa())) {
                    assignedTo = correctObj.getCaInspector();
                } else {
                    //If auto assign is off, reassign to selected login id, else assign to author
                    if (req.getIsCreateApprovalGroup()) {
                        assignedTo = req.getCaWhoResp();
                    } else {
                        //Most likely ths will not happen. Assigning CA to author for edge cases rather than setting null
                        assignedTo = correctObj.getCaInspector();
                    }
                }
                reassignCa(correctObj, req.getBusinessUnit(), caTypeObj, assignedTo, isProcessing, "", true);
            }


    }



    public CaProcessResponseDTO createNewCAApproval(CaProcessRequestDTO req) throws Exception {
        Correct correctObj = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
        CaProcessResponseDTO response = new CaProcessResponseDTO();
        boolean isUpdate = false;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<CaAppr> approvalList = correctiveActionDAO.getCaApprovals(req.getCasn(), req.getBusinessUnit());
        if (isNullorEmpty(req.getGroupId())) {
            response.setMessage("SELECT_LOGINID_OR_APPROVAL_GRP");
            return response;
        }
        if (req.isIsInsert()) {
            for (CaAppr caApproval : approvalList) {
                if (caApproval.getPresp().equals(req.getGroupId()) && caApproval.getRevision().equals(correctObj.getCaRev())) {
                    response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                    return response;
                }
            }
        }
        CaAppr caAppr = new CaAppr();
        caAppr.setCasn(req.getCasn());
        caAppr.setPresp(req.getGroupId());
        caAppr.setRevision(isNullorEmpty(req.getRevision()) ? correctObj.getCaRev() : req.getRevision());
        if (req.getApprovalStatus() != null) {
            caAppr.setDatetimeAppr(dateUtils.getCurrentUTCDate());
            isUpdate = true;
        }
        
        if (isUpdate) {
            CaProcessResponseDTO assignResponse = assignToNextApproval(req, correctObj, businessUnitList);
            // reasign to login id needed
            if(!isNullorEmpty(assignResponse.getMessage())){
                response.setLoginIdList(assignResponse.getLoginIdList());
                response.setMessage(assignResponse.getMessage());
                return response;
            }  
        }
        
        
        caAppr.setApprovedby(req.getCaWhoResp());
        caAppr.setApprovalStatus(req.getApprovalStatus());
        caAppr.setCaApprPk(req.getCaApprPk());
        caAppr.setBusinessUnit(correctObj.getBusinessUnit());
        caAppr.setAsmntOrder(req.getAsmntOrder());
        caAppr.setApprRejectReason(req.getApprRejectReason());
        if(!isNullorEmpty(req.getApprRejectComment())) {
            caAppr.setApprRejectCommentMtsn(memoService.saveMemo("CA", correctObj.getBusinessUnit(), req.getApprRejectComment(), 0L));
        } else {
            caAppr.setApprRejectCommentMtsn(null);
        }
        correctiveActionDAO.saveCaAppr(caAppr);
        if(req.getApprovalStatus() != null && ("REJ").equals(req.getApprovalStatus())){
            String[] exclude = {"approvedby", "approvalStatus", "datetimeAppr", "revision", "caApprPk", "apprRejectReason"};
            CaAppr caApprNew = new CaAppr();
            BeanUtils.copyProperties(caAppr, caApprNew, exclude);
            caApprNew.setRevision(isNullorEmpty(req.getRevision()) ? correctObj.getCaRev() : req.getRevision());
            correctiveActionDAO.saveOrUpdate(caApprNew);
        }

        if (isUpdate) {
            this.updateCa(correctObj, "");
        }
        
        response.setCaRecord(correctObj);
        return response;
    }

    private CaProcessResponseDTO assignToNextApproval(CaProcessRequestDTO request, Correct correctObj, List<String> businessUnitList) throws Exception {
        CaProcessResponseDTO response = new CaProcessResponseDTO();
        List<CaAppr> approvalGroups = correctiveActionDAO.getCaApprovals(request.getCasn(), request.getBusinessUnit());
        CaTypeHistDTO caTypeObj = caTypeDAO.getCaTypeHistDTO(correctObj.getCaType(), correctObj.getTypeRev(), businessUnitList);

        // Bug 2577201: Filter approvals to current revision only
        // Root Cause: getCaApprovals returns approvals for ALL revisions, causing incorrect
        // reassignment to approvers from previous revisions instead of current revision
        // Solution: Filter to current revision before determining next approver
        String currentRevision = correctObj.getCaRev();
        List<CaAppr> currentRevisionApprovals = approvalGroups.stream()
            .filter(appr -> currentRevision != null && currentRevision.equals(appr.getRevision()))
            .collect(Collectors.toList());

        //get first record that you are not completing to assign to || get same record if rejecting
        for (CaAppr apprList : currentRevisionApprovals) {
            if (apprList.getDatetimeAppr() == null && (!apprList.getPresp().equals(request.getGroupId()) || ("REJ").equals(request.getApprovalStatus()))) {
                ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(apprList.getPresp(),"CA", correctObj.getBusinessUnit()), true);
                //added in for incorrect setup
                if(!isNullorEmpty(apprGrpResponse.getMessage())){
                    response.setMessage(apprGrpResponse.getMessage());
                    return response;
                }
                if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(request.getReassignTo())){
                    reassignCa(correctObj, request.getBusinessUnit(), caTypeObj, apprList.getPresp(), false, "", true);
                    break;
                } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(request.getReassignTo())){
                    reassignCa(correctObj, request.getBusinessUnit(), caTypeObj, request.getReassignTo(), false, "", true);
                    break;
                } else {
                    response.setMessage("ASSIGN_LOGIN");
                    response.setLoginIdList(apprGrpResponse.getLoginIdList());
                    return response;
                } 
            }
        }
        return response;
    }

    public ReassignCaResponseDTO reassignCaRecord(ReassignCaRequestDTO req) throws Exception {
        ReassignCaResponseDTO response = new ReassignCaResponseDTO();
        Correct caRecord = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CaTypeHistDTO caTypeObj = caTypeDAO.getCaTypeHistDTO(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
        if (req.getNewCaWhoResp() == null || req.getNewCaWhoResp().length() == 0) {
            GVendor gVendor = gVendorDAO.getGVendor(req.getSupplierNumber(), req.getBusinessUnit());
            SrSetup srSetup = srSetupDAO.getActiveCategory(gVendor.getSrCategory(), req.getBusinessUnit());
            reassignCa(caRecord, caRecord.getBusinessUnit(), caTypeObj, srSetup.getDefaultInternalContact1(), false, req.getCcLoginId(), false);
        } else {
            reassignCa(caRecord, caRecord.getBusinessUnit(), caTypeObj, req.getNewCaWhoResp(), false, req.getCcLoginId(), false);
        }

        updateCa(caRecord, req.getReassignComntText());
        Correct correctiveActionRecord = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
        response.setCaRecord(correctiveActionRecord);

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(correctiveActionRecord.getBusinessUnit());

        if(caTypeObj.getUseEmailForCa() == null || caTypeObj.getUseEmailForCa().isEmpty()) {           
            caTypeObj.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if ("T".equals(caTypeObj.getUseEmailForCa()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            notificationTemplateService.writeEmailRecordForCa(correctiveActionRecord, caTypeObj.getNotiTempltReassigned(), req.getReassignComntText(), false, "", req.getCcLoginId(), false, "", false, false, false);
        }
        
        return response;

    }

    public Correct updateCa(Correct updates, String agingMemo) throws Exception {

        Correct fetched = correctiveActionDAO.getCaRecords(updates.getBusinessUnit(), updates.getCasn());
        updates.setRevision(fetched.getRevision()); //lgh: trust the database over what was passed in. Set before we compare values.

        long revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
        updates.setCorrectPk(fetched.getCorrectPk());

        String previousResp = fetched.getCaWhoResp();
        String previousStatus = fetched.getCaStatus();
        String[] ignorePropertiesArr = PropertyHelper.getNullPropertyNames(updates);
        //mob 4/5/16 #32246: Exclude ncDateCreat during updateRelation; it doesn't need to be updated and causes data loss.
        if (fetched.getRevision() > 0) {
            ignorePropertiesArr = (String[]) ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(updates), new String[]{"caDateCreat", "caDateReq", "caDateEff", "caDAnswer", "caFlwActionDue", "caActionBy", "caEffectivity", "caFlwDate", "caExtension", "flwDateModified", "processDateDis", "processDateCca", "processDateAppr", "processDateFlw", "processDateCls", "dateIdentified", "dateResponseReceived", "datePcaVerified", "dateEffectVerified", "customerDueDate", "dateSubmitToCust", "firstPassApprovalDate"});
        }

        BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);

        fetched.setRevision(revision);
        fetched.setDateModified(dateUtils.getCurrentUTCDate());
        fetched.setWhoModified(userInfo.getLoginId());
        correctiveActionDAO.updateCaRecord(fetched);

        if (!previousStatus.equals(fetched.getCaStatus()) || !previousResp.equals(fetched.getCaWhoResp())) {
            agingService.saveAgingInfo("CA", fetched.getCasn(), previousStatus, fetched.getCaStatus(),
                    fetched.getCaWhoResp(), fetched.getCaDeptResp(), fetched.getCaRev(),
                    agingMemo, userInfo.getLoginId(), fetched.getBusinessUnit());
        }

//        if (!"CLS".equals(fetched.getCaStatus()) && !previousResp.equals(fetched.getCaWhoResp())) {
//            createNcEmail(fetched);
//        }
        return fetched;
    }

    public void reassignCa(Correct correctObj, String businessUnit, CaTypeHistDTO caTypeObj, String assignedTo, boolean isProcessing, String ccLoginId, boolean sendEmail) throws SQLException, Exception {
        correctObj.setCaWhoResp(assignedTo);
        AcIdsBum acIdsBum = accessControlDao.getAcIdsBumByLoginIdAndBusinessUnit(assignedTo, businessUnit);
        correctObj.setCaDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);
        if ("T".equals(caTypeObj.getResetEscIfReassign()) || isProcessing) {
            correctObj.setLastEscLoginid("");
            //List all state in which escalation is required when processing or reassignment
            if ("NEW".equals(correctObj.getCaStatus())) {
                Integer escNotifyNEW = caTypeObj.getEscNotifyNew();
                correctObj.setNextEscDate(null);
                if (escNotifyNEW != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(dateToday, escNotifyNEW, businessUnit));
                }
            }
            if ("WA".equals(correctObj.getCaStatus())) {
                Integer escNotifyWa = caTypeObj.getEscNotifyWa();
                correctObj.setNextEscDate(null);
                if (escNotifyWa != null && "T".equals(caTypeObj.getResetEscIfReassign())) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(dateToday, escNotifyWa, businessUnit));
                }
            }
            if ("WFL".equals(correctObj.getCaStatus())) {
                Integer escNotifyWFL = caTypeObj.getEscNotifyWfl();
                correctObj.setNextEscDate(null);
                if (escNotifyWFL != null) {
                    Date dateToday = ((correctObj.getCaFlwActionDue() == null) ? dateUtils.getCurrentUTCDate() : correctObj.getCaFlwActionDue());
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(dateToday, escNotifyWFL, businessUnit));
                }
            }
            if ("WCL".equals(correctObj.getCaStatus()) &&!(caTypeObj.getEffectiveness() != null && "T".equals(caTypeObj.getEffectiveness()) &&
                        caTypeObj.getUseDateEffectivenessDue() != null && "T".equals(caTypeObj.getUseDateEffectivenessDue()))) {
                Integer escNotifyWCL = caTypeObj.getEscNotifyWcl();
                correctObj.setNextEscDate(null);

                if (escNotifyWCL != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(dateToday, escNotifyWCL, businessUnit));
                }
            }
        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(correctObj.getBusinessUnit());
        if((caTypeObj.getUseEmailForCa() == null || caTypeObj.getUseEmailForCa().isEmpty()) && gBusinessUnit != null) {
            caTypeObj.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
        }
        if(sendEmail && "T".equals(caTypeObj.getUseEmailForCa())) {
            notificationTemplateService.writeEmailRecordForCa(correctObj, caTypeObj.getNotiTempltReassigned(), "", false, assignedTo, ccLoginId, false, "", isProcessing, false, false);
        }
    }

    private void updateCaRecordObjFields(Correct correctObj, String nextState) throws SQLException {
        correctObj.setCaStatus(nextState);
        correctObj.setDateModified(dateUtils.getCurrentUTCDate());
        correctObj.setWhoModified(userInfo.getLoginId());
        correctObj.setRevision(correctObj.getRevision() + 1);
    }

    private void setFildsInCaCoTemp(CalineCaCo calineCaCoObj, CalineD calineDObj, CaTypeHistDTO caTypeObj) {
        calineCaCoObj.setCasn(calineDObj.getCasn());
        calineCaCoObj.setCaLetter(calineDObj.getCaLetter());
        calineCaCoObj.setAttachGrpCause(0);
        calineCaCoObj.setAttachGrpCa(0);
        calineCaCoObj.setAttachGrpPa(0);
        calineCaCoObj.setBusinessUnit(calineDObj.getBusinessUnit());
        calineCaCoObj.setCorrectiveAction(("CA".equals(caTypeObj.getCaTypeClass()) || "CP".equals(caTypeObj.getCaTypeClass())) ? "T" : "F");
        calineCaCoObj.setPreventiveAction(("PA".equals(caTypeObj.getCaTypeClass()) || "CP".equals(caTypeObj.getCaTypeClass())) ? "T" : "F");
        calineCaCoObj.setRevision(1);
        if (caTypeObj.getActivateTaskPlanningDis().equals("T")) {
            calineCaCoObj.setDetailTaskPlanReq("T");
        } else {
            calineCaCoObj.setDetailTaskPlanReq("F");
        }
        setDeafultValuesCalineCaCo(calineCaCoObj);
    }

    private void setFildsInClsTemp(CalineCls calineCls, CalineCaCo calineCaCo) {
        calineCls.setCasn(calineCaCo.getCasn());
        calineCls.setCaLetter(calineCaCo.getCaLetter());
        calineCls.setBusinessUnit(calineCaCo.getBusinessUnit());
        calineCls.setRevision(1);
        setDefaultValuesCalineCls(calineCls);
    }

    private void updateCalineDMemoText(CalineD calineDUpdate) {
        if (calineDUpdate.getIsTextRevised().equalsIgnoreCase("T")) {
            calineDUpdate.setDiscrepMtsn(memoService.saveMemo("CA", calineDUpdate.getBusinessUnit(), calineDUpdate.getDescriptionText(), 0L));
        }
        if (calineDUpdate.getIsEraTextRevised().equalsIgnoreCase("T")) {
            calineDUpdate.setEraMtsn(memoService.saveMemo("CA", calineDUpdate.getBusinessUnit(), calineDUpdate.getEraText(), 0L));
        }
        if (calineDUpdate.getIsContainTextRevised().equalsIgnoreCase("T")) {
            calineDUpdate.setContainMtsn(memoService.saveMemo("CA", calineDUpdate.getBusinessUnit(), calineDUpdate.getContainmentText(), 0L));
        }
        if (calineDUpdate.getIsRiskTextRevised().equalsIgnoreCase("T")) {
            calineDUpdate.setRiskMtsn(memoService.saveMemo("CA", calineDUpdate.getBusinessUnit(), calineDUpdate.getRiskAssessmentText(), 0L));
        }
    }

    private void updateCalineCaCoMemoText(CalineCaCo caline) {
        if (caline.getIsCauseTextRevised().equalsIgnoreCase("T")) {
            caline.setCauseMtsn(memoService.saveMemo("CA", caline.getBusinessUnit(), caline.getCauseDescription(), 0L));
        }
        if (caline.getIsCaTextRevised().equalsIgnoreCase("T")) {
            caline.setCorrectMtsn(memoService.saveMemo("CA", caline.getBusinessUnit(), caline.getCorrectiveActionDescription(), 0L));
        }
        if (caline.getIsPreventTextRevised().equalsIgnoreCase("T")) {
            caline.setPreventMtsn(memoService.saveMemo("CA", caline.getBusinessUnit(), caline.getPreventiveActionDescription(), 0L));
        }
        if ("T".equals(caline.getIsContainTextRevised())) {
            caline.setContainMtsn(memoService.saveMemo("CA", caline.getBusinessUnit(), caline.getContainmentText(), 0L));
        }
    }

    private void updateTaskPlanMemoText(CaTaskPlanDTO taskPlan) {
        if (taskPlan.getIsTaskPlanTextRevised().equalsIgnoreCase("T")) {
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("CA", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), 0L));
        }
        if (taskPlan.getIsFollowupTextRevised().equalsIgnoreCase("T")) {
            taskPlan.setFollowupMtsn(memoService.saveMemo("CA", taskPlan.getBusinessUnit(), taskPlan.getFollowupText(), 0L));
        }
    }

    private void updateCaMemoText(CaCreateOrUpdateRequestDTO request) {
        if (request.getCorrect().getIsFollowupTextRevised().equalsIgnoreCase("T")) {
            request.getCorrect().setFollowupMtsn(memoService.saveMemo("CA", request.getBusinessUnit(), request.getFollowupText(), 0L));
        }
        if (request.getCorrect().getIsEffectTextRevised().equalsIgnoreCase("T")) {
            request.getCorrect().setEffectMtsn(memoService.saveMemo("CA", request.getBusinessUnit(), request.getEffectivenessText(), 0L));
        }
    }

    private void updateCaClosureMemoText(CalineCls caLine) {
        if (caLine.getIsTextRevised().equalsIgnoreCase("T")) {
            caLine.setClosureMtsn(memoService.saveMemo("CA", caLine.getBusinessUnit(), caLine.getClosureComment(), 0L));
        }
    }

    private BaseDTO hasTaskPlans(Correct carecord, CaTypeHistDTO caType) throws Exception {
        BaseDTO response = new BaseDTO();
        List<CaTaskPlan> allTaskPlans = caTaskPlanDAO.getCaTaskPlans(carecord.getBusinessUnit(), carecord.getCasn(), new ArrayList<>());
        boolean isConsolidated = "T".equals(caType.getConsolidateTaskPlan());
        Set<String> letterWithTaskPlan = new HashSet<>();
        for (CaTaskPlan tp : allTaskPlans) {
            letterWithTaskPlan.add(tp.getCaLetter());
        }
        List<CalineCaCo> calineCaCo = calineCaCoDAO.getCalineCaCoForCa(carecord.getBusinessUnit(), carecord.getCasn());
        for (int i = 0; i < calineCaCo.size(); i++) {
            if ("F".equals(caType.getDisableTaskPlan()) && "T".equals(calineCaCo.get(i).getDetailTaskPlanReq())) {
                if (isConsolidated && letterWithTaskPlan.isEmpty()) {
                    response.setMessage("INSERT_TASK_PLAN_WARN");
                    return response;
                } else if (!isConsolidated && !letterWithTaskPlan.contains(calineCaCo.get(i).getCaLetter())) {
                    response.setMessage("INSERT_TASK_PLAN_WARN");
                    return response;
                }
            }
        }
        if ("F".equals(caType.getDisableTaskPlan()) && caType.getMustCompleteAssignTo().equals("T") && calineCaCo.size() > 0) {
            for (int i = 0; i < calineCaCo.size(); i++) {
                if ("T".equals(calineCaCo.get(i).getDetailTaskPlanReq())) {
                    List<String> letters = new ArrayList<>();
                    letters.add(calineCaCo.get(i).getCaLetter());
                    List<CaTaskPlan> taskPlanListPerLetter = caTaskPlanDAO.getCaTaskPlans(carecord.getBusinessUnit(), carecord.getCasn(), letters);
                    List<String> assignToListPerLetter = new ArrayList<>();
                    for (int j = 0; j < taskPlanListPerLetter.size(); j++) {
                        if (!isNullorEmpty(taskPlanListPerLetter.get(j).getAssignTo())) {
                            assignToListPerLetter.add(taskPlanListPerLetter.get(j).getAssignTo());
                        }
                    }
                    if (assignToListPerLetter == null || assignToListPerLetter.isEmpty()) {
                        response.setMessage("ASSIGN_TO_IS_EMPTY");
                        return response;
                    }
                }
            }
        }
        return response;
    }

    private void notifyTaskAssignee(Correct carecord) throws Exception {
        List<CaTaskPlan> caTaskPlans = caTaskPlanDAO.getCaTaskPlans(carecord.getBusinessUnit(), carecord.getCasn(), null);
        CaTypeHistDTO caTypeHistObj = caTypeDAO.getCaTypeHistDTO(carecord.getCaType(), carecord.getTypeRev(),
                businessUnitService.getBusinessUnitList(carecord.getBusinessUnit()));
        for (CaTaskPlan caTaskPlan : caTaskPlans) {
            if (!isNullorEmpty(caTaskPlan.getAssignTo())) {
                notificationTemplateService.writeEmailRecordForCa(carecord, caTypeHistObj.getNotiTempltAssigned(), "",
                        false, caTaskPlan.getAssignTo(), "", true, caTaskPlan.getAssignTo(), false,
                        caTaskPlan, false, false);
            }
        }
    }

    private boolean isTaskPlansCompleted(Correct carecord) throws Exception {
        List<CaTaskPlan> caTaskPlans = caTaskPlanDAO.getCaTaskPlans(carecord.getBusinessUnit(), carecord.getCasn(), null);
        for (CaTaskPlan caTaskPlan : caTaskPlans) {
            if (isNull(caTaskPlan.getDateVerified())) {
                return false;
            }
        }
        return true;
    }
    
    public ResponseDTO isTaskPlansCompletedForCa(Correct caRecrod) throws Exception {
        ResponseDTO response = new ResponseDTO();
        boolean isTaskPlanCompleted = this.isTaskPlansCompleted(caRecrod);
        response.setData(isTaskPlanCompleted);
        return response;
    }

    public CAApprovalCommentsResponseDTO saveUpdateApprovalComments(CAApprovalCommentsRequestDTO req) throws Exception {
        CAApprovalCommentsResponseDTO response = new CAApprovalCommentsResponseDTO();
        Correct caRecord = null;
        caRecord = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
        if(caRecord.getAttachGrpAppr() != req.getCaRecord().getAttachGrpAppr()) {
            caRecord.setIsApprovalAttachmentRevised("T");
        }
        BeanUtils.copyProperties(req.getCaRecord(), caRecord);
        caRecord.setApprovalMtsn(memoService.saveMemo("CA", req.getBusinessUnit(), req.getApprovalDescription(), 0L));
        caRecord.setRevision(caRecord.getRevision()+1);
        caRecord.setIsApprovalTextRevised("T");
        correctiveActionDAO.updateCaRecord(caRecord);
        response.setCaRecord(caRecord);
        return response;
    }

    public CASortApprovalResponseDTO sortApprovals(CASortApprovalRequestDTO req) throws Exception {
        CASortApprovalResponseDTO response = new CASortApprovalResponseDTO();
        List<CaAppr> caApprovalsList = req.getCaApprList();
        for (CaAppr caApprRecord : caApprovalsList) {
            correctiveActionDAO.saveCaAppr(caApprRecord);
        }
        return response;
    }

    public CorrectiveActionResponseDTO createLinkedCA(CreateLinkedCAFromAMRequestDTO request) throws Exception {
        CorrectiveActionResponseDTO response = new CorrectiveActionResponseDTO();
        CaCreateOrUpdateResponseDTO createdCaInfo = createOrUpdate(request.getCaRecordDataInfo());
        if(!isNullorEmpty(createdCaInfo.getCaRecord().getModLinkFrom()) && createdCaInfo.getCaRecord().getModLinkSn() != null){
            CaLinkedDocuments linkedDocument = new CaLinkedDocuments();
            linkedDocument.setBusinessUnit(createdCaInfo.getCaRecord().getBusinessUnit());
            linkedDocument.setModLinkSn(createdCaInfo.getCaRecord().getModLinkSn());
            linkedDocument.setModLinkFrom(createdCaInfo.getCaRecord().getModLinkFrom());
            linkedDocument.setModLinkNum(String.valueOf(createdCaInfo.getCaRecord().getModLinkSn()));
            linkedDocument.setCasn(createdCaInfo.getCaRecord().getCasn());
            linkedDocument.setIsmaster("T");
            correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
        }
        if (createdCaInfo != null && createdCaInfo.isIsSuccess()) {
            CalineDListDTO calineDListDTO = new CalineDListDTO();
            calineDListDTO.setCasn(createdCaInfo.getCaRecord().getCasn());
            calineDListDTO.setLoginId(userInfo.getLoginId());
            calineDListDTO.setBusinessUnit(userInfo.getBusinessUnit());
            calineDListDTO.setCaLineDList(request.getCalineList());
            saveDiscrepancy(calineDListDTO);
            CorrectiveActionRequestDTO caRecordRequest = new CorrectiveActionRequestDTO();
            caRecordRequest.setBusinessUnit(userInfo.getBusinessUnit());
            caRecordRequest.setCaType(createdCaInfo.getCaRecord().getCaType());
            caRecordRequest.setTypeRev(createdCaInfo.getCaRecord().getTypeRev());
            caRecordRequest.setCasn(createdCaInfo.getCaRecord().getCasn());
            caRecordRequest.setIsCaViewOnly(Boolean.FALSE);
            caRecordRequest.setLoginId(userInfo.getLoginId());
            caRecordRequest.setSiteCode(createdCaInfo.getCaRecord().getSiteCode());
            caRecordRequest.setSupplierNumber(createdCaInfo.getCaRecord().getCaSupplier());
            response = getCorrectiveAction(caRecordRequest);
            for (AmResult amResult : request.getAmResultList()) {
                amResult.setCaNumber(response.getCaResults().getCanumber());
                amResult.setRevision(amResult.getRevision() + 1);
                auditDAO.updateAmResult(amResult, false);
            }
            // save custom elements
            CaType caType = null;
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(createdCaInfo.getCaRecord().getBusinessUnit());
            if (request.getCaRecordDataInfo().isIsCaCreating()) {
                caType = caTypeDAO.getCaType(request.getCaRecordDataInfo().getCorrect().getCaType(), 0, businessUnitList);
            }

            CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
            customElementRequest.setModuleFk(caType.getCaTypePk());
            customElementRequest.setModuleRev(request.getCaRecordDataInfo().getCorrect().getTypeRev());
            customElementRequest.setModuleName("CA");
            customElementRequest.setModuleSn(createdCaInfo.getCaRecord().getCasn());
            customElementRequest.setScreenName("caIdentification");
            customElementRequest.setBusinessUnit(createdCaInfo.getCaRecord().getBusinessUnit());

            CustomElementGetResponseDTO customElementsForCaIdentification = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
            List<CaCustomElementDataDTO> saveCustomElementsData = new ArrayList<>();

            if (request.getCustomElementsData() != null && !request.getCustomElementsData().isEmpty() && customElementsForCaIdentification.getElements() != null && !customElementsForCaIdentification.getElements().isEmpty()) {
                for (int i = 0; i < request.getCustomElementsData().size(); i++) {
                    for (int j = 0; j < customElementsForCaIdentification.getElements().size(); j++) {
                        if (request.getCustomElementsData().get(i).getElementId() == customElementsForCaIdentification.getElements().get(j).getElementId()) {
                            if (request.getCustomElementsData().get(i).getTextMtsn() != 0) {
                                String memoText = memoService.getMemoText(new MemoRequestDTO("AM", "A", request.getCustomElementsData().get(i).getTextMtsn() ),createdCaInfo.getCaRecord().getBusinessUnit()).getText();
                                request.getCustomElementsData().get(i).setMemoText(memoText);
                                request.getCustomElementsData().get(i).setIsMemoTextChanged(true);
                            }
                            saveCustomElementsData.add(request.getCustomElementsData().get(i));
                        }
                    }
                }
                customDataCaptureService.saveCaCustomElementData(saveCustomElementsData, request.getCaRecordDataInfo().getLoginId(), createdCaInfo.getCaRecord().getCasn(), null, "caIdentification", createdCaInfo.getCaRecord().getBusinessUnit());
            }
        } else {
            response.setMessage(createdCaInfo == null ? "ERROR ENCOUNTERED" : createdCaInfo.getMessage());
            response.setMessageType(createdCaInfo == null ? EnumTypes.MESSAGE_TYPE.ERROR : createdCaInfo.getMessageType());
        }
        return response;
    }

    public CaTypesResponseDTO getCATypesToGenerateCAFromSPC(BaseRequestDTO request) throws Exception {
        CaTypesResponseDTO response = new CaTypesResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<String> caListBySecurityGrp = securityDAO.getUserCATypesCreate(userInfo.getBusinessUnit(), buList, userInfo.getSecurityGroups());

        String module = "";
        if (StringUtils.isNotEmpty(userInfo.getRestrictSupplier())) {
            module = "PS";
        }

        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caListBySecurityGrp, buList, module);
        response.setCaTypes(caTypes);
        return response;
    }

    public CaFactoryCodeResponseDTO getFactoryCodeList(CaFactoryCodeRequestDTO req) {
        CaFactoryCodeResponseDTO response = new CaFactoryCodeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CaTypeHist caType = caTypeDAO.getCaType(businessUnitList, req.getCaTypeRev(), req.getCaType());
        List<String> factoryCodes = factoryDAO.getFactoryCodeCaTypeRelation(businessUnitList, req.getCaType(), caType.getUseCaTypeToFactory());
        response.setFactoryCodes(factoryCodes);
        return response;
    }

    public caPwAdminResponseDTO getPwadmin(pwAdminRequestDTO request) throws Exception {
        CaPwadmin caPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), CaPwadmin.class);
        caPwAdminResponseDTO response = new caPwAdminResponseDTO();
        response.setCaPwadmin(caPwAdmin);
        return response;
    }

    public CorrectiveActionVerifyResponseDTO verifyCorrectiveAction(CorrectiveActionVerifyRequestDTO req) {
        return correctiveActionDAO.verifyCorrectiveAction(req);
    }

    public CaLinkedDocumentInsertResponseDTO insertCaLinkedDocument(CaLinkedDocumentInsertRequestDTO req) {
        return correctiveActionDAO.insertCaLinkedDocument(req);
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
//        boolean fail = !resultPair.isSuccessful;
//        fail = fail && (validation != ValidationType.Lookup);
//        fail = fail && (validation == ValidationType.Lookup && !userAcceptedWarnings);
//        fail = (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings));
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }
    
    private String validateInitialAssociateDocuments(List<CaLinkedDocumentsRequestDTO> attachedDocuments, String businessUnit) {
        String message = null;
        for(int i=0; i<attachedDocuments.size() && isNullorEmpty(message); i++) {
            CaLinkedDocumentsRequestDTO linkedDocumentFromRequest = attachedDocuments.get(i);
            if (isNullorEmpty(linkedDocumentFromRequest.getModLinkFrom())) {
                message = PropertyUtil.getString("ENTER_VALID_MODULE");
            }
            else {
                CaLinkedDocumentUpdateRequestDTO req = new CaLinkedDocumentUpdateRequestDTO();
                req.setLinkedDocument(linkedDocumentFromRequest);
                req.setBusinessUnit(businessUnit);
                try {
                    BaseDTO response = validateCaLinkedDocument(req);
                    message = response.getMessage();
                } catch (Exception e) {
                    logger.error(e.getMessage(), e);
                    message = e.getMessage();
                }
            }
        }
        return message;
    }

    private String validateCorrectiveActionData(Correct aCorrect, CaType aType, boolean userAcceptedWarnings) throws Exception {

        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        String businessUnit = aCorrect.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        // rjw :
        //  We shouldn't be returning a static message as it won't be translated
        //  correctly on client.  We want to return a key/value pair for each failure,
        //  and let the client construct the warning message according to it's needs.
        //
        //  Validation warnings that the user has already accepted can be ignored, however
        //  an error is always an error.
        //
        //  Some fields can be locked. In theory we should not do validation on those
        //  as the user can't edit them. However this would be a case of a bad setup
        //  for NC Type, and should be corrected there not worked around in code
        ValidationType validation;

        List<String> screensForUILayout = new ArrayList<>();
        screensForUILayout.add("caIdentification");
        screensForUILayout.add("caCauseCorrectiveAction");
        screensForUILayout.add("caDiscrepancy");
        screensForUILayout.add("caFollowUp");
        screensForUILayout.add("caClosure");
        List<String> hiddenElementList = uiLayoutService.getAdminDrawerViewElementsId(aType.getType(), aType.getTypeRev(), businessUnit, screensForUILayout, "adminDrawerView");

        validation = ValidationType.fromString(hiddenElementList.contains("caFactoryCode") ? "O" : aType.getFactryCdValidate());
        resultPair = validationService.validateFactory(aCorrect.getCaFactoryCode(), businessUnit, validation, EnumTypes.MODULE_NAME.CA);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caFactoryCode", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caPn") ? "O" : aType.getPnValidate());
        resultPair = validationService.validatePart(aCorrect.getCaPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caPn", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("workCenter") ? "O" : aType.getWcValidate());
        resultPair = validationService.validateWorkCenter(aCorrect.getWorkCenter(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("workCenter", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerNumber") ? "O" : aType.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(aCorrect.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("workSupervisor") ? "O" : aType.getWorkSupervisorValidate());
        resultPair = validationService.validateLoginidBum(aCorrect.getWorkSupervisor(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("workSupervisor", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caContract") ? "O" : aType.getContractValidate());
        resultPair = validationService.validateContract(aCorrect.getCaContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caContract", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caProject") ? "O" : aType.getProjectValidate());
        resultPair = validationService.validateProject(aCorrect.getCaProject(), aCorrect.getBusinessUnit(), validation, "F", "");
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caProject", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caProgramcode") ? "O" : aType.getProgramValidate());
        resultPair = validationService.validateProgram(aCorrect.getCaProgramcode(), aCorrect.getBusinessUnit(), validation, "", "", aType.getUseProjectToProgram(), aCorrect.getCaProject());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caLocation") ? "O" : aType.getLocationValidate());
        resultPair = validationService.validateLocation(aCorrect.getCaLocation(), businessUnit, validation, EnumTypes.MODULE_NAME.CA, "F", "");
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caLocation", validation.getText());
        }

        // rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(hiddenElementList.contains("caSupplier") ? "O" : aType.getSnValidate());
        resultPair = validationService.validateSupplier(aCorrect.getCaSupplier(), aCorrect.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in NC Type.
        if (!hiddenElementList.contains("siteCode") && resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
            resultPair = validationService.validateSupplierSite(aCorrect.getSiteCode(), aCorrect.getBusinessUnit(), validation, aCorrect.getCaSupplier());
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(hiddenElementList.contains("caPo") ? "O" : aType.getPoNumberValidate());
        resultPair = validationService.validatePO(aCorrect.getCaPo(), aCorrect.getCaLn(), aCorrect.getReleaseNum(), businessUnit, "T", validation, false);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("caPo", validation.getText());
        }

        if (!hiddenElementList.contains("customerCanumber") && "M".equals(aType.getRequireCanumber()) && "O".equals(aType.getCustCaNumberValidate())
                && !userAcceptedWarnings && isNullorEmpty(aCorrect.getCustomerCanumber())) {
            validation = ValidationType.Lookup;
            fails.put("customerCanumber", validation.getText());
        }

        boolean validateNewCaRecord = (!userAcceptedWarnings && "NEW".equals(aCorrect.getCaStatus()));
        if (!hiddenElementList.contains("customerDueDate") && validateNewCaRecord && "MP".contains(aType.getCustDueDateValidate()) && aCorrect.getCustomerDueDate() == null) {
            validation = "M".equals(aType.getCustDueDateValidate()) ? ValidationType.Lookup : ValidationType.Validation;
            fails.put("customerDueDate", validation.getText());
        }

        if (!hiddenElementList.contains("dateSubmitToCust") && validateNewCaRecord && "MP".contains(aType.getDateSubmitToCustValidate()) && aCorrect.getDateSubmitToCust() == null) {
            validation = "M".equals(aType.getDateSubmitToCustValidate()) ? ValidationType.Lookup : ValidationType.Validation;
            fails.put("dateSubmitToCust", validation.getText());
        }

//        validation = ValidationType.fromString(aType.getWoValidate());
//        resultPair = validationService.validateWorkOrder(aNonconformance.getWorkOrder(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("workOrder", validation.getText());
//        }
//
//        validation = ValidationType.fromString(aType.getRNmbrValidate());
//        resultPair = validationService.validateReceiver(aNonconformance.getNcRecNum(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("ncRecNum", validation.getText());
//        }
//
//
//        validation = ValidationType.fromString(aType.getOperValidate());
//        resultPair = validationService.validateOperation(aNonconformance.getOperationCode(), businessUnit, validation, EnumTypes.MODULE_NAME.NC, aType.getUseFactoryToOperation(), aNonconformance.getNcFactoryCode());
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("operationCode", validation.getText());
//        }
//
//
//
//        validation = ValidationType.fromString(aType.getPartCriticalityValidate());
//        resultPair = validationService.validatePartCriticality(aNonconformance.getNcPartCriticality(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("ncPartCriticality", validation.getText());
//        }
//
//
//
//        validation = ValidationType.fromString(aType.getMfgValidate());
//        resultPair = validationService.validateManufacturer(aNonconformance.getManufacturer(), businessUnitList, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("manufacturer", validation.getText());
//        }
//
//
//
//        validation = ValidationType.fromString(aType.getProcessValidate());
//        resultPair = validationService.validateProcessCode(aNonconformance.getProcessCode(), businessUnitList, validation, EnumTypes.MODULE_NAME.NC, true);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("processCode", validation.getText());
//        }
//
//        // A part family is really a part number, but we need a part family message instead.
//        validation = ValidationType.fromString(aType.getPartFamilyValidate());
//        resultPair = validationService.validatePart(aNonconformance.getPartFamily(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("partFamily", validation.getText());
//        }
//
//        validation = ValidationType.fromString(aType.getGageValidate());
//        resultPair = validationService.validateToolNumber(aNonconformance.getNcToolNum(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("ncToolNum", validation.getText());
//        }
//
//        validation = ValidationType.fromString(aType.getBinLocationValidate());
//        resultPair = validationService.validateBinLocationCode(aNonconformance.getBinLocationCode(), businessUnitList, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("binLocationCode", validation.getText());
//        }
//
//
//
//
//        // This shouldn't occur here, it should have been caught from client
//        //  call to validateNcRcvrWoPn. But this acts as a last sanity check
//        //  to ensure we don't save invalid data.
//        if (!isNcRcvrWoPnValid(aNonconformance, aType)) {
//            switch (aType.getForceMatchingPart()) {
//                case "M":
//                    if (!userAcceptedWarnings) {
//                        fails.put("ncRcvrWoPn", "L");
//                    }
//                    break;
//                case "N":
//                    fails.put("ncRcvrWoPn", "V");
//                    break;
//                default:  // do nothing
//                    break;
//            }
//        }

        validation = ValidationType.fromString(hiddenElementList.contains("owner") ? "O" : aType.getCaTypeExt().getOwnerValidate());
        resultPair = validationService.validateLoginidBum(aCorrect.getOwner(), aCorrect.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("owner", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fracasIdentifier") ? "O" : aType.getValidateFracasIdentifier());
        resultPair = validationService.validateFracasIdentifier(aCorrect.getFracasIdentifier(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("fracasIdentifier", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerName") ? "O" : aType.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(aCorrect.getCustomerNumber(), aCorrect.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerName", validation.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    public CaActionHistoryListResponseDTO getCaActionHistoryList(CaRequestDTO request) {
        CaActionHistoryListResponseDTO response = new CaActionHistoryListResponseDTO();
        List<CaAging> caActionHistoryList = correctiveActionDAO.getCaActionHistoryList(request.getCasn(), request.getBusinessUnit());
        response.setCaActionHistoryList(caActionHistoryList);
        return response;
    }

    public ProcessCodeListResponseDTO getCaProcessCodeList(CaProcessCodeListRequestDTO request) {
        ProcessCodeListResponseDTO response = new ProcessCodeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GProcessCodes> processCodes = gProcessCodesDAO.getCaProcessCodes(businessUnitList, request.getCaType(), request.getUseCaToProcess());
        response.setProcessCodeList(processCodes);
        return response;
    }

    public CaCodeListResponseDTO getCaCodeList(CaCodeListRequestDTO request) {
        CaCodeListResponseDTO response = new CaCodeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GCaCode> caCodes = correctiveActionDAO.getCorrectiveActionCodeList(request.getCorrectCode(), request.getCorrectLongDesc(), request.getNcTrace(), request.getCaTrace(), request.getChTrace(), request.getAppliesToFracas(), request.getAppliesToSpr(), request.getRStatus(), businessUnitList);
        response.setCaCodeList(caCodes);
        return response;
    }

    public CorrectListResponseDTO getCaListForEsca(CaListEscalationRequestDTO request) {
        CorrectListResponseDTO response = new CorrectListResponseDTO();
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("CATypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setCaList(new ArrayList<>());
                return response;
            }
        }
        if(request.getSelectedCaType() == null || request.getSelectedCaType().isEmpty()) {
            List<CaType> types = caTypeDAO.getCaTypeListForBU(request.getBusinessUnit(), editAllowedTypeList);
            List<String> typeList = new ArrayList<>();
            for (CaType item : types) {
                typeList.add(item.getType());
            }
            request.setSelectedCaType(typeList);
        }
        List<Correct> getCaListForEsca = correctiveActionDAO.getCaEscList(request);
        response.setCaList(getCaListForEsca);

        return response;
    }

    public CorrectListResponseDTO saveCaEscalationData(SaveCaEscalationDataRequestDTO request) throws Exception {
        CorrectListResponseDTO response = new CorrectListResponseDTO();
        CaListEscalationRequestDTO req = new CaListEscalationRequestDTO();
        List<CaTaskPlanDTO> responseList = new ArrayList<>();
        List<CaTaskPlanDTO> caTaskPlans = request.getCaTaskPlans();
        List<CaTaskPlan> caTaskPlansFromDb = caTaskPlanDAO.getCaTaskPlans(request.getBusinessUnit(), request.getCorrect().getCasn(), null);
        Correct correct = request.getCorrect();
        correct.setWhoModified(utilService.getCurrentLoginId());
        correct.setDateModified(dateUtils.getCurrentUTCDate());

        boolean isSuccess = correctiveActionDAO.updateCaRecord(correct);
        if (isSuccess) {
            copyProperties(request, req);
            req.setSelectedCaType(request.getCaType());
            response = getCaListForEsca(req);
        }

        if (!isNull(caTaskPlansFromDb)) {
            for (int j = 0; j < caTaskPlansFromDb.size(); j++) {
                boolean found = false;
                for (int i = 0; i < caTaskPlans.size() && !found && caTaskPlans.get(i).getTpsn() != 0; i++) {
                    found = (caTaskPlans.get(i).getTpsn() == caTaskPlansFromDb.get(j).getTpsn());
                    if (found) {
                        caTaskPlans.get(i).setIndex(j);
                    }
                }
            }
        }

        for (CaTaskPlanDTO caTaskPlanDTO : caTaskPlans) {
            boolean canSave = false;
            CaTaskPlan caTaskPlan = new CaTaskPlan();
            CaTaskPlan caTaskPlanOrig = caTaskPlansFromDb.get(caTaskPlanDTO.getIndex());
            BeanUtils.copyProperties(caTaskPlanOrig, caTaskPlan);
            String[] excludedProperties = {"caTaskPlanPk", "dateModified", "dateVerified", "isFollowupTextRevised", "isTaskPlanTextRevised", "revision"};
            BeanUtils.copyProperties(caTaskPlanDTO, caTaskPlan);
            canSave = (PropertyHelper.isModified(caTaskPlanOrig, caTaskPlan, false, excludedProperties));
            caTaskPlan.setRevision(canSave ? caTaskPlanOrig.getRevision() + 1 : caTaskPlanOrig.getRevision());
            if (canSave) {
                caTaskPlan.setWhoModified(userInfo.getLoginId());
                caTaskPlan.setDateModified(dateUtils.getCurrentUTCDate());
                caTaskPlanDAO.saveTaskPlan(caTaskPlan);
            }
            BeanUtils.copyProperties(caTaskPlan, caTaskPlanDTO);
            responseList.add(caTaskPlanDTO);
            response.setCaTaskPlans(responseList);
        }
        return response;
    }

    public CaCategoryListResponseDTO getCaCategories(CaCategoryListRequestDTO request) {
        CaCategoryListResponseDTO response = new CaCategoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<CaCategory> caCategoryList = caCategoryDAO.getCaCategoriesByQuery(request, businessUnitList);
        response.setCaCategoryList(caCategoryList);
        return response;
    }

    public ResultDTO saveUpdateCaCategoryData(CACategorySaveUpdateRequestDTO request) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //Save or Update
        if (request.getCaCategoryPk() == 0) {
            CaCategory caCategory = caCategoryDAO.getcaCategory(request.getCaCategory(), businessUnitList);
            if (caCategory != null) {
                response.setMessage(PropertyUtil.getString("DUPLICATE_CATEGORY_EXISTS"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        CaCategory caCategory = new CaCategory();
        copyProperties(request, caCategory);
        caCategory.setDateRevised(dateUtils.getCurrentUTCDate());
        caCategory.setRevisedBy(userInfo.getLoginId());
        boolean isSuccess = caCategoryDAO.updateCategoryRecord(caCategory);

        response.setSuccess(isSuccess);
        if (isSuccess) {
            caCategory = caCategoryDAO.getcaCategory(request.getCaCategory(), businessUnitList);
            response.setPkValue(caCategory.getCaCategoryPk());
            response.setDateRevised(caCategory.getDateRevised());
            response.setRevisedBy(caCategory.getRevisedBy());
        }
        return response;
    }

    public CaHumanFactoryCategoryListResponseDTO getCaHumanFactoryCategories(CaHumanFactoryCategoryListRequestDTO request) {
        CaHumanFactoryCategoryListResponseDTO response = new CaHumanFactoryCategoryListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<CaHumanFactorCategory> humanFactorCategoryList = caHumanFactorCategoryDAO.getCaHumanFactoryCategoriesByQuery(request, businessUnitList);
        response.setCaHumanFactoryCategoryList(humanFactorCategoryList);
        return response;
    }

    public ResultDTO saveUpdateCaHumanFactoryCategoryData(CAHumanFactoryCategorySaveUpdateRequestDTO request) throws Exception {
        ResultDTO response = new ResultDTO();
        if (request.isNewRecord() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    CaHumanFactorCategory.class,
                    "humanFactorCategory",
                    request.getHumanFactorCategory(),
                    request.getBusinessUnit(),
                    request.isNewRecord(),
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        CaHumanFactorCategory caHumanFactorCategory = new CaHumanFactorCategory();
        copyProperties(request, caHumanFactorCategory);
        caHumanFactorCategory.setDateRevised(dateUtils.getCurrentUTCDate());
        caHumanFactorCategory.setRevisedBy(userInfo.getLoginId());
        boolean isSuccess = caHumanFactorCategoryDAO.updateHumanFactoryCategoryRecord(caHumanFactorCategory);
        
        response.setSuccess(isSuccess);
        if (isSuccess) {
            caHumanFactorCategory = codeMaintenanceUtilDAO.querySingleCode(CaHumanFactorCategory.class, "humanFactorCategory", request.getHumanFactorCategory(), request.getBusinessUnit());
            response.setPkValue(caHumanFactorCategory.getCaHumanFactorCategoryPk());
            response.setDateRevised(caHumanFactorCategory.getDateRevised());
            response.setRevisedBy(caHumanFactorCategory.getRevisedBy());
        }       
        return response;
    }

    public RiskAssessmentLevelListResponseDTO getRiskAssessmentLevels(RiskAssessmentLevelListRequestDTO request) {
        RiskAssessmentLevelListResponseDTO response = new RiskAssessmentLevelListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GRiskAssessmentLevel> riskAssessmentLevelList = gRiskAssessmentLevelDAO.getRiskAssessmentLevelsByQuery(request, businessUnitList);
        response.setRiskAssessmentLevelList(riskAssessmentLevelList);
        return response;
    }

    public RiskAssessmentLevelSaveUpdateRequestDTO saveUpdateRiskAssessmentLevelData(RiskAssessmentLevelSaveUpdateRequestDTO request) throws Exception {
        RiskAssessmentLevelSaveUpdateRequestDTO response = new RiskAssessmentLevelSaveUpdateRequestDTO();
        
        if (request.getGRiskAssessmentLevelPk() == 0 || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GRiskAssessmentLevel.class,
                    "riskAssessmentLevel",
                    request.getRiskAssessmentLevel(),
                    request.getBusinessUnit(),
                    request.getGRiskAssessmentLevelPk() == 0 ? true : false,
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        
        GRiskAssessmentLevel riskAssessmentLevel = new GRiskAssessmentLevel();
        String[] excluded = { "reactivating" };
        copyProperties(request, riskAssessmentLevel, excluded);
        riskAssessmentLevel.setDateRevised(dateUtils.getCurrentUTCDate());
        riskAssessmentLevel.setRevisedBy(userInfo.getLoginId());
        boolean isSuccess = gRiskAssessmentLevelDAO.updateRiskAssessmentLevelRecord(riskAssessmentLevel);
        if(!isSuccess) {
            response.setMessage("SAVING_UPDATING_RISK_ASSESSMENT_LEVEL_FAILED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        riskAssessmentLevel = gRiskAssessmentLevelDAO.getRiskAssessmentLevel(request.getRiskAssessmentLevel(), request.getBusinessUnit());
        if(riskAssessmentLevel == null) {
            response.setMessage("SAVING_UPDATING_RISK_ASSESSMENT_LEVEL_FAILED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        copyProperties(riskAssessmentLevel, response);
        return response;
    }

    public CaTemplateNameListResponseDTO getTemplateNameList(CaTemplateNameListRequestDTO request) {
        CaTemplateNameListResponseDTO response = new CaTemplateNameListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<CaTaskPlanTemplateUpper> templateNameList = correctiveActionDAO.getTemplateNameList(request.getTemplateName(), request.getTemplateDesc(), businessUnits);
        response.setTemplateNameList(templateNameList);

        return response;
    }

    public CaTaskPlanTemplateNameResponseDTO getCaTaskPlanTemplateNameData(CaTaskPlanTemplateNameRequestDTO request) {
        CaTaskPlanTemplateNameResponseDTO response = new CaTaskPlanTemplateNameResponseDTO();
        List<CaTaskPlanTemplateLowerDTO> res = new ArrayList<>();

        String businessUnit = isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit();
        List<CaTaskPlanTemplateLower> caTaskPlanTemplateLowerData = correctiveActionDAO.getCaTaskPlanTemplateLowerData(request.getTemplateUlsn(), List.of(businessUnit));

        for (CaTaskPlanTemplateLower caTaskPlanTemplateLower : caTaskPlanTemplateLowerData) {
            CaTaskPlanTemplateLowerDTO obj = new CaTaskPlanTemplateLowerDTO();
            copyProperties(caTaskPlanTemplateLower, obj);

            if ((caTaskPlanTemplateLower.getTaskPlanMtsn()) != 0) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("CA");
                memoReq.setMtsn(caTaskPlanTemplateLower.getTaskPlanMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                MemoResponseDTO memoText = memoService.getMemoText(memoReq, caTaskPlanTemplateLower.getBusinessUnit());
                obj.setMemoText(memoText.getText());
            }
            obj.setTextEdited(Boolean.FALSE);
            res.add(obj);
        }
        response.setTaskPlanTemplateNameData(res);

        return response;
    }

    public CaTaskPlanTemplateNameResponseDTO saveCaTaskPlanCaCodeTemplate(CaTaskPlanCaCodeTemplateSaveRequestDTO request) throws Exception {
        CaTaskPlanTemplateNameResponseDTO response = null;

        for (int i = 0; i < request.getTaskPlanTemplateLowerData().size() && isNull(response); i++) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getTaskPlanTemplateLowerData().get(i).getBusinessUnit());
            GCaCode caCodeData = correctiveActionDAO.getCaCodeData(request.getTaskPlanTemplateLowerData().get(i).getCorrectCode(), businessUnits);
            if (!isNull(caCodeData)) {
//                List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getTaskPlanTemplateLowerData().get(i).getBusinessUnit());
//                List<CaTaskPlanTemplateLower> existingRecs = correctiveActionDAO.getCaTaskPlanTemplateLowerData(request.getTaskPlanTemplateLowerData().get(i).getTemplateUlsn(), businessUnits, request.getTaskPlanTemplateLowerData().get(i).getCorrectCode());
//                if(existingRecs.size() > 0 && request.getTaskPlanTemplateLowerData().get(i).isCodeEdited()){
//                    response = new CaTaskPlanTemplateNameResponseDTO();
//                    response.setMessage("DUPLICATE_CORRECTIVE_ACTION_CODE_EXIST");
//                    return response;
//                }
                if(!isNullorEmpty(request.getTaskPlanTemplateLowerData().get(i).getAssignTo())){
                     validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(request.getTaskPlanTemplateLowerData().get(i).getAssignTo());
                     if(!isNullorEmpty(validationResp.getMessage())){
                         response = new CaTaskPlanTemplateNameResponseDTO();
                        response.setMessage(validationResp.getMessage());
                        return response;
                     }
                }
//                if (request.getOldRecordKey() != 0) {
//                    correctiveActionDAO.deleteCaCodeTemplateData(request.getOldRecordKey());
//                }
                request.getTaskPlanTemplateLowerData().get(i).setWhoModified(userInfo.getLoginId());
                request.getTaskPlanTemplateLowerData().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                CaTaskPlanTemplateLower caTaskPlanTemplateLower = new CaTaskPlanTemplateLower();
                copyProperties(request.getTaskPlanTemplateLowerData().get(i), caTaskPlanTemplateLower);
                caTaskPlanTemplateLower.setOrigBusinessUnit(caCodeData.getBusinessUnit());
//                if(memo Text updateRelation){
                caTaskPlanTemplateLower.setTaskPlanMtsn(memoService.saveMemo("CA", request.getTaskPlanTemplateLowerData().get(i).getBusinessUnit(), request.getTaskPlanTemplateLowerData().get(i).getMemoText(), 0L));
//                }

                correctiveActionDAO.saveUpdateCaTaskPlanCaCodeData(caTaskPlanTemplateLower);
            } else {
                response = new CaTaskPlanTemplateNameResponseDTO();
                response.setMessage("ENTER_VALID_CORRECTIVE_ACTION_CODE"); 
            }
        }
        if(isNull(response)){
            CaTaskPlanTemplateNameRequestDTO caTaskPlanTemplateNameRequestDTO = new CaTaskPlanTemplateNameRequestDTO();
            caTaskPlanTemplateNameRequestDTO.setTemplateUlsn(request.getTemplateUlsn());
            caTaskPlanTemplateNameRequestDTO.setBusinessUnit(request.getBusinessUnit());
            caTaskPlanTemplateNameRequestDTO.setQueryLbu(request.getQueryLbu());
            response = getCaTaskPlanTemplateNameData(caTaskPlanTemplateNameRequestDTO);
        }
        return response;
    }

    public CaTaskPlanTemplateNameResponseDTO deleteCaCodeTemplateData(CaTaskPlanCaCodeTemplateDeleteRequestDTO request) {
        CaTaskPlanTemplateNameResponseDTO response = new CaTaskPlanTemplateNameResponseDTO();

        correctiveActionDAO.deleteCaCodeTemplateData(request.getCaTaskPlanTemplateLowPk());
        CaTaskPlanTemplateNameRequestDTO caTaskPlanTemplateNameRequestDTO = new CaTaskPlanTemplateNameRequestDTO();
        caTaskPlanTemplateNameRequestDTO.setTemplateUlsn(request.getTemplateUlsn());
        caTaskPlanTemplateNameRequestDTO.setBusinessUnit(request.getBusinessUnit());
        caTaskPlanTemplateNameRequestDTO.setQueryLbu(request.getQueryLbu());
        response = getCaTaskPlanTemplateNameData(caTaskPlanTemplateNameRequestDTO);

        return response;
    }

    public CaTemplateNameListResponseDTO saveTaskPlanUpperData(SaveCaTaskPlanTemplateUpperDTO request) {
        CaTemplateNameListResponseDTO response = new CaTemplateNameListResponseDTO();
        ZNextId caTaskPlanTemplateUpperNext = null;
        CaTaskPlanTemplateUpper obj = new CaTaskPlanTemplateUpper();
        List<String> businessUnits = new ArrayList<>();
        businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        if (request.getTemplateUlsn() == 0) {
            //If new
            List<CaTaskPlanTemplateUpper> entries = correctiveActionDAO.getTemplateNameList(request.getTemplateName(), null, businessUnits);
            if (!entries.isEmpty()) {
                response.setMessage("DUPLICATE_RECORD");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.setDateModified(dateUtils.getCurrentUTCDate());
        request.setWhoModified(userInfo.getLoginId());
        copyProperties(request, obj);
        if (obj.getTemplateUlsn() == 0) {
            caTaskPlanTemplateUpperNext = getNext("CA_TASK_PLAN_TEMPLATE_UPPER", obj.getBusinessUnit(), "TEMPLATE_ULSN");
            obj.setTemplateUlsn(caTaskPlanTemplateUpperNext.getNextId());
        }

        correctiveActionDAO.saveTaskPlanUpperData(obj);
        CaTemplateNameListRequestDTO res = new CaTemplateNameListRequestDTO();
        res.setTemplateName(request.getLastQueriedTemplateName());
        res.setTemplateDesc(request.getLastQueriedTemplateDesc());
        res.setBusinessUnit(request.getBusinessUnit());
        res.setQueryLbu(request.getQueryLbu());
        response = getTemplateNameList(res);
        return response;
    }

    public void deleteTaskPlanUpperData(CaTaskPlanTemplateNameDeleteRequestDTO request) {
        CaTaskPlanTemplateUpper caTaskPlanTemplateUpper = utilDAO.getRecordByPk(request.getCaTaskPlanTemplateUppPk(), 
                "caTaskPlanTemplateUppPk", CaTaskPlanTemplateUpper.class);
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(caTaskPlanTemplateUpper.getBusinessUnit());
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caTaskPlanTemplateUpper.getTemplateName(), "templateName", CaTypeTaskPlanTemplate.class);
        correctiveActionDAO.deleteCaTaskPlanUpperData(request.getCaTaskPlanTemplateUppPk());
        correctiveActionDAO.deleteAllCaTaskUpperDataFromLower(request.getTemplateUlsn(), caTaskPlanTemplateUpper.getBusinessUnit());
    }

    private void buildQuery(CaVoidDataRequestDTO req, BetterQueryOptionsDTO qOptions) {
        Map<String, String> crit = qOptions.getCriteria();
        Map<String, List<String>> lists = qOptions.getLists();
        Map<String, Long> numberCrit = qOptions.getNumbers();
        String temp = req.getCanumber();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CANUMBER", temp);
        }
        temp = req.getCaPn();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_PN", temp);
        }
        temp = req.getCaCommodity();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_COMMODITY", temp);
        }
        temp = req.getCaWhoResp();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_WHO_RESP", temp);
        }
        temp = req.getCaPo();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_PO", temp);
        }
        temp = req.getCaLn();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_LN", temp);
        }
        temp = req.getCaSupplier();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_SUPPLIER", temp);
        }
        temp = req.getCaSupPn();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CA_SUP_PN", temp);
        }
        temp = req.getWorkOrder();
        if (org.apache.commons.lang3.StringUtils.isNotEmpty(temp)) {
            crit.put("CORRECT.WORK_ORDER", temp);
        }
        List<String> ncs = req.getCaStatus();
        if (ncs != null && !ncs.isEmpty()) {
            lists.put("CA_STATUS", ncs);
        }
        temp = req.getModLinkFrom();
        if (StringUtils.isNotEmpty(temp)) {
            crit.put("CORRECT.MOD_LINK_FROM", temp);
        }
        Long num = req.getModLinkSn();
        if (!isNull(num)) {
            numberCrit.put("CORRECT.MOD_LINK_SN", num);
        }
    }

    public CaVoidDataResponseDTO getCaVoidData(CaVoidDataRequestDTO req) {
        CaVoidDataResponseDTO response = new CaVoidDataResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        BetterQueryOptionsDTO qOptions = new BetterQueryOptionsDTO();
        buildQuery(req, qOptions);
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToView = allowDenyMap.get("CATypesView");
        List<CaVoidDTO> list = correctiveActionDAO.getCaVoidData(req.getSupplierSiteCodeMap(), businessUnitList, qOptions, caTypesToView, userInfo.isActivateSupplierBySiteCode());

        response.setList(list);

        return response;

    }

    public ResultDTO voidCorrectiveAction(CaVoidDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CaTypeHist caTypeDetail = caTypeDAO.getCaType(businessUnitList, req.getTypeRev(), req.getCaType());
        String caStatus = req.getCaStatus();
        boolean allowVoid = true;
        if("NEW".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromNew())) {
            allowVoid = false;
        }
        if("WCA".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromWca())) {
            allowVoid = false;
        }
        if("WA".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromWa())) {
            allowVoid = false;
        }
        if("WFL".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromWfl())) {
            allowVoid = false;
        }
        if("WCL".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromWcl())) {
            allowVoid = false;
        }
        if("CLS".equals(caStatus) && "F".equals(caTypeDetail.getAlwVdFromCls())) {
            allowVoid = false;
        }
        if(!allowVoid) {
            response.setSuccess(false);
            String msg1 = PropertyUtil.getString("CA_VOID_NOT_ALLOWED");
            msg1 = msg1.replace("%1%", caTypeDetail.getType());
            msg1 = msg1.replace("%2%", caTypeDetail.getTypeRev()+"");
            msg1 = msg1.replace("%3%", caStatus);
            response.setMessage(msg1);
            return response;
        }
        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getCasn(), "CA", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<CaAging> actionList = correctiveActionDAO.getCaActionHistoryList(req.getCasn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        CaAging last;
        long delay;
        if (actionList.isEmpty()) {
            Correct ca = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
            last = new CaAging();
            last.setCasn(ca.getCasn());
            last.setAfterStat(ca.getCaStatus());
            last.setAfterResp(ca.getCaWhoResp());
            last.setAfterDept(ca.getCaDeptResp());
            last.setRevision(String.valueOf(ca.getRevision()));
            last.setActionDate(ca.getProcessDateCls() != null ? ca.getProcessDateCls() : ca.getCaDateCreat());
            last.setBusinessUnit(ca.getBusinessUnit());
            delay = agingService.calcAgingDelay(last.getActionDate(), now, req.getBusinessUnit());
            logger.warn("This CA has no aging records. So, Using fallback data from CA record for void operation.", ca.getCasn());
        } else {
            last = actionList.get(0);
            delay = agingService.calcAgingDelay(last.getActionDate(), now, req.getBusinessUnit());
        }

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            //TODO Update nonconform
            Correct ca = correctiveActionDAO.getCaRecords(req.getBusinessUnit(), req.getCasn());
            ca.setCaStatus("VD");
            ca.setWhoModified(userInfo.getLoginId());
            ca.setDateModified(now);

            if("AM".equals(ca.getModLinkFrom())) {
                List<AmResult> results = auditDAO.getSavedCriteriaList(ca.getModLinkSn(), req.getBusinessUnit());
                for(AmResult result : results) {
                    result.setCaNumber(null);
                    result.setCaRequired("F");
                    auditDAO.updateAmResult(result, false);
                }
            } else if("CH".equals(ca.getModLinkFrom())) {
                List<ChProduct> results = complaintHandlingDAO.getChProducts(ca.getModLinkSn(), req.getBusinessUnit());
                for(ChProduct result : results) {
                    result.setCasn(null);
                    complaintHandlingDAO.updateChProduct(result);
                }
            } else if("NC".equals(ca.getModLinkFrom())) {
                List<Ncline> results = nonconformanceDAO.getNclines(ca.getModLinkSn(), req.getBusinessUnit());
                for(Ncline result : results) {
                    result.setCanumber(null);
                    nonconformanceDAO.updateNcLine(result);
                }
            } else if("CA".equals(ca.getModLinkFrom())) {
                List<CaLinkedDocuments> results = correctiveActionDAO.getCaLinkedDocumentList(ca.getModLinkSn(), null, null, businessUnitList);
                for(CaLinkedDocuments result : results) {
                    correctiveActionDAO.deleteCaLinkedDocument(result);
                }
            } else if("FME".equals(ca.getModLinkFrom())) {
                List<FmeTaskPlan> results = failureModeEffectsDAO.getFmeTaskPlansFromDb(req.getBusinessUnit(), ca.getModLinkSn());
                for(FmeTaskPlan result : results) {
                    if (!isNullorEmpty(result.getCanumber()) && result.getCanumber().equals(ca.getCanumber())) {
                        result.setCanumber(null);
                        failureModeEffectsDAO.updateOrSaveObject(result);
                    }
                }
            } else if("RSK".equals(ca.getModLinkFrom())) {
                List<RskTaskPlan> results = riskManagementDAO.getRskTaskPlansFromDb(req.getBusinessUnit(), ca.getModLinkSn());
                for(RskTaskPlan result : results) {
                    if (!isNullorEmpty(result.getCaNumber()) && result.getCaNumber().equals(ca.getCanumber())) {
                        result.setCaNumber(null);
                        riskManagementDAO.updateOrSaveObject(result);
                    }
                }

                deleteCaLinkedDocuments(ca, businessUnitList);
            } else if("CM".equals(ca.getModLinkFrom())) {
                CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(ca.getModLinkSn(), req.getBusinessUnit());
                if (!isNull(cmRecord) && !isNullorEmpty(cmRecord.getCaNum()) && cmRecord.getCaNum().equals(ca.getCanumber())) {
                    cmRecord.setCaNum(null);
                    changeManagementDAO.saveOrUpdateCmRecord(cmRecord);
                }

                deleteCaLinkedDocuments(ca, businessUnitList);
            }

            if (ca.getModLinkSn() != null) {
                ca.setModLinkSn(0L);
                ca.setModLinkFrom(null);
            }
            correctiveActionDAO.updateCaRecord(ca);

            // save memo text if present
            long mtsn = memosDAO.updateMemo("CA", req.getVoidComment(), req.getBusinessUnit(), 0L);

            // create new aging record.
            agingDAO.saveAgingInfo("CA", req.getCasn(), last.getAfterStat(), "VD", last.getAfterResp(),
                    last.getAfterDept(), last.getRevision(), userInfo.getLoginId(), req.getBusinessUnit(),
                    now, last.getActionDate(), mtsn, delay, req.getAttachmentGrp(), session);

            tx.commit();
            response.setSuccess(true);
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
            if (lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getCasn(), "CA", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    private void deleteCaLinkedDocuments(Correct ca, List<String> businessUnitList) {
        List<CaLinkedDocuments> results = correctiveActionDAO.getCaLinkedDocumentList(ca.getCasn(), ca.getModLinkFrom(), null, businessUnitList);
        for(CaLinkedDocuments result : results) {
            correctiveActionDAO.deleteCaLinkedDocument(result);
        }
    }

    public CaReverseResponseDTO reverseCa(CaReverseRequestDTO req) throws Exception {
        CaReverseResponseDTO response = new CaReverseResponseDTO();
        String newCaStatus = req.getNewCaStatus();
        String businessUnit = req.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        Correct fetched = correctiveActionDAO.getCaRecords(businessUnit, req.getCasn());
        if (fetched == null) {
            response.setMessage(PropertyUtil.getString("CORRECTIVE_ACTION_NOT_FOUND"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        CaTypeHistDTO caType = caTypeDAO.getCaTypeHistDTO(fetched.getCaType(), fetched.getTypeRev(), businessUnitList);
        String previousStatus = fetched.getCaStatus();
        String newCaRev = StringHelper.IncRevLetter(fetched.getCaRev());
//        fetched.setApprovalMtsn(null);
//        fetched.setAttachGrpAppr(0);
        fetched.setCaStatus(newCaStatus);
        fetched.setCaRev(newCaRev);
        String whoResp = null;

        if("WA".equals(req.getNewCaStatus())) {
            BaseDTO baseObj = new BaseDTO();
            baseObj = hasTaskPlans(fetched, caType);
            if(isNullorEmpty(baseObj.getMessage())) {
                CaProcessRequestDTO approvalReq = new CaProcessRequestDTO();
                approvalReq.setCasn(req.getCasn());
                approvalReq.setBusinessUnit(req.getBusinessUnit());
                approvalReq.setLoginId(req.getLoginId());
                approvalReq.setNextState(req.getNewCaStatus());
                approvalReq.setCaType(req.getCaType());
                approvalReq.setEnableApprovalByLocateCode(req.getEnableApprovalByLocateCode());
                approvalReq.setLocateCode(req.getLocateCode());
                approvalReq.setGroupId(req.getGroupId());
                approvalReq.setCaWhoResp(req.getCaWhoResp());
                approvalReq.setIsCreateApprovalGroup(req.getIsCreateApprovalGroup());
                approvalReq.setIsInternalUser(req.getIsInternalUser());
                approvalReq.setReassignTo(req.getCaWhoResp());
                CaBaseDTO apprResponse = new CaBaseDTO();
                addApprovalAftereProcessOrReversetoWA(fetched, caType, businessUnitList, approvalReq, apprResponse, false);
                if(apprResponse.getIsCreateApprovalGroup() != null && apprResponse.getIsCreateApprovalGroup()) {
                    response.setIsCreateApprovalGroup(apprResponse.getIsCreateApprovalGroup());
                    return response;
                }
                if(apprResponse.getLoginIdList() != null && apprResponse.getLoginIdList().size() > 0) {
                    response.setLoginIdList(apprResponse.getLoginIdList());
                }
                if(!isNullorEmpty(apprResponse.getMessage())) {
                    response.setMessage(apprResponse.getMessage());
                    return response;
                }
            }
        }
        if ("WCA".equals(req.getNewCaStatus()) && caType.getWcaAssignmnt() != null) {
            whoResp = caType.getWcaAssignmnt();
        } else if ("WFL".equals(req.getNewCaStatus()) && caType.getFlwAssignmnt() != null) {
            whoResp = caType.getFlwAssignmnt();
        } else if ("WCL".equals(req.getNewCaStatus()) && caType.getWaitClsAssignmnt() != null) {
            whoResp = caType.getWaitClsAssignmnt();
        } else if("WA".equals(req.getNewCaStatus()) &&  req.getCaWhoResp() != null) {
            whoResp = req.getCaWhoResp();
        }else {
            whoResp = userInfo.getLoginId();
        }
        if(!"WA".equals(req.getNewCaStatus()) ||  req.getCaWhoResp() != null) {
            fetched.setCaWhoResp(whoResp);
        }
        fetched.setCaDeptResp(userDAO.getDeptForUser(businessUnit, userInfo.getLoginId()));
        if ("WCL".equals(newCaStatus) || "WFL".equals(newCaStatus) || "WA".equals(newCaStatus) || "WCA".equals(newCaStatus) || "NEW".equals(newCaStatus)) {
            fetched.setProcessDateCls(null);
        }
        if ("WFL".equals(newCaStatus) || "WA".equals(newCaStatus) || "WCA".equals(newCaStatus) || "NEW".equals(newCaStatus)) {
            fetched.setProcessDateFlw(null);
        }
        if ("WA".equals(newCaStatus) || "WCA".equals(newCaStatus) || "NEW".equals(newCaStatus)) {
            fetched.setProcessDateAppr(null);
        }
        if ("WCA".equals(newCaStatus) || "NEW".equals(newCaStatus)) {
            fetched.setProcessDateDis(null);
            fetched.setProcessDateCca(null);
        }
        //mwi 6/6/2016 #31965 - updateRelation the NC Escalation data
        setCaEscalationInfo(caType, fetched);
        correctiveActionDAO.updateCaRecord(fetched);
        //mwi 6/6/2016 #31965 - write out the G_HOST_TRANS records
        //doMrbUploadHold(fetched);
        //mwi 6/6/2016 #31965 - updateRelation the NC Aging data
        agingService.saveAgingInfo("CA", fetched.getCasn(), previousStatus, fetched.getCaStatus(),
                fetched.getCaWhoResp(), fetched.getCaDeptResp(), fetched.getCaRev(),
                req.getComments(), userInfo.getLoginId(), fetched.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(caType.getBusinessUnit());
        if((caType.getUseEmailForCa() == null || caType.getUseEmailForCa().isEmpty()) && gBusinessUnit != null) {
            caType.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
        }
        //Update the subscriber of CAs
        if("T".equals(caType.getUseEmailForCa())) {
            notificationTemplateService.writeEmailRecordForCa(fetched, "", req.getComments(), false, "", "", false, "", true, false, false);
        }
        return response;
    }

    //jpc 6/6/2016 #31965 - new method
    public void setCaEscalationInfo(CaTypeHistDTO caType, Correct correct) throws SQLException {
        correct.setLastEscLoginid("");
        correct.setEscsn(null);

        Integer escDelay = null;

        CorrectiveActionStatus currStatus = CorrectiveActionStatus.valueOf(correct.getCaStatus().toUpperCase());

        Date escDate = dateUtils.getCurrentUTCDate();

        switch (currStatus) {
            case NEW:
                if (caType.getEscNotifyNew() != null && caType.getEscNotifyNew() > 0) {
                    escDelay = caType.getEscNotifyNew();
                }
                break;
            case WCA:
                if (caType.getEscNotifyWca() != null) {
                    escDate = null;
                    if (correct.getCaExtension() != null) {
                        escDate = correct.getCaExtension();
                    } else if (correct.getCaDateReq() != null) {
                        escDate = correct.getCaDateReq();
                    }
                    escDelay = caType.getEscNotifyWca();
                }
                break;
            case WA:
                if (caType.getEscNotifyWa() != null && caType.getEscNotifyWa() > 0) {
                    escDelay = caType.getEscNotifyWa();
                }
                break;
            case WFL:
                if (caType.getEscNotifyWfl() != null) {
                    escDate = ((correct.getCaFlwActionDue() == null) ? escDate : correct.getCaFlwActionDue());
                    escDelay = caType.getEscNotifyWfl();
                }
                break;
            case WCL:
                if (caType.getEscNotifyWcl() != null && caType.getEscNotifyWcl() > 0) {
                    escDelay = caType.getEscNotifyWcl();
                }
                break;
            default:
                escDelay = 0;
                break;
        }

        if (escDelay != null && escDate != null) {
            correct.setNextEscDate(nextDateInRange.calculateNextDate(escDate, escDelay, correct.getBusinessUnit()));
        } else {
            correct.setNextEscDate(null);
        }
    }
    
    public CaLinkedDocumentListResponseDTO getCaLinkedDocumentList(CaLinkedDocumentListRequestDTO request) {
        CaLinkedDocumentListResponseDTO response = new CaLinkedDocumentListResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<CaLinkedDocuments> linkedDocumentList = correctiveActionDAO.getCaLinkedDocumentList(request.getCasn(), request.getModLinkFrom(), request.getModLinkSn(), businessUnitList);
        response.setLinkedDocumentList(linkedDocumentList);
        return response;
    }

    public BaseDTO updateSaveCaLinkedDocument(CaLinkedDocumentUpdateRequestDTO request) throws Exception {
        BaseDTO response = this.validateCaLinkedDocument(request);
        
        if(isNullorEmpty(response.getMessage())) {
            CaLinkedDocuments linkedDocument = new CaLinkedDocuments();
            copyProperties(request.getLinkedDocument(), linkedDocument);
            correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
            updateAssociatedCaLinkedDocument(request.getLinkedDocument());
        }

        return response;
    }
    
    public BaseDTO validateCaLinkedDocument(CaLinkedDocumentUpdateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();

        if ("CA".equals(request.getLinkedDocument().getModLinkFrom())) {
            Correct caRecord = correctiveActionDAO.getCaRecords(request.getLinkedDocument().getBusinessUnit(), request.getLinkedDocument().getModLinkSn());
            if (isNull(caRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("CH".equals(request.getLinkedDocument().getModLinkFrom())) {
            ChIdentification chRecord = complaintHandlingDAO.getChRecord(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(chRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("NC".equals(request.getLinkedDocument().getModLinkFrom())) {
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(ncRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("AM".equals(request.getLinkedDocument().getModLinkFrom())) {
            AmRecord amRecord = auditDAO.getAmRecord(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(amRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("FME".equals(request.getLinkedDocument().getModLinkFrom())) {
            FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(fmeRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("RSK".equals(request.getLinkedDocument().getModLinkFrom())) {
            RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(rskRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else if ("CM".equals(request.getLinkedDocument().getModLinkFrom())) {
            CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(request.getLinkedDocument().getModLinkSn(), request.getLinkedDocument().getBusinessUnit());
            if (isNull(cmRecord)) {
                response.setMessage(PropertyUtil.getString("DOCUMENT_DOES_NOT_EXIST"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        } else {
            response.setMessage(PropertyUtil.getString("MODULE_NOT_SUPPORTED"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        //Save or Update
        if (request.getLinkedDocument().getCaLinkedDocumentsPk() == 0) {
            List<String> singletBusinessUnitList = new ArrayList<>();
            singletBusinessUnitList.add(request.getLinkedDocument().getBusinessUnit());
            List<CaLinkedDocuments> linkedDocuments = correctiveActionDAO.getCaLinkedDocumentList(request.getLinkedDocument().getCasn(), request.getLinkedDocument().getModLinkFrom(), request.getLinkedDocument().getModLinkSn(), singletBusinessUnitList);
            if (!isNull(linkedDocuments) && !linkedDocuments.isEmpty()) {
                response.setMessage(PropertyUtil.getString("DUPLICATE_LINKED_DOCUMENT_EXISTS"));
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        return response;
    }

    public void updateAssociatedCaLinkedDocument(CaLinkedDocumentsRequestDTO linkedDocument) throws Exception{
        Correct caRecord = correctiveActionDAO.getCaRecords(linkedDocument.getBusinessUnit(), linkedDocument.getCasn());
        if ("NC".equals(linkedDocument.getModLinkFrom())) {
            List<Ncline> nclineListFromDb = nonconformanceDAO.getNclines(linkedDocument.getModLinkSn(), linkedDocument.getBusinessUnit());
            for(Ncline ncline: nclineListFromDb) {
                boolean isLetterSelected = isNcLineSelected(ncline, linkedDocument);
                if (!isLetterSelected) {
                    continue;
                }
                ncline.setCanumber(caRecord.getCanumber());
                ncline.setRevision(ncline.getRevision() + 1);
                nonconformanceDAO.updateNcLine(ncline);
            }
        }

        return;
    }

    private boolean isNcLineSelected(Ncline ncline, CaLinkedDocumentsRequestDTO linkedDocument) {
        boolean isLetterSelected = false;
        for (String ncLetter : linkedDocument.getNcLetters()) {
            if (ncLetter.equals(ncline.getNcLetter())) {
                isLetterSelected = true;
                break;
            }
        }
        return isLetterSelected;
    }
    
    public BaseDTO deleteCaLinkedDocument(CaLinkedDocumentDeleteRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<CaLinkedDocuments> linkedDocuments = correctiveActionDAO.getCaLinkedDocumentList(request.getCasn(), request.getModLinkFrom(), request.getModLinkSn(), businessUnitList);
        if(!isNull(linkedDocuments) && !linkedDocuments.isEmpty()) {
            correctiveActionDAO.deleteCaLinkedDocument(linkedDocuments.get(0));
            deleteAssociatedCaLinkedDocument(linkedDocuments.get(0));
        }
        return response;
    }
    public void deleteAssociatedCaLinkedDocument(CaLinkedDocuments linkedDocument) throws Exception{
        Correct caRecord = correctiveActionDAO.getCaRecords(linkedDocument.getBusinessUnit(), linkedDocument.getCasn());
        if ("NC".equals(linkedDocument.getModLinkFrom())) {
            List<Ncline> nclines = nonconformanceDAO.getNclineForCa(caRecord.getCanumber(), linkedDocument.getModLinkSn(), linkedDocument.getBusinessUnit());
            for(Ncline ncline: nclines) {
                ncline.setCanumber("");
                ncline.setRevision(ncline.getRevision() + 1);
                nonconformanceDAO.updateNcLine(ncline);
            }
        }
        return;
    }
    
    public Correct getCaRecord(CorrectiveActionRequestDTO request) throws Exception {
        Correct caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), request.getCasn());
        return caRecord;
    }
    
    public CaClsLetterResponseDTO getCaClsLetter(CaClsLetterRequestDTO req) {
        CaClsLetterResponseDTO response = new CaClsLetterResponseDTO();
        CalineCls calineCls = correctiveActionDAO.getCalineClsByLetterA(req.getCasn(),req.getBusinessUnit(),req.getCaLetter());
        response.setCalineCls(calineCls);
        return response;
    }
    
    public Ca6MPopupDataDTO getCa6MPopupData(CaClsLetterRequestDTO req) throws Exception {
        Ca6MPopupDataDTO response = new Ca6MPopupDataDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        Ca6MPopup ca6MPopupData = correctiveActionDAO.getCa6MPopupData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
        long ca6MPopupPk = 0;
        if (ca6MPopupData != null) {
            ca6MPopupPk = ca6MPopupData.getCa6MPopupPk();            
        }
        List<Ca6MPopupDTO> ca6MPopupCodes = correctiveActionDAO.getCa6MPopupCodes(businessUnitList, ca6MPopupPk);
        
        response.setCa6MPopupData(ca6MPopupData);
        response.setCa6MPopupCodes(ca6MPopupCodes);
        return response;
    }
    
    public BaseDTO saveCa6MPopupData(Ca6MPopupDataDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        Ca6MPopup popupData = req.getCa6MPopupData();
        popupData.setDateModified(dateUtils.getCurrentUTCDate());
        correctiveActionDAO.saveCa6MPopupData(popupData);
        long tempCa6mPopupPk = 0;
        if (req.getCa6MPopupData().getCa6MPopupPk() == 0) {
            Ca6MPopup ca6MPopupData = correctiveActionDAO.getCa6MPopupData(req.getCa6MPopupData().getCasn(), req.getCa6MPopupData().getBusinessUnit(), req.getCa6MPopupData().getCaLetter()); 
            tempCa6mPopupPk = ca6MPopupData.getCa6MPopupPk();
        } else {
            tempCa6mPopupPk = req.getCa6MPopupData().getCa6MPopupPk();
        }
        final long ca6mPopupPk = tempCa6mPopupPk;
        List<Ca6MPopupDTO> ca6MPopupCodes = req.getCa6MPopupCodes();
        ca6MPopupCodes.forEach((popupCodeRecord) -> {
            Ca6MPopupCodesRel popupCodeRel = new Ca6MPopupCodesRel();
            popupCodeRel.setCa6MPopupPk(ca6mPopupPk);
            popupCodeRel.setgDllCodesPk(popupCodeRecord.getgDllCodesPk());
            if ("A".equals(popupCodeRecord.getUpdated())) {
                try {
                    correctiveActionDAO.saveCa6MPopupCodesRel(popupCodeRel);
                } catch (Exception ex) {
                    Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                }
            } else if ("D".equals(popupCodeRecord.getUpdated())) {
                try {
                    correctiveActionDAO.deleteCa6MPopupCodesRel(popupCodeRel);
                } catch (Exception ex) {
                    Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                }
            }
        });
        return response;
    }
    
    private boolean isPopup81Valid(String currentStatus, Correct caRecord, CaProcessResponseDTO response, CaTypeHistDTO caTypeRecord){
        boolean isValid = true;
        Ca6MPopup ca6MPopupData;
        if (("NEW".equals(currentStatus) && "T".equals(caTypeRecord.getFrcCmpltDisPop()) && caTypeRecord.getTypeDisPopup() == 81) ||
                ("WCA".equals(currentStatus) && "T".equals(caTypeRecord.getFrcCmpltCaPop()) && caTypeRecord.getTypeCaPopup() == 81)) {
            List<CalineD> calineDList = correctiveActionDAO.getCalineDList(caRecord.getCasn(), caRecord.getBusinessUnit());
            String currentLetter = "";
            for (CalineD calineD : calineDList) {
                if (!calineD.getCaLetter().equals(currentLetter)) {
                    currentLetter = calineD.getCaLetter();
                    ca6MPopupData = correctiveActionDAO.getCa6MPopupData(caRecord.getCasn(), caRecord.getBusinessUnit(), calineD.getCaLetter());
                    if (ca6MPopupData == null) { 
                        isValid = false;
                        response.setMessage("POPUP_MUST_BE_COMPLETED");
                    }
                }
                if (!isValid){
                    break;
                }
            }
        } else {
            if ("WFL".equals(currentStatus) && "T".equals(caTypeRecord.getFrcCmpltFlwPop()) && caTypeRecord.getTypeFlwPopup() == 81) {
                ca6MPopupData = correctiveActionDAO.getCa6MPopupData(caRecord.getCasn(), caRecord.getBusinessUnit(), " ");
                if (ca6MPopupData == null) {
                    isValid = false;
                    response.setMessage("POPUP_MUST_BE_COMPLETED");
                }
            }
        }
        return isValid;
    }
    
    private boolean isPopup78Valid(String currentStatus, Correct caRecord, CaProcessResponseDTO response, CaTypeHistDTO caTypeRecord){
        boolean isValid = true;
        CaSuprecPopHeader CaSuprecPopHeaderData;
        if (("NEW".equals(currentStatus) && "T".equals(caTypeRecord.getFrcCmpltDisPop()) && caTypeRecord.getTypeDisPopup() == 78) ||
                ("WCA".equals(currentStatus) && "T".equals(caTypeRecord.getFrcCmpltCaPop()) && caTypeRecord.getTypeCaPopup() == 78)) {
            List<CalineD> calineDList = correctiveActionDAO.getCalineDList(caRecord.getCasn(), caRecord.getBusinessUnit());
            String currentLetter = "";
            for (CalineD calineD : calineDList) {
                if (!calineD.getCaLetter().equals(currentLetter)) {
                    currentLetter = calineD.getCaLetter();
                    CaSuprecPopHeaderData = correctiveActionDAO.getCaSupplierRecoveryPopupHeaderData(caRecord.getCasn(), caRecord.getBusinessUnit(), calineD.getCaLetter());
                    if (CaSuprecPopHeaderData == null) {
                        isValid = false;
                        response.setMessage("POPUP_MUST_BE_COMPLETED");
                    }
                }
                if (!isValid){
                    break;
                }
            }
        } 
        return isValid;
    }
    
    public void performMassReassCommForCa(MassReassignCommNcCaRequestDTO request, MassReassCommNcCaReesponseDTO response) throws SQLException, Exception{
        boolean isSuccessFull = false;
        GBusinessUnit gBu = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<MassReassCommNcCaRequestObj> recsToBeUpdated = request.getRecordsToBeUpdated();
         for(MassReassCommNcCaRequestObj caRecInfo : recsToBeUpdated){
            Correct caRecord = correctiveActionDAO.getCaRecords(caRecInfo.getBusinessUnit(), caRecInfo.getCasn());
            if((!isNullorEmpty(caRecord.getCaWhoResp()) && !isNullorEmpty(caRecInfo.getCaWhoResp()) && !caRecord.getCaWhoResp().equals(caRecInfo.getCaWhoResp())) || (isNullorEmpty(caRecord.getCaWhoResp()) && !isNullorEmpty(caRecInfo.getCaWhoResp()))){
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(caRecInfo.getBusinessUnit());
                CaTypeHistDTO caTypeObj = caTypeDAO.getCaTypeHistDTO(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
                reassignCa(caRecord, caRecord.getBusinessUnit(), caTypeObj, caRecInfo.getCaWhoResp(), false, "", true);
                updateCa(caRecord, request.getActionHistText());
            }
            else{
                if(!isNullorEmpty(request.getActionHistText())){
                    agingService.saveAgingInfo("CA", caRecord.getCasn(), caRecord.getCaStatus(), caRecord.getCaStatus(),
                    caRecord.getCaWhoResp(), caRecord.getCaDeptResp(), caRecord.getCaRev(),
                    request.getActionHistText(), userInfo.getLoginId(), caRecord.getBusinessUnit());
                }
            }
            if(!isNullorEmpty(request.getModuleDescText())){
                List<CalineD> calines = correctiveActionDAO.getCalineDList(caRecord.getCasn(), caRecord.getBusinessUnit());
                if(!isNull(calines) && !calines.isEmpty()){
                    CalineD calineD = calines.get(0);
                    String newText = request.getModuleDescText();
                    String tagStart = "";
                    String tagEnd = "";
                    if("I".equals(request.getTagType())){
                        if(!isNullorEmpty(gBu.getInsertTagStart())){
                            tagStart = gBu.getInsertTagStart();
                        }
                        if(!isNullorEmpty(gBu.getInsertTagEnd())){
                            tagEnd = gBu.getInsertTagEnd();
                        }
                    }
                    else if("U".equals(request.getTagType())){
                        if(!isNullorEmpty(gBu.getUpdateTagStart())){
                            tagStart = gBu.getUpdateTagStart();
                        }
                        if(!isNullorEmpty(gBu.getUpdateTagEnd())){
                            tagEnd = gBu.getUpdateTagEnd();
                        }
                    }
                    newText = tagStart.concat(newText).concat(tagEnd);
                    String existingMemoText = "";
                    if(!isNull(calineD.getDiscrepMtsn()) && calineD.getDiscrepMtsn() > 0){
                        MemoRequestDTO memoReq = new MemoRequestDTO();
                        memoReq.setBusinessUnit(calineD.getBusinessUnit());
                        memoReq.setModuleType("CA");
                        memoReq.setMtsn(calineD.getDiscrepMtsn());
                        memoReq.setrStatus("A");
                        MemoResponseDTO memoRes = memoService.getMemoText(memoReq, calineD.getBusinessUnit());
                        existingMemoText = !isNull(memoRes) ?  memoRes.getText() : "";
                        existingMemoText = existingMemoText.concat("\n \n");
                    }
                    existingMemoText = existingMemoText.concat(newText);
                    calineD.setDiscrepMtsn(memoService.saveMemo("CA", calineD.getBusinessUnit(), existingMemoText, 0L));
                    correctiveActionDAO.updateCalineD(calineD);
                }
            }
            recordLockingService.unLockRecord(caRecord.getCasn(), "CA", userInfo.getLoginId(), caRecord.getBusinessUnit());
        }
        isSuccessFull = true;
        response.setIsSuccessful(isSuccessFull);
    }
    
    public CaSupplierRecoveryDataDTO getCaSupplierRecoveryDocumentTypes(CaClsLetterRequestDTO req) throws Exception {
        CaSupplierRecoveryDataDTO response = new CaSupplierRecoveryDataDTO();
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        
        List<SupplierRecoveryDocTypeResponseDTO> documentTypeList = gDllCodesDao.getGDllCodeListWithDesc( businessUnitList, 57 );
        
        response.setDocumentTypeList(documentTypeList);
        
        return response;        
    }
    
    public CaSupplierRecoveryDataDTO getCaSupplierRecoveryPopupData(CaClsLetterRequestDTO req) throws Exception {
        CaSupplierRecoveryDataDTO response = new CaSupplierRecoveryDataDTO();
        
        CaSuprecPopHeader CaSuprecPopHeaderData = correctiveActionDAO.getCaSupplierRecoveryPopupHeaderData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
        List<CaSuprecPopHeaderAudit> CaSuprecPopHeaderAuditData = correctiveActionDAO.getCaSupplierRecoveryPopupHeaderAuditData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
        List<CaSuprecPopDetailDTO> CaSuprecPopDetailData = correctiveActionDAO.getCaSupplierRecoveryPopupDetailData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
        List<CaSuprecPopDetailAudit> CaSuprecPopDetailAuditData = correctiveActionDAO.getCaSupplierRecoveryPopupDetailAuditData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
                
        response.setCaSupplierRecoveryPopupHeaderData(CaSuprecPopHeaderData);
        response.setCaSupplierRecoveryPopupHeaderAuditData(CaSuprecPopHeaderAuditData);
        response.setCaSupplierRecoveryPopupDetailData(CaSuprecPopDetailData);
        response.setCaSupplierRecoveryPopupDetailAuditData(CaSuprecPopDetailAuditData);
        
        return response;
    }
    
    public CaSupplierRecoveryDataDTO saveCaSupplierRecoveryPopupData(caSupplierRecoverySaveRequestDTO req) throws Exception {
        CaSupplierRecoveryDataDTO response = new CaSupplierRecoveryDataDTO();
        final RoundingMode roundingMode = RoundingMode.HALF_UP;
        final int roundingScale = 2;
        
        CaSuprecPopDetailDTO caSupplierRecoveryDetailRecord = req.getSupplierRecoveryDetailRecord();
        if (caSupplierRecoveryDetailRecord != null) {
            CaSuprecPopDetail caSupplierRecoveryDetailData = new CaSuprecPopDetail();
            CaSuprecPopDetailAudit caSupplierRecoveryDetailAuditData = new CaSuprecPopDetailAudit();
            
            BigDecimal laborCost = new BigDecimal(0L);
            if (caSupplierRecoveryDetailRecord.getLaborHours() != null && caSupplierRecoveryDetailRecord.getLaborHours().compareTo(new BigDecimal(0L)) > 0) {
                laborCost = caSupplierRecoveryDetailRecord.getLaborHours().multiply(caSupplierRecoveryDetailRecord.getLaborRate());
                laborCost = laborCost.setScale(roundingScale, roundingMode);
            }
            
            BigDecimal totalCost = new BigDecimal(0L);
            if (caSupplierRecoveryDetailRecord.getMaterialCost() != null) {
                totalCost = totalCost.add(caSupplierRecoveryDetailRecord.getMaterialCost());
            }
            if (caSupplierRecoveryDetailRecord.getOtherCost() != null) {
                totalCost = totalCost.add(caSupplierRecoveryDetailRecord.getOtherCost());
            }
            totalCost = totalCost.add(laborCost);
            totalCost = totalCost.setScale(roundingScale, roundingMode);
            if (caSupplierRecoveryDetailRecord.getRecoveredAmount() != null && caSupplierRecoveryDetailRecord.getRecoveredAmount().compareTo(totalCost) > 0) {
                response.setMessage("RECOVERED_AMT_MORE_THAN_TOTAL");
                return response;
            }
            
            caSupplierRecoveryDetailRecord.setLaborCost(laborCost);
            caSupplierRecoveryDetailRecord.setTotalCost(totalCost);
            
            if (req.isIsItemRemarksModified()) {
                caSupplierRecoveryDetailRecord.setItemMtsn(memoService.saveMemo("CA", req.getBusinessUnit(), req.getItemSpecificRemarks(), 0L));
            }
            
            caSupplierRecoveryDetailRecord.setRevision(caSupplierRecoveryDetailRecord.getRevision() + 1L);
            caSupplierRecoveryDetailRecord.setDateModified(dateUtils.getCurrentUTCDate());
            
            BeanUtils.copyProperties(caSupplierRecoveryDetailRecord, caSupplierRecoveryDetailData);
            BeanUtils.copyProperties(caSupplierRecoveryDetailRecord, caSupplierRecoveryDetailAuditData);
            
            if (req.isIsDeleting()) {
                correctiveActionDAO.deleteCaSupplierRecoveryPopupDetailData(caSupplierRecoveryDetailData);
            } else {                
                correctiveActionDAO.saveCaSupplierRecoveryPopupDetailData(caSupplierRecoveryDetailData, caSupplierRecoveryDetailAuditData);
            }
            
            CaSuprecPopHeader caSuprecPopHeaderData = correctiveActionDAO.getCaSupplierRecoveryPopupHeaderData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
            Boolean isNewRecord = false;
            if (caSuprecPopHeaderData == null) {
                isNewRecord = true;
                CaSuprecPopHeader newCaSuprecPopHeaderRecord = new CaSuprecPopHeader();
                newCaSuprecPopHeaderRecord.setCasn(req.getCasn());
                newCaSuprecPopHeaderRecord.setCaLetter(req.getCaLetter());
                newCaSuprecPopHeaderRecord.setBusinessUnit(req.getBusinessUnit());
                newCaSuprecPopHeaderRecord.setRevision(1L);
                newCaSuprecPopHeaderRecord.setCanumber(caSupplierRecoveryDetailRecord.getCanumber());
                newCaSuprecPopHeaderRecord.setSupplier(caSupplierRecoveryDetailRecord.getSupplier());
                newCaSuprecPopHeaderRecord.setSiteCode(caSupplierRecoveryDetailRecord.getSiteCode());
                
                CaSuprecPopHeaderAudit newPopupHeaderAuditData = new CaSuprecPopHeaderAudit();
                BeanUtils.copyProperties(newCaSuprecPopHeaderRecord, newPopupHeaderAuditData);
                correctiveActionDAO.saveCaSupplierRecoveryPopupHeaderData(newCaSuprecPopHeaderRecord, newPopupHeaderAuditData);
            }
            if (isNewRecord) {
                caSuprecPopHeaderData = correctiveActionDAO.getCaSupplierRecoveryPopupHeaderData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
            } else {
                caSuprecPopHeaderData.setRevision(caSuprecPopHeaderData.getRevision() + 1L);
            }
            
            List<CaSuprecPopDetailDTO> CaSuprecPopDetailData = correctiveActionDAO.getCaSupplierRecoveryPopupDetailData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
            
            BigDecimal totalCostIncurred = new BigDecimal(0L);
            BigDecimal totalRecoveredAmt = new BigDecimal(0L);
            BigDecimal totalLaborCost = new BigDecimal(0L);
            BigDecimal totalMaterialCost = new BigDecimal(0L);
            BigDecimal totalLaborHours = new BigDecimal(0L);
            BigDecimal totalOtherCost = new BigDecimal(0L);
            
            for (CaSuprecPopDetailDTO caSuprecPopDetailRecord : CaSuprecPopDetailData) {
                if (caSuprecPopDetailRecord.getTotalCost() != null) {
                    totalCostIncurred = totalCostIncurred.add(caSuprecPopDetailRecord.getTotalCost());
                }
                if (caSuprecPopDetailRecord.getRecoveredAmount() != null) {
                    totalRecoveredAmt = totalRecoveredAmt.add(caSuprecPopDetailRecord.getRecoveredAmount());
                }
                if (caSuprecPopDetailRecord.getLaborCost() != null) {
                    totalLaborCost = totalLaborCost.add(caSuprecPopDetailRecord.getLaborCost());
                }
                if (caSuprecPopDetailRecord.getMaterialCost() != null) {
                    totalMaterialCost = totalMaterialCost.add(caSuprecPopDetailRecord.getMaterialCost());
                }
                if (caSuprecPopDetailRecord.getLaborHours() != null) {
                    totalLaborHours = totalLaborHours.add(caSuprecPopDetailRecord.getLaborHours());
                }
                if (caSuprecPopDetailRecord.getOtherCost() != null) {
                    totalOtherCost = totalOtherCost.add(caSuprecPopDetailRecord.getOtherCost());  
                }
            }
            
            if (totalRecoveredAmt.compareTo(new BigDecimal(0L)) > 0 && totalCost.compareTo(new BigDecimal(0L)) > 0) {
                BigDecimal recoveryPercentage = totalRecoveredAmt.divide(totalCost, roundingScale, roundingMode).multiply(new BigDecimal(100L));
                recoveryPercentage = recoveryPercentage.setScale(roundingScale, roundingMode);
                caSuprecPopHeaderData.setRecoveryPct(recoveryPercentage);
            }
            
            caSuprecPopHeaderData.setTotalCostIncurred(totalCostIncurred.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setTotalCostRecovered(totalRecoveredAmt.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setTotalLaborCost(totalLaborCost.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setTotalMaterial(totalMaterialCost.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setTotalLabor(totalLaborHours.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setTotalOther(totalOtherCost.setScale(roundingScale, roundingMode));
            caSuprecPopHeaderData.setWhoModified(caSupplierRecoveryDetailRecord.getWhoModified());
            caSuprecPopHeaderData.setDateModified(dateUtils.getCurrentUTCDate());
            
            CaSuprecPopHeaderAudit popupHeaderAuditRecord = 
                    correctiveActionDAO.getCaSupplierRecoveryPopupHeaderAuditRecord(req.getCasn(), req.getBusinessUnit(), req.getCaLetter(), caSuprecPopHeaderData.getRevision());
            
            if (popupHeaderAuditRecord == null) {
                popupHeaderAuditRecord = new CaSuprecPopHeaderAudit();                
            }
            
            BeanUtils.copyProperties(caSuprecPopHeaderData, popupHeaderAuditRecord);
            correctiveActionDAO.saveCaSupplierRecoveryPopupHeaderData(caSuprecPopHeaderData, popupHeaderAuditRecord);
            
        };
        
        CaSuprecPopHeader popupHeaderData = req.getCaSupplierRecoveryPopupData();
        if (popupHeaderData != null) {
            List<CaSuprecPopDetailDTO> validateCaSuprecPopDetailData = correctiveActionDAO.getCaSupplierRecoveryPopupDetailData(req.getCasn(), req.getBusinessUnit(), req.getCaLetter());
            for (CaSuprecPopDetailDTO validatecaSuprecPopDetailRecord : validateCaSuprecPopDetailData) {
                if ("I".equals(validatecaSuprecPopDetailRecord.getRecoveryStatus()) && popupHeaderData.getDateCompleted() != null) {
                    response.setMessage("CANT_COMPLETE_WHEN_IN_PROCESS");
                    return response;
                }                
            }
            popupHeaderData.setDateModified(dateUtils.getCurrentUTCDate());
            if (popupHeaderData.getRevision() < 1) {
                popupHeaderData.setRevision(1L);
            } else {
                popupHeaderData.setRevision(popupHeaderData.getRevision() + 1L);
            }
            
            if (req.isIsSummaryRemarksModified()) {
                popupHeaderData.setSummaryMtsn(memoService.saveMemo("CA", req.getBusinessUnit(), req.getSummaryRemarks(), popupHeaderData.getSummaryMtsn()));
            }
            
            CaSuprecPopHeaderAudit popupHeaderAuditData = new CaSuprecPopHeaderAudit();
            BeanUtils.copyProperties(popupHeaderData, popupHeaderAuditData);
            
            correctiveActionDAO.saveCaSupplierRecoveryPopupHeaderData(popupHeaderData, popupHeaderAuditData);
        }
        
        CaClsLetterRequestDTO caSupplierRecoveryDataRequest = new CaClsLetterRequestDTO();
        caSupplierRecoveryDataRequest.setCasn(req.getCasn());
        caSupplierRecoveryDataRequest.setCaLetter(req.getCaLetter());
        caSupplierRecoveryDataRequest.setBusinessUnit(req.getBusinessUnit());
        
        response = getCaSupplierRecoveryPopupData(caSupplierRecoveryDataRequest);
        return response;
    }

    public CaAssociatedPartsListResponseDTO getCaAssociatedPartNumbersList(CaAssociatedPartsListRequestDTO request) {
        CaAssociatedPartsListResponseDTO response = new CaAssociatedPartsListResponseDTO();
        List<CaAssociatedParts> caAssociatedPartsList = correctiveActionDAO.getCaAssociatedPartNumbersList(request.getCasn(), request.getBusinessUnit());
        List<CaAssociatedPartsDTO> caAssociatedPartsDTOList = new ArrayList();

        List<String> partNumberList = caAssociatedPartsList.stream()
                .map(x -> {
                    return x.getPartNumber();
                }).collect(Collectors.toList());

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GItemMaster> gItemMasterList = new ArrayList<>();
        if (partNumberList.size() > 0) {
            gItemMasterList = itemDAO.getItemMasterList(partNumberList, businessUnitList);
        }

        for (CaAssociatedParts item : caAssociatedPartsList) {
            GItemMaster gItemMaster = gItemMasterList.stream()
                    .filter(x -> x.getPartNumber().equals(item.getPartNumber()))
                    .findFirst().orElse(null);

            CaAssociatedPartsDTO caAssociatedPartsDTO = new CaAssociatedPartsDTO();
            if (gItemMaster != null) {
                caAssociatedPartsDTO.setPartDescription(gItemMaster.getPartDesc());
                caAssociatedPartsDTO.setPartRevision(gItemMaster.getPartRevision());
            }
            caAssociatedPartsDTO.setCaAssociatedParts(item);
            caAssociatedPartsDTOList.add(caAssociatedPartsDTO);
        }

        response.setCaAssociatedPartsList(caAssociatedPartsDTOList);
        return response;
    }

    public CaAssociatedPartsResponseDTO saveCaAssociatedPartNumber(CaAssociatedPartsRequestDTO request) {
        CaAssociatedPartsResponseDTO response = new CaAssociatedPartsResponseDTO();
        CaAssociatedParts caAssociatedParts = request.getCaAssociatedPartsDTO().getCaAssociatedParts();
        correctiveActionDAO.saveOrUpdate(caAssociatedParts);
        caAssociatedParts = correctiveActionDAO.getCaAssociatedParts(caAssociatedParts.getCasn(), caAssociatedParts.getPartNumber(), caAssociatedParts.getBusinessUnit());
        CaAssociatedPartsDTO caAssociatedPartsDTO = request.getCaAssociatedPartsDTO();
        caAssociatedPartsDTO.setCaAssociatedParts(caAssociatedParts);
        response.setCaAssociatedPartsDTO(caAssociatedPartsDTO);
        return response;
    }

    public BaseDTO deleteCaAssociatedPartNumber(CaAssociatedPartsRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CaAssociatedParts caAssociatedParts = request.getCaAssociatedPartsDTO().getCaAssociatedParts();
        if (!isNull(caAssociatedParts)) {
            correctiveActionDAO.deleteObject(caAssociatedParts);
        }
        return response;
    }

    private String validateCaDiscrepancyData(CalineDDTO calineD, CaType caType) throws Exception {
        ValidationType validation;
        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(calineD.getBusinessUnit());

        validation = ValidationType.fromString(caType.getCategoryValidate());
        resultPair = validationService.validateCategoryCodeForCA(calineD.getCaCategory(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, false)) {
            fails.put("caCategory", validation.getText());
        }

        validation = ValidationType.fromString(caType.getProcessValidate());
        resultPair = validationService.validateProcessCode(calineD.getProcessCode(), businessUnitList, validation, EnumTypes.MODULE_NAME.CA, false);
        if (addThisFailure(resultPair, validation, false)) {
            fails.put("processCode", validation.getText());
        }

        validation = ValidationType.fromString(caType.getDefLocValidate());
        resultPair = validationService.validateGDefectLocation(calineD.getDefectLocation(), businessUnitList, EnumTypes.MODULE_NAME.CA, validation);
        if (addThisFailure(resultPair, validation, false)) {
            fails.put("defectLocation", validation.getText());
        }

        String warningMessages = "";
        if (fails.size() > 0) {
            warningMessages = new ObjectMapper().writeValueAsString(fails);
        }

        return warningMessages;
    }

    private CaLinkedDocuments prepareAndSaveCaLinkedDocuments(Correct caRecord, String modLinkFrom, long modLinkSn, String modLinkNum) {
        CaLinkedDocuments linkedDocument = caLinkedDocumentsDAO.getCaLinkedDocument(
                caRecord.getCasn(),
                modLinkFrom,
                modLinkSn,
                caRecord.getBusinessUnit()
        );
        if (isNull(linkedDocument)) {
            linkedDocument = new CaLinkedDocuments();
            linkedDocument.setBusinessUnit(caRecord.getBusinessUnit());
            linkedDocument.setModLinkSn(modLinkSn);
            linkedDocument.setModLinkFrom(modLinkFrom);
            linkedDocument.setModLinkNum(modLinkNum);
            linkedDocument.setCasn(caRecord.getCasn());
            linkedDocument.setIsmaster("T");
            correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
            return linkedDocument;
        } else {
            return linkedDocument;
        }
    }

    public CaActionHistoryListResponseDTO updateActionHistory(CaActionHistoryRequestDTO request) {
        CaActionHistoryListResponseDTO response = new CaActionHistoryListResponseDTO();
        CaAging caAging = request.getCaAging();
        caAging.setAgingMtsn(memosDAO.updateMemo(
                "CA",
                request.getActionHistoryComments(),
                request.getBusinessUnit(),
                caAging.getAgingMtsn()));

        correctiveActionDAO.saveOrUpdate(caAging);
        response.setCaAging(caAging);
        return response;
    }
    public String getSpcialHandlingTableAndColumn(String specialFieldName) {
        String tableAndColumn="";
        switch (specialFieldName) {
            case "SHAND_REVISED_BY":
                tableAndColumn="CORRECT.WHO_MODIFIED";
                break;
            case "SHAND_DATE_REVISED":
                tableAndColumn="CORRECT.DATE_MODIFIED";
                break;
            default:
                break;
        }
        return tableAndColumn;
    }

    public Map<String,String> specialHandlingTabColNames(String module) {
        List<String> allSpecialFields = queryDAO.getSpecialFieldsByModule(module);
        Map<String,String> tabColNameMap = new HashMap<>();
        for (String fieldName : allSpecialFields) {
            String tableAndColumn=getSpcialHandlingTableAndColumn(fieldName);
            if (!isNullorEmpty(tableAndColumn)) {
                tabColNameMap.put(fieldName,tableAndColumn);
            }
        }
        return tabColNameMap;
    }

    public boolean checkPopupDataNeeded(CaTypeHistDTO caTypeObj, String originalStatus, long moduleSn, String businessUnit,
                                        int caLetterCnt) {
        boolean popUpDataNeededToCheck = false;
        long popupId = 0L;
        switch (originalStatus) {
            case "NEW":
                popUpDataNeededToCheck = "T".equals(caTypeObj.getFrcCmpltDisPop()) ? true : false;
                popupId = caTypeObj.getTypeDisPopup();
                break;
            case "WCA":
                popUpDataNeededToCheck = "T".equals(caTypeObj.getFrcCmpltCaPop()) ? true : false;
                popupId = caTypeObj.getTypeCaPopup();
                break;
            case "WFL":
                popUpDataNeededToCheck = "T".equals(caTypeObj.getFrcCmpltCaPop()) ? true : false;
                popupId = caTypeObj.getTypeFlwPopup();
                break;
        }
        if (popUpDataNeededToCheck) {
            return shouldCheckForPopupData(moduleSn, businessUnit, caLetterCnt, popupId);
        } else {
            return false;
        }
    }

    public boolean shouldCheckForPopupData(long moduleSn, String businessUnit, int caLetterCnt, long popupId) {
        if(popupId == EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue()) {
            return !checkAllDataPopulatedForPopup(moduleSn, businessUnit, caLetterCnt);
        } else {
            return false;
        }
    }

    public boolean checkAllDataPopulatedForPopup(long moduleSn, String businessUnit, int caLetterCnt) {
        List<CA5WhyPopup> popUpData = codeMaintenanceUtilDAO.get5WhyPopupData(moduleSn, CA5WhyPopup.class, businessUnit, "casn");
        List<Long> allMtsns = popUpData.
                stream().map(rec -> rec.getWhy1Mtsn()).collect(Collectors.toList());
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy2Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy3Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy4Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy5Mtsn()).collect(Collectors.toList()));
        if (allMtsns.size() < caLetterCnt * 5) {
            return false;
        }
        return !codeMaintenanceUtilService.checkAnyMemoNullOrEmpty(allMtsns, businessUnit, "CA");
    }

    public TipPopupRequestResponseDTO getCaConclusionPopupData(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();

        if(!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
            List<CaConclusionPopupHist> caConclusionPopupHistList = codeMaintenanceUtilDAO.getTipPopupData(
                    CaConclusionPopupHist.class,
                    Map.of("businessUnit", request.getBusinessUnit()),
                    "casn",
                    request.getModuleSn(),
                    Map.of("revision", BaseDAO.OrderType.ORDER_BY_ASC)
            );
            if(!ListUtils.isListNullOrEmpty(caConclusionPopupHistList)){
                List<CaConclusionPopup> caConclusionPopupList = new ArrayList<>();
                for(CaConclusionPopupHist caConclusionPopupHist: caConclusionPopupHistList){
                    CaConclusionPopup caConclusionPopup = new CaConclusionPopup();
                    copyProperties(caConclusionPopupHist, caConclusionPopup);
                    caConclusionPopupList.add(caConclusionPopup);
                }
                response.setCaConclusionPopupList(caConclusionPopupList);
            }
        } else {
            List<CaConclusionPopup> caConclusionPopupList = codeMaintenanceUtilDAO.getTipPopupData(
                    CaConclusionPopup.class,
                    Map.of("businessUnit", request.getBusinessUnit()),
                    "casn",
                    request.getModuleSn()
            );
            boolean isDefaultSet = false;
            if(ListUtils.isListNullOrEmpty(caConclusionPopupList)){
                if(request.isFromReport()) {
                    return response;
                }
                CaConclusionPopup caConclusionPopup = new CaConclusionPopup();
                caConclusionPopup.setCasn(request.getModuleSn());
                caConclusionPopup.setBusinessUnit(request.getBusinessUnit());
                isDefaultSet = this.populateDefaultCodesForCaConclusionPopup(caConclusionPopup);
                caConclusionPopup.setAttachmentGrp(0); // we are not using this property, but it is required in DB
                caConclusionPopupList = List.of(caConclusionPopup);
            }
            response.setCaConclusionPopupList(caConclusionPopupList);
            response.setContainsDefault(isDefaultSet);
        }

        return response;
    }

    private boolean populateDefaultCodesForCaConclusionPopup(CaConclusionPopup caConclusionPopup) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_VALIDATION_REQUIRED.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_VERIFIED.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE.getValue()
        );
        List<GDllCodes> gDllCodesForCaConclusion = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());
        if(ListUtils.isListNullOrEmpty(gDllCodesForCaConclusion)) {
            return false;
        }

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodesForCaConclusion.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_VALIDATION_REQUIRED.getValue())) {
                    caConclusionPopup.setValidationRequired(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_VERIFIED.getValue())) {
                    caConclusionPopup.setVerified(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED.getValue())) {
                    caConclusionPopup.setCaEffectivityRequired(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE.getValue())) {
                    caConclusionPopup.setAdverseEffectOnDevice(dllCode);
                }
            }
        }
        return true;
    }

    public BaseDTO saveCaConclusionPopupData(TipPopupRequestResponseDTO request) {
        List<CaConclusionPopup> caConclusionPopupList = request.getCaConclusionPopupList();
        for(CaConclusionPopup caConclusionPopup: caConclusionPopupList) {
            CaConclusionPopupHist caConclusionPopupHist = new CaConclusionPopupHist();
            long currentRevision = isNull(caConclusionPopup.getRevision()) ? 0 : caConclusionPopup.getRevision();
            caConclusionPopup.setRevision(currentRevision+1);
            caConclusionPopup.setDateModified(dateUtils.getCurrentUTCDate());
            caConclusionPopup.setWhoModified(userInfo.getLoginId());
            if(!isNullorEmpty(caConclusionPopup.getIsCommentsRevised()) && caConclusionPopup.getIsCommentsRevised().equalsIgnoreCase("T")){
                caConclusionPopup.setCommentsMtsn(memoService.saveMemo(request.getModuleType(), caConclusionPopup.getBusinessUnit(), caConclusionPopup.getCommentsText(), 0L));
            }
            codeMaintenanceUtilDAO.saveOrUpdateWithHist(caConclusionPopup, caConclusionPopupHist);
        }
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getCaDiscrepancyPopup1Data(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        Map<String, Object> filterProperty = new HashMap<>();
        filterProperty.put("businessUnit", request.getBusinessUnit());
        if(!StringHelper.isNullorEmpty(request.getLetter())) {
            filterProperty.put("caLetter", request.getLetter());
        }
        List<CaGenericPop1> caDiscrepancyPopup1Data = codeMaintenanceUtilDAO.getTipPopupData(
                CaGenericPop1.class,
                filterProperty,
                "casn",
                request.getModuleSn(),
                Map.of("caLetter", BaseDAO.OrderType.ORDER_BY_ASC)
        );
        if(!ListUtils.isListNullOrEmpty(caDiscrepancyPopup1Data)) {
            response.setCaGenericPop1List(caDiscrepancyPopup1Data);
        } else if(!request.isFromReport()) {
            CaGenericPop1 emptyData = new CaGenericPop1();
            if(!StringHelper.isNullorEmpty(request.getLetter())) {
                emptyData.setCaLetter(request.getLetter());
            }
            emptyData.setBusinessUnit(request.getBusinessUnit());
            emptyData.setCasn(request.getModuleSn());
            response.setCaGenericPop1List(List.of(emptyData));
        }
        return response;
    }

    public BaseDTO saveCaDiscrepancyPopup1Data(TipPopupRequestResponseDTO request) {
        List<CaGenericPop1> caDiscrepancyPopup1List = request.getCaGenericPop1List();
        for(CaGenericPop1 caDiscrepancyPopup1: caDiscrepancyPopup1List) {
            if(!isNullorEmpty(caDiscrepancyPopup1.getIsCharasticTextRevised()) && caDiscrepancyPopup1.getIsCharasticTextRevised().equalsIgnoreCase("T")){
                caDiscrepancyPopup1.setCharasticMtsn(memoService.saveMemo(request.getModuleType(), caDiscrepancyPopup1.getBusinessUnit(), caDiscrepancyPopup1.getCharasticText(), 0L));
            }
            if(!isNullorEmpty(caDiscrepancyPopup1.getIsExtentTextRevised()) && caDiscrepancyPopup1.getIsExtentTextRevised().equalsIgnoreCase("T")){
                caDiscrepancyPopup1.setExtentMtsn(memoService.saveMemo(request.getModuleType(), caDiscrepancyPopup1.getBusinessUnit(), caDiscrepancyPopup1.getExtentText(), 0L));
            }
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(caDiscrepancyPopup1List);
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getCaGeneric2PopupData(TipPopupRequestDTO request) {
        List<CaGenericPop2> caGeneric2PopupList = codeMaintenanceUtilDAO.getTipPopupData(CaGenericPop2.class,
                tipPopupMapUtilService.getCommonCaPopupDataFetchMap(request),
                "casn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (caGeneric2PopupList.isEmpty() && !request.isFromReport()) {
            CaGenericPop2 caGenericPop2 = new CaGenericPop2();
            caGenericPop2.setCasn(request.getModuleSn());
            caGenericPop2.setCaLetter(request.getLetter());
            caGenericPop2.setBusinessUnit(request.getBusinessUnit());
            caGeneric2PopupList.add(caGenericPop2);
        }
        response.setCaGenericPop2List(caGeneric2PopupList);
        return response;
    }

    public BaseDTO saveCaGeneric2PopupData(TipPopupRequestResponseDTO request) {
        request.getCaGenericPop2List().get(0).setCaLetter(" ");
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getCaGenericPop2List());
        return new BaseDTO();
    }
    public TipPopupRequestResponseDTO getCaMarineLocationPopupData(TipPopupRequestDTO request){
        List<CaMarineLocationPopup> caMarineLocationPopupList = codeMaintenanceUtilDAO.getTipPopupData(CaMarineLocationPopup.class,
                tipPopupMapUtilService.getCommonCaPopupDataFetchMap(request),
                "casn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(caMarineLocationPopupList)) {
            CaMarineLocationPopup caMarineLocationPopup = new CaMarineLocationPopup();
            setDefaultValForCaMarineLocationPopup(caMarineLocationPopup,request);
            caMarineLocationPopupList.add(caMarineLocationPopup);
        }
        pupulateCaMarineLocationComment(caMarineLocationPopupList);
        response.setCaMarineLocationPopupList(caMarineLocationPopupList);
        return response;
    }
    public void setDefaultValForCaMarineLocationPopup(CaMarineLocationPopup caMarineLocationPopup, TipPopupRequestDTO request) {
        caMarineLocationPopup.setCaLetter(request.getLetter());
        caMarineLocationPopup.setBusinessUnit(request.getBusinessUnit());
        if (!request.isFromReport()) {
            caMarineLocationPopup.setCasn(request.getModuleSn());
            caMarineLocationPopup.setLineNumber(request.getLineNumber() != null ? request.getLineNumber() : 1);
            caMarineLocationPopup.setAftForwardFrame("N");
            caMarineLocationPopup.setPortCentStarbFrame("N");
            caMarineLocationPopup.setAboveBelowDeckLevel("N");
            caMarineLocationPopup.setWhoModified(userInfo.getLoginId());
            caMarineLocationPopup.setDateModified(dateUtils.getCurrentUTCDate());
        }
    }

    public void pupulateCaMarineLocationComment( List<CaMarineLocationPopup> caMarineLocationPopupList) {
        for (CaMarineLocationPopup caMarineLocationPopup : caMarineLocationPopupList) {
            if (caMarineLocationPopup.getLocationCommentMtsn() != null && caMarineLocationPopup.getLocationCommentMtsn() > 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO("CA", "A", caMarineLocationPopup.getLocationCommentMtsn(), caMarineLocationPopup.getBusinessUnit());
                caMarineLocationPopup.setCommentsText(memoService.getMemoText(memoRequestDTO, caMarineLocationPopup.getBusinessUnit()).getText());
            }
        }
    }

    public BaseDTO saveCaMarineLocationPopupData(TipPopupRequestResponseDTO request) {
        List<CaMarineLocationPopup> caMarineLocationPopupList = request.getCaMarineLocationPopupList();
        for (CaMarineLocationPopup caMarineLocationPopup: caMarineLocationPopupList) {
            caMarineLocationPopup.setLocationCommentMtsn((memoService.saveMemo(request.getModuleType(), caMarineLocationPopup.getBusinessUnit(), caMarineLocationPopup.getCommentsText(), 0L)));
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getCaMarineLocationPopupList());
        return new BaseDTO();
    }


    public CaTypesResponseDTO getCaTypesToGenerateCa(CaTypesRequestDTO req) {
        CaTypesResponseDTO response = new CaTypesResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String useTypeToCaTypeRel;
        switch (req.getModuleCode()) {
            case "AM" -> {
                AmType amType = auditDAO.getAmType(req.getTypeCode(), req.getTypeRev(), buList);
                useTypeToCaTypeRel = isNull(amType) ? "F" : amType.getUseTypeToCaTypeRel();
            }
            case "CH" -> {
                ChType chType = chTypeDAO.getChType(req.getTypeCode(), req.getTypeRev(), buList);
                useTypeToCaTypeRel = isNull(chType) ? "F" : chType.getUseTypeToCaTypeRel();
            }
            case "CM" -> {
                CmTypeHist cmType = cmTypeDAO.getCmTypeHistByRevision(req.getTypeCode(), req.getTypeRev(), buList);
                useTypeToCaTypeRel = isNull(cmType) ? "F" : cmType.getUseCmTypeToCaTypeRel();
            }
            case "FME" -> {
                FmeTypeHist fmeType = fmeTypeDAO.getFmeTypeHist(req.getTypeCode(), req.getTypeRev(), buList);
                useTypeToCaTypeRel = isNull(fmeType) ? "F" : fmeType.getUseFmeTypeToCaTypeRel();
            }
            case "NC" -> {
                NcTypeHist ncType = ncTypeDAO.getNcTypeHist(req.getTypeCode(), req.getTypeRev(), req.getBusinessUnit());
                useTypeToCaTypeRel = isNull(ncType) ? "F" : ncType.getUseTypeToCaTypeRel();
            }
            case "RSK" -> {
                RskTypeHist rskType = rskTypeDAO.getRskTypeHist(req.getTypeCode(), req.getTypeRev(), buList);
                useTypeToCaTypeRel = isNull(rskType) ? "F" : rskType.getUseRskTypeToCaTypeRel();
            }
            default -> throw new IllegalStateException("Unexpected moduleCode value: " + req.getModuleCode());
        }
        Set<String> caTypeSet = new HashSet<>();
        if ("T".equals(useTypeToCaTypeRel)) {
            caTypeSet = correctiveActionDAO.getRelatedCaTypes(req, buList);
        }
        response.setCaTypes(getAllowedCaTypes(buList, caTypeSet, useTypeToCaTypeRel));
        return response;
    }

    public List<CaType> getAllowedCaTypes(List<String> buList, Set<String> caTypeSet, String useTypeToCaTypeRel) {
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToCreate = allowDenyMap.get("CATypesCreate");
        String module = StringUtils.isNotEmpty(userInfo.getRestrictSupplier()) ? "PS" : "";
        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caTypesToCreate, buList, module);
        caTypes.sort(Comparator
                .comparing(CaType::getTypeOrder, Comparator.nullsLast(Comparator.naturalOrder()))
                .thenComparing(CaType::getType));
        if ("T".equals(useTypeToCaTypeRel)) {
            caTypes = caTypes.stream().filter(caType -> caTypeSet.contains(caType.getType())).toList();
        }
        return caTypes;
    }

    public TipPopupRequestResponseDTO getCaEnvironmentalPopupData(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();

        // Get main popup data
        List<CaEnvironmentPopup> caEnvironmentPopupList = codeMaintenanceUtilDAO.getTipPopupData(CaEnvironmentPopup.class,
                tipPopupMapUtilService.getCommonCaPopupDataFetchMap(request),
                "casn", request.getModuleSn());
        
        // Get witness data  
        List<CaEnvironmentWitness> caEnvironmentWitnessList = codeMaintenanceUtilDAO.getTipPopupData(CaEnvironmentWitness.class,
                tipPopupMapUtilService.getCommonCaPopupDataFetchMap(request),
                "casn", request.getModuleSn());
        
        // Create empty record ONLY if not from report and no data exists
        if (ListUtils.isListNullOrEmpty(caEnvironmentPopupList) && !request.isFromReport()) {
            CaEnvironmentPopup caEnvironmentPopup = new CaEnvironmentPopup();
            caEnvironmentPopup.setCasn(request.getModuleSn());
            caEnvironmentPopup.setCaLetter(request.getLetter());
            caEnvironmentPopup.setBusinessUnit(request.getBusinessUnit());
            caEnvironmentPopupList.add(caEnvironmentPopup);
        }
        // Populate job code descriptions
        populateJobCodeDescriptions(caEnvironmentPopupList, caEnvironmentWitnessList, request.getBusinessUnit());
        response.setCaEnvironmentPopupList(caEnvironmentPopupList);
        response.setCaEnvironmentWitnessList(caEnvironmentWitnessList);
        return response;
    }

    public BaseDTO saveCaEnvironmentalPopupData(TipPopupRequestResponseDTO request) {
        // Save main popup data
        if (!ListUtils.isListNullOrEmpty(request.getCaEnvironmentPopupList())) {
            for (CaEnvironmentPopup caEnvironmentPopup : request.getCaEnvironmentPopupList()) {
                if (!isNullorEmpty(caEnvironmentPopup.getPersonnelId())) {
                    ResultAndMessage personnelValidation = validationService.validatePersonnelId(caEnvironmentPopup.getPersonnelId(), ValidationType.NullAllow);
                    if (!personnelValidation.isSuccessful) {
                        BaseDTO errorResponse = new BaseDTO();
                        errorResponse.setMessage("ENTER_VALID_VARIABLE:PERSONNEL_ID");
                        return errorResponse;
                    }
                }
                if (!isNullorEmpty(caEnvironmentPopup.getJobCode())) {
                    ResultAndMessage jobCodeValidation = validationService.validateJobCode(caEnvironmentPopup.getJobCode(), caEnvironmentPopup.getBusinessUnit(), ValidationType.NullAllow);
                    if (!jobCodeValidation.isSuccessful) {
                        BaseDTO errorResponse = new BaseDTO();
                        errorResponse.setMessage("ENTER_VALID_VARIABLE:JOB_CODE");
                        return errorResponse;
                    }
                }
                if (!isNullorEmpty(caEnvironmentPopup.getReportedToJobCode())) {
                    ResultAndMessage reportedToJobCodeValidation = validationService.validateJobCode(caEnvironmentPopup.getReportedToJobCode(), caEnvironmentPopup.getBusinessUnit(), ValidationType.NullAllow);
                    if (!reportedToJobCodeValidation.isSuccessful) {
                        BaseDTO errorResponse = new BaseDTO();
                        errorResponse.setMessage("ENTER_VALID_VARIABLE:REPORTED_TO_JOB_CODE");
                        return errorResponse;
                    }
                }
                caEnvironmentPopup.setDateModified(dateUtils.getCurrentUTCDate());
                caEnvironmentPopup.setWhoModified(userInfo.getLoginId());
            }
            codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getCaEnvironmentPopupList());
        }
        // Save witness data
        if (!ListUtils.isListNullOrEmpty(request.getCaEnvironmentWitnessList())) {
            for (CaEnvironmentWitness caEnvironmentWitness : request.getCaEnvironmentWitnessList()) {
                caEnvironmentWitness.setDateModified(dateUtils.getCurrentUTCDate());
                caEnvironmentWitness.setWhoModified(userInfo.getLoginId());
            }
            codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getCaEnvironmentWitnessList());
        }
        
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO saveCaEnvironmentalWitnessGridData(TipPopupRequestResponseDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (!ListUtils.isListNullOrEmpty(request.getCaEnvironmentWitnessList())) {
            List<CaEnvironmentWitness> savedRecords = new ArrayList<>();
            for (CaEnvironmentWitness witness : request.getCaEnvironmentWitnessList()) {
                ResultAndMessage personnelValidation = validationService.validatePersonnelId(witness.getPersonnelId(), ValidationType.Validation);
                if (!personnelValidation.isSuccessful) {
                    response.setMessage("ENTER_VALID_VARIABLE:PERSONNEL_ID");
                    return response;
                }
                if (!isNullorEmpty(witness.getJobCode())) {
                    ResultAndMessage jobCodeValidation = validationService.validateJobCode(witness.getJobCode(), witness.getBusinessUnit(), ValidationType.NullAllow);
                    if (!jobCodeValidation.isSuccessful) {
                        response.setMessage("ENTER_VALID_VARIABLE:JOB_CODE");
                        return response;
                    }
                }
                witness.setDateModified(dateUtils.getCurrentUTCDate());
                witness.setWhoModified(userInfo.getLoginId());
                codeMaintenanceUtilDAO.saveOrUpdate(witness);
                savedRecords.add(witness);
            }
            // Populate job code descriptions for saved records
            if (!savedRecords.isEmpty()) {
                populateJobCodeDescriptions(null, savedRecords, savedRecords.get(0).getBusinessUnit());
            }
            response.setCaEnvironmentWitnessList(savedRecords);
        }
        return response;
    }

    public BaseDTO deleteCaEnvironmentalWitnessData(TipPopupRequestResponseDTO request) {
        // Delete witness data
        if (!ListUtils.isListNullOrEmpty(request.getCaEnvironmentWitnessList())) {
            codeMaintenanceUtilDAO.deleteObjects(request.getCaEnvironmentWitnessList());
        }
        return new BaseDTO();
    }
    
    private void populateJobCodeDescriptions(List<CaEnvironmentPopup> caEnvironmentPopupList, 
                                           List<CaEnvironmentWitness> caEnvironmentWitnessList, 
                                           String businessUnit) {
        
        // Collect all unique job codes
        Set<String> jobCodes = new HashSet<>();
        // Collect job codes from main popup data
        if (!ListUtils.isListNullOrEmpty(caEnvironmentPopupList)) {
            for (CaEnvironmentPopup popup : caEnvironmentPopupList) {
                if (!isNullorEmpty(popup.getJobCode())) {
                    jobCodes.add(popup.getJobCode());
                }
                if (!isNullorEmpty(popup.getReportedToJobCode())) {
                    jobCodes.add(popup.getReportedToJobCode());
                }
            }
        }
        // Collect job codes from witness data
        if (!ListUtils.isListNullOrEmpty(caEnvironmentWitnessList)) {
            for (CaEnvironmentWitness witness : caEnvironmentWitnessList) {
                if (!isNullorEmpty(witness.getJobCode())) {
                    jobCodes.add(witness.getJobCode());
                }
            }
        }
        // If no job codes found, return early
        if (jobCodes.isEmpty()) {
            return;
        }
        // Fetch job code descriptions
        Map<String, String> jobCodeToDescriptionMap = new HashMap<>();
        for (String jobCode : jobCodes) {
            try {
                TmJobCode tmJobCode = codeMaintenanceUtilDAO.querySingleCode(TmJobCode.class, 
                                                                            "jobCode", 
                                                                            jobCode, 
                                                                            businessUnit);
                if (tmJobCode != null && !isNullorEmpty(tmJobCode.getJobCodeDesc())) {
                    jobCodeToDescriptionMap.put(jobCode, tmJobCode.getJobCodeDesc());
                }
            } catch (Exception e) {
                // Log error but continue processing other job codes
                logger.error("Error fetching job code description for: " + jobCode, e);
            }
        }
        // Populate descriptions in main popup data
        if (!ListUtils.isListNullOrEmpty(caEnvironmentPopupList)) {
            for (CaEnvironmentPopup popup : caEnvironmentPopupList) {
                if (!isNullorEmpty(popup.getJobCode()) && jobCodeToDescriptionMap.containsKey(popup.getJobCode())) {
                    popup.setJobCodeDesc(jobCodeToDescriptionMap.get(popup.getJobCode()));
                }
                if (!isNullorEmpty(popup.getReportedToJobCode()) && jobCodeToDescriptionMap.containsKey(popup.getReportedToJobCode())) {
                    popup.setReportedToJobCodeDesc(jobCodeToDescriptionMap.get(popup.getReportedToJobCode()));
                }
            }
        }
        // Populate descriptions in witness data
        if (!ListUtils.isListNullOrEmpty(caEnvironmentWitnessList)) {
            for (CaEnvironmentWitness witness : caEnvironmentWitnessList) {
                if (!isNullorEmpty(witness.getJobCode()) && jobCodeToDescriptionMap.containsKey(witness.getJobCode())) {
                    witness.setJobCodeDesc(jobCodeToDescriptionMap.get(witness.getJobCode()));
                }
            }
        }
    }

    private void initiateAssigneeEmailNotification(List<CaTaskPlanDTO> caTaskPlansFromDb, Correct caRecord, CaTypeHistDTO caTypeHistObj) {
        if ("T".equals(caTypeHistObj.getSendTaskEmailApproved())) {
            caTaskPlansFromDb.sort(Comparator.comparing(CaTaskPlanDTO::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(CaTaskPlanDTO::getCorrectCode));
            caTaskPlansFromDb.stream().filter(caTaskPlan -> !isNullorEmpty(caTaskPlan.getAssignTo()))
                    .collect(groupingBy(CaTaskPlanDTO::getAssignTo)).forEach((assignTo, caTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (CaTaskPlanDTO caTaskPlan : caTaskPlanGroup) {
                    taskCodeList.add(caTaskPlan.getCorrectCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForCa(caRecord, caTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }
}