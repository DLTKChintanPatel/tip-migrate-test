// LINT_TAG 9C362523F102581E185F3480C62E0BD48232DF738CF1F04B65080E553C9519BE
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmChangeClassificationDAO;
import com.tiptech.tipqadatamodel.dao.CmChangeDispositionDAO;
import com.tiptech.tipqadatamodel.dao.CmChangePriorityDAO;
import com.tiptech.tipqadatamodel.dao.CmEscalationDAO;
import com.tiptech.tipqadatamodel.dao.CmTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GDmCustomerRelDAO;
import com.tiptech.tipqadatamodel.dao.GDmItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CmAging;
import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmChangeClassification;
import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;
import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.domain.CmCustomData;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRel;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelHist;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.CmTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomersDTO;
import com.tiptech.tipqadatamodel.dto.DmItemDTO;
import com.tiptech.tipqadatamodel.dto.DmSupplierDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCmEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementResponseDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CmAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.CmApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.CmChangeInfoForReportResponseDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelListRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelSaveDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelSaveDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.CmListResponseDTO;
import com.tiptech.tipqaservices.dto.CmProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.CmReverseRequestDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCmRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.IncRevLetter;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.TipUtils.dateEqual;
import static java.util.Objects.isNull;

@Service(value = "ChangeManagementService")
@Scope("singleton")
public class ChangeManagementService {

    final static Logger logger = LogManager.getLogger(ChangeManagementService.class);
    final static String moduleShortName = "CM";

    final static String allowDenyMapKeyForCmView = "CMTypesView";
    final static String allowDenyMapKeyForCmCreate = "CMTypesCreate";
    final static String allowDenyMapKeyForCmEdit = "CMTypesEdit";
    final static String allowDenyMapKeyForCmClose = "CMTypesClose";

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private AgingService agingService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private CmChangeClassificationDAO cmChangeClassificationDAO;

    @Autowired
    private CmChangePriorityDAO cmChangePriorityDAO;

    @Autowired
    private CmChangeDispositionDAO cmChangeDispositionDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private CmTaskPlanDAO cmTaskPlanDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    MemoService memoService;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    DMCategoryDAO dmCategoryDAO;

    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CmEscalationDAO cmEscalationDAO;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private AgingDAO agingDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private UtilService utilService;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private GDmItemMasterDAO gDmItemMasterDAO;

    @Autowired
    private GDmCustomerRelDAO gDmCustomerRelDAO;

    @Autowired
    private GDmVendorRelDAO gDmVendorRelDAO;

    @Autowired
    GVendorDAO gVendorDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    public CmListResponseDTO queryCmList(QueryRequestDTO request) throws Throwable {
        CmListResponseDTO response = new CmListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("CM_RECORD.CM_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> cmTypesToView = securityDAO.getUserCMTypesView(userInfo.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        List<String> cmTypesToEdit = securityDAO.getUserCMTypesEdit(userInfo.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        allowDenyMap.put("CMTypesView", cmTypesToView);
        allowDenyMap.put("CMTypesEdit", cmTypesToEdit);

        List<CmListResultDTO> cmRecords = changeManagementDAO.getCmList(request.getSupplierSiteCodeMap(),
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, cmTypesToView, qOptions,
                maxplus, request.getShowDetail(), userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode());
        if (!cmRecords.isEmpty() && max > 0 && cmRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            cmRecords.subList(max, cmRecords.size()).clear();
        }

        HashMap<String, String> cmTypesAvailableToViewOnly = new HashMap<>();

        // CmTypes which are available to view and/or edit
        for (String key : cmTypesToView) {
            cmTypesAvailableToViewOnly.put(key, key);
        }

        // Keep CmTypes which are available to view only(not available for edit)
        for (String key : cmTypesToEdit) {
            cmTypesAvailableToViewOnly.remove(key);
        }

        // Mark flag in read only CMs.
        for (CmListResultDTO cmRecord : cmRecords) {
            if (cmTypesAvailableToViewOnly.containsKey(cmRecord.getCmType())) {
                cmRecord.setCmViewOnly(Boolean.TRUE);
            } else {
                cmRecord.setCmViewOnly(Boolean.FALSE);
            }
        }

        response.setCmResultDTOList(cmRecords);

        return response;
    }

    public CmActionHistoryListResponseDTO getCmActionHistoryList(CmActionHistoryListRequestDTO request) {
        CmActionHistoryListResponseDTO response = new CmActionHistoryListResponseDTO();
        response.setCmAgingList(changeManagementDAO.getCmActionHistoryList(request.getCmsn(), request.getBusinessUnit()));
        return response;
    }

    private boolean validateForRestrictSupplier(String supplier) {
        return isNullorEmpty(userInfo.getRestrictSupplier()) ||  !isNullorEmpty(supplier);
    }

    private boolean isCmRecordModified(CmRecord previousVersion, CmRecord currentVersion) {
        String[] excludedProperties = {"cmRecordPk", "whoModified", "revision", "dateModified", "isApprovalTextRevised",
                "isClosureTextRevised", "isProcessingTextRevised", "isReasonChangeTextRevised", "isChangeDescTextRevised"};
        return  ("T".equalsIgnoreCase(currentVersion.getIsApprovalTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsClosureTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsProcessingTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsReasonChangeTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsChangeDescTextRevised()))
                || PropertyHelper.isModified(previousVersion, currentVersion, false, excludedProperties);
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        return !resultPair.isSuccessful && (validation != ValidationType.Lookup || !userAcceptedWarnings);
    }

    private void validateCmRecordIdentification(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist, boolean userAcceptAllWarning,
                                                Map<String, String> fails, List<String> businessUnitList) throws Exception {

        String businessUnit = cmRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(cmTypeHist.getForceCmSummary()) && isNullorEmpty(cmRecord.getCmSummary())) {
            fails.put("cmSummary", "V");
        }

        List<String> screensForUILayout = new ArrayList<>();
        screensForUILayout.add("cmIdentification");
        screensForUILayout.add("cmProcessing");
        screensForUILayout.add("cmClosure");
        List<String> hiddenElementList = uiLayoutService.getAdminDrawerViewElementsId(cmTypeHist.getType(), cmTypeHist.getTypeRev(), businessUnit, screensForUILayout, "adminDrawerView");

        validation = ValidationType.fromString(hiddenElementList.contains("cmPo") ? "O" : cmTypeHist.getPoNumberValidate());
        resultPair = validationService.validatePO(session, cmRecord.getCmPo(), cmRecord.getCmLn(), cmRecord.getReleaseNum(),
                cmRecord.getBusinessUnit(), "T", validation, false);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmPo", validation.getText());
        }


        // Reference comment from CA: rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise, if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodeValidate can only be O or D
        validation = ValidationType.fromString(hiddenElementList.contains("cmSupplier") ? "O" : cmTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, cmRecord.getCmSupplier(), cmRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This case might occure for bad setup
        if (!hiddenElementList.contains("siteCode") && resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
            resultPair = validationService.validateSupplierSite(session, cmRecord.getSiteCode(), cmRecord.getBusinessUnit(), validation, cmRecord.getCmSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(hiddenElementList.contains("cmPn") ? "O" : cmTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, cmRecord.getCmPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmPn", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("cmProgramcode") ? "O" : cmTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, cmRecord.getCmProgramcode(), cmRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("cmProject") ? "O" : cmTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, cmRecord.getCmProject(), cmRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmProject", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("cmContract") ? "O" : cmTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, cmRecord.getCmContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmContract", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerNumber") ? "O" : cmTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, cmRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerName") ? "O" : cmTypeHist.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(cmRecord.getCustomerNumber(), cmRecord.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerName", validation.getText());
        }
    }

