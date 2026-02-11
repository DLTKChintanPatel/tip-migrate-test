// LINT_TAG AD901C667879689C9E2A3BF7BF230BCA43E813EDD9AA0EBBA5377AF6240C7402
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FmeEscalationDAO;
import com.tiptech.tipqadatamodel.dao.FmeTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.FmeVoidDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.FmeApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeListResultDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeSaveMemoRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeSaveMemoResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.FmeTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveFmeEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.FailureModeEffectsRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeEffectsResponseDTO;
import com.tiptech.tipqaservices.dto.FmeActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.FmeReverseRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignFmeRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.lang3.tuple.ImmutablePair;
import org.apache.commons.lang3.tuple.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.IncRevLetter;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.TipUtils.dateEqual;
import static java.util.Objects.isNull;


@Service(value = "FailureModeEffectsService")
@Scope("singleton")
public class FailureModeEffectsService extends BaseDAO {

    final static Logger logger = LogManager.getLogger(FailureModeEffectsService.class);

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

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
    private FmeTypeDAO fmeTypeDAO;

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
    private FmeVoidDAO fmeVoidDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private FmeEscalationDAO fmeEscalationDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService; //NOPMD

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private FmeTaskPlanDAO fmeTaskPlanDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private UtilService utilService;
    
    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private CustomerDAO customerDAO;

