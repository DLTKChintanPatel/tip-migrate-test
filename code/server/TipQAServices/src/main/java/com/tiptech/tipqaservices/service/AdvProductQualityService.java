// LINT_TAG 8554C9E2B0A1EDD534C56348CB34C0050FCCEBA3A0CBF284B8249EEF2F0CCDD1
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.ApqEscalationDAO;
import com.tiptech.tipqadatamodel.dao.ApqTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.ApqVoidDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GRiskAssessmentLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.ApqApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveApqEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AdvProductQualityRequestDTO;
import com.tiptech.tipqaservices.dto.AdvProductQualityResponseDTO;
import com.tiptech.tipqaservices.dto.ApqActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.ApqReverseRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignApqRequestDTO;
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

import static com.tiptech.tipqadatamodel.util.StringHelper.IncRevLetter;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.TipUtils.dateEqual;
import static java.util.Objects.isNull;


@Service(value = "AdvProductQualityService")
@Scope("singleton")
public class AdvProductQualityService extends BaseDAO {

    final static Logger logger = LogManager.getLogger(AdvProductQualityService.class);

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private FeatureFlagService featureFlagService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    AgingDAO agingDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private AgingService agingService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private ApqVoidDAO apqVoidDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ApqEscalationDAO apqEscalationDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private GRiskAssessmentLevelDAO gRiskAssessmentLevelDAO;

    @Autowired
    private ApqTaskPlanDAO apqTaskPlanDAO;

    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    public ApqListResponseDTO queryApqList(QueryRequestDTO request) throws Throwable {
        ApqListResponseDTO response = new ApqListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("APQ_RECORD.APQ_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        if (featureFlagService.isEnabled(FeatureFlagKeys.QUERYBUILDER_INCLUDE_INACTIVE_TYPES)) {
            if ("A".equals(request.getrStatus())) {
                qOptions.getCriteria().add("AND APQ_RECORD.APQ_STATUS NOT IN ('CLS', 'VD') ");
            } else if ("I".equals(request.getrStatus())) {
                qOptions.getCriteria().add("AND APQ_RECORD.APQ_STATUS IN ('CLS', 'VD') ");
            }
        }

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> apqTypesToView = allowDenyMap.get("APQTypesView");
        List<String> apqTypesToEdit = allowDenyMap.get("APQTypesEdit");

        List<ApqListResultDTO> apqRecords = advProductQualityDAO.getApqList(null ,userInfo.getSuppliers(),
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, apqTypesToView, qOptions,
                maxplus, 0, null, Boolean.TRUE.equals(request.getShowTaskPlanningDetail()), request.getSupplierSiteCodeMap(), userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode());
        if (!apqRecords.isEmpty() && max > 0 && apqRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            apqRecords.subList(max, apqRecords.size()).clear();
        }

        HashMap<String, String> apqTypesAvailableToViewOnly = new HashMap<>();

        //ApqTypes which are available to view and/or edit
        for (String key : apqTypesToView) {
            apqTypesAvailableToViewOnly.put(key, key);
        }

        //Keep ApqTypes which are available to view only(not available for edit)
        for (String key : apqTypesToEdit) {
            apqTypesAvailableToViewOnly.remove(key);
        }

        //Mark flag in read only APQs.
        for (ApqListResultDTO apqRecord : apqRecords) {
            if (apqTypesAvailableToViewOnly.containsKey(apqRecord.getApqType())) {
                apqRecord.setIsApqViewOnly(Boolean.TRUE);
            } else {
                apqRecord.setIsApqViewOnly(Boolean.FALSE);
            }
        }

        response.setApqResultDTOList(apqRecords);

        return response;
    }

    private boolean validateForRestrictSupplier(String supplier) {
        return isNullorEmpty(userInfo.getRestrictSupplier()) ||  !isNullorEmpty(supplier);
    }

    private boolean isApqRecordModified(ApqRecord previousVersion, ApqRecord currentVersion) {
        String[] excludedProperties = {"apqRecordPk", "whoModified", "revision", "dateModified", "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised"};
        return  ("T".equalsIgnoreCase(currentVersion.getIsApprovalTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsClosureTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsProcessingTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsRiskTextRevised()))
                || PropertyHelper.isModified(previousVersion, currentVersion, false, excludedProperties);
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        return (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
    }

    private void validateApqRecordIdentification(Session session, ApqRecord apqRecord, ApqTypeHist apqTypeHist, boolean userAcceptAllWarning,
                                                 Map<String, String> fails, List<String> businessUnitList, List<String> hiddenElementList) throws SQLException {

        String businessUnit = apqRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(apqTypeHist.getForceApqSummary()) && isNullorEmpty(apqRecord.getApqSummary())) {
            fails.put("apqSummary", "V");
        }

        validation = ValidationType.fromString(hiddenElementList.contains("apqPo") ? "O" : apqTypeHist.getPoNumberValidate());
        resultPair = validationService.validatePO(session, apqRecord.getApqPo(), apqRecord.getApqLn(), apqRecord.getReleaseNum(), apqRecord.getBusinessUnit(), "T", validation, false);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqPo", validation.getText());
        }