    private String validateCmRecord(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist,
                                    boolean userAcceptAllWarning, boolean fromIdentification, boolean fromProcessing) throws Exception {
        Map<String, String> fails = new HashMap<>();
        String businessUnit = cmRecord.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        // Reference comment from CA validation
        //  We shouldn't be returning a static message as it won't be translated
        //  correctly on client.  We want to return a key/value pair for each failure,
        //  and let the client construct the warning message according to its needs.
        //
        //  Validation warnings that the user has already accepted can be ignored, however
        //  an error is always an error.
        //
        //  Some fields can be locked. In theory, we should not do validation on those
        //  as the user can't edit them. However, this would be a case of a bad setup
        //  for NC Type, and should be corrected there not worked around in code

        this.validateCmRecordIdentification(session, cmRecord, cmTypeHist, userAcceptAllWarning || !fromIdentification, fails, businessUnitList);
        if(!fromIdentification) { // While creating there will be no owner field in identification
            this.validateCmRecordAtNew(session, cmRecord, cmTypeHist, userAcceptAllWarning, fails, fromProcessing);
            if ("WP".equals(cmRecord.getCmStatus()) && fromProcessing) {
                this.validateCmRecordAtWp(cmRecord, cmTypeHist, fails);
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private void validateCmRecordAtNew(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist, boolean userAcceptAllWarning, Map<String, String> fails, boolean fromProcessing) {
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(cmTypeHist.getOwnerValidate());
        resultPair = validationService.validateLoginidBumOrApprGrp(session, cmRecord.getOwner(), cmRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("owner", validation.getText());
        }
        if(fromProcessing) {
            if (cmRecord.getDueDate() == null) {
                fails.put("dueDate", "V");
            }
            if ("T".equals(cmTypeHist.getReqChangePriority()) && isNullorEmpty(cmRecord.getChangePriority())) {
                fails.put("changePriority", "V");
            }
            if("T".equals(cmTypeHist.getReqChangeDesc()) && (cmRecord.getChangeDescMtsn() == 0)) {
                fails.put("changeDescComment", "V");
            }
        }
    }

    private void validateCmRecordAtWp(CmRecord cmRecord, CmTypeHist cmTypeHist, Map<String, String> fails) {
        EnumTypes.CM_TYPE_STYLE cmStyle = EnumTypes.CM_TYPE_STYLE.from(cmTypeHist.getCmStyle());
        if (cmStyle.equals(EnumTypes.CM_TYPE_STYLE.ENGINEERING_CHANGE_REQUEST)) {
            this.validateCmEngChangeRequestFields(cmRecord, cmTypeHist, fails);
        } else {
            if ("T".equals(cmTypeHist.getReqCategoryCode()) && isNullorEmpty(cmRecord.getCategory())) {
                fails.put("category", "V");
            }
            if ("T".equals(cmTypeHist.getReqChangeClassification()) && isNullorEmpty(cmRecord.getChangeClassification())) {
                fails.put("changeClassification", "V");
            }
            if ("T".equals(cmTypeHist.getForceChangeDisposition()) && isNullorEmpty(cmRecord.getChangeDisposition())) {
                fails.put("changeDisposition", "V");
            }

        }
        if ("T".equals(cmTypeHist.getReqReasonForChange()) && (cmRecord.getReasonChangeMtsn() == 0)) {
            fails.put("reasonForChangeComment", "V");
        }
        //TODO: Uncomment this when change effectvity become available on cm record
//        if ("T".equals(cmTypeHist.getReqChangeEffectivity()) && isNullorEmpty(cmRecord.getChangeEffectivity())) {
//            fails.put("reasonForChangeComment", "V");
//        }

    }

    private void validateCmEngChangeRequestFields (CmRecord cmRecord, CmTypeHist cmTypeHist, Map<String, String> fails) {
        List<CmEngChngReqRelDTO> cmEngChngReqRelList = changeManagementDAO.getCmEngChngReqRelList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
        for (int i = 0; i < cmEngChngReqRelList.size(); i++) {
            if ("T".equals(cmTypeHist.getReqCategoryCode()) && isNullorEmpty(cmEngChngReqRelList.get(i).getCategory())) {
                if (!fails.containsKey("category")) {
                    fails.put("category", "V");
                }
            }

            if ("T".equals(cmTypeHist.getReqChangeClassification()) && isNullorEmpty(cmEngChngReqRelList.get(i).getChangeClassification())) {
                if (!fails.containsKey("changeClassification")) {
                    fails.put("changeClassification", "V");
                }
            }

            if ("T".equals(cmTypeHist.getReqChangeEffectivity()) && isNullorEmpty(cmEngChngReqRelList.get(i).getChangeEffectivity())) {
                if (!fails.containsKey("changeEffectivity")) {
                    fails.put("changeEffectivity", "V");
                }
            }

            if ("T".equals(cmTypeHist.getForceChangeDisposition()) && isNullorEmpty(cmEngChngReqRelList.get(i).getChangeDisposition())) {
                if (!fails.containsKey("changeDisposition")) {
                    fails.put("changeDisposition", "V");
                }
            }
        }
    }

    private Long getWarnUserDays(CmTypeHist typeHist, EnumTypes.CM_RECORD_STATUS cmStatus) {
        return switch (cmStatus) {
            case NEW -> typeHist.getEscNotifyNew();
            case WP -> typeHist.getEscNotifyWp();
            case WA -> typeHist.getEscNotifyWa();
            case WCL -> typeHist.getEscNotifyWcl();
            default -> null;
        };
    }

    private void setEscalationFields(CmTypeHist typeHist, CmRecord cmRecord) {
        Long warnDays = getWarnUserDays(typeHist, EnumTypes.CM_RECORD_STATUS.from(cmRecord.getCmStatus()));
        if(isNull(warnDays)) {
            resetCmEscalationFields(cmRecord);
        } else {
            cmRecord.setLastEscLoginid(null);
            Date dateToConsider = getDateToConsiderForEscalationByStatus(cmRecord);
            cmRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateToConsider, warnDays.intValue(), cmRecord.getBusinessUnit()));
        }
    }

    private Date getDateToConsiderForEscalationByStatus(CmRecord cmRecord) {
        final EnumTypes.CM_RECORD_STATUS status = EnumTypes.CM_RECORD_STATUS.from(cmRecord.getCmStatus());
        return switch (status) {
            case WP -> cmRecord.getDueDate();
            default -> dateUtils.getCurrentBuTimeZoneDate(cmRecord.getBusinessUnit());
        };
    }

    private void resetCmEscalationFields(CmRecord cmRecord) {
        cmRecord.setLastEscLoginid(null);
        cmRecord.setNextEscDate(null);
    }

    private boolean shouldUpdateEscalationFields(CmRecord previousCmRecord, CmRecord updatedCmRecord) {
        return previousCmRecord == null || dateEqual(previousCmRecord.getDueDate(), updatedCmRecord.getDueDate()); // TODO: need to update the condition as per req
    }

    public void updateActionHistory(Session session, CmRecord cmRecord, String businessUnit, String loginId,
                                     String afterStatus, String beforeStatus, String agingMemo, long attachmentGrp) throws Exception {
        agingService.saveAgingInfo(session, moduleShortName, cmRecord.getCmsn(), beforeStatus, afterStatus, cmRecord.getCmWhoResp(), cmRecord.getCmDeptResp(),
                cmRecord.getCmRev(), agingMemo, loginId, businessUnit, attachmentGrp);
    }

    @Transactional
    public CmCreateOrUpdateResponseDTO createOrUpdate(CmCreateOrUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        CmCreateOrUpdateResponseDTO response = new CmCreateOrUpdateResponseDTO();
        boolean canSave;

        CmRecord requestCmRecord = req.getCmRecord();
        CmRecord originalCmRecordInDB = new CmRecord();
        String businessUnit = req.getBusinessUnit();
        if(isNullorEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean invalidCmRecord = false;
        if(requestCmRecord == null) {
            invalidCmRecord = true;
        } else if (!req.isIsCreating()) {
            originalCmRecordInDB = changeManagementDAO.getCmRecordByCmsn(session, requestCmRecord.getCmsn(), businessUnit);
            if(!isNull(originalCmRecordInDB)) {
                invalidCmRecord = false;
                //Eviction is necessary because going forward the application tries to save the same cmRecord with same session
                // and the session throws an exception as the object has already been in the session
                session.evict(originalCmRecordInDB);
            } else {
                invalidCmRecord = true;
            }
        }

        if(invalidCmRecord) {
            response.setMessage("CHANGE_MANAGEMENT_RECORD_NOT_FOUND");
        } else if (!validateForRestrictSupplier(requestCmRecord.getCmSupplier())) {
            response.setMessage("CM_SUPPLIER_NOT_BE_BLANK");
        } else if (isNullorEmpty(requestCmRecord.getCmType()) || requestCmRecord.getTypeRev() <= 0) {
            response.setMessage("CMTYPE_REVESION_NOT_BE_BLANK");
        } else {
            CmRecord cmRecordToSave = new CmRecord();
            if (req.isIsUpdating() || req.isIsCreating()) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                CmTypeHist cmTypeHist = cmTypeDAO.getCmTypeHistByRevision(session, requestCmRecord.getCmType(), requestCmRecord.getTypeRev(), businessUnitList);
                BeanUtils.copyProperties(requestCmRecord, cmRecordToSave);
                this.initializeOrUpdateCmRecord(cmRecordToSave, businessUnit, userInfo.getLoginId(), req.isIsCreating());
                this.updateMemoTextsForCmRecord(session, req, cmRecordToSave);
                canSave = req.isIsCreating() || (req.isIsUpdating() && this.isCmRecordModified(originalCmRecordInDB, cmRecordToSave));
                boolean fromIdentification = !isNullorEmpty(req.getScreenName()) && EnumTypes.CM_SCREEN_NAME.CM_IDENTIFICATION.getValue().equals(req.getScreenName());
                String errorMsg = this.validateCmRecord(session, cmRecordToSave, cmTypeHist, req.isUserAcceptedAllWarnings(), fromIdentification, false);
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidationFailed(true);
                } else if (canSave) {
                    if(req.isIsCreating() || shouldUpdateEscalationFields(originalCmRecordInDB, cmRecordToSave)) {
                        setEscalationFields(cmTypeHist, cmRecordToSave);
                    }
                    changeManagementDAO.saveOrUpdateCmRecord(session, cmRecordToSave);
                    if(req.isIsCreating()) {
                        this.updateActionHistory(session, cmRecordToSave, businessUnit, userInfo.getLoginId(), cmRecordToSave.getCmStatus(),
                                "-", "", 0);
                        creatingCustomElementsForCmRecord(session, cmRecordToSave, cmTypeHist);
                        //update change management reference documents
                        updateChangeManagementReferenceDocuments(cmRecordToSave, cmTypeHist);
                    }
                    session.flush();
                    response.setCmData(getCmDataForCmRecord(session, cmRecordToSave, cmTypeHist, businessUnitList));
                    response.setCmListRow(getCmListResultDTOForCmsn(session, cmRecordToSave, req.getConditions(), businessUnit, businessUnitList));
                }
            }
        }

        return response;
    }

    private void updateChangeManagementReferenceDocuments(CmRecord cmRecord, CmTypeHist cmTypeHist) throws Exception {
        if(cmRecord.getRefDocModuleCode() != null && "DM".equals(cmRecord.getRefDocModuleCode()) && cmRecord.getRefDocSequence() != null) {
            //Reference document is a DM document
            DmDocument referenceDmDoc = dmDocumentDAO.getDmDocument(cmRecord.getBusinessUnit(), cmRecord.getRefDocSequence());
            //if the dm document already has a CM record associated to it, do not overwrite it
            if(!isNull(referenceDmDoc) && isNullorEmpty(referenceDmDoc.getCmNumber())) {
                referenceDmDoc.setCmRecordPk(cmRecord.getCmRecordPk());
                referenceDmDoc.setRevision(referenceDmDoc.getRevision() + 1);
                referenceDmDoc.setWhoModified(userInfo.getLoginId());
                referenceDmDoc.setDateModified(dateUtils.getCurrentUTCDate());
                dmDocumentDAO.saveOrUpdateDmDocument(referenceDmDoc);
            }

            flowOverDataToDm(cmRecord, cmTypeHist, referenceDmDoc);
        } else if(cmRecord.getPlanNumber() != null && cmRecord.getPlanRevision() != null) {
            //Reference document is a manufacturing plan
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(cmRecord.getBusinessUnit());
            GManufacturingPlan referenceMfgPlan = manufacturingPlanDAO.getManufacturingPlan(cmRecord.getPlanNumber(), cmRecord.getPlanRevision(),businessUnitList, null);
            //if the plan already has a CM record associated to it, do not overwrite it
            if(!isNull(referenceMfgPlan) && isNullorEmpty(referenceMfgPlan.getCmNumber())) {
                referenceMfgPlan.setCmRecordPk(cmRecord.getCmRecordPk());
                referenceMfgPlan.setAuditRevision(referenceMfgPlan.getAuditRevision() + 1);
                referenceMfgPlan.setWhoModified(userInfo.getLoginId());
                referenceMfgPlan.setDateModified(dateUtils.getCurrentUTCDate());
                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(referenceMfgPlan, null);
            }
        }
    }

    private void flowOverDataToDm(CmRecord cmRecord, CmTypeHist cmType , DmDocument dmRecord) throws Exception {
        if("T".equals(cmType.getFlowOverSupplier()) && !isNullorEmpty(cmRecord.getCmSupplier())) {
            flowOverSupplierToDm(dmRecord, cmRecord);
        }
        if("T".equals(cmType.getFlowOverCustomer()) && !isNullorEmpty(cmRecord.getCustomerNumber() )) {
            flowOverCustomerToDm(dmRecord, cmRecord);
        }
        if("T".equals(cmType.getFlowOverPartNumber()) && !isNullorEmpty(cmRecord.getCmPn())) {
            flowOverPartNumberToDm(dmRecord, cmRecord);
        }

        if("T".equals(cmType.getFlowOverContract())) {
            dmRecord.setContract(cmRecord.getCmContract());
        }
        if("T".equals(cmType.getFlowOverProject())) {
            dmRecord.setProject(cmRecord.getCmProject());
        }
        if("T".equals(cmType.getFlowOverPoNumber())) {
            dmRecord.setPoNumber(cmRecord.getCmPo());
        }
        if("T".equals(cmType.getFlowOverProductGroup())) {
            dmRecord.setProductGroup(cmRecord.getProductGroup());
        }
        if("T".equals(cmType.getFlowOverProgramCode())) {
            dmRecord.setProgramCode(cmRecord.getCmProgramcode());
        }
        if("T".equals(cmType.getFlowOverProductSubGroup())) {
            dmRecord.setProductSubgroup(cmRecord.getProductSubgroup());
        }
        if("T".equals(cmType.getFlowOverPriority())) {
            dmRecord.setPriorityRating(cmRecord.getCmPriority());
        }
        if("T".equals(cmType.getFlowOverReleaseNumber())) {
            dmRecord.setReleaseNum(cmRecord.getReleaseNum());
        }
        if("T".equals(cmType.getFlowOverPoLineNumber())) {
            dmRecord.setPoLine(cmRecord.getCmLn());
        }
    }