    public FmeListResponseDTO queryFmeList(QueryRequestDTO request) throws Throwable {
        FmeListResponseDTO response = new FmeListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("FME_RECORD.FME_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> fmeTypesToView = allowDenyMap.get("FMETypesView");
        List<String> fmeTypesToEdit = allowDenyMap.get("FMETypesEdit");

        List<FmeListResultDTO> fmeRecords = failureModeEffectsDAO.getFmeList(null, userInfo.getSuppliers(), userInfo.getRestrictCustomer(),
                userInfo.getBusinessUnit(), businessUnitList, fmeTypesToView, qOptions, maxplus, 0, null,
                request.getSupplierSiteCodeMap(), userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode());
        if (!fmeRecords.isEmpty() && max > 0 && fmeRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }

        HashMap<String, String> fmeTypesAvailableToViewOnly = new HashMap<>();

        //FmeTypes which are available to view and/or edit
        for (String key : fmeTypesToView) {
            fmeTypesAvailableToViewOnly.put(key, key);
        }

        //Keep FmeTypes which are available to view only(not available for edit)
        for (String key : fmeTypesToEdit) {
            fmeTypesAvailableToViewOnly.remove(key);
        }

        //Mark flag in read only FMEs.
        for (FmeListResultDTO fmeRecord : fmeRecords) {
            if (fmeTypesAvailableToViewOnly.containsKey(fmeRecord.getFmeType())) {
                fmeRecord.setFmeViewOnly(Boolean.TRUE);
            } else {
                fmeRecord.setFmeViewOnly(Boolean.FALSE);
            }
        }

        if(request.getShowLine() == null || !request.getShowLine()) {
            //Remove the Duplicates
            HashSet<Pair<Long, String>> seen = new HashSet<>();
            fmeRecords.removeIf(e -> !seen.add(new ImmutablePair<>(e.getFmesn(), e.getBusinessUnit())));
        }
        if (max > 0 && fmeRecords.size() > max) {
            fmeRecords.subList(max, fmeRecords.size()).clear();
        }

        response.setFmeResultDTOList(fmeRecords);

        return response;
    }

    private boolean validateForRestrictSupplier(String supplier) {
        return isNullorEmpty(userInfo.getRestrictSupplier()) ||  !isNullorEmpty(supplier);
    }

    private boolean isFmeRecordModified(FmeRecord previousVersion, FmeRecord currentVersion) {
        String[] excludedProperties = {"fmeRecordPk", "whoModified", "revision", "dateModified", "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised"};
        return  ("T".equalsIgnoreCase(currentVersion.getIsApprovalTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsClosureTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsProcessingTextRevised()))
//                || ("T".equalsIgnoreCase(currentVersion.getIsRiskTextRevised()))
                || PropertyHelper.isModified(previousVersion, currentVersion, false, excludedProperties);
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        return (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
    }

    private void validateFmeRecordIdentification(Session session, FmeRecord fmeRecord, FmeTypeHist fmeTypeHist, boolean userAcceptAllWarning,
                                                 Map<String, String> fails, List<String> businessUnitList, List<String> hiddenElementList) throws Exception {

        String businessUnit = fmeRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(fmeTypeHist.getForceFmeSummary()) && isNullorEmpty(fmeRecord.getFmeSummary()) && !hiddenElementList.contains("fmeSummary")) {
            fails.put("fmeSummary", "V");
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fmePo") ? "O" : fmeTypeHist.getPoNumberValidate());
        resultPair = validationService.validatePO(session, fmeRecord.getFmePo(), fmeRecord.getFmeLn(), fmeRecord.getReleaseNum(), fmeRecord.getBusinessUnit(), "T", validation, false);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmePo", validation.getText());
        }


        // Reference comment from CA: rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(hiddenElementList.contains("fmeSupplier") ? "O" : fmeTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, fmeRecord.getFmeSupplier(), fmeRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmeSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in FME Type.
//        if (resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
        if (userInfo.isActivateSupplierBySiteCode()) {
                resultPair = validationService.validateSupplierSite(session, fmeRecord.getSiteCode(), fmeRecord.getBusinessUnit(), validation, fmeRecord.getFmeSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fmePn") ? "O" : fmeTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, fmeRecord.getFmePn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmePn", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fmeProgramcode") ? "O" : fmeTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, fmeRecord.getFmeProgramcode(), fmeRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmeProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fmeProject") ? "O" : fmeTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, fmeRecord.getFmeProject(), fmeRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmeProject", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("fmeContract") ? "O" : fmeTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, fmeRecord.getFmeContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("fmeContract", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerNumber") ? "O" : fmeTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, fmeRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerName") ? "O" : fmeTypeHist.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(fmeRecord.getCustomerNumber(), fmeRecord.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerName", validation.getText());
        }
    }

    private void validateFmeRecordAtNew(Session session, FmeRecord fmeRecord, FmeTypeHist fmeTypeHist, boolean userAcceptAllWarning,
                                             Map<String, String> fails, List<String> hiddenElementList) {
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(hiddenElementList.contains("owner") ? "O" : fmeTypeHist.getOwnerValidate());
        resultPair = validationService.validateLoginidBumOrApprGrp(session, fmeRecord.getOwner(), fmeRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("owner", validation.getText());
        }
        if(fmeRecord.getDueDate() == null) {
            fails.put("dueDate", "V");
        }
        if(isNullorEmpty(fmeRecord.getCategory())) {
            fails.put("category", "V");
        }
    }

    private void validateFmeRecordAtWp(FmeRecord fmeRecord, Map<String, String> fails) { //NOPMD
//        if(isNullorEmpty(fmeRecord.getRiskAssessmentLevel())) {
//            fails.put("riskAssessmentLevel", "V");
//        }
    }

    private void validateFmeRecordAtWcl(FmeRecord fmeRecord, Map<String, String> fails) {
        if("F".equals(fmeRecord.getFmeDocumentCompleted())) {
            fails.put("fmeDocumentCompleted", "V");
        }
    }

    private String validateFmeRecord(Session session, FmeRecord fmeRecord, FmeTypeHist fmeTypeHist,
                                     boolean userAcceptAllWarning, boolean fromIdentification) throws Exception {
        Map<String, String> fails = new HashMap();
        String businessUnit = fmeRecord.getBusinessUnit();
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

        List<String> screenNameList = new ArrayList<>();
        screenNameList.add("fmeIdentification");
        screenNameList.add("fmeProcessing");
        screenNameList.add("fmeClosure");

        List<String> hiddenElementList = uiLayoutService.getAdminDrawerViewElementsId(fmeTypeHist.getType(), fmeTypeHist.getTypeRev(), businessUnit, screenNameList, "adminDrawerView");
        this.validateFmeRecordIdentification(session, fmeRecord, fmeTypeHist, userAcceptAllWarning || !fromIdentification, fails, businessUnitList, hiddenElementList);
        if(!fromIdentification) { // While creating there will be no owner field in identification
            this.validateFmeRecordAtNew(session, fmeRecord, fmeTypeHist, userAcceptAllWarning, fails, hiddenElementList);
            if("WP".equals(fmeRecord.getFmeStatus())) {
                this.validateFmeRecordAtWp(fmeRecord, fails);
            }
            if("WCL".equals(fmeRecord.getFmeStatus())) {
                this.validateFmeRecordAtWcl(fmeRecord, fails);
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private Long getWarnUserDays(FmeTypeHist typeHist, String fmeStatus) {
        switch (fmeStatus) {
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

    private void setEscalationFields(FmeTypeHist typeHist, FmeRecord fmeRecord) {
        Long warnDays = getWarnUserDays(typeHist, fmeRecord.getFmeStatus());
        if(isNull(warnDays) || (!"WP".equals(fmeRecord.getFmeStatus()) && warnDays == 0)) {
            resetFmeEscalationFields(fmeRecord);
        } else {
            fmeRecord.setLastEscLoginid(null);
            Date dateToConsider = getDateToConsiderForEscalationByStatus(fmeRecord);
            fmeRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateToConsider, warnDays.intValue(), fmeRecord.getBusinessUnit()));
        }
    }

    private Date getDateToConsiderForEscalationByStatus(FmeRecord fmeRecord) {
        Date dateToConsider;
        switch (fmeRecord.getFmeStatus()) {
            case "WP":
                dateToConsider = fmeRecord.getFmeExtension() != null ? fmeRecord.getFmeExtension() : fmeRecord.getDueDate();
                break;
            default:
                dateToConsider = dateUtils.getCurrentUTCDate();
                break;
        }
        return dateToConsider;
    }

    private void resetFmeEscalationFields(FmeRecord fmeRecord) {
        fmeRecord.setLastEscLoginid(null);
        fmeRecord.setNextEscDate(null);
    }

    private boolean shouldUpdateEscalationFields(FmeRecord previousFmeRecord, FmeRecord updatedFmeRecord) {
        boolean shouldUpdateEscalation = false;
        if (!isNull(previousFmeRecord)) {
            if (!isNull(updatedFmeRecord)) {
                shouldUpdateEscalation |= !isNull(previousFmeRecord.getDueDate())
                        || !dateEqual(previousFmeRecord.getDueDate(), updatedFmeRecord.getDueDate());
            }
            shouldUpdateEscalation = shouldUpdateEscalation || !isNull(updatedFmeRecord.getNextEscDate());
        } else {
            shouldUpdateEscalation = !isNull(updatedFmeRecord.getDueDate()) && !isNullorEmpty(updatedFmeRecord.getFmeWhoResp());
        }
        return shouldUpdateEscalation;
    }

    public void updateActionHistory(Session session,FmeRecord fmeRecord, String businessUnit, String loginId,
                                     String afterStatus, String beforeStatus, String agingMemo, long attachmentGrp) throws Exception {
        agingService.saveAgingInfo(session, "FME", fmeRecord.getFmesn(), beforeStatus, afterStatus, fmeRecord.getFmeWhoResp(), fmeRecord.getFmeDeptResp(),
                fmeRecord.getFmeRev(), agingMemo, loginId, businessUnit, attachmentGrp);
    }

    @Transactional
    public FmeCreateOrUpdateResponseDTO createOrUpdate(FmeCreateOrUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        FmeCreateOrUpdateResponseDTO response = new FmeCreateOrUpdateResponseDTO();
        boolean canSave;
        boolean updateAging = false;

        FmeRecord requestFmeRecord = req.getFmeRecord();
        FmeRecord originalFmeRecordInDB = new FmeRecord();
        String businessUnit = req.getBusinessUnit();
        if(isNullorEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean invalidFmeRecord = false;
        if(requestFmeRecord == null) {
            invalidFmeRecord = true;
        } else if (!req.isIsCreating()) {
            originalFmeRecordInDB = failureModeEffectsDAO.getFmeRecordByFmeSn(session, requestFmeRecord.getFmesn(), businessUnit);
            invalidFmeRecord = isNull(originalFmeRecordInDB);
        }

        if(invalidFmeRecord) {
            response.setMessage("ADVANCE_PRODUCT_QUALITY_PLANNING_NOT_FOUND");
        } else if (!validateForRestrictSupplier(requestFmeRecord.getFmeSupplier())) {
            response.setMessage("FME_SUPPLIER_NOT_BE_BLANK");
        } else if (isNullorEmpty(requestFmeRecord.getFmeType()) || requestFmeRecord.getTypeRev() <= 0) {
            response.setMessage("FMETYPE_REVESION_NOT_BE_BLANK");
        } else {
            FmeRecord fmeRecordToSave = new FmeRecord();
            if (req.isIsUpdating() || req.isIsCreating()) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                FmeTypeHist fmeTypeHist = fmeTypeDAO.getFmeTypeHist(session, requestFmeRecord.getFmeType(), requestFmeRecord.getTypeRev(), businessUnitList);
                BeanUtils.copyProperties(requestFmeRecord, fmeRecordToSave);
                this.initializeOrUpdateFmeRecord(fmeRecordToSave, businessUnit, userInfo.getLoginId(), req.isIsCreating());

                // Preserve Task Plan completion fields from database for existing records
                if (!req.isIsCreating() && originalFmeRecordInDB != null) {
                    fmeRecordToSave.setTaskPlanComplete(originalFmeRecordInDB.getTaskPlanComplete() != null ? originalFmeRecordInDB.getTaskPlanComplete() : "F");
                    fmeRecordToSave.setTaskPlanCompletedBy(originalFmeRecordInDB.getTaskPlanCompletedBy());
                    fmeRecordToSave.setTaskPlanDateCompleted(originalFmeRecordInDB.getTaskPlanDateCompleted());
                }
                if (fmeRecordToSave.getTaskPlanComplete() == null) {
                    fmeRecordToSave.setTaskPlanComplete("F");
                }
                this.updateMemoTextsForFmeRecord(session, req, fmeRecordToSave);
                canSave = req.isIsCreating() || (req.isIsUpdating() && this.isFmeRecordModified(originalFmeRecordInDB, fmeRecordToSave));
                boolean fromIdentification = !isNullorEmpty(req.getScreenName()) && EnumTypes.FME_SCREEN_NAME.FME_IDENTIFICATION.getValue().equals(req.getScreenName());
                String errorMsg = this.validateFmeRecord(session, fmeRecordToSave, fmeTypeHist, req.isUserAcceptedAllWarnings(), fromIdentification);
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidationFailed(true);
                } else if (canSave) {
                    if((!isNull(fmeRecordToSave.getDueDate()) || !"WP".equals(fmeRecordToSave.getFmeStatus())) && (req.isIsCreating() || shouldUpdateEscalationFields(originalFmeRecordInDB, fmeRecordToSave))) {
                        setEscalationFields(fmeTypeHist, fmeRecordToSave);
                    }
                    failureModeEffectsDAO.updateFmeRecord(session, fmeRecordToSave);
                    if (req.isIsUpdating() && updateAging) {
                        this.updateActionHistory(session, fmeRecordToSave, businessUnit, userInfo.getLoginId(), fmeRecordToSave.getFmeStatus(),
                                originalFmeRecordInDB.getFmeStatus(), "", 0);
                    } else if(req.isIsCreating()) {
                        this.updateActionHistory(session, fmeRecordToSave, businessUnit, userInfo.getLoginId(), fmeRecordToSave.getFmeStatus(),
                                "-", "", 0);
                        creatingCustomElementsForFmeRecord(session, fmeRecordToSave, fmeTypeHist);
                    }
                    session.flush();
                    response.setFmeData(getFmeDataForFmeRecord(session, fmeRecordToSave, fmeTypeHist, businessUnitList));
                    response.setFmeListRow(getFmeListResultDTOForFmesn(session, fmeRecordToSave, req.getConditions(), businessUnit, businessUnitList));
                }
            }
        }

        return response;
    }

    @Transactional
    public void deleteFme(FmeDeleteRequestDTO req) {
        failureModeEffectsDAO.deleteFme(sessionFactory.getCurrentSession(), req.getBusinessUnit(), req.getFmesn());
    }

    private void updateMemoTextsForFmeRecord(Session session, FmeCreateOrUpdateRequestDTO req, FmeRecord fmeRecordToSave) throws Exception {
        if("T".equals(fmeRecordToSave.getIsProcessingTextRevised())) {
            fmeRecordToSave.setProcessingMtsn(
                memosDAO.updateMemo(session, "FME", req.getProcessingCommentText(), fmeRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if("T".equals(fmeRecordToSave.getIsClosureTextRevised())) {
            fmeRecordToSave.setClosureMtsn(
                memosDAO.updateMemo(session, "FME", req.getClosureCommentText(), fmeRecordToSave.getBusinessUnit(), 0L)
            );
        }
    }

    private FailureModeEffectsResponseDTO getFmeDataForFmeRecord(Session session, FmeRecord fmeRecord, FmeTypeHist typeHist, List<String> businessUnitList) {
        FailureModeEffectsResponseDTO response = new FailureModeEffectsResponseDTO();
        FmeTypeHist fmeType = null;
        FmeAdditionalInfoDTO additionalInfoDTO = new FmeAdditionalInfoDTO();
        Boolean isFmeViewOnly = true;
        if (!isNull(fmeRecord)) {
            fmeType = typeHist;
            additionalInfoDTO = getFmeAdditionalInfo(session, fmeRecord, businessUnitList);
            if(!isNull(fmeRecord) && !isNullorEmpty(fmeRecord.getCustomerNumber())) {
                GCustomer gCustomer = customerDAO.getCustomerRecord(fmeRecord.getCustomerNumber(), businessUnitList);
                if(!isNull(gCustomer)) {
                    fmeRecord.setCustomerName(gCustomer.getCustomerName());
                }
            }
            isFmeViewOnly = isFmeTypeViewOnly(fmeType);
        }

        response.setFmeRecord(fmeRecord);
        response.setFmeType(fmeType);
        response.setAdditionalInfo(additionalInfoDTO);
        response.setFmeViewOnly(isFmeViewOnly);

        return response;
    }

    private FmeListResultDTO getFmeListResultDTOForFmesn(Session session, FmeRecord fmeRecord, String conditions, String businessUnit, List<String> businessUnitList) throws Exception {
        QueryOptionsDTO qOptions = isNullorEmpty(conditions)
                ? new QueryOptionsDTO()
                : queryService.processQuery("FME", conditions);
        List<FmeListResultDTO> fmeResultList = failureModeEffectsDAO.getFmeList(session, null, null,
                businessUnit, businessUnitList, null, qOptions, 1, fmeRecord.getFmesn(), null);
        FmeListResultDTO fmeListRow = new FmeListResultDTO();
        if(fmeResultList != null && !fmeResultList.isEmpty()) {
            fmeListRow = fmeResultList.get(0);
        } else {
            BeanUtils.copyProperties(fmeRecord, fmeListRow);
        }
        return fmeListRow;
    }

    private void creatingCustomElementsForFmeRecord(Session session, FmeRecord fmeRecord, FmeTypeHist fmeTypeHist) throws SQLException {

        //Lock custom element revisions
        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
        customElementRequest.setModuleFk(fmeTypeHist.getFmeTypePk());
        customElementRequest.setModuleRev(fmeTypeHist.getTypeRev());
        customElementRequest.setModuleName("FME");
        //Get all elements regardless of screen name
        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(session, customElementRequest);
        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
            Set <String> gUiElementKeySet = new HashSet<>();
            for (CustomElementDTO elementDTO: customElementsForForOtherScreen.getElements()) {
                String key = String.valueOf(elementDTO.getElementId()) + '#' + String.valueOf(elementDTO.getGUiElementsPk()) + '#' + String.valueOf(elementDTO.getRevision());
                if(!gUiElementKeySet.contains(key)) {
                    gUiElementKeySet.add(key);
                    GUiElementsRevisions elementRev = new GUiElementsRevisions("FME",
                            fmeRecord.getFmesn(),
                            elementDTO.getElementId(),
                            elementDTO.getGUiElementsPk(),
                            elementDTO.getRevision(),
                            fmeRecord.getBusinessUnit());
                    session.saveOrUpdate(elementRev);
                }
            }
        }
    }

    private void initializeOrUpdateFmeRecord(FmeRecord fmeRecord, String businessUnit, String loginId, boolean isCreating) {
        Date dateNow = dateUtils.getCurrentUTCDate();
        if (isCreating) {
            fmeRecord.setFmeStatus("NEW");
            fmeRecord.setFmeWhoResp(loginId);
            fmeRecord.setFmeDateCreat(dateNow);
            fmeRecord.setFmeInspector(loginId);
            fmeRecord.setFmeRev("A");
            fmeRecord.setBusinessUnit(businessUnit);
            fmeRecord.setScheduleStatus("Green"); // on Processing tab, WR-TWJ-783JMW0009.10
            fmeRecord.setIsProcessingAttachRevised("F");
            fmeRecord.setIsProcessingTextRevised("F");
            fmeRecord.setIsApprovalAttachmentRevised("F");
            fmeRecord.setIsApprovalTextRevised("F");
            fmeRecord.setIsClosureAttachmentRevised("F");
            fmeRecord.setIsClosureTextRevised("F");
            fmeRecord.setTaskPlanComplete("F");
            fmeRecord.setFmeDocumentCompleted("F");
            fmeRecord.setApprovalMtsn(0L);
            fmeRecord.setRevision(0);
        }
        fmeRecord.setWhoModified(loginId);
        fmeRecord.setDateModified(dateNow);
        fmeRecord.setRevision(fmeRecord.getRevision() + 1);
    }

    public FmeAdditionalInfoDTO getFmeAdditionalInfo(Session session, FmeRecord fmeRecord, List<String> businessUnitList) {
        FmeAdditionalInfoDTO additionalInfoDTO = new FmeAdditionalInfoDTO();
        if (!isNull(fmeRecord.getFmePn())) {
            GItemMaster gItem = session == null
                    ? itemDAO.getItemMaster(fmeRecord.getFmePn(), businessUnitList)
                    : itemDAO.getItemMaster(fmeRecord.getFmePn(), businessUnitList, session);
            if (gItem != null) {
                additionalInfoDTO.setPartDescription(gItem.getPartDesc());
            }
        }

        if (!isNullorEmpty(fmeRecord.getFmeProject())) {
            GProject gProject = projectDAO.getProject(fmeRecord.getFmeProject(), businessUnitList);
            if(gProject != null) {
                additionalInfoDTO.setFmeProjectDesc(gProject.getProjectDesc());
            }
        }
        
        return additionalInfoDTO;
    }

    public boolean isFmeTypeViewOnly(FmeTypeHist typeHist) {
        boolean isFmeViewOnly = true;
        if (!isNull(typeHist)) {
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> fmeTypesToView = allowDenyMap.get("FMETypesView");
            List<String> fmeTypesToEdit = allowDenyMap.get("FMETypesEdit");
            if (fmeTypesToView.contains(typeHist.getType()) && !fmeTypesToEdit.contains(typeHist.getType())) {
                isFmeViewOnly = true;
            } else {
                isFmeViewOnly = false;
            }
        }
        return isFmeViewOnly;
    }

    public FailureModeEffectsResponseDTO getFailureModeEffectsData(FailureModeEffectsRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(request.getFmesn(), request.getBusinessUnit());
        FmeTypeHist fmeType = null;
        if (!isNull(fmeRecord)) {
            fmeType = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), businessUnitList);
        }

        FailureModeEffectsResponseDTO response = getFmeDataForFmeRecord(null, fmeRecord, fmeType, businessUnitList);
        return response;
    }

    public FmeAuxiliaryDataResponseDTO getFmeAuxiliaryData(BaseRequestDTO request) throws Exception {
        FmeAuxiliaryDataResponseDTO response = new FmeAuxiliaryDataResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        FmePwadmin fmePwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), FmePwadmin.class);
        List<GCategory> categoryList = gCategoryDAO.getGCategoryList(new GCategoryListRequestDTO(null, null,
                "A", null, null, null, "T", null,null), buList);
        response.setFmePwadmin(fmePwAdmin);
        response.setCategoryList(categoryList);
        return response;
    }

    public FmeVoidDataResponseDTO getFmeVoidData(FmeVoidDataRequestDTO req) {
        FmeVoidDataResponseDTO response = new FmeVoidDataResponseDTO();
        //List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> fmeTypesToView = allowDenyMap.get("FMETypesView");
        List<FmeVoidDTO> list = fmeVoidDAO.getFmeVoidDataList(businessUnitList, req, fmeTypesToView, userInfo.isActivateSupplierBySiteCode());
        response.setList(list);

        return response;

    }

    @Transactional
    public ResultDTO voidFmeDocument(FmeVoidRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getFmesn(), "FME", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<FmeAging> actionList = fmeVoidDAO.getFmeActionHistoryList(req.getFmesn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        FmeAging last = actionList.get(0);
        long delay = agingService.calcAgingDelay(last.getActionDate(), now, req.getBusinessUnit());
        try {
            Session session = sessionFactory.getCurrentSession();
            FmeRecord fme = fmeVoidDAO.getUniqueFmeRecord(req.getBusinessUnit(), req.getFmesn());

            FmeTypeHist fmeTypeDetail = fmeTypeDAO.getFmeTypeHist(fme.getFmeType(), fme.getTypeRev(), businessUnitList);
            String fmeStatus = fme.getFmeStatus();
            boolean allowVoid = true;
            if("NEW".equals(fmeStatus) && "F".equals(fmeTypeDetail.getAlwVdFromNew())) {
                allowVoid = false;
            }
            if("WP".equals(fmeStatus) && "F".equals(fmeTypeDetail.getAlwVdFromWp())) {
                allowVoid = false;
            }
            if("WA".equals(fmeStatus) && "F".equals(fmeTypeDetail.getAlwVdFromWa())) {
                allowVoid = false;
            }
            if("WCL".equals(fmeStatus) && "F".equals(fmeTypeDetail.getAlwVdFromWcl())) {
                allowVoid = false;
            }
            if("CLS".equals(fmeStatus) && "F".equals(fmeTypeDetail.getAlwVdFromCls())) {
                allowVoid = false;
            }
            if(!allowVoid) {
                response.setSuccess(false);
                String msg1 = PropertyUtil.getString("FME_VOID_NOT_ALLOWED");
                msg1 = msg1.replace("%1%", fmeTypeDetail.getType());
                msg1 = msg1.replace("%2%", fmeTypeDetail.getTypeRev()+"");
                msg1 = msg1.replace("%3%", fmeStatus);
                response.setMessage(msg1);
                return response;
            } else {
                fme.setFmeStatus("VD");
                fme.setWhoModified(userInfo.getLoginId());
                fme.setDateModified(now);
                fme.setRevision(fme.getRevision() + 1);

                failureModeEffectsDAO.updateFmeRecord(session, fme);

                List<CaLinkedDocuments> linkedDocuments = correctiveActionDAO.getAllCaLinkedDocumentList("FME", req.getFmesn(), businessUnitList);
                for (CaLinkedDocuments linkedDocument : linkedDocuments) {
                    correctiveActionDAO.deleteCaLinkedDocument(linkedDocument);
                }

                // save memo text if present
                long mtsn = memosDAO.updateMemo("FME", req.getVoidComment(), req.getBusinessUnit(), 0L);

                agingDAO.saveAgingInfo("FME", req.getFmesn(), last.getAfterStat(), "VD", last.getAfterResp(),
                        last.getAfterDept(), last.getRevision(), userInfo.getLoginId(), req.getBusinessUnit(),
                        now, last.getActionDate(), mtsn, delay, req.getVoidAttachmentGrp(), session);

                response.setSuccess(true);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getFmesn(), "FME", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    public ReportResponseDTO getFmeTrackingReport(FmeTrackingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "fmeTrackingReport" + File.separator + "fmeTrackingReport.jasper";
        response = fillFmeTrackingReport(compiledReportFilePath, req);
        return response;
    }

    private ReportResponseDTO fillFmeTrackingReport(String compiledReportFilePath, FmeTrackingReportRequestDTO req) throws Exception {

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");

        Map parameters = new HashMap();
        parameters.put("reportTime", sdfLong.format(new Date()));
        parameters.put("businessUnit", req.getBusinessUnit());
        parameters.put("companyLogo", reportService.getCompanyLogo());

        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<FmeTrackingReportResultDTO> fmeRecordList = failureModeEffectsDAO.getFmeRecordsForTrackingReport(buList, req, activeBySiteCode);
        JRBeanCollectionDataSource fmeRecord = new JRBeanCollectionDataSource(fmeRecordList);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, fmeRecord);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "FmeTrackingReport.pdf");
        return response;
    }
    public FmeListForEscResponseDTO getFmeListForEscFme(FmeListEscalationRequestDTO request) {
        FmeListForEscResponseDTO response = new FmeListForEscResponseDTO();
        List<String> buList = List.of(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("FMETypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setFmeList(new ArrayList<>());
                return response;
            }
        }
        if(request.getSelectedFMEType() == null || request.getSelectedFMEType().isEmpty()) {
            List<FmeType> types = fmeEscalationDAO.getFmeTypeListForBU(buList, editAllowedTypeList);
            List<String> typeList = new ArrayList<>();
            for (FmeType item : types) {
                typeList.add(item.getType());
            }
            request.setSelectedFMEType(typeList);
        }
        List<FmeRecord> getFmeListForEscFme = fmeEscalationDAO.getFmeListForEscFme(request, buList);
        response.setFmeList(getFmeListForEscFme);

        return response;
    }

    public FmeTypeListResponseDTO getFmeTypeListForEscFme(BaseRequestDTO request) {
        FmeTypeListResponseDTO responseDTO = new FmeTypeListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("FMETypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                responseDTO.setFmeTypeList(new ArrayList<>());
                return responseDTO;
            }
        }
        responseDTO.setFmeTypeList(fmeEscalationDAO.getFmeTypeListForBU(buList, editAllowedTypeList));
        return responseDTO;
    }

    @Transactional
    public FmeListForEscResponseDTO saveFmeEscalationData(SaveFmeEscalationDataRequestDTO request) throws Exception {
        FmeListForEscResponseDTO response = new FmeListForEscResponseDTO();
        FmeListEscalationRequestDTO req = new FmeListEscalationRequestDTO();

        request.getFmeRecord().setDateModified(dateUtils.getCurrentUTCDate());
        request.getFmeRecord().setWhoModified(userInfo.getLoginId());

        Session session = sessionFactory.getCurrentSession();
        failureModeEffectsDAO.updateFmeRecord(session,request.getFmeRecord());

        copyProperties(request, req);
        req.setSelectedFMEStatus(request.getSelectedStatus());
        req.setSelectedFMEType(request.getFmeType());
        response = getFmeListForEscFme(req);

        return response;
    }

    private boolean isAllowedToProcessFmeRecord(String status, FmePwadmin fmePwAdmin) {
        boolean isAllowed;
        switch (status) {
            case "NEW":
                isAllowed = "T".equals(fmePwAdmin.getAllowProcNew());
                break;
            case "WP":
                isAllowed = "T".equals(fmePwAdmin.getAllowProcWp());
                break;
            case "WCL":
                isAllowed = "T".equals(fmePwAdmin.getAllowProcWcl());
                break;
            default:
                isAllowed = true;
                break;
        }
        return isAllowed;
    }

    private String getNextStatusForFme(String currentStatus) {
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

    public String validateFmeRecordProcessToNextStatus(Session session, String nextStatus, FmeRecord fmeRecord,
                                                       FmeProcessStatusRequestDTO req, boolean noApprovalsExists) {
        switch (nextStatus) {
            case "WA":
                if(noApprovalsExists && isNullorEmpty(req.getApprovalOrLoginId())) {
                    return "REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS"; // special message that will prompt for reassign form
                }
                break;
            case "WCL":
                List<FmeAppr> openApprovals = failureModeEffectsDAO.getApprovalsForFmeRecord(session, fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), true);
                if(!openApprovals.isEmpty()) {
                    return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_CLOSURE_AS_ONE_OR_MORE_OPEN_APPROVALS_EXIST";
                }
                break;
            case "CLS":
                if(!"T".equals(fmeRecord.getFmeDocumentCompleted())) {
                    return "THIS_DOCUMENT_CANNOT_BE_CLOSED_AS_FMEP_DOCUMENT_COMPLETE_IS_NOT_CHECKED";
                }
                break;
            default:
                break;
        }
        return null;
    }

    private boolean isTaskPlansComplete(List<FmeTaskPlan> fmeTaskPlanList) {
        boolean allComplete = true;
        for(FmeTaskPlan fmeTaskPlan : fmeTaskPlanList) {
            if(isNull(fmeTaskPlan.getDateCompleted())) {
                allComplete = false;
                break;
            }
        }
        return allComplete;
    }

    private List<String> getUnclosedCaList(Session session, List<FmeTaskPlan> fmeTaskPlanList, String businessUnit) {
        List<String> canumberList = fmeTaskPlanList.stream().map(item -> item.getCanumber()).collect(Collectors.toList());
        if (!canumberList.isEmpty()) {
            return correctiveActionDAO.getUnclosedCaList(session, canumberList, businessUnit);
        } else {
            return new ArrayList<>();
        }
    }

    @Transactional
    public FmeCreateOrUpdateResponseDTO processToNextStatus(FmeProcessStatusRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return processToNextStatus(session, req, true);
    }

    public FmeCreateOrUpdateResponseDTO processToNextStatus(Session session, FmeProcessStatusRequestDTO req, boolean populateResponse) throws Exception {
        FmeCreateOrUpdateResponseDTO response = new FmeCreateOrUpdateResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        FmePwadmin fmePwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), FmePwadmin.class);
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(session, req.getFmesn(), req.getBusinessUnit());
        FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(session, fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
        Date currentDate = dateUtils.getCurrentUTCDate();
        String currentStatus = fmeRecord.getFmeStatus();
        String nextStatus = getNextStatusForFme(fmeRecord.getFmeStatus());
        List<FmeTypeApprGroupRelDTO> approvalsList = new ArrayList<>();
        List<FmeTaskPlan> fmeTaskPlanList = fmeTaskPlanDAO.getFmeTaskPlanListByFmesn(session, req.getBusinessUnit(), req.getFmesn());
        List<String> canumberList = getUnclosedCaList(session, fmeTaskPlanList, req.getBusinessUnit());
        // Validation: Check if grid-level Task Plan is marked as complete
        if("WP".equals(currentStatus) && "WA".equals(nextStatus) && !"T".equalsIgnoreCase(fmeRecord.getTaskPlanComplete())) {
            response.setMessage("The FME record cannot be processed as the record has not been Completed");
        } else if("WP".equals(currentStatus) && "WA".equals(nextStatus) && !isTaskPlansComplete(fmeTaskPlanList)) {
            response.setMessage("RECORD_CANNOT_BE_PROCESSED_AS_ONE_OR_MORE_TASK_PLANNING_RECORDS_HAVE_NOT_BEEN_COMPLETED");
        } else if ("WCL".equals(currentStatus) && "T".equals(typeHist.getReqAllLinkedCaCls()) && !canumberList.isEmpty()) {
            response.setMessage(PropertyUtil.getString("THE_FME_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_THE_FME_RECORD").replace("%1%", String.join(", ", canumberList)));
        } else {
            if ("WA".equals(nextStatus)) {
                approvalsList = fmeTypeDAO.getFmeTypeApprGroupRelList(session, typeHist.getType(), buList);
            }
            if (isAllowedToProcessFmeRecord(currentStatus, fmePwAdmin) && !isNullorEmpty(nextStatus)) {
                String errorMsg = this.validateFmeRecord(session, fmeRecord, typeHist, req.isUserAcceptedAllWarnings(), false);
                if (!isNullorEmpty(errorMsg)) {
                    response.setValidationFailed(true);
                } else {
                    errorMsg = this.validateFmeRecordProcessToNextStatus(session, nextStatus, fmeRecord, req,
                            (approvalsList == null || approvalsList.isEmpty()));
                }
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setApprovalOrLoginIdRequired("REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS".equals(errorMsg));
                } else {
                    fmeRecord.setWhoModified(userInfo.getLoginId());
                    fmeRecord.setDateModified(currentDate);
                    fmeRecord.setRevision(fmeRecord.getRevision() + 1);
                    fmeRecord.setFmeStatus(nextStatus);

                    populateProcessDateBasedOnStatus(fmeRecord, nextStatus, currentDate);
                    populateDataForNextFmeStatus(session, fmeRecord, typeHist, req, nextStatus, approvalsList);
                    if (req.getFmeApprList() == null || req.getFmeApprList().isEmpty()) {
                        req.setFmeApprList(failureModeEffectsDAO.getApprovalsForFmeRecord(session, fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), false));
                    }
                    Set<String> emailSentToLogins = new HashSet<>(); //NOPMD
                    if (req.isReassignFmeRecord()) {
                        emailSentToLogins = populateReassignFieldsAndSendEmail(fmeRecord, typeHist, req.getReassignTo(), req.getReassignToCcLoginId(), //NOPMD
                                req.getReassignCommentText(), true, true, req.getFmeApprList());
                    } else {
                        setEscalationFields(typeHist, fmeRecord);
                    }
                    failureModeEffectsDAO.updateFmeRecord(session, fmeRecord);
                    updateActionHistory(session, fmeRecord, fmeRecord.getBusinessUnit(), userInfo.getLoginId(), nextStatus,
                            currentStatus, req.getReassignCommentText(), req.getReassignCommentAttachmentGrp());
                    session.flush();
                    notificationTemplateService.sendFmeSubscriptionEmailsWhileProcessing(fmeRecord, "", nextStatus, emailSentToLogins); //TODO: Add notification template support
                    if (populateResponse) {
                        response.setFmeData(getFmeDataForFmeRecord(session, fmeRecord, typeHist, buList));
                        response.setFmeListRow(getFmeListResultDTOForFmesn(session, fmeRecord, req.getConditions(), fmeRecord.getBusinessUnit(), buList));
                    }
                }
            } else {
                response.setMessage("THIS_DOCUMENT_CANNOT_BE_PROCESSED_FROM_THE_CURRENT_STATUS");
            }
        }
        return response;
    }

    private void populateDataForNextFmeStatus(Session session, FmeRecord fmeRecord, FmeTypeHist typeHist,
                                              FmeProcessStatusRequestDTO req,
                                              String nextStatus, List<FmeTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = req.getReassignTo();
        switch (nextStatus) {
            case "WA":
                reassignGroupId = populateDataForWaitingApprovals(session, fmeRecord, typeHist, req, approvalsList);
                break;
            case "WCL":
                reassignGroupId = populateDataForWaitingClosure(fmeRecord, typeHist, req);
                break;
            default:
                break;
        }
        if (isNullorEmpty(reassignGroupId)) {
            reassignGroupId = fmeRecord.getFmeWhoResp();
        }
        req.setReassignTo(reassignGroupId);
        req.setReassignFmeRecord(true);
    }

    private String populateDataForWaitingApprovals(Session session, FmeRecord fmeRecord, FmeTypeHist typeHist,
                                                   FmeProcessStatusRequestDTO req,
                                                   List<FmeTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = fmeRecord.getFmeWhoResp();
        List<FmeAppr> fmeApprList = new ArrayList<>();
        if (approvalsList == null) {
            approvalsList = new ArrayList<>();
        }
        if (approvalsList.isEmpty() && !isNullorEmpty(req.getApprovalOrLoginId())) {
            FmeTypeApprGroupRelDTO relation = new FmeTypeApprGroupRelDTO();
            relation.setGroupId(req.getApprovalOrLoginId());
            approvalsList.add(relation);
        }
        long order = 1;
        for (FmeTypeApprGroupRelDTO relation : approvalsList) {
            fmeApprList.add(addNewRequirementInFmeApprovals(session, fmeRecord, relation.getGroupId(), order));
            order = order + 1;
        }
        if (!fmeApprList.isEmpty()) {
            reassignGroupId = fmeApprList.get(0).getPresp();
        }
        if ("T".equals(typeHist.getAutoAssignAuthorWa())) {
            reassignGroupId = fmeRecord.getFmeInspector();
        }
        req.setFmeApprList(fmeApprList);
        return reassignGroupId;
    }

    private FmeAppr addNewRequirementInFmeApprovals(Session session, FmeRecord fmeRecord, String groupOrLoginId, long asmntOrder) {
        FmeAppr fmeAppr = new FmeAppr();
        fmeAppr.setFmesn(fmeRecord.getFmesn());
        fmeAppr.setRevision(fmeRecord.getFmeRev());
        fmeAppr.setBusinessUnit(fmeRecord.getBusinessUnit());
        fmeAppr.setPresp(groupOrLoginId);
        fmeAppr.setAsmntOrder(asmntOrder);
        failureModeEffectsDAO.saveObject(session, fmeAppr);
        return fmeAppr;
    }

    private String populateDataForWaitingClosure(FmeRecord fmeRecord, FmeTypeHist typeHist, FmeProcessStatusRequestDTO req) {
        String reassignTo = req.getReassignTo();
        if ("T".equals(typeHist.getAutoAssignAuthorWcl())) {
            reassignTo = fmeRecord.getFmeInspector();
        }
        return reassignTo;
    }

    public Set<String> populateReassignFieldsAndSendEmail(FmeRecord fmeRecord, FmeTypeHist typeHist,
                                                           String assignedTo, String ccLoginId, String comments, //NOPMD
                                                           boolean sendEmail, boolean isProcessing, List<FmeAppr> fmeApprList) {
        fmeRecord.setFmeWhoResp(assignedTo);
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(assignedTo, fmeRecord.getBusinessUnit());
        fmeRecord.setFmeDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);

        Set<String> emailSentToLogins = new HashSet<>();
        if ("T".equals(typeHist.getResetEscIfReassign()) || isProcessing) {
            setEscalationFields(typeHist, fmeRecord);
        }

        if (sendEmail && "T".equals(typeHist.getUseEmailForFme())) {
            emailSentToLogins.addAll(
                    // sending emails in separate session
                    notificationTemplateService.writeEmailRecordForFme(fmeRecord, typeHist.getNotifiTempltReassigned(), comments,
                            assignedTo, ccLoginId, false, false, null, false)
                            .getRight()
            );
            if ("T".equals(typeHist.getActivateParallelEmails())) { //NOPMD
                for (FmeAppr fmeAppr : fmeApprList) {
                    if (!fmeAppr.getPresp().equals(assignedTo) && !emailSentToLogins.contains(fmeAppr.getPresp())) {
                        // sending emails in separate session
                        emailSentToLogins.addAll(
                                notificationTemplateService.writeEmailRecordForFme(fmeRecord, typeHist.getNotifiTempltReassigned(), comments,
                                        fmeAppr.getPresp(), "", false, false, null, true)
                                        .getRight()
                        );
                    }
                }
            }
        }
        return emailSentToLogins;
    }

    private void populateProcessDateBasedOnStatus(FmeRecord fmeRecord, String status, Date currentDate) {
        switch (status) {
            case "WP":
                fmeRecord.setProcessDateWp(currentDate);
                break;
            case "WA":
                fmeRecord.setProcessDateAppr(currentDate);
                break;
            case "WCL":
                fmeRecord.setProcessDateWcl(currentDate);
                break;
            case "CLS":
                fmeRecord.setProcessDateCls(currentDate);
                break;
            default: break;
        }
    }

    private void clearProcessDateUntilStatus(FmeRecord fmeRecord, String status) {
        switch (status) {
            case "NEW":
                fmeRecord.setProcessDateWp(null);
            case "WP":
                fmeRecord.setProcessDateAppr(null);
            case "WA":
                fmeRecord.setProcessDateWcl(null);
            case "WCL":
                fmeRecord.setProcessDateCls(null);
                break;
            default: break;
        }
    }

    @Transactional
    public FmeCreateOrUpdateResponseDTO reassignFmeRecord(ReassignFmeRequestDTO req) throws Exception {
        FmeCreateOrUpdateResponseDTO response = new FmeCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        FmePwadmin fmePwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), FmePwadmin.class);
        if("T".equals(fmePwAdmin.getAlwReassign())) {
            FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(session, req.getFmesn(), req.getBusinessUnit());
            FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(session, fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReassignComment()) && isNullorEmpty(req.getReassignCommentText())) {
                response.setMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();
                fmeRecord.setWhoModified(userInfo.getLoginId());
                fmeRecord.setDateModified(currentDate);
                fmeRecord.setRevision(fmeRecord.getRevision() + 1);

                List<FmeAppr> fmeApprList = failureModeEffectsDAO.getApprovalsForFmeRecord(session, fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                populateReassignFieldsAndSendEmail(fmeRecord, typeHist, req.getNewFmeWhoResp(), req.getCcLoginId(),
                        req.getReassignCommentText(), sendEmail, false, fmeApprList);
                failureModeEffectsDAO.updateFmeRecord(session, fmeRecord);
                updateActionHistory(session, fmeRecord, fmeRecord.getBusinessUnit(), userInfo.getLoginId(), fmeRecord.getFmeStatus(),
                        fmeRecord.getFmeStatus(), req.getReassignCommentText(), 0L);
                session.flush();

                response.setFmeData(getFmeDataForFmeRecord(session, fmeRecord, typeHist, buList));
                response.setFmeListRow(getFmeListResultDTOForFmesn(session, fmeRecord, req.getConditions(), fmeRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    private boolean isReverseAllowed(FmePwadmin fmePwadmin, FmeRecord fmeRecord) {
        return !("VD".equals(fmeRecord.getFmeStatus()) || "NEW".equals(fmeRecord.getFmeStatus()))
                && (("T".equals(fmePwadmin.getAlwRvrsRvsOther()) && !"CLS".equals(fmeRecord.getFmeStatus()))
                || ("T".equals(fmePwadmin.getAlwRvrsRvsCls()) && "CLS".equals(fmeRecord.getFmeStatus())));
    }

    @Transactional
    public FmeCreateOrUpdateResponseDTO reverseFmeRecord(FmeReverseRequestDTO req) throws Exception {
        FmeCreateOrUpdateResponseDTO response = new FmeCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        FmePwadmin fmePwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), FmePwadmin.class);
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(session, req.getFmesn(), req.getBusinessUnit());

        String currentStatus = fmeRecord.getFmeStatus();
        String newStatus = req.getReverseToStatus();

        if(isReverseAllowed(fmePwAdmin, fmeRecord) && !isNullorEmpty(newStatus)) {
            FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(session, fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReverseComment()) && isNullorEmpty(req.getComments())) {
                response.setMessage("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();
                fmeRecord.setWhoModified(userInfo.getLoginId());
                fmeRecord.setDateModified(currentDate);
                fmeRecord.setRevision(fmeRecord.getRevision() + 1);

                fmeRecord.setFmeStatus(newStatus);
                fmeRecord.setFmeRev(IncRevLetter(fmeRecord.getFmeRev()));
                setEscalationFields(typeHist, fmeRecord);
                clearProcessDateUntilStatus(fmeRecord, newStatus);

        failureModeEffectsDAO.updateFmeRecord(session, fmeRecord);
        updateActionHistory(session, fmeRecord, fmeRecord.getBusinessUnit(), fmeRecord.getFmeWhoResp(), newStatus,
                currentStatus, req.getComments(), 0L);

        session.flush();
        if ("T".equals(typeHist.getUseEmailForFme())) {
            notificationTemplateService.sendFmeSubscriptionEmailsWhileProcessing(fmeRecord, req.getComments(), newStatus, null);
        }

                response.setFmeData(getFmeDataForFmeRecord(session, fmeRecord, typeHist, buList));
                response.setFmeListRow(getFmeListResultDTOForFmesn(session, fmeRecord, req.getConditions(), fmeRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    public FmeApprovalsListResponseDTO getFmeApprovalsList(FmeApprovalsListRequestDTO request) {
        FmeApprovalsListResponseDTO response = new FmeApprovalsListResponseDTO();
        List<FmeAppr> approvalsList = failureModeEffectsDAO.getFmeApprovalsList(request.getFmesn(), request.getBusinessUnit());
        response.setFmeApprList(approvalsList);
        return response;
    }

    public FmeApprovalsListResponseDTO saveApprovalList(FmeApprovalsListSaveRequestDTO request) {
        FmeApprovalsListResponseDTO response = new FmeApprovalsListResponseDTO();
        failureModeEffectsDAO.saveOrUpdateObjects(request.getFmeApprList());
        response.setFmeApprList(failureModeEffectsDAO.getFmeApprovalsList(request.getFmesn(), request.getBusinessUnit()));
        return response;
    }

    public FmeApprovalsCreateOrUpdateResponseDTO createOrUpdateFmeApproval(FmeApprovalsCreateOrUpdateRequestDTO request) {
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(request.getFmeAppr().getFmesn(), request.getBusinessUnit());
        FmeApprovalsCreateOrUpdateResponseDTO response = new FmeApprovalsCreateOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeAppr fmeAppr = request.getFmeAppr();
        if (request.getFmeAppr().getFmeApprPk() == 0) {
            List<FmeAppr> existingRecord = failureModeEffectsDAO.getFmeApprovalsByPresp(fmeAppr.getFmesn(), fmeAppr.getPresp(), fmeAppr.getBusinessUnit());
            if (existingRecord.stream().filter(row -> isNullorEmpty(row.getApprovalStatus())).count() >= 1) {
                response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                return response;
            }

            updateAsmntOrderForExistingApprovals(fmeRecord.getFmesn(), fmeRecord.getBusinessUnit());
            fmeAppr.setRevision(fmeRecord.getFmeRev());
            failureModeEffectsDAO.saveOrUpdate(fmeAppr);
        } else {
            if ("REJ".equals(fmeAppr.getApprovalStatus())) {
                String[] exclude = {"approvedby", "approvalStatus", "datetimeAppr", "revision", "fmeApprPk"};
                FmeAppr fmeApprNew = new FmeAppr();
                BeanUtils.copyProperties(fmeAppr, fmeApprNew, exclude);
                fmeApprNew.setRevision(fmeRecord.getFmeRev());
                failureModeEffectsDAO.saveOrUpdate(fmeApprNew);
            }
            Date now = dateUtils.getCurrentUTCDate();
            fmeAppr.setDatetimeAppr(now);
            fmeAppr.setApprovedby(userInfo.getLoginId());
            failureModeEffectsDAO.saveOrUpdate(fmeAppr);
            if (!fmeAppr.getApprovalStatus().equals("REJ")) {
                FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), businessUnitList);
                if (!isNullorEmpty(request.getReassignTo())) {
                    populateReassignFieldsAndSendEmail(fmeRecord, typeHist, request.getReassignTo(), null, null, true, false, failureModeEffectsDAO.getFmeApprovalsList(fmeRecord.getFmesn(), fmeRecord.getBusinessUnit()));
                    fmeRecord.setRevision(fmeRecord.getRevision() + 1);
                    fmeRecord.setWhoModified(userInfo.getLoginId());
                    fmeRecord.setDateModified(now);
                    failureModeEffectsDAO.updateFmeRecord(fmeRecord);
                }
                response.setFmeRecord(fmeRecord);
            }
        }
        response.setFmeApprList(failureModeEffectsDAO.getFmeApprovalsList(fmeRecord.getFmesn(), fmeRecord.getBusinessUnit()));
        return response;
    }

    public FmeApprovalCommentsAttachResponseDTO updateFmeApprovalCommentsAndAttach(FmeApprovalCommentsAttachRequestDTO request) {
        FmeApprovalCommentsAttachResponseDTO response = new FmeApprovalCommentsAttachResponseDTO();
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(request.getFmesn(), request.getBusinessUnit());
        if (request.getCommentsText() != null) {
            fmeRecord.setApprovalMtsn(memoService.saveMemo("FME", request.getBusinessUnit(), request.getCommentsText(), request.getCommentsMtsn()));
            fmeRecord.setIsApprovalTextRevised("T");
        }
        if (request.getAttachGrp() != null) {
            fmeRecord.setAttachGrpAppr(request.getAttachGrp());
        }
        fmeRecord.setDateModified(dateUtils.getCurrentUTCDate());
        fmeRecord.setRevision(fmeRecord.getRevision() + 1);
        fmeRecord.setWhoModified(userInfo.getLoginId());
        failureModeEffectsDAO.updateFmeRecord(fmeRecord);
        response.setFmeRecord(fmeRecord);
        return response;
    }

    public FmeTaskPlanListResponseDTO getFmeTaskPlanList(FmeTaskPlanListRequestDTO request) {
        FmeTaskPlanListResponseDTO response = new FmeTaskPlanListResponseDTO();
        response.setFmeTaskPlanList(
                fmeTaskPlanDAO.convertFmeTaskPlanDTOList(fmeTaskPlanDAO.getFmeTaskPlanListByFmesn(request.getBusinessUnit(), request.getFmesn())));
        return response;
    }

    public FmeTaskPlanListResponseDTO saveFmeTaskPlans(FmeTaskPlanSaveRequestDTO req) {
        FmeTaskPlanListResponseDTO response = new FmeTaskPlanListResponseDTO();
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(req.getFmesn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(fmeRecord.getBusinessUnit());
        FmeTypeHist fmeType = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), businessUnitList);
        List<FmeTaskPlanDTO> fmeTaskPlans = req.getFmeTaskPlans();
        List<FmeTaskPlan> fmeTaskPlansFromDB = fmeTaskPlanDAO.getFmeTaskPlanListByFmesn(fmeRecord.getBusinessUnit(), fmeRecord.getFmesn());

        if (!isNull(fmeTaskPlansFromDB)) {
            List<FmeTaskPlan> taskPlansToDelete = new ArrayList<>();
            for (int i = 0; i < fmeTaskPlansFromDB.size(); ++i) {
                boolean isFound = false;
                for (int j = 0; j < fmeTaskPlans.size() && !isFound && fmeTaskPlans.get(j).getTpsn() != 0; ++j) {
                    if (fmeTaskPlansFromDB.get(i).getTpsn() == fmeTaskPlans.get(j).getTpsn()) {
                        isFound = true;
                        fmeTaskPlans.get(j).setIndex(i);
                        fmeTaskPlans.get(j).setExistInDb("T");
                    }
                }
                if (isFound == false) {
                    taskPlansToDelete.add(fmeTaskPlansFromDB.get(i));
                }
            }
            if (!taskPlansToDelete.isEmpty()) {
                fmeTaskPlanDAO.deleteObjects(taskPlansToDelete);
            }
        }

        List<FmeTaskPlan> responseTaskPlanList = new ArrayList<>();
        List<Long> newlyCompletedTaskSequences = new ArrayList<>();
        boolean priorTaskCompleted = true;  // for 1st row all prior task are completed
        FmeTaskPlan priorTaskPlan = new FmeTaskPlan();
        for (FmeTaskPlanDTO taskPlanFromReq : fmeTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean taskComplete = false;
            FmeTaskPlan taskPlanToSave = new FmeTaskPlan();

            if (isNew) {
                canSave = true;

                updateTaskPlan(taskPlanFromReq, taskPlanToSave, fmeType, req.getLoginId(), priorTaskPlan);
//                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                FmeTaskPlan taskPlanOrig = fmeTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, fmeType, req.getLoginId(), priorTaskPlan);
//                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
                taskPlanToSave.setRevision(taskPlanOrig.getRevision());

                String[] excludedProperties = {"fmeTaskPlanPk", "nextEscDate", "dateModified", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);

                canSave = recordModified;
//                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsResultTextRevised())) || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));
            }

            taskComplete = "T".equals(taskPlanFromReq.getTaskCompleting());

            if (taskComplete && taskPlanToSave.getTaskSequence() != null) {
                newlyCompletedTaskSequences.add(taskPlanToSave.getTaskSequence());
            }

            // Bug 2288695: Email sending moved to bulk email API (TaskPlanService.sendTaskPlanAssigneeEmailForFme)
            // Client calls /sendTaskPlanAssignEmails after save to send grouped emails per assignee

            if (canSave) {
                taskPlanToSave.setRevision(taskPlanToSave.getRevision() + 1);
                taskPlanToSave.setWhoModified(req.getLoginId());
                taskPlanToSave.setDateModified(dateUtils.getCurrentUTCDate());
                fmeTaskPlanDAO.saveOrUpdateFmeTaskPlan(taskPlanToSave);
                FmeTaskPlanDTO dto = new FmeTaskPlanDTO();
                copyProperties(taskPlanToSave, dto);
                if(!isNullorEmpty(taskPlanToSave.getCanumber())) {
                    Correct caRecord = correctiveActionDAO.getCaRecordByCaNumber(taskPlanToSave.getBusinessUnit(), taskPlanToSave.getCanumber());
                    dto.setCaStatus(caRecord.getCaStatus());
                }
            }

            priorTaskCompleted = taskComplete;
            priorTaskPlan = priorTaskCompleted ? taskPlanToSave : new FmeTaskPlan();
            responseTaskPlanList.add(taskPlanToSave);
        }

        if (fmeType != null && "T".equals(fmeType.getSendTaskEmailPrior()) && !newlyCompletedTaskSequences.isEmpty()) {
            sendEmailsForNextTasksInSequence(responseTaskPlanList, newlyCompletedTaskSequences, fmeType, fmeRecord);
        }

        // Reload FmeRecord fresh to ensure Hibernate properly tracks changes
        FmeRecord freshFmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(req.getFmesn(), req.getRecordBusinessUnit());

        // Handle reopening - force clear all completion fields
        if ("T".equalsIgnoreCase(req.getTaskPlanReopening())) {
            freshFmeRecord.setTaskPlanComplete("F");
            freshFmeRecord.setTaskPlanCompletedBy(null);
            freshFmeRecord.setTaskPlanDateCompleted(null);
        }
        // Handle completing - check if transitioning from incomplete to complete
        else if ("T".equalsIgnoreCase(req.getTaskPlanComplete()) &&
                 !"T".equalsIgnoreCase(freshFmeRecord.getTaskPlanComplete())) {
            // Grid is being completed - generate UTC date on backend (same pattern as individual task completion line 1578)
            freshFmeRecord.setTaskPlanComplete("T");
            freshFmeRecord.setTaskPlanCompletedBy(req.getLoginId());
            freshFmeRecord.setTaskPlanDateCompleted(dateUtils.getCurrentUTCDate());
        }
        // Handle normal save - grid already complete, don't change completion fields
        else {
            freshFmeRecord.setTaskPlanComplete(req.getTaskPlanComplete());
            // If grid is not complete, ensure completion fields are null
            if (!"T".equalsIgnoreCase(req.getTaskPlanComplete())) {
                freshFmeRecord.setTaskPlanCompletedBy(null);
                freshFmeRecord.setTaskPlanDateCompleted(null);
            }
        }

        // persist fmeRecord to ensure database is updated
        freshFmeRecord.setWhoModified(req.getLoginId());
        freshFmeRecord.setDateModified(dateUtils.getCurrentUTCDate());
        freshFmeRecord.setRevision(freshFmeRecord.getRevision() + 1);
        failureModeEffectsDAO.updateFmeRecord(freshFmeRecord);

        response.setFmeTaskPlanList(fmeTaskPlanDAO.convertFmeTaskPlanDTOList(responseTaskPlanList));
        return response;
    }

    private void updateAsmntOrderForExistingApprovals(long fmeSn, String businessUnit) {
        List<FmeAppr> approvalRecords = failureModeEffectsDAO.getFmeApprovalsList(fmeSn, businessUnit);
        for(FmeAppr record : approvalRecords) {
            record.setAsmntOrder(record.getAsmntOrder() + 1);
        }

        failureModeEffectsDAO.saveOrUpdateObjects(approvalRecords);
    }

    private void updateTaskPlan(FmeTaskPlanDTO taskPlanFromReq, FmeTaskPlan taskPlanOrig, FmeTypeHist fmeType, String loginId, FmeTaskPlan priorTaskPlan) { //NOPMD
        Date dateToday = dateUtils.getCurrentUTCDate();

        if(isNull(taskPlanFromReq.getDateExtended())){
            taskPlanFromReq.setReasonDateExtended("");
        }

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
                (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && fmeType.getEscNotifyWp() != null) {
            Date indexDate = taskPlanFromReq.getDateExtended() != null ? taskPlanFromReq.getDateExtended() : taskPlanFromReq.getDateActionDue();
            taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, fmeType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
        }

        // Clear last escalation fields on task completion
        if ("T".equals(taskPlanFromReq.getTaskCompleting())) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("T");
//            taskPlanFromReq.setPercentComplete(BigDecimal.valueOf(100));
            taskPlanFromReq.setDateCompleted(dateToday);
            taskPlanFromReq.setCompletedBy(loginId);
        }

        // Clear copleted date and completed by field on reopening
        if ("T".equals(taskPlanFromReq.getTaskReopening())) {
            taskPlanFromReq.setCompletedBy(null);
            taskPlanFromReq.setDateCompleted(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("F");
//            taskPlanFromReq.setPercentComplete(BigDecimal.ZERO);
            if (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && fmeType.getEscNotifyWp() != null) {
                Date indexDate = taskPlanFromReq.getDateActionDue() != null ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, fmeType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }

        if ("T".equals(priorTaskPlan.getTaskComplete()) && "F".equals(taskPlanFromReq.getTaskComplete())) {
//            taskPlanFromReq.setDateActionDue(nextDateInRange.calculateNextDate(priorTaskPlan.getDateCompleted(), (int)taskPlanFromReq.getDaysRequired(), taskPlanFromReq.getBusinessUnit()));
            if (fmeType.getEscNotifyWp() != null) { //NOPMD
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(taskPlanFromReq.getDateActionDue(), fmeType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
//            taskPlanFromReq.setScheduledStartDate(dateToday);
        }
    }

    private void sendEmailsForNextTasksInSequence(List<FmeTaskPlan> taskPlanList, List<Long> newlyCompletedTaskSequences,
                                                   FmeTypeHist fmeType, FmeRecord fmeRecord) {
        if (taskPlanList == null || newlyCompletedTaskSequences == null || newlyCompletedTaskSequences.isEmpty()) {
            return;
        }

        taskPlanList.sort(Comparator.comparing(FmeTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())));

        Set<Long> emailedTaskSequences = new HashSet<>();

        for (Long completedSequence : newlyCompletedTaskSequences) {
            FmeTaskPlan nextTask = null;

            for (FmeTaskPlan task : taskPlanList) {
                if (task.getTaskSequence() != null &&
                    task.getTaskSequence() > completedSequence &&
                    !"T".equals(task.getTaskComplete()) &&
                    !isNullorEmpty(task.getAssignTo()) &&
                    !emailedTaskSequences.contains(task.getTaskSequence())) {
                    nextTask = task;
                    break;
                }
            }

            if (nextTask != null) {
                try {
                    FmeTaskPlanDTO fmeTaskPlanDTO = new FmeTaskPlanDTO();
                    String taskDescription = nextTask.getItem() != null ? nextTask.getItem() :
                                            (nextTask.getAction() != null ? nextTask.getAction() :
                                            String.valueOf(nextTask.getTaskSequence()));
                    fmeTaskPlanDTO.setAction(taskDescription);
                    fmeTaskPlanDTO.setAssignTo(nextTask.getAssignTo());
                    fmeTaskPlanDTO.setWhoModified(fmeRecord.getWhoModified());

                    notificationTemplateService.writeEmailRecordForFme(fmeRecord, fmeType.getNotiTempltAssigned(), null,
                            nextTask.getAssignTo(), null, false, true, fmeTaskPlanDTO, false);

                    emailedTaskSequences.add(nextTask.getTaskSequence());
                } catch (Exception ex) {
                    java.util.logging.Logger.getLogger(FailureModeEffectsService.class.getName()).log(Level.SEVERE,
                            String.format("Email not sent for next task in sequence: FME record (%s), Task sequence (%s)",
                                    fmeRecord.getFmesn(), nextTask.getTaskSequence()), ex);
                }
            }
        }
    }

//    private void updateTaskPlanMemoText(FmeTaskPlanDTO taskPlan, boolean isNew) {
//        if ("T".equals(taskPlan.getIsTaskPlanTextRevised())) {
//            String memoText = taskPlan.getTaskPlanText();
//            if (isNew) {
//                MemoRequestDTO memoReq = new MemoRequestDTO();
//                memoReq.setModuleType("G");
//                memoReq.setMtsn(taskPlan.getTaskPlanMtsn());
//                memoReq.setrStatus("A");
//                memoText = memoService.getMemoText(memoReq, taskPlan.getBusinessUnit()).getMemoHtml();
//                taskPlan.setTaskPlanMtsn(0L);
//            }
//            taskPlan.setTaskPlanMtsn(memoService.saveMemo("FME", taskPlan.getBusinessUnit(), memoText, taskPlan.getTaskPlanMtsn()));
//        }
//        if ("T".equals(taskPlan.getIsResultTextRevised())) {
//            taskPlan.setResultMtsn(memoService.saveMemo("FME", taskPlan.getBusinessUnit(), taskPlan.getTaskResultText(), taskPlan.getResultMtsn()));
//        }
//    }

    public FmeActionHistoryListResponseDTO getFmeActionHistoryList(FmeActionHistoryListRequestDTO request) {
        FmeActionHistoryListResponseDTO response = new FmeActionHistoryListResponseDTO();
        response.setFmeAgingList(failureModeEffectsDAO.getFmeActionHistoryList(request.getFmesn(), request.getBusinessUnit()));
        return response;
    }

    public FmeTypeToRptTypeRelListResponseDTO getFmeTypeToRptTypeRelList(BaseRequestDTO req){
        FmeTypeToRptTypeRelListResponseDTO response = new FmeTypeToRptTypeRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setFmeTypeToFmeProcessReportList(failureModeEffectsDAO.getFmeTypeToRptTypeRelList(businessUnits));
        return response;
    }

    public FmePwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        FmePwadmin fmePwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), FmePwadmin.class);;
        FmePwAdminResponseDTO response = new FmePwAdminResponseDTO();
        response.setFmePwadmin(fmePwAdmin);
        return response;
    }

    public FmeSaveMemoResponseDTO saveMemo(FmeSaveMemoRequestDTO req) {
        FmeSaveMemoResponseDTO response = new FmeSaveMemoResponseDTO();
        response.setMtsn(memoService.saveMemo(req.getModule(), req.getBusinessUnit(), req.getMemoText(), 0L));
        return response;
    }

    public void prepareFmeRecordForSaving(FmeRecord fmeRecord, String loginId, Date currentDate) {
        fmeRecord.setWhoModified(loginId);
        fmeRecord.setDateModified(currentDate);
        fmeRecord.setRevision(fmeRecord.getRevision() + 1);
    }
}