        // Reference comment from CA: rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(hiddenElementList.contains("apqSupplier") ? "O" : apqTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, apqRecord.getApqSupplier(), apqRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in APQ Type.
        if (hiddenElementList.contains("siteCode") && resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
            resultPair = validationService.validateSupplierSite(session, apqRecord.getSiteCode(), apqRecord.getBusinessUnit(), validation, apqRecord.getApqSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(hiddenElementList.contains("apqPn") ? "O" : apqTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, apqRecord.getApqPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqPn", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("apqProgramcode") ? "O" : apqTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, apqRecord.getApqProgramcode(), apqRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("apqProject") ? "O" : apqTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, apqRecord.getApqProject(), apqRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqProject", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("apqContract") ? "O" : apqTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, apqRecord.getApqContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqContract", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerNumber") ? "O" : apqTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, apqRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerName") ? "O" : apqTypeHist.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(apqRecord.getCustomerNumber(), apqRecord.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerName", validation.getText());
        }
    }

    private void validateApqRecordAtNew(Session session, ApqRecord apqRecord, ApqTypeHist apqTypeHist, boolean userAcceptAllWarning,
                                             Map<String, String> fails) {
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(apqTypeHist.getOwnerValidate());
        resultPair = validationService.validateLoginidBumOrApprGrp(session, apqRecord.getOwner(), apqRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("owner", validation.getText());
        }
        if(apqRecord.getDueDate() == null) {
            fails.put("dueDate", "V");
        }
        if(isNullorEmpty(apqRecord.getCategory())) {
            fails.put("category", "V");
        }
    }

    private void validateApqRecordAtWp(ApqRecord apqRecord, Map<String, String> fails) {
        if(isNullorEmpty(apqRecord.getRiskAssessmentLevel())) {
            fails.put("riskAssessmentLevel", "V");
        }
    }

    private void validateApqRecordAtWcl(ApqRecord apqRecord, Map<String, String> fails) {
        if("F".equals(apqRecord.getApqDocumentCompleted())) {
            fails.put("apqDocumentCompleted", "V");
        }
    }

    private String validateApqRecord(Session session, ApqRecord apqRecord, ApqTypeHist apqTypeHist,
                                     boolean userAcceptAllWarning, boolean fromIdentification) throws Exception {
        Map<String, String> fails = new HashMap();
        String businessUnit = apqRecord.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        // Reference comment from CA validation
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

        List<String> screensForUILayout = new ArrayList<>();
        screensForUILayout.add("apqIdentification");
        screensForUILayout.add("apqProcessing");
        screensForUILayout.add("apqClosure");

        List<String> hiddenElementList = uiLayoutService.getAdminDrawerViewElementsId(apqTypeHist.getType(), apqTypeHist.getTypeRev(), businessUnit, screensForUILayout, "adminDrawerView");
        this.validateApqRecordIdentification(session, apqRecord, apqTypeHist, userAcceptAllWarning || !fromIdentification, fails, businessUnitList, hiddenElementList);
        if(!fromIdentification) { // While creating there will be no owner field in identification
            this.validateApqRecordAtNew(session, apqRecord, apqTypeHist, userAcceptAllWarning, fails);
            if("WP".equals(apqRecord.getApqStatus())) {
                this.validateApqRecordAtWp(apqRecord, fails);
            }
            if("WCL".equals(apqRecord.getApqStatus())) {
                this.validateApqRecordAtWcl(apqRecord, fails);
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private Long getWarnUserDays(ApqTypeHist typeHist, String apqStatus) {
        switch (apqStatus) {
            case "NEW":
                return typeHist.getEscNotifyNew();
            case "WP":
                return typeHist.getEscNotifyWp();
            case "WA":
                return typeHist.getEscNotifyWa();
            case "WCL":
                return typeHist.getEscNotifyWcl();
            default:
                return null;
        }
    }

    private void setEscalationFields(ApqTypeHist typeHist, ApqRecord apqRecord) {
        Long warnDays = getWarnUserDays(typeHist, apqRecord.getApqStatus());
        if(isNull(warnDays)) {
            resetApqEscalationFields(apqRecord);
        } else {
            apqRecord.setLastEscLoginid(null);
            Date dateToConsider = getDateToConsiderForEscalationByStatus(apqRecord);
            apqRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateToConsider, warnDays.intValue(), apqRecord.getBusinessUnit()));
        }
    }

    private Date getDateToConsiderForEscalationByStatus(ApqRecord apqRecord) {
        Date dateToConsider;
        switch (apqRecord.getApqStatus()) {
            case "WP":
                dateToConsider = apqRecord.getDueDate();
                break;
            default:
                dateToConsider = dateUtils.getCurrentUTCDate();
                break;
        }
        return dateToConsider;
    }

    private void resetApqEscalationFields(ApqRecord apqRecord) {
        apqRecord.setLastEscLoginid(null);
        apqRecord.setNextEscDate(null);
    }

    private boolean shouldUpdateEscalationFields(ApqRecord previousApqRecord, ApqRecord updatedApqRecord) {
        return previousApqRecord == null || dateEqual(previousApqRecord.getDueDate(), updatedApqRecord.getDueDate());
    }

    public void updateActionHistory(Session session,ApqRecord apqRecord, String businessUnit, String loginId,
                                     String afterStatus, String beforeStatus, String agingMemo, long attachmentGrp) throws Exception {
        agingService.saveAgingInfo(session, "APQ", apqRecord.getApqsn(), beforeStatus, afterStatus, apqRecord.getApqWhoResp(), apqRecord.getApqDeptResp(),
                apqRecord.getApqRev(), agingMemo, loginId, businessUnit, attachmentGrp);
    }

    @Transactional
    public ApqCreateOrUpdateResponseDTO createOrUpdate(ApqCreateOrUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        ApqCreateOrUpdateResponseDTO response = new ApqCreateOrUpdateResponseDTO();
        boolean canSave;
        boolean updateAging = false;

        ApqRecord requestApqRecord = req.getApqRecord();
        ApqRecord originalApqRecordInDB = new ApqRecord();
        String businessUnit = req.getBusinessUnit();
        if(isNullorEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean invalidApqRecord = false;
        if(requestApqRecord == null) {
            invalidApqRecord = true;
        } else if (!req.isIsCreating()) {
            originalApqRecordInDB = advProductQualityDAO.getApqRecordByApqSn(session, requestApqRecord.getApqsn(), businessUnit);
            invalidApqRecord = isNull(originalApqRecordInDB);
        }

        if(invalidApqRecord) {
            response.setMessage("ADVANCE_PRODUCT_QUALITY_PLANNING_NOT_FOUND");
        } else if (!validateForRestrictSupplier(requestApqRecord.getApqSupplier())) {
            response.setMessage("APQ_SUPPLIER_NOT_BE_BLANK");
        } else if (isNullorEmpty(requestApqRecord.getApqType()) || requestApqRecord.getTypeRev() <= 0) {
            response.setMessage("APQTYPE_REVESION_NOT_BE_BLANK");
        } else {
            ApqRecord apqRecordToSave = new ApqRecord();
            if (req.isIsUpdating() || req.isIsCreating()) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(session, requestApqRecord.getApqType(), requestApqRecord.getTypeRev(), businessUnitList);
                BeanUtils.copyProperties(requestApqRecord, apqRecordToSave);
                this.initializeOrUpdateApqRecord(apqRecordToSave, businessUnit, userInfo.getLoginId(), req.isIsCreating());
                this.updateMemoTextsForApqRecord(session, req, apqRecordToSave);
                canSave = req.isIsCreating() || (req.isIsUpdating() && this.isApqRecordModified(originalApqRecordInDB, apqRecordToSave));
                boolean fromIdentification = !isNullorEmpty(req.getScreenName()) && EnumTypes.APQ_SCREEN_NAME.APQ_IDENTIFICATION.getValue().equals(req.getScreenName());
                String errorMsg = this.validateApqRecord(session, apqRecordToSave, apqTypeHist, req.isUserAcceptedAllWarnings(), fromIdentification);
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidationFailed(true);
                } else if (canSave) {
                    if(req.isIsCreating() || shouldUpdateEscalationFields(originalApqRecordInDB, apqRecordToSave)) {
                        setEscalationFields(apqTypeHist, apqRecordToSave);
                    }
                    advProductQualityDAO.updateApqRecord(session, apqRecordToSave);
                    if (req.isIsUpdating() && updateAging) {
                        this.updateActionHistory(session, apqRecordToSave, businessUnit, userInfo.getLoginId(), apqRecordToSave.getApqStatus(),
                                originalApqRecordInDB.getApqStatus(), "", 0);
                    } else if(req.isIsCreating()) {
                        this.updateActionHistory(session, apqRecordToSave, businessUnit, userInfo.getLoginId(), apqRecordToSave.getApqStatus(),
                                "-", "", 0);
                        creatingCustomElementsForApqRecord(session, apqRecordToSave, apqTypeHist);
                    }
                    session.flush();
                    response.setApqData(getApqDataForApqRecord(session, apqRecordToSave, apqTypeHist, businessUnitList));
                    response.setApqListRow(getApqListResultDTOForApqsn(session, apqRecordToSave, req.getConditions(), businessUnit, businessUnitList));
                }
            }
        }

        return response;
    }

    @Transactional
    public void deleteApq(ApqDeleteRequestDTO req) {
        advProductQualityDAO.deleteApq(sessionFactory.getCurrentSession(), req.getBusinessUnit(), req.getApqsn());
    }

    private void updateMemoTextsForApqRecord(Session session, ApqCreateOrUpdateRequestDTO req, ApqRecord apqRecordToSave) throws Exception {
        if("T".equals(apqRecordToSave.getIsProcessingTextRevised())) {
            apqRecordToSave.setProcessingMtsn(
                memosDAO.updateMemo(session, "APQ", req.getProcessingCommentText(), apqRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if("T".equals(apqRecordToSave.getIsRiskTextRevised())) {
            apqRecordToSave.setRiskMtsn(
                memosDAO.updateMemo(session, "APQ", req.getRiskAssessmentCommentText(), apqRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if("T".equals(apqRecordToSave.getIsClosureTextRevised())) {
            apqRecordToSave.setClosureMtsn(
                memosDAO.updateMemo(session, "APQ", req.getClosureCommentText(), apqRecordToSave.getBusinessUnit(), 0L)
            );
        }
    }

    private AdvProductQualityResponseDTO getApqDataForApqRecord(Session session, ApqRecord apqRecord, ApqTypeHist typeHist, List<String> businessUnitList) {
        AdvProductQualityResponseDTO response = new AdvProductQualityResponseDTO();
        ApqTypeHist apqType = null;
        ApqAdditionalInfoDTO additionalInfoDTO = new ApqAdditionalInfoDTO();
        Boolean isApqViewOnly = true;
        if (!isNull(apqRecord)) {
            apqType = typeHist;
            additionalInfoDTO = getApqAdditionalInfo(session, apqRecord, businessUnitList);
            if(!isNull(apqRecord) && !isNullorEmpty(apqRecord.getCustomerNumber())) {
                GCustomer gCustomer = customerDAO.getCustomerRecord(apqRecord.getCustomerNumber(), businessUnitList);
                if(!isNull(gCustomer)) {
                    apqRecord.setCustomerName(gCustomer.getCustomerName());
                }
            }
            isApqViewOnly = isApqTypeViewOnly(apqType);
        }

        response.setApqRecord(apqRecord);
        response.setApqType(apqType);
        response.setAdditionalInfo(additionalInfoDTO);
        response.setIsApqViewOnly(isApqViewOnly);

        return response;
    }

    private ApqListResultDTO getApqListResultDTOForApqsn(Session session, ApqRecord apqRecord, String conditions, String businessUnit, List<String> businessUnitList) throws Exception {
        QueryOptionsDTO qOptions = isNullorEmpty(conditions)
                ? new QueryOptionsDTO()
                : queryService.processQuery("APQ", conditions);
        List<ApqListResultDTO> apqResultList = advProductQualityDAO.getApqList(session, null, null,
                businessUnit, businessUnitList, null, qOptions, 1, apqRecord.getApqsn(), null, false);
        ApqListResultDTO apqListRow = new ApqListResultDTO();
        if(apqResultList != null && !apqResultList.isEmpty()) {
            apqListRow = apqResultList.get(0);
        } else {
            BeanUtils.copyProperties(apqRecord, apqListRow);
        }
        return apqListRow;
    }

    private void creatingCustomElementsForApqRecord(Session session, ApqRecord apqRecord, ApqTypeHist apqTypeHist) throws SQLException {

        //Lock custom element revisions
        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
        customElementRequest.setModuleFk(apqTypeHist.getApqTypePk());
        customElementRequest.setModuleRev(apqTypeHist.getTypeRev());
        customElementRequest.setModuleName("APQ");
        //Get all elements regardless of screen name
        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(session, customElementRequest);
        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
            Set <String> gUiElementKeySet = new HashSet<>();
            for (CustomElementDTO elementDTO: customElementsForForOtherScreen.getElements()) {
                String key = String.valueOf(elementDTO.getElementId()) + '#' + String.valueOf(elementDTO.getGUiElementsPk()) + '#' + String.valueOf(elementDTO.getRevision());
                if(!gUiElementKeySet.contains(key)) {
                    gUiElementKeySet.add(key);
                    GUiElementsRevisions elementRev = new GUiElementsRevisions("APQ",
                            apqRecord.getApqsn(),
                            elementDTO.getElementId(),
                            elementDTO.getGUiElementsPk(),
                            elementDTO.getRevision(),
                            apqRecord.getBusinessUnit());
                    session.saveOrUpdate(elementRev);
                }
            }
        }
    }

    private void initializeOrUpdateApqRecord(ApqRecord apqRecord, String businessUnit, String loginId, boolean isCreating) {
        Date dateNow = dateUtils.getCurrentUTCDate();
        if (isCreating) {
            apqRecord.setApqStatus("NEW");
            apqRecord.setApqWhoResp(loginId);
            apqRecord.setApqDateCreat(dateNow);
            apqRecord.setApqInspector(loginId);
            apqRecord.setApqRev("A");
            apqRecord.setBusinessUnit(businessUnit);
            apqRecord.setScheduleStatus("Green"); // on Processing tab, WR-TWJ-783JMW0009.10
            apqRecord.setIsProcessingAttachRevised("F");
            apqRecord.setIsProcessingTextRevised("F");
            apqRecord.setIsApprovalAttachmentRevised("F");
            apqRecord.setIsApprovalTextRevised("F");
            apqRecord.setIsClosureAttachmentRevised("F");
            apqRecord.setIsClosureTextRevised("F");
            apqRecord.setIsRiskAttachmentRevised("F");
            apqRecord.setIsRiskTextRevised("F");
            apqRecord.setRiskCompleted("F");
            apqRecord.setTaskPlanComplete("F");
            apqRecord.setApqDocumentCompleted("F");
            apqRecord.setRiskMtsn(0L);
            apqRecord.setApprovalMtsn(0L);
            apqRecord.setRevision(0);
        }
        prepareApqRecordForSaving(apqRecord, loginId, dateNow);
    }

    public ApqAdditionalInfoDTO getApqAdditionalInfo(Session session, ApqRecord apqRecord, List<String> businessUnitList) {
        ApqAdditionalInfoDTO additionalInfoDTO = new ApqAdditionalInfoDTO();
        if (!isNull(apqRecord.getApqPn())) {
            GItemMaster gItem = session == null
                    ? itemDAO.getItemMaster(apqRecord.getApqPn(), businessUnitList)
                    : itemDAO.getItemMaster(apqRecord.getApqPn(), businessUnitList, session);
            if (gItem != null) {
                additionalInfoDTO.setPartDescription(gItem.getPartDesc());
            }
        }

        if (!isNull(apqRecord.getApqProject())) {
            GProject gProject = projectDAO.getProject(apqRecord.getApqProject(), businessUnitList);
            if(gProject != null) {
                additionalInfoDTO.setApqProjectDesc(gProject.getProjectDesc());
            }
        }
        return additionalInfoDTO;
    }

    public boolean isApqTypeViewOnly(ApqTypeHist typeHist) {
        boolean isApqViewOnly = true;
        if (!isNull(typeHist)) {
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> apqTypesToView = allowDenyMap.get("APQTypesView");
            List<String> apqTypesToEdit = allowDenyMap.get("APQTypesEdit");
            if (apqTypesToView.contains(typeHist.getType()) && !apqTypesToEdit.contains(typeHist.getType())) {
                isApqViewOnly = true;
            } else {
                isApqViewOnly = false;
            }
        }
        return isApqViewOnly;
    }

    public AdvProductQualityResponseDTO getAdvProductQualityData(AdvProductQualityRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqsn(), request.getBusinessUnit());
        ApqTypeHist apqType = null;
        if (!isNull(apqRecord)) {
            apqType = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), businessUnitList);
        }

        AdvProductQualityResponseDTO response = getApqDataForApqRecord(null, apqRecord, apqType, businessUnitList);
        return response;
    }

    public ApqAuxiliaryDataResponseDTO getApqAuxiliaryData(BaseRequestDTO request) throws Exception {
        ApqAuxiliaryDataResponseDTO response = new ApqAuxiliaryDataResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), ApqPwadmin.class);
        List<GCategory> categoryList = gCategoryDAO.getGCategoryList(new GCategoryListRequestDTO(null, null,
                "A", null, "T",null, null, null,null), buList);
        List<GRiskAssessmentLevel> riskAssessmentLevelList = gRiskAssessmentLevelDAO.getRiskAssessmentLevel(buList);
        response.setApqPwadmin(apqPwAdmin);
        response.setCategoryList(categoryList);
        response.setRiskAssessmentLevelList(riskAssessmentLevelList);
        return response;
    }

    public ApqVoidDataResponseDTO getApqVoidData(ApqVoidDataRequestDTO req) {
        ApqVoidDataResponseDTO response = new ApqVoidDataResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> apqTypesToView = allowDenyMap.get("APQTypesView");
        List<ApqVoidDTO> list = apqVoidDAO.getApqVoidDataList(businessUnitList, req, apqTypesToView, userInfo.isActivateSupplierBySiteCode());
        response.setList(list);

        return response;

    }

    @Transactional
    public ResultDTO voidApqDocument(ApqVoidRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
        if (req.getBusinessUnit() == null || !req.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
            response.setSuccess(false);
            response.setMessage("NOT_AUTHORIZED");
            return response;
        }

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getApqsn(), "APQ", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<ApqAging> actionList = apqVoidDAO.getApqActionHistoryList(req.getApqsn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        ApqAging last = actionList.get(0);
        long delay = agingService.calcAgingDelay(last.getActionDate(), now, req.getBusinessUnit());
        try {
            Session session = sessionFactory.getCurrentSession();
            ApqRecord apq = apqVoidDAO.getUniqueApqRecord(req.getBusinessUnit(), req.getApqsn());
            apq.setApqStatus("VD");
            apq.setWhoModified(userInfo.getLoginId());
            apq.setDateModified(now);
            apq.setRevision(apq.getRevision()+1);

            advProductQualityDAO.updateApqRecord(session, apq);

            // save memo text if present
            long mtsn = memosDAO.updateMemo("APQ", req.getVoidComment(), req.getBusinessUnit(), 0L);

            agingDAO.saveAgingInfo("APQ", req.getApqsn(), last.getAfterStat(), "VD", last.getAfterResp(),
                    last.getAfterDept(), last.getRevision(), userInfo.getLoginId(), req.getBusinessUnit(),
                    now, last.getActionDate(), mtsn, delay, req.getVoidAttachmentGrp(), session);

            response.setSuccess(true);
        } catch (Throwable e) {
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getApqsn(), "APQ", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    public ReportResponseDTO getApqTrackingReport(ApqTrackingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "apqTrackingReport" + File.separator + "apqTrackingReport.jasper";
        response = fillApqTrackingReport(compiledReportFilePath, req);
        return response;
    }

    private ReportResponseDTO fillApqTrackingReport(String compiledReportFilePath, ApqTrackingReportRequestDTO req) throws Exception {

        //List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<String> buList = Arrays.asList(req.getBusinessUnit());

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

        List<ApqTrackingReportResultDTO> apqRecordList = advProductQualityDAO.getApqRecordsForTrackingReport(buList, req, userInfo.isActivateSupplierBySiteCode());
        JRBeanCollectionDataSource apqRecord = new JRBeanCollectionDataSource(apqRecordList);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, apqRecord);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ApqTrackingReport.pdf");
        return response;
    }
    public ApqListForEscResponseDTO getApqListForEscApq(ApqListEscalationRequestDTO request) {
        ApqListForEscResponseDTO response = new ApqListForEscResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("APQTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setApqList(new ArrayList<>());
                return response;
            }
        }
        if(request.getSelectedAPQType() == null || request.getSelectedAPQType().isEmpty()) {
            List<ApqType> types = apqEscalationDAO.getApqTypeListForBU(buList, editAllowedTypeList);
            List<String> typeList = new ArrayList<>();
            for (ApqType item : types) {
                typeList.add(item.getType());
            }
            request.setSelectedAPQType(typeList);
        }
        List<ApqRecord> getApqListForEscApq = apqEscalationDAO.getApqListForEscApq(request, buList);
        response.setApqList(getApqListForEscApq);

        return response;
    }

    public ApqTypeListResponseDTO getApqTypeListForEscApq(BaseRequestDTO request) {
        ApqTypeListResponseDTO responseDTO = new ApqTypeListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> editAllowedTypeList = utilService.getViewAllowedTypeList("APQTypesEdit");
        if(utilService.isSupplierRestricted()) {
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                responseDTO.setApqTypeList(new ArrayList<>());
                return responseDTO;
            }
            responseDTO.setApqTypeList(apqEscalationDAO.getApqTypeListForBU(buList, editAllowedTypeList));
        } else {
            responseDTO.setApqTypeList(apqEscalationDAO.getApqTypeListForBU(buList));
        }
        return responseDTO;
    }

    @Transactional
    public ApqListForEscResponseDTO saveApqEscalationData(SaveApqEscalationDataRequestDTO request) throws Exception {
        ApqListForEscResponseDTO response = new ApqListForEscResponseDTO();
        ApqListEscalationRequestDTO req = new ApqListEscalationRequestDTO();

        request.getApqRecord().setDateModified(dateUtils.getCurrentUTCDate());
        request.getApqRecord().setWhoModified(userInfo.getLoginId());

        Session session = sessionFactory.getCurrentSession();
        advProductQualityDAO.updateApqRecord(session,request.getApqRecord());

        PropertyHelper.copyProperties(request, req);
        req.setSelectedAPQStatus(request.getSelectedStatus());
        req.setSelectedAPQType(request.getApqType());
        response = getApqListForEscApq(req);

        return response;
    }

    private boolean isAllowedToProcessApqRecord(String status, ApqPwadmin apqPwAdmin) {
        boolean isAllowed;
        switch (status) {
            case "NEW":
                isAllowed = "T".equals(apqPwAdmin.getAllowProcNew());
                break;
            case "WP":
                isAllowed = "T".equals(apqPwAdmin.getAllowProcWp());
                break;
            case "WCL":
                isAllowed = "T".equals(apqPwAdmin.getAllowProcWcl());
                break;
            default:
                isAllowed = true;
                break;
        }
        return isAllowed;
    }

    private String getNextStatusForApq(String currentStatus) {
        String nextStatus = null;
        String[] statusArray = {"NEW", "WP", "WA", "WCL", "CLS"};
        int findIndex = 0;
        while(findIndex < statusArray.length) {
            if(statusArray[findIndex].equals(currentStatus)) {
                break;
            }
            findIndex++;
        }
        if(findIndex < statusArray.length - 1) {
            nextStatus = statusArray[findIndex + 1];
        }
        return nextStatus;
    }

    public String validateApqRecordProcessToNextStatus(Session session, String nextStatus, ApqRecord apqRecord,
                                                       ApqProcessStatusRequestDTO req, boolean noApprovalsExists) {
        switch (nextStatus) {
            case "WA":
                if(!"T".equals(apqRecord.getRiskCompleted())) {
                    return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_APPROVAL_AS_RISK_ASSESSMENT_LEVEL_IS_NOT_CHECKED";
                }
                if(noApprovalsExists && isNullorEmpty(req.getApprovalOrLoginId())) {
                    return "REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS"; // special message that will prompt for reassign form
                }
                break;
            case "WCL":
                List<ApqAppr> openApprovals = advProductQualityDAO.getApprovalsForApqRecord(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit(), true);
                if(!openApprovals.isEmpty()) {
                    return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_CLOSURE_AS_ONE_OR_MORE_OPEN_APPROVALS_EXIST";
                }
                break;
            case "CLS":
                if(!"T".equals(apqRecord.getApqDocumentCompleted())) {
                    return "THIS_DOCUMENT_CANNOT_BE_CLOSED_AS_APQP_DOCUMENT_COMPLETE_IS_NOT_CHECKED";
                }
                break;
            default:
                break;
        }
        return null;
    }

    @Transactional
    public ApqCreateOrUpdateResponseDTO processToNextStatus(ApqProcessStatusRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return processToNextStatus(session, req, true);
    }

    public ApqCreateOrUpdateResponseDTO processToNextStatus(Session session, ApqProcessStatusRequestDTO req, boolean populateResponse) throws Exception {
        ApqCreateOrUpdateResponseDTO response = new ApqCreateOrUpdateResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), ApqPwadmin.class);
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(session, req.getApqsn(), req.getBusinessUnit());
        ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(session, apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
        Date currentDate = dateUtils.getCurrentUTCDate();
        String currentStatus = apqRecord.getApqStatus();
        String nextStatus = getNextStatusForApq(apqRecord.getApqStatus());
        List<ApqTypeApprGroupRelDTO> approvalsList = new ArrayList<>();
        if ("WA".equals(nextStatus)) {
            approvalsList = apqTypeDAO.getApqTypeApprGroupRelList(typeHist.getType(), buList);
        }
        if (isAllowedToProcessApqRecord(currentStatus, apqPwAdmin) && !isNullorEmpty(nextStatus)) {
            String errorMsg = this.validateApqRecord(session, apqRecord, typeHist, true, false);
            if (!isNullorEmpty(errorMsg)) {
                response.setValidationFailed(true);
            } else {
                errorMsg = this.validateApqRecordProcessToNextStatus(session, nextStatus, apqRecord, req,
                        (approvalsList == null || approvalsList.isEmpty()));
            }
            if (!isNullorEmpty(errorMsg)) {
                response.setMessage(errorMsg);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setApprovalOrLoginIdRequired("REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS".equals(errorMsg));
            } else {
                prepareApqRecordForSaving(apqRecord, userInfo.getLoginId(), currentDate);
                apqRecord.setApqStatus(nextStatus);

                populateProcessDateBasedOnStatus(apqRecord, nextStatus, currentDate);
                populateDataForNextApqStatus(session, apqRecord, typeHist, req, nextStatus, approvalsList);
                if (req.getApqApprList() == null || req.getApqApprList().isEmpty()) {
                    req.setApqApprList(advProductQualityDAO.getApprovalsForApqRecord(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit(), false));
                }
                Set<String> emailSentToLogins = new HashSet<>();
                if (req.isReassignApqRecord()) {
                    emailSentToLogins = populateReassignFieldsAndSendEmail(apqRecord, typeHist, req.getReassignTo(), req.getReassignToCcLoginId(),
                            req.getReassignCommentText(), true, true, req.getApqApprList());
                } else {
                    setEscalationFields(typeHist, apqRecord);
                }
                advProductQualityDAO.updateApqRecord(session, apqRecord);
                updateActionHistory(session, apqRecord, apqRecord.getBusinessUnit(), userInfo.getLoginId(), nextStatus,
                        currentStatus, req.getReassignCommentText(), req.getReassignCommentAttachmentGrp());
                session.flush();
                notificationTemplateService.sendApqSubscriptionEmailsWhileProcessing(apqRecord, "", nextStatus, emailSentToLogins);
                if (populateResponse) {
                    response.setApqData(getApqDataForApqRecord(session, apqRecord, typeHist, buList));
                    response.setApqListRow(getApqListResultDTOForApqsn(session, apqRecord, req.getConditions(), apqRecord.getBusinessUnit(), buList));
                }
            }
        } else {
            response.setMessage("THIS_DOCUMENT_CANNOT_BE_PROCESSED_FROM_THE_CURRENT_STATUS");
        }
        return response;
    }

    private void populateDataForNextApqStatus(Session session, ApqRecord apqRecord, ApqTypeHist typeHist,
                                              ApqProcessStatusRequestDTO req,
                                              String nextStatus, List<ApqTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = req.getReassignTo();
        switch (nextStatus) {
            case "WA":
                reassignGroupId = populateDataForWaitingApprovals(session, apqRecord, typeHist, req, approvalsList);
                break;
            case "WCL":
                reassignGroupId = populateDataForWaitingClosure(apqRecord, typeHist, req);
                break;
            default:
                break;
        }
        if (isNullorEmpty(reassignGroupId)) {
            reassignGroupId = apqRecord.getApqWhoResp();
        }
        req.setReassignTo(reassignGroupId);
        req.setReassignApqRecord(true);
    }

    private String populateDataForWaitingApprovals(Session session, ApqRecord apqRecord, ApqTypeHist typeHist,
                                                   ApqProcessStatusRequestDTO req,
                                                   List<ApqTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = apqRecord.getApqWhoResp();
        List<ApqAppr> apqApprList = new ArrayList<>();
        if (approvalsList == null) {
            approvalsList = new ArrayList<>();
        }
        if (approvalsList.isEmpty() && !isNullorEmpty(req.getApprovalOrLoginId())) {
            ApqTypeApprGroupRelDTO relation = new ApqTypeApprGroupRelDTO();
            relation.setGroupId(req.getApprovalOrLoginId());
            approvalsList.add(relation);
        }
        long order = 1;
        for (ApqTypeApprGroupRelDTO relation : approvalsList) {
            apqApprList.add(addNewRequirementInApqApprovals(session, apqRecord, relation.getGroupId(), order));
            order = order + 1;
        }
        if (!apqApprList.isEmpty()) {
            reassignGroupId = apqApprList.get(0).getPresp();
        }
        if ("T".equals(typeHist.getAutoAssignAuthorWa())) {
            reassignGroupId = apqRecord.getApqInspector();
        }
        req.setApqApprList(apqApprList);
        return reassignGroupId;
    }

    private ApqAppr addNewRequirementInApqApprovals(Session session, ApqRecord apqRecord, String groupOrLoginId, long asmntOrder) {
        ApqAppr apqAppr = new ApqAppr();
        apqAppr.setApqsn(apqRecord.getApqsn());
        apqAppr.setRevision(apqRecord.getApqRev());
        apqAppr.setBusinessUnit(apqRecord.getBusinessUnit());
        apqAppr.setPresp(groupOrLoginId);
        apqAppr.setAsmntOrder(asmntOrder);
        advProductQualityDAO.saveObject(session, apqAppr);
        return apqAppr;
    }

    private String populateDataForWaitingClosure(ApqRecord apqRecord, ApqTypeHist typeHist, ApqProcessStatusRequestDTO req) {
        String reassignTo = req.getReassignTo();
        if ("T".equals(typeHist.getAutoAssignAuthorWcl())) {
            reassignTo = apqRecord.getApqInspector();
        }
        return reassignTo;
    }

    public Set<String> populateReassignFieldsAndSendEmail(ApqRecord apqRecord, ApqTypeHist typeHist,
                                                           String assignedTo, String ccLoginId, String comments,
                                                           boolean sendEmail, boolean isProcessing, List<ApqAppr> apqApprList) {
        apqRecord.setApqWhoResp(assignedTo);
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(assignedTo, apqRecord.getBusinessUnit());
        apqRecord.setApqDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);

        Set<String> emailSentToLogins = new HashSet<>();
        if ("T".equals(typeHist.getResetEscIfReassign()) || isProcessing) {
            setEscalationFields(typeHist, apqRecord);
        }

        if (sendEmail && "T".equals(typeHist.getUseEmailForApq())) {
            emailSentToLogins.addAll(
                    // sending emails in separate session
                    notificationTemplateService.writeEmailRecordForApq(apqRecord, typeHist.getNotifiTempltReassigned(), comments,
                            assignedTo, ccLoginId, false, false, null, false)
                            .getRight()
            );
            if ("T".equals(typeHist.getActivateParallelEmails())) {
                for (ApqAppr apqAppr : apqApprList) {
                    if (!apqAppr.getPresp().equals(assignedTo) && !emailSentToLogins.contains(apqAppr.getPresp())) {
                        // sending emails in separate session
                        emailSentToLogins.addAll(
                                notificationTemplateService.writeEmailRecordForApq(apqRecord, typeHist.getNotifiTempltReassigned(), comments,
                                        apqAppr.getPresp(), "", false, false, null, true)
                                        .getRight()
                        );
                    }
                }
            }
        }
        return emailSentToLogins;
    }

    private void populateProcessDateBasedOnStatus(ApqRecord apqRecord, String status, Date currentDate) {
        switch (status) {
            case "WP":
                apqRecord.setProcessDateWp(currentDate);
                break;
            case "WA":
                apqRecord.setProcessDateAppr(currentDate);
                break;
            case "WCL":
                apqRecord.setProcessDateWcl(currentDate);
                break;
            case "CLS":
                apqRecord.setProcessDateCls(currentDate);
                break;
            default: break;
        }
    }

    private void clearProcessDateUntilStatus(ApqRecord apqRecord, String status) {
        switch (status) {
            case "NEW":
                apqRecord.setProcessDateWp(null);
            case "WP":
                apqRecord.setProcessDateAppr(null);
            case "WA":
                apqRecord.setProcessDateWcl(null);
            case "WCL":
                apqRecord.setProcessDateCls(null);
                break;
            default: break;
        }
    }

    @Transactional
    public ApqCreateOrUpdateResponseDTO reassignApqRecord(ReassignApqRequestDTO req) throws Exception {
        ApqCreateOrUpdateResponseDTO response = new ApqCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), ApqPwadmin.class);
        if("T".equals(apqPwAdmin.getAlwReassign())) {
            ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(session, req.getApqsn(), req.getBusinessUnit());
            ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(session, apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReassignComment()) && isNullorEmpty(req.getReassignCommentText())) {
                response.setMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();

                prepareApqRecordForSaving(apqRecord, userInfo.getLoginId(), currentDate);

                List<ApqAppr> apqApprList = advProductQualityDAO.getApprovalsForApqRecord(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                populateReassignFieldsAndSendEmail(apqRecord, typeHist, req.getNewApqWhoResp(), req.getCcLoginId(),
                        req.getReassignCommentText(), sendEmail, false, apqApprList);
                advProductQualityDAO.updateApqRecord(session, apqRecord);
                updateActionHistory(session, apqRecord, apqRecord.getBusinessUnit(), userInfo.getLoginId(), apqRecord.getApqStatus(),
                        apqRecord.getApqStatus(), req.getReassignCommentText(), 0L);
                session.flush();

                response.setApqData(getApqDataForApqRecord(session, apqRecord, typeHist, buList));
                response.setApqListRow(getApqListResultDTOForApqsn(session, apqRecord, req.getConditions(), apqRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    private boolean isReverseAllowed(ApqPwadmin apqPwadmin, ApqRecord apqRecord) {
        return !("VD".equals(apqRecord.getApqStatus()) || "NEW".equals(apqRecord.getApqStatus()))
                && (("T".equals(apqPwadmin.getAlwRvrsRvsOther()) && !"CLS".equals(apqRecord.getApqStatus()))
                || ("T".equals(apqPwadmin.getAlwRvrsRvsCls()) && "CLS".equals(apqRecord.getApqStatus())));
    }

    @Transactional
    public ApqCreateOrUpdateResponseDTO reverseApqRecord(ApqReverseRequestDTO req) throws Exception {
        ApqCreateOrUpdateResponseDTO response = new ApqCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), ApqPwadmin.class);
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(session, req.getApqsn(), req.getBusinessUnit());

        String currentStatus = apqRecord.getApqStatus();
        String newStatus = req.getReverseToStatus();

        if(isReverseAllowed(apqPwAdmin, apqRecord) && !isNullorEmpty(newStatus)) {
            ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(session, apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReverseComment()) && isNullorEmpty(req.getComments())) {
                response.setMessage("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();

                prepareApqRecordForSaving(apqRecord, userInfo.getLoginId(), currentDate);

                apqRecord.setApqStatus(newStatus);
                apqRecord.setApqRev(IncRevLetter(apqRecord.getApqRev()));
                setEscalationFields(typeHist, apqRecord);
                clearProcessDateUntilStatus(apqRecord, newStatus);

        advProductQualityDAO.updateApqRecord(session, apqRecord);
        updateActionHistory(session, apqRecord, apqRecord.getBusinessUnit(), userInfo.getLoginId(), newStatus,
                currentStatus, req.getComments(), 0L);

        session.flush();
        if ("T".equals(typeHist.getUseEmailForApq())) {
            notificationTemplateService.sendApqSubscriptionEmailsWhileProcessing(apqRecord, req.getComments(), newStatus, null);
        }

                response.setApqData(getApqDataForApqRecord(session, apqRecord, typeHist, buList));
                response.setApqListRow(getApqListResultDTOForApqsn(session, apqRecord, req.getConditions(), apqRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    public ApqApprovalsListResponseDTO getApqApprovalsList(ApqApprovalsListRequestDTO request) {
        ApqApprovalsListResponseDTO response = new ApqApprovalsListResponseDTO();
        List<ApqAppr> approvalsList = advProductQualityDAO.getApqApprovalsList(request.getApqsn(), request.getBusinessUnit());
        response.setApqApprList(approvalsList);
        return response;
    }

    public ApqApprovalsListResponseDTO saveApprovalList(ApqApprovalsListSaveRequestDTO request) {
        ApqApprovalsListResponseDTO response = new ApqApprovalsListResponseDTO();
        advProductQualityDAO.saveOrUpdateObjects(request.getApqApprList());
        response.setApqApprList(advProductQualityDAO.getApqApprovalsList(request.getApqsn(), request.getBusinessUnit()));
        return response;
    }

    public ApqApprovalsCreateOrUpdateResponseDTO createOrUpdateApqApproval(ApqApprovalsCreateOrUpdateRequestDTO request) {
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqAppr().getApqsn(), request.getBusinessUnit());
        ApqApprovalsCreateOrUpdateResponseDTO response = new ApqApprovalsCreateOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqAppr apqAppr = request.getApqAppr();
        if (request.getApqAppr().getApqApprPk() == 0) {
            List<ApqAppr> existingRecord = advProductQualityDAO.getApqApprovalsByPresp(apqAppr.getApqsn(), apqAppr.getPresp(), apqAppr.getBusinessUnit());
            if (existingRecord.stream().filter(row -> isNullorEmpty(row.getApprovalStatus())).count() >= 1) {
                response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                return response;
            }
            apqAppr.setRevision(apqRecord.getApqRev());
            advProductQualityDAO.saveOrUpdate(apqAppr);
        } else {
            if ("REJ".equals(apqAppr.getApprovalStatus())) {
                String[] exclude = {"approvedby", "approvalStatus", "datetimeAppr", "revision", "apqApprPk"};
                ApqAppr apqApprNew = new ApqAppr();
                BeanUtils.copyProperties(apqAppr, apqApprNew, exclude);
                apqApprNew.setRevision(apqRecord.getApqRev());
                advProductQualityDAO.saveOrUpdate(apqApprNew);
            }
            Date now = dateUtils.getCurrentUTCDate();
            apqAppr.setDatetimeAppr(now);
            apqAppr.setApprovedby(userInfo.getLoginId());
            advProductQualityDAO.saveOrUpdate(apqAppr);
            if (!apqAppr.getApprovalStatus().equals("REJ")) {
                ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), businessUnitList);
                if (!isNullorEmpty(request.getReassignTo())) {
                    populateReassignFieldsAndSendEmail(apqRecord, typeHist, request.getReassignTo(), null, null, true, false, advProductQualityDAO.getApqApprovalsList(apqRecord.getApqsn(), apqRecord.getBusinessUnit()));
                    advProductQualityDAO.updateApqRecord(prepareApqRecordForSaving(apqRecord, userInfo.getLoginId(), now));
                }
                response.setApqRecord(apqRecord);
            }
        }
        response.setApqApprList(advProductQualityDAO.getApqApprovalsList(apqRecord.getApqsn(), apqRecord.getBusinessUnit()));
        return response;
    }

    public ApqApprovalCommentsAttachResponseDTO updateApqApprovalCommentsAndAttach(ApqApprovalCommentsAttachRequestDTO request) {
        ApqApprovalCommentsAttachResponseDTO response = new ApqApprovalCommentsAttachResponseDTO();
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqsn(), request.getBusinessUnit());
        if (request.getCommentsText() != null) {
            apqRecord.setApprovalMtsn(memoService.saveMemo("APQ", request.getBusinessUnit(), request.getCommentsText(), request.getCommentsMtsn()));
            apqRecord.setIsApprovalTextRevised("T");
        }
        if (request.getAttachGrp() != null) {
            apqRecord.setAttachGrpAppr(request.getAttachGrp());
        }
        advProductQualityDAO.updateApqRecord(prepareApqRecordForSaving(apqRecord, userInfo.getLoginId(), dateUtils.getCurrentUTCDate()));
        response.setApqRecord(apqRecord);
        return response;
    }

    public ApqTaskPlanListResponseDTO getApqTaskPlanList(ApqTaskPlanListRequestDTO request) {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();
        response.setApqTaskPlanList(apqTaskPlanDAO.getApqTaskPlanListByApqsn(request.getBusinessUnit(), request.getApqsn()));
        return response;
    }

    public ApqTaskPlanListResponseDTO saveApqTaskPlans(ApqTaskPlanSaveRequestDTO req) throws Exception {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(req.getApqsn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        ApqTypeHist apqType = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), businessUnitList);
        List<ApqTaskPlanDTO> apqTaskPlans = req.getApqTaskPlans();
        List<ApqTaskPlan> apqTaskPlansFromDB = apqTaskPlanDAO.getApqTaskPlanListByApqsn(apqRecord.getBusinessUnit(), apqRecord.getApqsn());

        if (!isNull(apqTaskPlansFromDB)) {
            List<ApqTaskPlan> taskPlansToDelete = new ArrayList<>();
            for (int i = 0; i < apqTaskPlansFromDB.size(); ++i) {
                boolean isFound = false;
                for (int j = 0; j < apqTaskPlans.size() && !isFound && apqTaskPlans.get(j).getTpsn() != 0; ++j) {
                    if (apqTaskPlansFromDB.get(i).getTpsn() == apqTaskPlans.get(j).getTpsn()) {
                        isFound = true;
                        apqTaskPlans.get(j).setIndex(i);
                        apqTaskPlans.get(j).setExistInDb("T");
                    }
                }
                if (isFound == false) {
                    taskPlansToDelete.add(apqTaskPlansFromDB.get(i));
                }
            }
            if (!taskPlansToDelete.isEmpty()) {
                apqTaskPlanDAO.deleteObjects(taskPlansToDelete);
            }
        }

        List<ApqTaskPlan> responseTaskPlanList = new ArrayList<>();
        boolean priorTaskCompleted = false;  // for 1st row all prior task are completed
        ApqTaskPlan priorTaskPlan = new ApqTaskPlan();
        ApqTaskPlan headerTaskPlan = null;
        ApqTaskPlanDTO headerTaskPlanDTO = null;
        StringBuilder headerTaskPlanStatus = new StringBuilder();
        boolean headerSave = false;
        List <ApqTaskPlan> planListToSave = new ArrayList<>();
        Date currentDate = dateUtils.getCurrentUTCDate();
        boolean childTaskPlanDateNotCompleted = false;
        int numberOfChildTaskPlans = 0;
        String previousHeaderTaskPlanStatus = null;

        for (ApqTaskPlanDTO taskPlanFromReq : apqTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean taskComplete = false;
            ApqTaskPlan taskPlanToSave = new ApqTaskPlan();
            previousHeaderTaskPlanStatus = headerTaskPlanStatus.toString();

            boolean isAssignToChanged = false;

            if (isNew) {
                canSave = true;
                updateTaskPlan(taskPlanFromReq, taskPlanToSave, apqType, req.getLoginId(), priorTaskPlan, headerTaskPlanStatus);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);
                isAssignToChanged = !isNullorEmpty(taskPlanFromReq.getAssignTo());

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                ApqTaskPlan taskPlanOrig = apqTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                isAssignToChanged = (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && !isNullorEmpty(taskPlanToSave.getAssignTo()) &&
                        !taskPlanFromReq.getAssignTo().equals(taskPlanToSave.getAssignTo())) || (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && isNullorEmpty(taskPlanToSave.getAssignTo()));

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, apqType, req.getLoginId(), priorTaskPlan, headerTaskPlanStatus);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);

                String[] excludedProperties = {"apqTaskPlanPk", "nextEscDate", "dateModified", "isResultTextRevised", "isTaskPlanTextRevised", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);

                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsResultTextRevised())) || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));

            }

            // For a Header Task (e.g. H1), headerTaskPlanStatus is populating based on all the H1's child task and the next Header task (e.g. H2).
            // But H1's schedule status shouldn't be populated based on Header task H2. So, here exculding the H2's schedule status from headerTaskPlanStatus.
            if ("T".equals(taskPlanFromReq.getIsHeader())) {
                headerTaskPlanStatus.setLength(0);
                headerTaskPlanStatus.append(previousHeaderTaskPlanStatus);
            }

            taskComplete = "T".equals(taskPlanFromReq.getTaskCompleting());

            // Send email when previous task is completed
            if (priorTaskCompleted && "T".equals(apqType.getSendTaskEmailPrior()) && "F".equals(taskPlanToSave.getIsHeader()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
                notificationTemplateService.writeEmailRecordForApq(apqRecord, apqType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, true, taskPlanToSave, false);
            }

            if (!isNull(taskPlanToSave.getDateCompleted()) && !taskPlanToSave.getPercentComplete().equals(new BigDecimal(100))) {
                taskPlanToSave.setPercentComplete(BigDecimal.valueOf(100));
                canSave = true;
            }

            if("T".equals(taskPlanToSave.getIsHeader())) {
                if (numberOfChildTaskPlans > 0) {
                    headerSave |= modifyHeaderTaskPlan(headerTaskPlan, headerTaskPlanDTO, currentDate, childTaskPlanDateNotCompleted);
                }
                if(!isNull(headerTaskPlan) && (headerSave || !headerTaskPlanStatus.toString().equals(headerTaskPlan.getScheduleStatus()))) {
                    if (numberOfChildTaskPlans > 0) {
                        headerTaskPlan.setScheduleStatus(headerTaskPlanStatus.toString());
                    }
                    planListToSave.add(prepareTaskPlanBeforeSaving(headerTaskPlan, req.getLoginId(), currentDate,
                            apqRecord, apqType, false));
                }
                headerTaskPlan = taskPlanToSave;
                headerSave = canSave;
                headerTaskPlanDTO = taskPlanFromReq;
                numberOfChildTaskPlans = 0;
                headerTaskPlanStatus.setLength(0);
                childTaskPlanDateNotCompleted = false;
            } else {
                numberOfChildTaskPlans++;
                childTaskPlanDateNotCompleted |= isNull(taskPlanToSave.getDateCompleted());
                if (canSave) {
                    planListToSave.add(prepareTaskPlanBeforeSaving(taskPlanToSave, req.getLoginId(), currentDate,
                            apqRecord, apqType, isAssignToChanged));
                }
            }

            if(isNullorEmpty(taskPlanToSave.getRiskAssessmentReq())) {
                taskPlanToSave.setRiskAssessmentReq("F");
            }

            priorTaskCompleted = taskComplete;
            priorTaskPlan = priorTaskCompleted ? taskPlanToSave : new ApqTaskPlan();
            responseTaskPlanList.add(taskPlanToSave);
        }

        if (numberOfChildTaskPlans > 0) {
            headerSave |= modifyHeaderTaskPlan(headerTaskPlan, headerTaskPlanDTO, currentDate, childTaskPlanDateNotCompleted);
        }
        if(!isNull(headerTaskPlan) && (headerSave || !headerTaskPlanStatus.toString().equals(headerTaskPlan.getScheduleStatus()))) {
            if (numberOfChildTaskPlans > 0) {
                headerTaskPlan.setScheduleStatus(headerTaskPlanStatus.toString());
            }
            planListToSave.add(prepareTaskPlanBeforeSaving(headerTaskPlan, req.getLoginId(), currentDate,
                    apqRecord, apqType, false));
        }

        apqTaskPlanDAO.saveOrUpdateApqTaskPlanList(planListToSave);

        String processingStatus = getApqProcessingScheduleStatusFromTaskPlans(apqTaskPlans);

        if (!processingStatus.equals(apqRecord.getScheduleStatus())) {
            apqRecord.setScheduleStatus(processingStatus);
            advProductQualityDAO.updateApqRecord(prepareApqRecordForSaving(apqRecord, req.getLoginId(), currentDate));
        }

        response.setApqTaskPlanList(responseTaskPlanList);
        return response;
    }

    private boolean modifyHeaderTaskPlan(ApqTaskPlan headerTaskPlan, ApqTaskPlanDTO headerTaskPlanDTO, Date currentDate, boolean childTaskPlanDateNotCompleted) {
        if (!isNull(headerTaskPlan)) {
            if (childTaskPlanDateNotCompleted) {
                if (!isNull(headerTaskPlan.getDateCompleted())) {
                    headerTaskPlan.setDateCompleted(null);
                    headerTaskPlan.setCompletedBy(null);
                    headerTaskPlan.setTaskComplete("F");
                    return true;
                }
            } else if (isNull(headerTaskPlan.getDateCompleted()) && !"T".equals(headerTaskPlanDTO.getTaskReopening())) {
                headerTaskPlan.setDateCompleted(currentDate);
                headerTaskPlan.setTaskComplete("T");
                headerTaskPlan.setCompletedBy(userInfo.getLoginId());
                headerTaskPlan.setPercentComplete(BigDecimal.valueOf(100));
                return true;
            }
        }
        return false;
    }

    private void updateTaskPlan(ApqTaskPlanDTO taskPlanFromReq, ApqTaskPlan taskPlanOrig, ApqTypeHist apqType, String loginId,
                                ApqTaskPlan priorTaskPlan, StringBuilder headerTaskPlanStatus) {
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
                (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && apqType.getEscNotifyWp() != null) {
            Date indexDate = taskPlanFromReq.getDateActionDue() != null ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
            taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, apqType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
        }

        // Clear last escalation fields on task completion
        if ("T".equals(taskPlanFromReq.getTaskCompleting())) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("T");
            taskPlanFromReq.setPercentComplete(BigDecimal.valueOf(100));
            taskPlanFromReq.setDateCompleted(dateToday);
            if(isNullorEmpty(taskPlanFromReq.getCompletedBy())) {
                taskPlanFromReq.setCompletedBy(loginId);
            }
        }

        // Clear copleted date and completed by field on reopening
        if ("T".equals(taskPlanFromReq.getTaskReopening())) {
            taskPlanFromReq.setCompletedBy(null);
            taskPlanFromReq.setDateCompleted(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("F");
            taskPlanFromReq.setPercentComplete(BigDecimal.ZERO);
            if (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && apqType.getEscNotifyWp() != null) {
                Date indexDate = taskPlanFromReq.getDateActionDue() != null ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, apqType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }

        if ("T".equals(priorTaskPlan.getTaskComplete()) && "F".equals(taskPlanFromReq.getTaskComplete()) && taskPlanFromReq.getDaysRequired() > 0) {
            taskPlanFromReq.setDateActionDue(nextDateInRange.calculateNextDate(priorTaskPlan.getDateCompleted(), (int)taskPlanFromReq.getDaysRequired(), taskPlanFromReq.getBusinessUnit()));
            if (apqType.getEscNotifyWp() != null) {
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(taskPlanFromReq.getDateActionDue(), apqType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
            taskPlanFromReq.setScheduledStartDate(dateToday);
        }
        evaluateScheduleStatus(taskPlanFromReq, headerTaskPlanStatus,
                !StringHelper.areEqualMatchIfNullAndEmpty(taskPlanFromReq.getScheduleStatus(), taskPlanOrig.getScheduleStatus()), true);
    }

    private void updateTaskPlanMemoText(ApqTaskPlanDTO taskPlan, boolean isNew) {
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
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("APQ", taskPlan.getBusinessUnit(), memoText, taskPlan.getTaskPlanMtsn()));
        }
        if ("T".equals(taskPlan.getIsResultTextRevised())) {
            taskPlan.setResultMtsn(memoService.saveMemo("APQ", taskPlan.getBusinessUnit(), taskPlan.getTaskResultText(), taskPlan.getResultMtsn()));
        }
    }

    public ApqActionHistoryListResponseDTO getApqActionHistoryList(ApqActionHistoryListRequestDTO request) {
        ApqActionHistoryListResponseDTO response = new ApqActionHistoryListResponseDTO();
        response.setApqAgingList(advProductQualityDAO.getApqActionHistoryList(request.getApqsn(), request.getBusinessUnit()));
        return response;
    }

    public ApqTypeToRptTypeRelListResponseDTO getApqTypeToRptTypeRelList(BaseRequestDTO req){
        ApqTypeToRptTypeRelListResponseDTO response = new ApqTypeToRptTypeRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setApqTypeToApqProcessReportList(advProductQualityDAO.getApqTypeToRptTypeRelList(businessUnits));
        return response;
    }

    public ApqPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), ApqPwadmin.class);;
        ApqPwAdminResponseDTO response = new ApqPwAdminResponseDTO();
        response.setApqPwadmin(apqPwAdmin);
        return response;
    }

    public void evaluateScheduleStatus(ApqTaskPlanDTO taskPlanFromReq, StringBuilder headerTaskPlanStatus, boolean updateHeaderOnly, boolean evaluateAllTaskToPopulateHeaderTaskStatus) {
        if (!updateHeaderOnly) {
            Date endDate = isNull(taskPlanFromReq.getDateExtended()) ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (isNull(endDate)) {
                if (evaluateAllTaskToPopulateHeaderTaskStatus) {
                    populateStatusForHeaderTaskPlan(taskPlanFromReq, headerTaskPlanStatus);
                }
                return;
            } else if (!isNull(taskPlanFromReq.getDateCompleted())) {
                taskPlanFromReq.setScheduleStatus(DateUtils.differenceInDays(currentDate, endDate) < 0L ? "Late" : "");
            } else if (!isNull(taskPlanFromReq.getScheduledStartDate())) {
                long timeRange = DateUtils.differenceInDays(taskPlanFromReq.getScheduledStartDate(), endDate);
                long timeElapsed = DateUtils.differenceInDays(taskPlanFromReq.getScheduledStartDate(), currentDate);
                if (timeRange == 0) {
                    taskPlanFromReq.setScheduleStatus(timeElapsed > timeRange && "F".equals(taskPlanFromReq.getTaskComplete()) ? "Late" : "");
                } else if (timeElapsed > timeRange) {
                    taskPlanFromReq.setScheduleStatus("Late");
                } else {
                    long percentTimeRangeElapsed = (timeElapsed * 100) / timeRange;
                    taskPlanFromReq.setScheduleStatus(taskPlanFromReq.getPercentComplete().longValue() >= percentTimeRangeElapsed
                            ? "" : "Pending");
                }
            } else {
                taskPlanFromReq.setScheduleStatus(DateUtils.differenceInDays(currentDate, endDate) < 0L ? "Late" : "Pending");
            }
        }
        populateStatusForHeaderTaskPlan(taskPlanFromReq, headerTaskPlanStatus);
    }

    public String getApqProcessingScheduleStatusFromTaskPlans(List<ApqTaskPlanDTO> taskPlanList) {
        String processingStatus = "Green";
        for (ApqTaskPlanDTO taskPlan : taskPlanList) {
            GTaskCode taskCode = dmTaskCodeDAO.getDMTaskCode(Arrays.asList(taskPlan.getBusinessUnit()), taskPlan.getTaskCode(), "A");
            if (!isNull(taskCode) && "T".equals(taskCode.getAlwScheduleStatImpactApq())) {
                if ("Late".equals(taskPlan.getScheduleStatus())) {
                    processingStatus = "Red";
                } else if ("Pending".equals(taskPlan.getScheduleStatus()) && !"Red".equals(processingStatus)) {
                    processingStatus = "Yellow";
                }
            }
        }
        return processingStatus;
    }

    public ApqTaskPlan prepareTaskPlanBeforeSaving(ApqTaskPlan taskPlan, String loginId, Date currentDate,
                                                   ApqRecord apqRecord, ApqTypeHist apqType, boolean isAssignToChanged) throws Exception {

        updateTaskPlanFields(taskPlan, loginId, currentDate);
        // Send email on assignedTo - DISABLED to prevent duplicate emails
        // Email sending is now handled by the bulk email API (TaskPlanService.sendTaskPlanAssigneeEmailForApq)
        // Called from client after save completes via /sendTaskPlanAssignEmails endpoint
//         if (!isNull(apqRecord) && "T".equals(apqType.getSendTaskEmailAssigned()) && !isNullorEmpty(taskPlan.getAssignTo()) && isAssignToChanged) {
//             notificationTemplateService.writeEmailRecordForApq(apqRecord, apqType.getNotifiTempltTaskCompleted(),
//                     "", taskPlan.getAssignTo(), "",  false, true, taskPlan, false);
//         }
        return taskPlan;
    }

    public ApqTaskPlan updateTaskPlanFields(ApqTaskPlan taskPlan, String loginId, Date currentDate)  {

        taskPlan.setRevision(taskPlan.getRevision() + 1);
        taskPlan.setWhoModified(loginId);
        taskPlan.setDateModified(currentDate);

        return taskPlan;
    }
    
    public ApqRecord prepareApqRecordForSaving(ApqRecord apqRecord, String loginId, Date currentDate) {
        apqRecord.setWhoModified(loginId);
        apqRecord.setDateModified(currentDate);
        apqRecord.setRevision(apqRecord.getRevision() + 1);
        return apqRecord;
    }

    private void populateStatusForHeaderTaskPlan(ApqTaskPlanDTO taskPlanFromReq, StringBuilder headerTaskPlanStatus) {
        if ("Late".equals(taskPlanFromReq.getScheduleStatus()) && !"Late".equals(headerTaskPlanStatus.toString())) {
            headerTaskPlanStatus.setLength(0);
            headerTaskPlanStatus.append("Late");
        } else if ("Pending".equals(taskPlanFromReq.getScheduleStatus()) && isNullorEmpty(headerTaskPlanStatus.toString())) {
            headerTaskPlanStatus.setLength(0);
            headerTaskPlanStatus.append("Pending");
        }
    }
}