    private void flowOverSupplierToDm(DmDocument dmRecord, CmRecord cmRecord) throws Exception {
        List<DmSupplierDTO> suppliers = dmDocumentDAO.getDmSupplierList(dmRecord.getDmsn(), dmRecord.getBusinessUnit(),
                List.of(dmRecord.getBusinessUnit()));
        List<DmSupplierDTO> filteredSuppliers = suppliers.stream().filter(i -> cmRecord.getCmSupplier().equals(i.getSupplier())).collect(Collectors.toList());

        if(filteredSuppliers.size() > 0) {
            return;
        }

        GDmVendorRel rel = new GDmVendorRel();
        rel.setDmsn(dmRecord.getDmsn());
        rel.setBusinessUnit(dmRecord.getBusinessUnit());
        rel.setSupplier(cmRecord.getCmSupplier());
        rel.setSiteCode(cmRecord.getSiteCode());
        rel.setDmsnBusinessUnit(cmRecord.getBusinessUnit());
        rel.setWhoModified(userInfo.getLoginId());
        rel.setDateModified(dateUtils.getCurrentUTCDate());
        rel.setNotification("T");

        long latestRevision = gVendorDAO.getMaxSupplierRevision(cmRecord.getCmSupplier(), cmRecord.getBusinessUnit());
        gDmVendorRelDAO.saveGDmVendorRel(rel, latestRevision);
    }

    private void flowOverCustomerToDm(DmDocument dmRecord, CmRecord cmRecord) throws Exception {
        List<DmCustomersDTO> dmCustomers = dmDocumentDAO.getDmCustomerList(dmRecord.getDmDocumentPk(),
                userInfo.getRestrictCustomer(), dmRecord.getBusinessUnit());
        List<DmCustomersDTO> filteredDmCustomers = dmCustomers.stream().filter(i -> cmRecord.getCustomerNumber().equals(i.getCustomerNumber())).collect(Collectors.toList());

        if(filteredDmCustomers.size() > 0) {
            return;
        }

        GCustomer customer = customerDAO.getCustomerRecord(cmRecord.getCustomerNumber(), List.of(cmRecord.getBusinessUnit()));

        GDmCustomerRel rel = new GDmCustomerRel();
        rel.setDmDocumentPk(dmRecord.getDmDocumentPk());
        rel.setgCustomerPk(customer.getGCustomerPk());
        rel.setBusinessUnit(dmRecord.getBusinessUnit());
        rel.setCustomer(cmRecord.getCustomerNumber());
        rel.setDateModified(dateUtils.getCurrentUTCDate());
        rel.setWhoModified(userInfo.getLoginId());
        rel.setNotification("T");

        gDmCustomerRelDAO.saveGDmCustomerRel(rel, true);
    }

    private void flowOverPartNumberToDm(DmDocument dmRecord, CmRecord cmRecord) throws Exception {
        List<DmItemDTO> items = dmDocumentDAO.getDmItemList(dmRecord.getDmsn(), List.of(dmRecord.getBusinessUnit()));
        List<DmItemDTO> filteredItems = items.stream().filter(i -> cmRecord.getCmPn().equals(i.getPartNumber())).collect(Collectors.toList());

        if(filteredItems.size() > 0) {
            return;
        }

        GDmItemMasterRel rel = new GDmItemMasterRel();
        rel.setDmsn(dmRecord.getDmsn());
        rel.setBusinessUnit(dmRecord.getBusinessUnit());
        rel.setPartNumber(cmRecord.getCmPn());
        rel.setDateModified(dateUtils.getCurrentUTCDate());
        rel.setWhoModified(userInfo.getLoginId());

        gDmItemMasterDAO.saveGDmItemMasterRel(rel);
    }

    private void updateMemoTextsForCmRecord(Session session, CmCreateOrUpdateRequestDTO req, CmRecord cmRecordToSave) throws Exception {
        if ("T".equals(cmRecordToSave.getIsProcessingTextRevised())) {
            cmRecordToSave.setProcessingMtsn(
                    memosDAO.updateMemo(session, moduleShortName, req.getProcessingCommentText(), cmRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if ("T".equals(cmRecordToSave.getIsChangeDescTextRevised())) {
            cmRecordToSave.setChangeDescMtsn(
                    memosDAO.updateMemo(session, moduleShortName, req.getChangeDescCommentText(), cmRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if ("T".equals(cmRecordToSave.getIsReasonChangeTextRevised())) {
            cmRecordToSave.setReasonChangeMtsn(
                    memosDAO.updateMemo(session, moduleShortName, req.getReasonForChangeCommentText(), cmRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if ("T".equals(cmRecordToSave.getIsClosureTextRevised())) {
            cmRecordToSave.setClosureMtsn(
                    memosDAO.updateMemo(session, moduleShortName, req.getClosureCommentText(), cmRecordToSave.getBusinessUnit(), 0L)
            );
        }

    }

    private ChangeManagementResponseDTO getCmDataForCmRecord(Session session, CmRecord cmRecord, CmTypeHist typeHist, List<String> businessUnitList) {
        ChangeManagementResponseDTO response = new ChangeManagementResponseDTO();
        CmTypeHist cmType = null;
        CmAdditionalInfoDTO additionalInfoDTO = new CmAdditionalInfoDTO();
        boolean isCmViewOnly = true;
        if (!isNull(cmRecord)) {
            cmType = typeHist;
            additionalInfoDTO = getAdditionalInfo(session, cmRecord, businessUnitList);
            if(!isNull(cmRecord) && !isNullorEmpty(cmRecord.getCustomerNumber())) {
                GCustomer gCustomer = customerDAO.getCustomerRecord(cmRecord.getCustomerNumber(), businessUnitList);
                if(!isNull(gCustomer)) {
                    cmRecord.setCustomerName(gCustomer.getCustomerName());
                }
            }
            isCmViewOnly = isCmTypeViewOnly(cmType);
        }

        response.setCmRecord(cmRecord);
        response.setCmType(cmType);
        response.setAdditionalInfo(additionalInfoDTO);
        response.setCmViewOnly(isCmViewOnly);

        return response;
    }

    private CmListResultDTO getCmListResultDTOForCmsn(Session session, CmRecord cmRecord, String conditions, String businessUnit, List<String> businessUnitList) throws Exception {
        QueryOptionsDTO qOptions = isNullorEmpty(conditions)
                ? new QueryOptionsDTO()
                : queryService.processQuery(moduleShortName, conditions);
        List<CmListResultDTO> cmResultList = changeManagementDAO.getCmList(session, null, null,
                businessUnit, businessUnitList, null, qOptions, 1, cmRecord.getCmsn(), null, false, "", false, false);
        CmListResultDTO cmListRow = new CmListResultDTO();
        if(cmResultList != null && !cmResultList.isEmpty()) {
            cmListRow = cmResultList.get(0);
        } else {
            BeanUtils.copyProperties(cmRecord, cmListRow);
        }
        return cmListRow;
    }

    private void creatingCustomElementsForCmRecord(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist) throws SQLException {

        //Lock custom element revisions
        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
        customElementRequest.setModuleFk(cmTypeHist.getCmTypePk());
        customElementRequest.setModuleRev(cmTypeHist.getTypeRev());
        customElementRequest.setModuleName(moduleShortName);
        //Get all elements regardless of screen name
        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(session, customElementRequest);
        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
            Set<String> gUiElementKeySet = new HashSet<>();
            for (CustomElementDTO elementDTO: customElementsForForOtherScreen.getElements()) {
                String key = String.valueOf(elementDTO.getElementId()) + '#' + elementDTO.getGUiElementsPk() + '#' + elementDTO.getRevision();
                if(!gUiElementKeySet.contains(key)) {
                    gUiElementKeySet.add(key);
                    GUiElementsRevisions elementRev = new GUiElementsRevisions(moduleShortName,
                            cmRecord.getCmsn(),
                            elementDTO.getElementId(),
                            elementDTO.getGUiElementsPk(),
                            elementDTO.getRevision(),
                            cmRecord.getBusinessUnit());
                    session.saveOrUpdate(elementRev);
                }
            }
        }
    }

    private void initializeOrUpdateCmRecord(CmRecord cmRecord, String businessUnit, String loginId, boolean isCreating) {
        Date dateNow = dateUtils.getCurrentUTCDate();
        if (isCreating) {
            cmRecord.setCmStatus(EnumTypes.CM_RECORD_STATUS.NEW.getValue());
            cmRecord.setCmWhoResp(loginId);
            cmRecord.setCmDateCreat(dateNow);
            cmRecord.setCmInspector(loginId);
            cmRecord.setCmRev("A");
            cmRecord.setBusinessUnit(businessUnit);
            cmRecord.setIsProcessingAttachRevised("F");
            cmRecord.setIsProcessingTextRevised("F");
            cmRecord.setIsApprovalAttachmentRevised("F");
            cmRecord.setIsApprovalTextRevised("F");
            cmRecord.setIsClosureAttachmentRevised("F");
            cmRecord.setIsClosureTextRevised("F");
            cmRecord.setIsReasonChangeAttachRevised("F");
            cmRecord.setIsReasonChangeTextRevised("F");
            cmRecord.setIsChangeDescAttachRevised("F");
            cmRecord.setIsChangeDescTextRevised("F");
            cmRecord.setTaskPlanComplete("F");
            cmRecord.setCmDocumentCompleted("F");
            cmRecord.setApprovalMtsn(0L);
            cmRecord.setRevision(0);
        }
        prepareCmRecordForSaving(cmRecord, loginId, dateNow);
    }

    public CmRecord prepareCmRecordForSaving(CmRecord cmRecord, String loginId, Date currentDate) {
        cmRecord.setWhoModified(loginId);
        cmRecord.setDateModified(currentDate);
        cmRecord.setRevision(cmRecord.getRevision() + 1);
        return cmRecord;
    }

    public CmAdditionalInfoDTO getAdditionalInfo(Session session, CmRecord cmRecord, List<String> businessUnitList) {
        CmAdditionalInfoDTO additionalInfoDTO = new CmAdditionalInfoDTO();
        if (!isNull(cmRecord.getCmPn())) {
            GItemMaster gItem = session == null
                    ? itemDAO.getItemMaster(cmRecord.getCmPn(), businessUnitList)
                    : itemDAO.getItemMaster(cmRecord.getCmPn(), businessUnitList, session);
            if (gItem != null) {
                additionalInfoDTO.setPartDescription(gItem.getPartDesc());
            }
        }

        if (!isNullorEmpty(cmRecord.getCmProject())) {
            GProject gProject = projectDAO.getProject(cmRecord.getCmProject(), businessUnitList);
            if(gProject != null) {
                additionalInfoDTO.setCmProjectDesc(gProject.getProjectDesc());
            }
        }
        return additionalInfoDTO;
    }

    public boolean isCmTypeViewOnly(CmTypeHist typeHist) {
        boolean isCmViewOnly = true;
        if (!isNull(typeHist)) {
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> typesToView = allowDenyMap.getOrDefault(allowDenyMapKeyForCmView, new ArrayList<>());
            List<String> typesToEdit = allowDenyMap.getOrDefault(allowDenyMapKeyForCmEdit, new ArrayList<>());
            isCmViewOnly = typesToView.contains(typeHist.getType()) && !typesToEdit.contains(typeHist.getType());
        }
        return isCmViewOnly;
    }

    public ChangeManagementResponseDTO getChangeManagementData(ChangeManagementRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(request.getCmsn(), request.getBusinessUnit());
        CmTypeHist cmType = null;
        if (!isNull(cmRecord)) {
            cmType = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);
        }

        return getCmDataForCmRecord(null, cmRecord, cmType, businessUnitList);
    }

    public CmAuxiliaryDataResponseDTO getCmAuxiliaryData(BaseRequestDTO request) throws Exception {
        CmAuxiliaryDataResponseDTO response = new CmAuxiliaryDataResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());

        CmPwadmin cmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), CmPwadmin.class);
        List<GCategory> categoryList = gCategoryDAO.getGCategoryList(new GCategoryListRequestDTO(null, null,
                "A", null, null,null, null, "T",null), buList);
        List<CmChangeDisposition> changeDispositionList = cmChangeDispositionDAO.getChangeDispositions(null, null, "A", buList);
        List<CmChangeClassification> changeClassificationList = cmChangeClassificationDAO.getChangeClassifications(null, null, "A", buList);
        List<CmChangePriority> changePriorityList = cmChangePriorityDAO.getChangePrioritys(null, null, "A", buList);

        response.setCmPwadmin(cmPwadmin);
        response.setCategoryList(categoryList);
        response.setChangeDispositionList(changeDispositionList);
        response.setChangeClassificationList(changeClassificationList);
        response.setChangePriorityList(changePriorityList);
        return response;
    }

    public void deleteCm(CmDeleteRequestDTO req) {
        changeManagementDAO.deleteCm(req.getBusinessUnit(), req.getCmsn());
    }

    public CmTaskPlanListResponseDTO getCmTaskPlanList(CmTaskPlanListRequestDTO request) {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        response.setCmTaskPlanList(cmTaskPlanDAO.getCmTaskPlanListByCmsn(request.getBusinessUnit(), request.getCmsn()));
        return response;
    }

    @Transactional
    public CmCreateOrUpdateResponseDTO processToNextStatus(CmProcessStatusRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return processToNextStatus(session, req, true);
    }

    public CmCreateOrUpdateResponseDTO processToNextStatus(Session session, CmProcessStatusRequestDTO req, boolean populateResponse) throws Exception {
        CmCreateOrUpdateResponseDTO response = new CmCreateOrUpdateResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        CmPwadmin cmPwadmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), CmPwadmin.class);
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(session, req.getCmsn(), req.getBusinessUnit());
        CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
        Date currentDate = dateUtils.getCurrentUTCDate();
        String currentStatus = cmRecord.getCmStatus();
        String nextStatus = getNextStatusForCm(cmRecord.getCmStatus());
        String validationFailMessage = null;
        List<CmTypeApprGroupRelDTO> approvalsList = new ArrayList<>();
        List<CmTaskPlan> cmTaskPlanList = cmTaskPlanDAO.getCmTaskPlanListByCmsn(session, req.getBusinessUnit(), req.getCmsn());
        if(!isTaskPlansComplete(cmTaskPlanList) && "WP".equals(cmRecord.getCmStatus())) {
            response.setMessage("RECORD_CANNOT_BE_PROCESSED_AS_ONE_OR_MORE_TASK_PLANNING_RECORDS_HAVE_NOT_BEEN_COMPLETED");
            return response;
        }
        if ("WA".equals(nextStatus)) {
            approvalsList = cmTypeDAO.getCmTypeApprGroupRelList(typeHist.getType(), buList);
        }
        if (isAllowedToProcessCmRecord(currentStatus, cmPwadmin) && !isNullorEmpty(nextStatus)) {
            if(!isNullorEmpty(validationFailMessage)) {
                response.setValidationFailed(true);
            } else {
                validationFailMessage = this.validateCmRecord(session, cmRecord, typeHist, true, false, true);
            }

            if (!isNullorEmpty(validationFailMessage)) {
                response.setValidationFailed(true);
            } else {
                validationFailMessage = this.validateCmRecordProcessToNextStatus(session, nextStatus, cmRecord, req,
                        (approvalsList == null || approvalsList.isEmpty()), typeHist);
            }

            boolean isProcessingToWaAndAutoAssignToAuthor = "WA".equals(nextStatus) && "T".equals(typeHist.getAutoAssignAuthorWa());
            if (!isNullorEmpty(validationFailMessage) && !isProcessingToWaAndAutoAssignToAuthor) {
                response.setMessage(validationFailMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setApprovalOrLoginIdRequired("REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS".equals(validationFailMessage));
            } else {
                prepareCmRecordForSaving(cmRecord, userInfo.getLoginId(), currentDate);
                cmRecord.setCmStatus(nextStatus);

                populateProcessDateBasedOnStatus(cmRecord, nextStatus, currentDate);
                populateDataForNextCmStatus(session, cmRecord, typeHist, req, nextStatus, approvalsList);
                if (req.getCmApprList() == null || req.getCmApprList().isEmpty()) {
                    req.setCmApprList(changeManagementDAO.getApprovalsForCmRecord(session, cmRecord.getCmsn(), cmRecord.getBusinessUnit(), false));
                }
                Set<String> emailSentToLogins = new HashSet<>();
                if (req.isReassignCmRecord()) {
                    emailSentToLogins = populateReassignFieldsAndSendEmail(cmRecord, typeHist, req.getReassignTo(), req.getReassignToCcLoginId(),
                            req.getReassignCommentText(), "T".equals(typeHist.getSendEmailReassigned()), true, req.getCmApprList());
                } else {
                    setEscalationFields(typeHist, cmRecord);
                }
                changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);
                updateActionHistory(session, cmRecord, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), nextStatus,
                        currentStatus, req.getReassignCommentText(), req.getReassignCommentAttachmentGrp());
                session.flush();
                notificationTemplateService.sendCmSubscriptionEmailsWhileProcessing(cmRecord, "", nextStatus, emailSentToLogins);
                if (populateResponse) {
                    response.setCmData(getCmDataForCmRecord(session, cmRecord, typeHist, buList));
                    response.setCmListRow(getCmListResultDTOForCmsn(session, cmRecord, req.getConditions(), cmRecord.getBusinessUnit(), buList));
                }
            }
        } else {
            response.setMessage("THIS_DOCUMENT_CANNOT_BE_PROCESSED_FROM_THE_CURRENT_STATUS");
        }
        return response;
    }


    private boolean isAllowedToProcessCmRecord(String status, CmPwadmin cmPwAdmin) {
        final EnumTypes.CM_RECORD_STATUS cmStatus = EnumTypes.CM_RECORD_STATUS.from(status);
        boolean isAllowed;
        switch (cmStatus) {
            case NEW:
                isAllowed = "T".equals(cmPwAdmin.getAllowProcNew());
                break;
            case WP:
                isAllowed = "T".equals(cmPwAdmin.getAllowProcWp());
                break;
            case WCL:
                isAllowed = "T".equals(cmPwAdmin.getAllowProcWcl());
                break;
            default:
                isAllowed = true;
                break;
        }
        return isAllowed;
    }

    private String getNextStatusForCm(String currentStatus) {
        EnumTypes.CM_RECORD_STATUS nextStatus = null;
        EnumTypes.CM_RECORD_STATUS currentCmStatus = EnumTypes.CM_RECORD_STATUS.from(currentStatus);
        EnumTypes.CM_RECORD_STATUS[] statusArray = {
                EnumTypes.CM_RECORD_STATUS.NEW,
                EnumTypes.CM_RECORD_STATUS.WP,
                EnumTypes.CM_RECORD_STATUS.WA,
                EnumTypes.CM_RECORD_STATUS.WCL,
                EnumTypes.CM_RECORD_STATUS.CLS
        };
        int indexOfCurrentStatus =  Arrays.asList(statusArray).indexOf(currentCmStatus);

        if(indexOfCurrentStatus < statusArray.length - 1) {
            nextStatus = statusArray[indexOfCurrentStatus + 1];
        }
        return nextStatus.getValue();
    }

    public String validateCmRecordProcessToNextStatus(Session session, String nextStatus, CmRecord cmRecord,
                                                       CmProcessStatusRequestDTO req, boolean noApprovalsExists, CmTypeHist typeHist) {
        switch (nextStatus) {
            case "WA":
                return validateCmRecordBeforeProcessingToWA(req, noApprovalsExists);
            case "WCL":
               return validateCmRecordBeforeProcessingToWCL(session, cmRecord);
            case "CLS":
                return validateCmRecordBeforeProcessingToCLS(cmRecord, typeHist);
            default:
                break;
        }
        return null;
    }

    private String validateCmRecordBeforeProcessingToWA(CmProcessStatusRequestDTO req, boolean noApprovalsExists) {
        if(noApprovalsExists && isNullorEmpty(req.getApprovalOrLoginId())) {
            return "REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS"; // special message that will prompt for reassign form
        }
        return null;
    }

    private String validateCmRecordBeforeProcessingToWCL(Session session, CmRecord cmRecord) {
        List<CmAppr> openApprovals = changeManagementDAO.getApprovalsForCmRecord(session, cmRecord.getCmsn(), cmRecord.getBusinessUnit(), true);
        if(!openApprovals.isEmpty()) {
            return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_CLOSURE_AS_ONE_OR_MORE_OPEN_APPROVALS_EXIST";
        }
        return null;
    }

    private String validateCmRecordBeforeProcessingToCLS(CmRecord cmRecord, CmTypeHist typeHist) {
        if(!"T".equals(cmRecord.getCmDocumentCompleted())) {
            return "THIS_DOCUMENT_CANNOT_BE_CLOSED_AS_CMP_DOCUMENT_COMPLETE_IS_NOT_CHECKED";
        }
        if("T".equals(typeHist.getReqlinkedCaClsBefCompCm())) {
            return validateCaCompletiongBeforeMovingToCls(cmRecord);
        }
        return null;
    }


    private String validateCaCompletiongBeforeMovingToCls(CmRecord cmRecord) {
        if(cmRecord.getCaNum() != null) {
            Correct caRecord = correctiveActionDAO.getCaRecordByCaNumber(cmRecord.getBusinessUnit(), cmRecord.getCaNum());
            if(caRecord != null && !"CLS".equals(caRecord.getCaStatus())) {
                return "THE_CM_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_CM_RECORD";
            }
        }
        return null;
    }


    private void populateProcessDateBasedOnStatus(CmRecord cmRecord, String status, Date currentDate) {
        EnumTypes.CM_RECORD_STATUS currentCmStatus = EnumTypes.CM_RECORD_STATUS.from(status);
        switch (currentCmStatus) {
            case WP:
                cmRecord.setProcessDateWp(currentDate);
                break;
            case WA:
                cmRecord.setProcessDateAppr(currentDate);
                break;
            case WCL:
                cmRecord.setProcessDateWcl(currentDate);
                break;
            case CLS:
                cmRecord.setProcessDateCls(currentDate);
                break;
            default: break;
        }
    }

    private void populateDataForNextCmStatus(Session session, CmRecord cmRecord, CmTypeHist typeHist,
                                              CmProcessStatusRequestDTO req,
                                              String nextStatus, List<CmTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = req.getReassignTo();
        switch (nextStatus) {
            case "WA":
                reassignGroupId = populateDataForWaitingApprovals(session, cmRecord, typeHist, req, approvalsList);
                break;
            case "WCL":
                reassignGroupId = populateDataForWaitingClosure(cmRecord, typeHist, req);
                break;
            default:
                break;
        }
        if (req.getIsCreateApprovalGroup()!= null && req.getIsCreateApprovalGroup()) {
            reassignGroupId = req.getCmWhoResp();
        }
        if (req.getForceLoginidUse() != null && req.getForceLoginidUse()) {
            reassignGroupId = req.getCmWhoResp();
        }
        if (isNullorEmpty(reassignGroupId)) {
            reassignGroupId = cmRecord.getCmWhoResp();
        }
        req.setReassignTo(reassignGroupId);
    }

    private String populateDataForWaitingApprovals(Session session, CmRecord cmRecord, CmTypeHist typeHist,
                                                   CmProcessStatusRequestDTO req,
                                                   List<CmTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = cmRecord.getCmWhoResp();
        List<CmAppr> cmApprList = new ArrayList<>();
        if (approvalsList == null) {
            approvalsList = new ArrayList<>();
        }
        if (approvalsList.isEmpty() && (!isNullorEmpty(req.getApprovalOrLoginId()) || "T".equals(typeHist.getAutoAssignAuthorWa()))) {
            CmTypeApprGroupRelDTO relation = new CmTypeApprGroupRelDTO();
            if (isNullorEmpty(req.getApprovalOrLoginId()) && "T".equals(typeHist.getAutoAssignAuthorWa())) {
                relation.setGroupId(cmRecord.getCmInspector());
            } else {
                relation.setGroupId(req.getApprovalOrLoginId());
            }
            approvalsList.add(relation);
        }
        long order = 1;
        for (CmTypeApprGroupRelDTO relation : approvalsList) {
            cmApprList.add(addNewRequirementInApqApprovals(session, cmRecord, relation.getGroupId(), order));
            order = order + 1;
        }

        reassignGroupId = "T".equals(typeHist.getAutoAssignAuthorWa()) ? cmRecord.getCmInspector()
                : !cmApprList.isEmpty() ? cmApprList.get(0).getPresp() : reassignGroupId;

        req.setCmApprList(cmApprList);
        return reassignGroupId;
    }

    private String populateDataForWaitingClosure(CmRecord cmRecord, CmTypeHist typeHist, CmProcessStatusRequestDTO req) {
        String reassignTo = req.getReassignTo();
        if ("T".equals(typeHist.getAutoAssignAuthorWcl())) {
            req.setReassignCmRecord(true);
            reassignTo = cmRecord.getCmInspector();
        }
        return reassignTo;
    }


    private CmAppr addNewRequirementInApqApprovals(Session session, CmRecord cmRecord, String groupOrLoginId, long asmntOrder) {
        CmAppr cmAppr = new CmAppr();
        cmAppr.setCmsn(cmRecord.getCmsn());
        cmAppr.setRevision(cmRecord.getCmRev());
        cmAppr.setBusinessUnit(cmRecord.getBusinessUnit());
        cmAppr.setPresp(groupOrLoginId);
        cmAppr.setAsmntOrder(asmntOrder);
        changeManagementDAO.saveObject(session, cmAppr);
        return cmAppr;
    }

    public Set<String> populateReassignFieldsAndSendEmail(CmRecord cmRecord, CmTypeHist typeHist,
                                                           String assignedTo, String ccLoginId, String comments,
                                                           boolean sendEmail, boolean isProcessing, List<CmAppr> cmApprList) throws  Exception {
        cmRecord.setCmWhoResp(assignedTo);
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(assignedTo, cmRecord.getBusinessUnit());
        cmRecord.setCmDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);

        Set<String> emailSentToLogins = new HashSet<>();
        if ("T".equals(typeHist.getResetEscIfReassign()) || isProcessing) {
            setEscalationFields(typeHist, cmRecord);
        }

        if (sendEmail ) {
            emailSentToLogins.addAll(
                    // sending emails in separate session
                    notificationTemplateService.writeEmailRecordForCm(cmRecord, typeHist.getNotifiTempltReassigned(), comments,
                                    assignedTo, ccLoginId, false, false, null, false)
                            .getRight()
            );
            if ("T".equals(typeHist.getActivateParallelEmails())) {
                for (CmAppr cmAppr : cmApprList) {
                    if (!cmAppr.getPresp().equals(assignedTo) && !emailSentToLogins.contains(cmAppr.getPresp())) {
                        // sending emails in separate session
                        emailSentToLogins.addAll(
                                notificationTemplateService.writeEmailRecordForCm(cmRecord, typeHist.getNotifiTempltReassigned(), comments,
                                                cmAppr.getPresp(), "", false, false, null, true)
                                        .getRight()
                        );
                    }
                }
            }
        }
        return emailSentToLogins;
    }

    private boolean isTaskPlansComplete(List<CmTaskPlan> cmTaskPlanList) {
        boolean allComplete = true;
        for(CmTaskPlan cmTaskPlan : cmTaskPlanList) {
            if(isNull(cmTaskPlan.getDateCompleted())) {
                allComplete = false;
                break;
            }
        }
        return allComplete;
    }

    public CmTaskPlanListResponseDTO saveCmTaskPlans(CmTaskPlanSaveRequestDTO req) throws Exception {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(req.getCmsn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CmTypeHist cmType = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);
        CmType cmTypeWithoutRevision = cmTypeDAO.getCmType(cmRecord.getCmType(), businessUnitList);
        List<CmTaskPlanDTO> cmTaskPlans = req.getCmTaskPlans();
        List<CmTaskPlan> cmTaskPlansFromDB = cmTaskPlanDAO.getCmTaskPlanListByCmsn(cmRecord.getBusinessUnit(), cmRecord.getCmsn());

        if (!isNull(cmTaskPlansFromDB)) {
            List<CmTaskPlan> taskPlansToDelete = new ArrayList<>();
            for (int i = 0; i < cmTaskPlansFromDB.size(); ++i) {
                boolean isFound = false;
                for (int j = 0; j < cmTaskPlans.size() && !isFound && cmTaskPlans.get(j).getTpsn() != 0; ++j) {
                    if (cmTaskPlansFromDB.get(i).getTpsn() == cmTaskPlans.get(j).getTpsn()) {
                        isFound = true;
                        cmTaskPlans.get(j).setIndex(i);
                        cmTaskPlans.get(j).setExistInDb("T");
                    }
                }
                if (isFound == false) {
                    taskPlansToDelete.add(cmTaskPlansFromDB.get(i));
                }
            }
            if (!taskPlansToDelete.isEmpty()) {
                cmTaskPlanDAO.deleteObjects(taskPlansToDelete);
            }
        }

        List<CmTaskPlan> responseTaskPlanList = new ArrayList<>();
        boolean priorTaskCompleted = false;
        CmTaskPlan priorTaskPlan = new CmTaskPlan();
        List<CmTaskPlan> planListToSave = new ArrayList<>();
        Date currentDate = dateUtils.getCurrentUTCDate();

        for (CmTaskPlanDTO taskPlanFromReq : cmTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean isAssignToUpdated = false;
            boolean taskCanBeCompleted = false;
            CmTaskPlan taskPlanToSave = new CmTaskPlan();

            if (isNew) {
                canSave = true;
                isAssignToUpdated = !isNullorEmpty(taskPlanFromReq.getAssignTo());

                updateTaskPlan(taskPlanFromReq, taskPlanToSave, cmType, req.getLoginId(), priorTaskPlan, taskCanBeCompleted);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                if("T".equals(cmTypeWithoutRevision.getRestrictTaskCompletion()) && !StringHelper.isNullorEmpty(req.getLoginId()) && !StringHelper.isNullorEmpty(taskPlanFromReq.getAssignTo()))
                {
                    if(req.getLoginId().equals(taskPlanFromReq.getAssignTo())){
                        taskCanBeCompleted = true;
                    }else{
                        List<GApprGroupsToLoginRel> apprGroupsToLoginRels = gApprovalGroupDAO.getApprovalGroupToLoginRelList(Arrays.asList(taskPlanFromReq.getAssignTo()), businessUnitList);
                        if(apprGroupsToLoginRels != null){
                            taskCanBeCompleted = apprGroupsToLoginRels.stream()
                                    .anyMatch(apgRel -> apgRel.getLoginid().equals(req.getLoginId()));
                        }
                    }
                }else if(StringHelper.isNullorEmpty(taskPlanFromReq.getAssignTo()) || "F".equals(cmTypeWithoutRevision.getRestrictTaskCompletion())){
                    taskCanBeCompleted = true;
                }


                CmTaskPlan taskPlanOrig = cmTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, cmType, req.getLoginId(), priorTaskPlan, taskCanBeCompleted);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);

                String[] excludedProperties = {"cmTaskPlanPk", "nextEscDate", "dateModified", "isResultTextRevised", "isTaskPlanTextRevised", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);
                

                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsResultTextRevised())) || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));
                isAssignToUpdated = !isNullorEmpty(taskPlanToSave.getAssignTo()) && !taskPlanToSave.getAssignTo().equals(taskPlanOrig.getAssignTo());
            }

            // Send email when previous task is completed
            if (priorTaskCompleted && "T".equals(cmType.getSendTaskEmailPrior())
                    && !isNullorEmpty(taskPlanToSave.getAssignTo()) && !"T".equals(taskPlanToSave.getTaskComplete())) {
                notificationTemplateService.writeEmailRecordForCm(cmRecord, cmType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, true, taskPlanToSave, false);
            }

            if("T".equals(taskPlanFromReq.getTaskCompleting()) && !taskCanBeCompleted){
                responseTaskPlanList.add(taskPlanToSave);
                response.setMessage("CM_TASK_PLAN_COMPLETION_FAILED_MSG");
                continue;
            }
            
            // Bug 2555762 fix: Authorization check for reopening tasks
            // Prevent unauthorized users from reopening tasks when restrictTaskCompletion is enabled
            if("T".equals(taskPlanFromReq.getTaskReopening()) && !taskCanBeCompleted){
                responseTaskPlanList.add(taskPlanToSave);
                response.setMessage("CM_TASK_PLAN_COMPLETION_FAILED_MSG");
                continue;
            }

            // Bug 2555762 fix: Authorization check for reopening tasks
            // Prevent unauthorized users from reopening tasks when restrictTaskCompletion is enabled
            if("T".equals(taskPlanFromReq.getTaskReopening()) && !taskCanBeCompleted){
                responseTaskPlanList.add(taskPlanToSave);
                response.setMessage("CM_TASK_PLAN_COMPLETION_FAILED_MSG");
                continue;
            }

            if (!isNull(taskPlanToSave.getDateCompleted()) && !taskPlanToSave.getPercentComplete().equals(new BigDecimal(100)) && taskCanBeCompleted) {
                taskPlanToSave.setPercentComplete(BigDecimal.valueOf(100));
                canSave = true;
            }

            //(canSave && taskComplete && taskCanBeCompleted) || (canSave && isAssignToUpdated) || (canSave && isNew)

            if(canSave){
                taskPlanToSave.setRevision(taskPlanToSave.getRevision() + 1);
                taskPlanToSave.setWhoModified(req.getLoginId());
                taskPlanToSave.setDateModified(currentDate);
                planListToSave.add(taskPlanToSave);

                // OLD EMAIL CODE - Disabled to prevent individual emails per task
                // Now using bulk email via TaskPlanService.sendTaskPlanAssigneeEmailForCm()
                // which groups tasks by assignee and sends one email per person
                // sendEmailOnAssignToChange(taskPlanToSave, cmRecord, cmType, isAssignToUpdated);
            }

            priorTaskCompleted = "T".equals(taskPlanFromReq.getTaskCompleting());
            priorTaskPlan = taskPlanToSave;
            responseTaskPlanList.add(taskPlanToSave);
        }



        cmTaskPlanDAO.saveOrUpdateCmTaskPlanList(planListToSave);

        response.setCmTaskPlanList(responseTaskPlanList);
        return response;
    }

    private void updateTaskPlan(CmTaskPlanDTO taskPlanFromReq, CmTaskPlan taskPlanOrig, CmTypeHist cmType, String loginId, CmTaskPlan priorTaskPlan, boolean taskCanBeCompleted) {
        Date dateToday = dateUtils.getCurrentUTCDate();

        // Clear escalation fields on clear of assignedTo field
        if (isNullorEmpty(taskPlanFromReq.getAssignTo()) && !isNullorEmpty(taskPlanOrig.getAssignTo())) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
        }

        // Clear last escalation id on assignedTo field change
        if (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && !taskPlanFromReq.getAssignTo().equals(taskPlanOrig.getAssignTo())) {
            taskPlanFromReq.setLastEscLoginid(null);
        }

        // set new escalation date on assignedTo value change
        if ((!isNullorEmpty(taskPlanFromReq.getAssignTo()) && !taskPlanFromReq.getAssignTo().equals(taskPlanOrig.getAssignTo())) &&
                (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && cmType.getEscNotifyWp() != null) {
            Date indexDate = taskPlanFromReq.getDateExtended() != null ? taskPlanFromReq.getDateExtended() : taskPlanFromReq.getDateActionDue();
            taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
        }

        // Clear last escalation fields on task completion
        if ("T".equals(taskPlanFromReq.getTaskCompleting()) && taskCanBeCompleted) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("T");
            taskPlanFromReq.setPercentComplete(BigDecimal.valueOf(100));
            taskPlanFromReq.setDateCompleted(dateToday);
            taskPlanFromReq.setCompletedBy(loginId);
        }

        // Bug 2555762 fix: Clear completed date and completed by field on reopening
        // Only allow reopening if user has authorization (mirrors completing logic above)
        if ("T".equals(taskPlanFromReq.getTaskReopening()) && taskCanBeCompleted) {
            taskPlanFromReq.setCompletedBy(null);
            taskPlanFromReq.setDateCompleted(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("F");
            taskPlanFromReq.setPercentComplete(BigDecimal.ZERO);
            if (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && cmType.getEscNotifyWp() != null) {
                Date indexDate = taskPlanFromReq.getDateExtended() != null ? taskPlanFromReq.getDateExtended() : taskPlanFromReq.getDateActionDue();
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }

        if ("T".equals(priorTaskPlan.getTaskComplete()) && "F".equals(taskPlanFromReq.getTaskComplete()) && taskPlanFromReq.getDaysRequired() > 0) {
            taskPlanFromReq.setDateActionDue(nextDateInRange.calculateNextDate(priorTaskPlan.getDateCompleted(), (int) taskPlanFromReq.getDaysRequired(), taskPlanFromReq.getBusinessUnit()));
            if (cmType.getEscNotifyWp() != null) {
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(taskPlanFromReq.getDateActionDue(), cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }
    }

    private void updateTaskPlanMemoText(CmTaskPlanDTO taskPlan, boolean isNew) {
        if ("T".equals(taskPlan.getIsTaskPlanTextRevised())) {
            String memoText = taskPlan.getTaskPlanText();
            if (isNew) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("G");
                memoReq.setMtsn(taskPlan.getTaskPlanMtsn());
                memoReq.setrStatus("A");
                memoText = memoService.getMemoText(memoReq, taskPlan.getBusinessUnit()).getMemoHtml();
                taskPlan.setTaskPlanMtsn(0L);
            }
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("CM", taskPlan.getBusinessUnit(), memoText, taskPlan.getTaskPlanMtsn()));
        }
        if ("T".equals(taskPlan.getIsResultTextRevised())) {
            taskPlan.setResultMtsn(memoService.saveMemo("CM", taskPlan.getBusinessUnit(), taskPlan.getTaskResultText(), taskPlan.getResultMtsn()));
        }
    }

    public void sendEmailOnAssignToChange(CmTaskPlan taskPlan, CmRecord cmRecord, CmTypeHist cmType, boolean isAssignToUpdated) throws Exception {
        sendEmailOnAssignToChange(null, taskPlan, cmRecord, cmType, isAssignToUpdated);
    }

    public void sendEmailOnAssignToChange(Session session, CmTaskPlan taskPlan, CmRecord cmRecord, CmTypeHist cmType, boolean isAssignToUpdated) throws Exception {

        // Send email on assignedTo
        if (!isNull(cmRecord) && isAssignToUpdated && "T".equals(cmType.getSendTaskEmailAssigned())) {
            if (isNull(session)) {
                notificationTemplateService.writeEmailRecordForCm(cmRecord, cmType.getNotifiTempltReassigned(),
                        "", taskPlan.getAssignTo(), "", false, true, taskPlan, false);
            } else {
                notificationTemplateService.writeEmailRecordForCm(session, cmRecord, cmType.getNotifiTempltReassigned(),
                        "", taskPlan.getAssignTo(), "", false, true, taskPlan, false);
            }
        }
    }

    public CmApprovalsListResponseDTO getCmApprovalsList(CmApprovalsListRequestDTO request) {
        CmApprovalsListResponseDTO response = new CmApprovalsListResponseDTO();
        List<CmAppr> approvalsList = changeManagementDAO.getCmApprovalsList(request.getCmsn(), request.getBusinessUnit());
        response.setCmApprList(approvalsList);
        return response;
    }

    public CmApprovalsCreateOrUpdateResponseDTO createOrUpdateCmApproval(CmApprovalsCreateOrUpdateRequestDTO request) throws Exception {
        CmApprovalsCreateOrUpdateResponseDTO response = new CmApprovalsCreateOrUpdateResponseDTO();
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(request.getCmAppr().getCmsn(), request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CmAppr cmAppr = request.getCmAppr();
        if (request.getCmAppr().getCmApprPk() == 0) {
            //new approval row
            List<CmAppr> existingRecord = changeManagementDAO.getCmApprovalsByPresp(cmAppr.getCmsn(), cmAppr.getPresp(), cmAppr.getBusinessUnit());
            if (existingRecord.stream().filter(row -> isNullorEmpty(row.getApprovalStatus())).count() >= 1) {
                response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                return response;
            }
            List<CmAppr> existingApprovalsRows = changeManagementDAO.getCmApprovalsList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
            for(CmAppr approvalRow : existingApprovalsRows) {
                //As new row will be prepended, all the other rows need to be updated to have incremented order
                approvalRow.setAsmntOrder(approvalRow.getAsmntOrder() + 1);
            }
            cmAppr.setRevision(cmRecord.getCmRev());
            existingApprovalsRows.add(cmAppr);
            changeManagementDAO.saveOrUpdateObjects(existingApprovalsRows);
        } else {
            boolean updateCmRecord = false;
            if ("REJ".equals(cmAppr.getApprovalStatus())) {
                String[] exclude = {"approvedby", "approvalStatus", "datetimeAppr", "revision", "cmApprPk"};
                CmAppr cmApprNew = new CmAppr();
                BeanUtils.copyProperties(cmAppr, cmApprNew, exclude);
                cmApprNew.setRevision(cmRecord.getCmRev());
                updateCmRecord = true;
                changeManagementDAO.saveOrUpdate(cmApprNew);
            }
            Date now = dateUtils.getCurrentUTCDate();
            cmAppr.setDatetimeAppr(now);
            cmAppr.setApprovedby(userInfo.getLoginId());
            changeManagementDAO.saveOrUpdate(cmAppr);
            if (!cmAppr.getApprovalStatus().equals("REJ")) {
                CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);
                if (!isNullorEmpty(request.getReassignTo())) {
                    List<CmAppr> cmApprList = changeManagementDAO.getCmApprovalsList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
                    populateReassignFieldsAndSendEmail(cmRecord, typeHist, request.getReassignTo(), null, null, true, false, cmApprList);
                    updateCmRecord = true;
                }
            }
            if(updateCmRecord) {
                changeManagementDAO.saveOrUpdateCmRecord(prepareCmRecordForSaving(cmRecord, userInfo.getLoginId(), now));
                response.setCmRecord(cmRecord);
            }
        }
        response.setCmApprList(changeManagementDAO.getCmApprovalsList(cmRecord.getCmsn(), cmRecord.getBusinessUnit()));
        return response;
    }

    public CmApprovalsListResponseDTO saveCmApprovalList(CmApprovalsListSaveRequestDTO request) {
        CmApprovalsListResponseDTO response = new CmApprovalsListResponseDTO();
        changeManagementDAO.saveOrUpdateObjects(request.getCmApprList());
        response.setCmApprList(changeManagementDAO.getCmApprovalsList(request.getCmsn(),request.getBusinessUnit()));
        return response;
    }

    public CmApprovalCommentsAttachResponseDTO updateCmApprovalCommentsAndAttach(CmApprovalCommentsAttachRequestDTO request) {
        CmApprovalCommentsAttachResponseDTO response = new CmApprovalCommentsAttachResponseDTO();
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(request.getCmsn(), request.getBusinessUnit());
        if (request.getCommentsText() != null) {
            cmRecord.setApprovalMtsn(memoService.saveMemo("CM", request.getBusinessUnit(), request.getCommentsText(), request.getCommentsMtsn()));
            cmRecord.setIsApprovalTextRevised("T");
        }
        if (request.getAttachGrp() != null) {
            cmRecord.setAttachGrpAppr(request.getAttachGrp());
        }
        changeManagementDAO.saveOrUpdateCmRecord(prepareCmRecordForSaving(cmRecord, userInfo.getLoginId(), dateUtils.getCurrentUTCDate()));
        response.setCmRecord(cmRecord);
        return response;
    }

    public CmEngChngReqRelListResponseDTO getCmEngChngReqRelList(CmEngChngReqRelListRequestDTO req) throws Exception {
        CmEngChngReqRelListResponseDTO response = new CmEngChngReqRelListResponseDTO();
        List<Long> elementIdList = req.getElementIdList();

        List<CmEngChngReqRelDTO> cmEngChngReqRelList = changeManagementDAO.getCmEngChngReqRelList(req.getCmsn(), req.getBusinessUnit());

        if (cmEngChngReqRelList != null && !cmEngChngReqRelList.isEmpty()) {
            // preparing customData for each record
            Map<String, CmCustomData> customDataMapByElementIdRelPk = new HashMap<>();
            if (!elementIdList.isEmpty()) {
//                List<Long> cmEngChngReqRelPkList = cmEngChngReqRelList.stream().map(CmEngChngReqRel::getCmEngChngReqRelPk).toList();
//                List<CmCustomData> customDataList = customElementDAO.getCmCustomElementsDataList(
//                        req.getCmsn(),
//                        req.getScreenName(),
//                        elementIdList,
//                        cmEngChngReqRelPkList,
//                        req.getBusinessUnit()
//                );
//
//                if (customDataList != null && !customDataList.isEmpty()) {
//                    for (CmCustomData customData : customDataList) {
//                        String key = customData.getElementId() + "." + customData.getCmEngChngReqRelPk();
//                        customDataMapByElementIdRelPk.put(key, customData);
//                    }
//                }
            }

            for (CmEngChngReqRelDTO cmEngChngReqRel : cmEngChngReqRelList) {
                Map<Long, CmCustomData> customDataMapByElementId = new HashMap<>();
                for (Long elementId : elementIdList) {
                    String key = elementId + "." + cmEngChngReqRel.getCmEngChngReqRelPk();
                    CmCustomData cmCustomData = customDataMapByElementIdRelPk.get(key);
                    if (cmCustomData == null) {
                        cmCustomData = new CmCustomData();
                    }
                    customDataMapByElementId.put(elementId, cmCustomData);
                }
                cmEngChngReqRel.setCustomElementDataMap(customDataMapByElementId);
            }
        }

        response.setCmEngChngReqRelList(cmEngChngReqRelList);

        return response;
    }

    @Transactional
    public CmEngChngReqRelSaveDeleteResponseDTO saveDeleteEngChngReqRelRecord(CmEngChngReqRelSaveDeleteRequestDTO req) throws Exception {
        CmEngChngReqRelSaveDeleteResponseDTO response = new CmEngChngReqRelSaveDeleteResponseDTO();

        Session session = sessionFactory.getCurrentSession();
        CmEngChngReqRelDTO cmEngChngReqRelFromRequest = req.getCmEngChngReqRel();

        Date currentDate = dateUtils.getCurrentUTCDate();
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(cmEngChngReqRelFromRequest.getCmsn(), req.getBusinessUnit());
        CmEngChngReqRel cmEngChngReqRel = new CmEngChngReqRel();
        BeanUtils.copyProperties(cmEngChngReqRelFromRequest, cmEngChngReqRel);
        CmEngChngReqRel previousCmEngChngReqRel = null;
        if (cmEngChngReqRel.getCmEngChngReqRelPk() != 0) {
            previousCmEngChngReqRel = changeManagementDAO.getCmEngChngReqRelByPk(cmEngChngReqRel.getCmEngChngReqRelPk());
        }
        DmDocument deassociatedCmLinkFromDmDocument = null;
        boolean removeCmRefFromDmDoc = false;
        if (isDmNumChnagedFromPreviousDmNum(previousCmEngChngReqRel, cmEngChngReqRel, "T".equals(req.getIsDeleting()))) {
            deassociatedCmLinkFromDmDocument = dmDocumentDAO.getDmDocument(previousCmEngChngReqRel.getBusinessUnit(), previousCmEngChngReqRel.getDmNum());
            removeCmRefFromDmDoc = isValidToRemoveCmRecordRefFromDmDoc(cmRecord, deassociatedCmLinkFromDmDocument);
        }
        DmDocument dmDocument = null;
        if (cmEngChngReqRel.getDmNum() != null) {
            dmDocument = dmDocumentDAO.getDmDocument(cmEngChngReqRel.getBusinessUnit(),
                    cmEngChngReqRel.getDmNum() == null ? 0 : cmEngChngReqRel.getDmNum());
        }

        if ("T".equals(req.getIsDeleting())) {
            changeManagementDAO.deleteObject(session, cmEngChngReqRel);
        } else {
            cmEngChngReqRel.setWhoModified(userInfo.getLoginId());
            cmEngChngReqRel.setDateModified(currentDate);
            cmEngChngReqRel.setRevision(cmEngChngReqRel.getRevision() + 1);

            changeManagementDAO.saveOrUpdate(session, cmEngChngReqRel);

            // saving the hist record
            CmEngChngReqRelHist cmEngChngReqRelHist = new CmEngChngReqRelHist();
            BeanUtils.copyProperties(cmEngChngReqRel, cmEngChngReqRelHist);
            changeManagementDAO.saveObject(session, cmEngChngReqRelHist);

            Map<Long, CmCustomData> customDataMapByElementId = new HashMap<>();
            for (Map.Entry<Long, CmCustomData> entry : cmEngChngReqRelFromRequest.getCustomElementDataMap().entrySet()) {
                CmCustomData customData = entry.getValue();
                customData.setCmCustomDataPk(0);
                customData.setCmEngChngReqRelPk(cmEngChngReqRel.getCmEngChngReqRelPk());
                customData.setCmsn(cmEngChngReqRel.getCmsn());
                customData.setWhoModified(userInfo.getLoginId());
                customData.setDateModified(currentDate);
                customData.setRevision(customData.getRevision() + 1);

                customElementDAO.saveOrUpdate(session, customData);

                customDataMapByElementId.put(entry.getKey(), customData);
            }

            BeanUtils.copyProperties(cmEngChngReqRel, cmEngChngReqRelFromRequest);
            cmEngChngReqRelFromRequest.setCustomElementDataMap(customDataMapByElementId);

            response.setCmEngChngReqRel(cmEngChngReqRelFromRequest);
        }

        cmRecord.setWhoModified(userInfo.getLoginId());
        cmRecord.setDateModified(currentDate);
        cmRecord.setRevision(cmRecord.getRevision() + 1);

        changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);
        // Remove Cm Record link from deassociatedCmLinkFromDmDocument, becaue this dm document is removed from cmEngChngReqRel.
        if (removeCmRefFromDmDoc) {
            associateCmRecordWithDmDocument(session, cmRecord, deassociatedCmLinkFromDmDocument, true);
        }
        if (isEligibleToAssociateDmDocWithCmRecord(dmDocument) && !"T".equals(req.getIsDeleting())) {
            associateCmRecordWithDmDocument(session, cmRecord, dmDocument, false);
        }

        response.setCmRecord(cmRecord);

        return response;
    }

    @Transactional
    public CmCreateOrUpdateResponseDTO reassignCmRecord(ReassignCmRequestDTO req) throws Exception {
        CmCreateOrUpdateResponseDTO response = new CmCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        CmPwadmin cmPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), CmPwadmin.class);
        if ("T".equals(cmPwAdmin.getAlwReassign())) {
            CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(session, req.getCmsn(), req.getBusinessUnit());
            CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(session, cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
            if ("T".equals(typeHist.getForceReassignComment()) && isNullorEmpty(req.getReassignCommentText())) {
                response.setMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();

                prepareCmRecordForSaving(cmRecord, userInfo.getLoginId(), currentDate);
                cmRecord.setLastEscLoginid(null);

                List<CmAppr> cmApprList = changeManagementDAO.getApprovalsForCmRecord(session, cmRecord.getCmsn(), cmRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(typeHist.getUseEmailForCm()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                populateReassignFieldsAndSendEmail(cmRecord, typeHist, req.getNewCmWhoResp(), req.getCcLoginId(),
                        req.getReassignCommentText(), sendEmail, false, cmApprList);

                changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);

                updateActionHistory(session, cmRecord, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), cmRecord.getCmStatus(),
                        cmRecord.getCmStatus(), req.getReassignCommentText(), 0L);

                session.flush();

                response.setCmData(getCmDataForCmRecord(session, cmRecord, typeHist, buList));
                response.setCmListRow(getCmListResultDTOForCmsn(session, cmRecord, req.getConditions(), cmRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    public CmListForEscResponseDTO getCmListForEscCm(CmListEscalationRequestDTO request) {
        CmListForEscResponseDTO response = new CmListForEscResponseDTO();
        List<String> buList = Arrays.asList(request.getBusinessUnit());
        String allowQueryLbuCodeMaint = userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint();
        if ("T".equals(allowQueryLbuCodeMaint)) {
            buList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        }
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("CMTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setCmList(new ArrayList<>());
                return response;
            }
        }
        if(request.getSelectedCMType() == null || request.getSelectedCMType().isEmpty()) {
            List<CmType> types = cmEscalationDAO.getCmTypeListForBU(buList, editAllowedTypeList);
            List<String> typeList = new ArrayList<>();
            for (CmType item : types) {
                typeList.add(item.getType());
            }
            request.setSelectedCMType(typeList);
        }
        List<CmRecord> getCmListForEscCm = cmEscalationDAO.getCmListForEscCm(request, buList);
        response.setCmList(getCmListForEscCm);

        return response;
    }

    public CmTypeListResponseDTO getCmTypeListForEscCm(BaseRequestDTO request) {
        CmTypeListResponseDTO responseDTO = new CmTypeListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("CMTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                responseDTO.setCmTypeList(new ArrayList<>());
                return responseDTO;
            }
        }
        responseDTO.setCmTypeList(cmEscalationDAO.getCmTypeListForBU(buList, editAllowedTypeList));
        return responseDTO;
    }

    @Transactional
    public CmListForEscResponseDTO saveCmEscalationData(SaveCmEscalationDataRequestDTO request) throws Exception {
        CmListForEscResponseDTO response;
        CmListEscalationRequestDTO req = new CmListEscalationRequestDTO();

        request.getCmRecord().setDateModified(dateUtils.getCurrentUTCDate());
        request.getCmRecord().setWhoModified(userInfo.getLoginId());

        Session session = sessionFactory.getCurrentSession();
        changeManagementDAO.saveOrUpdateCmRecord(session,request.getCmRecord());

        PropertyHelper.copyProperties(request, req);
        req.setSelectedCMStatus(request.getSelectedStatus());
        req.setSelectedCMType(request.getCmType());
        response = getCmListForEscCm(req);

        return response;
    }

    public CmVoidListResponseDTO getCmVoidList(CmVoidListRequestDTO request) {
        CmVoidListResponseDTO response = new CmVoidListResponseDTO();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> cmTypesToView = allowDenyMap.get("CMTypesView");
        List<String> cmTypesToEdit = allowDenyMap.get("CMTypesEdit");
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<CmVoidDTO> cmVoidRecords = changeManagementDAO.getCmVoidList(request,cmTypesToView, activeBySiteCode);
        HashSet<String> cmTypesAvailableToViewOnly = new HashSet<>();
        cmTypesAvailableToViewOnly.addAll(cmTypesToView);
        cmTypesAvailableToViewOnly.removeAll(cmTypesToEdit);

        for (CmVoidDTO cmRecord : cmVoidRecords) {
            if (cmTypesAvailableToViewOnly.contains(cmRecord.getCmType())) {
                cmRecord.setCMVoidRecordViewOnly(Boolean.TRUE);
            } else {
                cmRecord.setCMVoidRecordViewOnly(Boolean.FALSE);
            }
        }
        response.setCmList(cmVoidRecords);
        return response;
    }

    @Transactional
    public ResultDTO voidCmDocument(CmVoidRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        CmTypeHist cmType = cmTypeDAO.getCmTypeHistByRevision(req.getCmType(), req.getTypeRev(), businessUnitList);

        if (!checkVoidAllowedForCmStatus(req.getCmStatus(), cmType)) {
            response.setSuccess(false);
            response.setMessage("CM_TYPE_VOID_STATUS_WARN");
            return response;
        }

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getCmsn(), "CM", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        CmAging lastCmAgingRecord = changeManagementDAO.getCmActionHistoryLatest(req.getCmsn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        long delay = agingService.calcAgingDelay(lastCmAgingRecord.getActionDate(), now, req.getBusinessUnit());
        Session session = sessionFactory.getCurrentSession();
        try {
            CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(req.getCmsn(), req.getBusinessUnit());
            long planNumber = ((cmRecord.getPlanNumber() == null) ? 0L: cmRecord.getPlanNumber());
            long planRevision = ((cmRecord.getPlanRevision() == null) ? 0L: cmRecord.getPlanRevision());
            GManufacturingPlan referenceMfgPlan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision,businessUnitList, null);
            if(!isNull(referenceMfgPlan)) {
                referenceMfgPlan.setCmRecordPk(null);
                referenceMfgPlan.setAuditRevision(referenceMfgPlan.getAuditRevision() + 1);
                referenceMfgPlan.setWhoModified(userInfo.getLoginId());
                referenceMfgPlan.setDateModified(dateUtils.getCurrentUTCDate());
                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(referenceMfgPlan, null);
            }
            cmRecord.setCmStatus("VD");
            cmRecord.setWhoModified(userInfo.getLoginId());
            cmRecord.setDateModified(now);
            cmRecord.setRevision(cmRecord.getRevision()+1);

            changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);

            // save memo text if present
            long mtsn = memosDAO.updateMemo(session,"CM", req.getVoidComment(), req.getBusinessUnit(), 0L);

            agingDAO.saveAgingInfo("CM", req.getCmsn(), lastCmAgingRecord.getAfterStat(), "VD", lastCmAgingRecord.getAfterResp(),
                    lastCmAgingRecord.getAfterDept(), lastCmAgingRecord.getRevision(), userInfo.getLoginId(), req.getBusinessUnit(),
                    now, lastCmAgingRecord.getActionDate(), mtsn, delay, req.getVoidAttachmentGrp(), session);

            session.flush();
            response.setSuccess(true);
        } catch (Throwable e) {
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getCmsn(), "CM", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    private boolean checkVoidAllowedForCmStatus(String cmStatus, CmTypeHist cmType) {
        boolean isValid = false;
        if("NEW".equals(cmStatus) && "T".equals(cmType.getAlwVdFromNew())){
            isValid = true;
        } else if("WP".equals(cmStatus) && "T".equals(cmType.getAlwVdFromWp())){
            isValid = true;
        } else if("WA".equals(cmStatus) && "T".equals(cmType.getAlwVdFromWa())){
            isValid = true;
        } else if("WCL".equals(cmStatus) && "T".equals(cmType.getAlwVdFromWcl())){
            isValid = true;
        } else if("CLS".equals(cmStatus) && "T".equals(cmType.getAlwVdFromCls())){
            isValid = true;
        }

        return isValid;
    }

    @Transactional
    public CmCreateOrUpdateResponseDTO reverseCmRecord(CmReverseRequestDTO req) throws Exception {
        CmCreateOrUpdateResponseDTO response = new CmCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CmPwadmin cmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), CmPwadmin.class);
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(req.getCmsn(), req.getBusinessUnit());

        String currentStatus = cmRecord.getCmStatus();
        String newStatus = req.getReverseToStatus();

        if(isReverseAllowed(cmPwAdmin, cmRecord) && !isNullorEmpty(newStatus)) {
            CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReverseComment()) && isNullorEmpty(req.getComments())) {
                response.setMessage("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();

                prepareCmRecordForSaving(cmRecord, userInfo.getLoginId(), currentDate);

                cmRecord.setCmStatus(newStatus);
                cmRecord.setCmRev(IncRevLetter(cmRecord.getCmRev()));
                setEscalationFields(typeHist, cmRecord);
                clearProcessDateUntilStatus(cmRecord, newStatus);

                changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);
                updateActionHistory(session, cmRecord, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), newStatus,
                        currentStatus, req.getComments(), 0L);

                session.flush();

                if ("T".equals(typeHist.getUseEmailForCm())) {
                    notificationTemplateService.sendCmSubscriptionEmailsWhileProcessing(cmRecord, req.getComments(), newStatus, null);
                }

                response.setCmData(getCmDataForCmRecord(session, cmRecord, typeHist, buList));
                response.setCmListRow(getCmListResultDTOForCmsn(session, cmRecord, req.getConditions(), cmRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    private boolean isReverseAllowed(CmPwadmin cmPwadmin, CmRecord cmRecord) {
        return !("VD".equals(cmRecord.getCmStatus()) || "NEW".equals(cmRecord.getCmStatus()))
                && (("T".equals(cmPwadmin.getAlwReverseRevisionOther()) && !"CLS".equals(cmRecord.getCmStatus()))
                || ("T".equals(cmPwadmin.getAlwReverseRevisionClose()) && "CLS".equals(cmRecord.getCmStatus())));
    }

    private void clearProcessDateUntilStatus(CmRecord cmRecord, String status) {
        switch (status) {
            case "NEW":
                cmRecord.setProcessDateWp(null);
            case "WP":
                cmRecord.setProcessDateAppr(null);
            case "WA":
                cmRecord.setProcessDateWcl(null);
            case "WCL":
                cmRecord.setProcessDateCls(null);
                break;
            default:
                break;
        }
    }

    public CmTypeToRptTypeRelListResponseDTO getCmTypeToRptTypeRelList(BaseRequestDTO req) {
        CmTypeToRptTypeRelListResponseDTO response = new CmTypeToRptTypeRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setCmTypeToCmProcessReportList(changeManagementDAO.getCmTypeToRptTypeRelList(businessUnits));
        return response;
    }

   public CmChangeInfoForReportResponseDTO getCmChangeInfoForReport(BaseRequestDTO request) {
        CmChangeInfoForReportResponseDTO response = new CmChangeInfoForReportResponseDTO();
        response.setChangeClassificationList(getCmChangeClassificationList(request.getBusinessUnit()));
        response.setChangeDispositionList(getCmChangeDispositionList(request.getBusinessUnit()));
        response.setChangePriorityList(getCmChangePriorityList(request.getBusinessUnit()));
        return response;
    }

    public List<String> getCmChangeClassificationList(String businessUnit) {
        List<String> changeClassificationsList = new ArrayList<>();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<CmChangeClassification> listOfCmChangeClassification = cmChangeClassificationDAO.getChangeClassifications("", "", "A", businessUnits);
        if(!isNull(listOfCmChangeClassification) && listOfCmChangeClassification.size() > 0) {
            changeClassificationsList = listOfCmChangeClassification.stream()
                    .map(CmChangeClassification::getChangeClassification)
                    .distinct()
                    .sorted()
                    .collect(Collectors.toList());
        }
        return  changeClassificationsList;
    }

    public List<String> getCmChangeDispositionList(String businessUnit) {
        List<String> changeDispositionList = new ArrayList<>();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<CmChangeDisposition> listOfCmChangeDisposition = cmChangeDispositionDAO.getChangeDispositions("", "", "A", businessUnits);
        if(!isNull(listOfCmChangeDisposition) && listOfCmChangeDisposition.size() > 0) {
            changeDispositionList = listOfCmChangeDisposition.stream()
                    .map(CmChangeDisposition::getChangeDisposition)
                    .distinct()
                    .sorted()
                    .collect(Collectors.toList());
        }
        return  changeDispositionList;
    }

    public List<String> getCmChangePriorityList(String businessUnit) {
        List<String> changePriorityList= new ArrayList<>();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<CmChangePriority> listOfCmChangePriority = cmChangePriorityDAO.getChangePrioritys("", "", "A", businessUnits);
        if(!isNull(listOfCmChangePriority) && listOfCmChangePriority.size() > 0) {
            changePriorityList = listOfCmChangePriority.stream()
                    .map(CmChangePriority::getChangePriority)
                    .distinct()
                    .sorted()
                    .collect(Collectors.toList());
        }

        return  changePriorityList;
    }

    public ReportResponseDTO getCmTrackingReport(CmTrackingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "cmTrackingReport" + File.separator + "cmTrackingReport.jasper";
        response = fillCmTrackingReport(compiledReportFilePath, req);
        return response;
    }

    private ReportResponseDTO fillCmTrackingReport(String compiledReportFilePath, CmTrackingReportRequestDTO req) throws Exception {

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");

        Map parameters = new HashMap();
        parameters.put("reportTime", sdfLong.format(new Date()));
        parameters.put("businessUnit", req.getBusinessUnit());
        byte headerImageByteArray[] = userInfo.getReportHeaderImage();
        if (headerImageByteArray != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(headerImageByteArray);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<CmTrackingReportResultDTO> cmRecordList = changeManagementDAO.getCmRecordsForTrackingReport(buList, req, activeBySiteCode);
        JRBeanCollectionDataSource cmRecord = new JRBeanCollectionDataSource(cmRecordList);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, cmRecord);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "CmTrackingReport.pdf");
        return response;
    }

    public boolean isDmNumChnagedFromPreviousDmNum(CmEngChngReqRel previousCmEngChngReqRel, CmEngChngReqRel cmEngChngReqRel, boolean isDeleting) {
        return  previousCmEngChngReqRel != null && previousCmEngChngReqRel.getDmNum() != null
                && (cmEngChngReqRel.getDmNum() == null || !previousCmEngChngReqRel.getDmNum().equals(cmEngChngReqRel.getDmNum()) || isDeleting);
    }

    public boolean isEligibleToAssociateDmDocWithCmRecord(DmDocument dmDocument) {
        return dmDocument != null && (dmDocument.getCmRecordPk() == null || dmDocument.getCmRecordPk() == 0);
    }

    public boolean isValidToRemoveCmRecordRefFromDmDoc(CmRecord cmRecord, DmDocument dmDocument) {
        return dmDocument != null && dmDocument.getCmRecordPk() != null && dmDocument.getCmRecordPk() != 0
                && dmDocument.getCmRecordPk().equals(cmRecord.getCmRecordPk());
    }

    public void associateCmRecordWithDmDocument(Session session, CmRecord cmRecord, DmDocument dmDocument, boolean removeCmRefFromDmDoc) throws Exception {
        if (dmDocument != null) {
            dmDocument.setCmRecordPk(removeCmRefFromDmDoc ? null : cmRecord.getCmRecordPk());
            dmDocument.setRevision(dmDocument.getRevision() + 1);
            dmDocument.setWhoModified(userInfo.getLoginId());
            dmDocument.setDateModified(dateUtils.getCurrentUTCDate());
            dmDocumentDAO.saveDmDocument(dmDocument, session);
        }
    }

    public ApprovalGroupResponseDTO getNextStatusAssignTo(CmProcessToNextStatusRequestDTO req) throws Exception{
        ApprovalGroupResponseDTO response = new ApprovalGroupResponseDTO();
        String approvalGroup = "";
        CmRecord cmRecordObj = changeManagementDAO.getCmRecordByCmsn(req.getCmsn(), req.getBusinessUnit());
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecordObj.getCmType(), cmRecordObj.getTypeRev(), buList);
        if("T".equals(typeHist.getAutoAssignAuthorWa())) {
            response.setApprovalGroup(approvalGroup);
            return response;
        }
        EnumTypes.CM_RECORD_STATUS originalStatus = EnumTypes.CM_RECORD_STATUS.valueOf(cmRecordObj.getCmStatus().toUpperCase());
        EnumTypes.CM_RECORD_STATUS finalStatus = originalStatus.getNext();
        CmProcessToNextStatusResponseDTO approvalGroupCheck = new CmProcessToNextStatusResponseDTO();
        if(finalStatus == EnumTypes.CM_RECORD_STATUS.WA) {
            approvalGroupCheck = checkForApprovalGrp(cmRecordObj, req);
        }

        switch (finalStatus) {
            case WA:
                if(approvalGroupCheck != null
                        && approvalGroupCheck.getApprovalGroups() != null
                        && approvalGroupCheck.getApprovalGroups().size() > 0) {
                    approvalGroup = approvalGroupCheck.getApprovalGroups().get(0).getGroupId();
                }
                break;
            default:
                approvalGroup = "";
        }

        response.setApprovalGroup(approvalGroup);

        return response;
    }

    private CmProcessToNextStatusResponseDTO checkForApprovalGrp(CmRecord cmRecord, CmProcessToNextStatusRequestDTO req) throws Exception {
        CmProcessToNextStatusResponseDTO cmProcessToNextStatusResponseDTO = new CmProcessToNextStatusResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(cmRecord.getBusinessUnit());
        List<CmApprovals> approvalGroups = cmTypeDAO.getCmApprovalGroups(cmRecord.getCmType(), businessUnitList);
        if((isNull(approvalGroups)|| approvalGroups.isEmpty()) && !req.isCreateApprovalGroup()){
            cmProcessToNextStatusResponseDTO.setCreateApprovalGroup(true);
        }else{
            cmProcessToNextStatusResponseDTO.setApprovalGroups(approvalGroups);
        }
        return cmProcessToNextStatusResponseDTO;
    }
}
