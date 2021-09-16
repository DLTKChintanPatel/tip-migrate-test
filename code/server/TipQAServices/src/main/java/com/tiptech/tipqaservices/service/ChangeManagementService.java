// LINT_TAG DD59F8C98AC96BD2710C8B918F22DBBDC91FC86EA7751C512738A4151765E109
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.CmChangeClassificationDAO;
import com.tiptech.tipqadatamodel.dao.CmChangeDispositionDAO;
import com.tiptech.tipqadatamodel.dao.CmChangePriorityDAO;
import com.tiptech.tipqadatamodel.dao.CmRecordDAO;
import com.tiptech.tipqadatamodel.dao.CmTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.CmChangeClassification;
import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;
import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ChangeManagementRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementResponseDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CmAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.CmAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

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
    private CmRecordDAO cmRecordDAO;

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
    MemoService memoService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;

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

        // TODO: need to refactor this part after allowDenyMap item is available for CM module
//        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
//        List<String> cmTypesToView = allowDenyMap.get("CMTypesView");
//        List<String> cmTypesToEdit = allowDenyMap.get("CMTypesEdit");
        List<String> cmTypesToView = new ArrayList<>();
        List<String> cmTypesToEdit = new ArrayList<>();
        cmTypesToView.add("SK"); cmTypesToView.add("CH");

        List<CmListResultDTO> cmRecords = cmRecordDAO.getCmList(userInfo.getSuppliers(),
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, cmTypesToView, qOptions,
                maxplus, request.getShowDetail());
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
        response.setCmAgingList(cmRecordDAO.getCmActionHistoryList(request.getCmsn(), request.getBusinessUnit()));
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
                                                Map<String, String> fails, List<String> businessUnitList) {

        String businessUnit = cmRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(cmTypeHist.getForceCmSummary()) && isNullorEmpty(cmRecord.getCmSummary())) {
            fails.put("cmSummary", "V");
        }

        validation = ValidationType.fromString(cmTypeHist.getPoNumberValidate());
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
        validation = ValidationType.fromString(cmTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, cmRecord.getCmSupplier(), cmRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This case might occure for bad setup
        if (resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
            resultPair = validationService.validateSupplierSite(session, cmRecord.getSiteCode(), cmRecord.getBusinessUnit(), validation, cmRecord.getCmSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(cmTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, cmRecord.getCmPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmPn", validation.getText());
        }

        validation = ValidationType.fromString(cmTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, cmRecord.getCmProgramcode(), cmRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(cmTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, cmRecord.getCmProject(), cmRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmProject", validation.getText());
        }

        validation = ValidationType.fromString(cmTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, cmRecord.getCmContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("cmContract", validation.getText());
        }

        validation = ValidationType.fromString(cmTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, cmRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
        }
    }

    private String validateCmRecord(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist,
                                    boolean userAcceptAllWarning, boolean fromIdentification) throws JsonProcessingException {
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
            this.validateCmRecordAtNew(session, cmRecord, cmTypeHist, userAcceptAllWarning, fails);
            if ("WP".equals(cmRecord.getCmStatus())) {
                this.validateCmRecordAtWp(cmRecord, cmTypeHist, fails);
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private void validateCmRecordAtNew(Session session, CmRecord cmRecord, CmTypeHist cmTypeHist, boolean userAcceptAllWarning, Map<String, String> fails) {
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(cmTypeHist.getOwnerValidate());
        resultPair = validationService.validateLoginidBumOrApprGrp(session, cmRecord.getOwner(), cmRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("owner", validation.getText());
        }
        if (cmRecord.getDueDate() == null) {
            fails.put("dueDate", "V");
        }
        if ("T".equals(cmTypeHist.getReqChangePriority()) && isNullorEmpty(cmRecord.getChangePriority())) {
            fails.put("changePriority", "V");
        }
    }

    private void validateCmRecordAtWp(CmRecord cmRecord, CmTypeHist cmTypeHist, Map<String, String> fails) {
        if ("T".equals(cmTypeHist.getReqCategoryCode()) && isNullorEmpty(cmRecord.getCategory())) {
            fails.put("category", "V");
        }
        if ("T".equals(cmTypeHist.getReqChangeClassification()) && isNullorEmpty(cmRecord.getChangeClassification())) {
            fails.put("changeClassification", "V");
        }
        if ("T".equals(cmTypeHist.getReqChangeClassification()) && isNullorEmpty(cmRecord.getChangeDisposition())) { // TODO: need to have reqChangeDisposition in CM_TYPE
            fails.put("changeDisposition", "V");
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
            // TODO: add cases for other status
            default -> dateUtils.getCurrentUTCDate();
        };
    }

    private void resetCmEscalationFields(CmRecord cmRecord) {
        cmRecord.setLastEscLoginid(null);
        cmRecord.setNextEscDate(null);
    }

    private boolean shouldUpdateEscalationFields(CmRecord previousCmRecord, CmRecord updatedCmRecord) {
        return previousCmRecord == null || dateEqual(previousCmRecord.getDueDate(), updatedCmRecord.getDueDate()); // TODO: need to update the condition as per req
    }

    private void updateActionHistory(Session session, CmRecord cmRecord, String businessUnit, String loginId,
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
            originalCmRecordInDB = cmRecordDAO.getCmRecordByCmsn(session, requestCmRecord.getCmsn(), businessUnit);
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
                String errorMsg = this.validateCmRecord(session, cmRecordToSave, cmTypeHist, req.isUserAcceptedAllWarnings(), fromIdentification);
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidationFailed(true);
                } else if (canSave) {
                    if(req.isIsCreating() || shouldUpdateEscalationFields(originalCmRecordInDB, cmRecordToSave)) {
                        setEscalationFields(cmTypeHist, cmRecordToSave);
                    }
                    cmRecordDAO.saveOrUpdate(session, cmRecordToSave);
                    if(req.isIsCreating()) {
                        this.updateActionHistory(session, cmRecordToSave, businessUnit, userInfo.getLoginId(), cmRecordToSave.getCmStatus(),
                                "-", "", 0);
                        creatingCustomElementsForCmRecord(session, cmRecordToSave, cmTypeHist);
                        //update change management reference documents
                        updateChangeManagementReferenceDocuments(cmRecordToSave);
                    }
                    session.flush();
                    response.setCmData(getCmDataForCmRecord(session, cmRecordToSave, cmTypeHist, businessUnitList));
                    response.setCmListRow(getCmListResultDTOForCmsn(session, cmRecordToSave, req.getConditions(), businessUnit, businessUnitList));
                }
            }
        }

        return response;
    }

    private void updateChangeManagementReferenceDocuments(CmRecord cmRecord) throws Exception {
        if(cmRecord.getRefDocModuleCode() != null && "DM".equals(cmRecord.getRefDocModuleCode()) && cmRecord.getRefDocSequence() != null) {
            //Reference document is a DM document
            DmDocument referenceDmDoc = dmDocumentDAO.getDmDocument(cmRecord.getBusinessUnit(), cmRecord.getRefDocSequence());
            //if the dm document already has a CM record associated to it, do not overwrite it
            if(!isNull(referenceDmDoc) && isNullorEmpty(referenceDmDoc.getCmNumber())) {
                referenceDmDoc.setCmNumber(cmRecord.getCmnumber());
                referenceDmDoc.setCmDateCreated(cmRecord.getCmDateCreat());
                referenceDmDoc.setCmStatus(cmRecord.getCmStatus());
                referenceDmDoc.setRevision(referenceDmDoc.getRevision() + 1);
                referenceDmDoc.setWhoModified(userInfo.getLoginId());
                referenceDmDoc.setDateModified(dateUtils.getCurrentUTCDate());
                dmDocumentDAO.saveOrUpdateDmDocument(referenceDmDoc);
            }
        } else if(cmRecord.getPlanNumber() != null && cmRecord.getPlanRevision() != null) {
            //Reference document is a manufacturing plan
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(cmRecord.getBusinessUnit());
            GManufacturingPlan referenceMfgPlan = manufacturingPlanDAO.getManufacturingPlan(cmRecord.getPlanNumber(), cmRecord.getPlanRevision(),businessUnitList, null);
            //if the plan already has a CM record associated to it, do not overwrite it
            if(!isNull(referenceMfgPlan) && isNullorEmpty(referenceMfgPlan.getCmNumber())) {
                referenceMfgPlan.setCmNumber(cmRecord.getCmnumber());
                referenceMfgPlan.setCmDateCreated(cmRecord.getCmDateCreat());
                referenceMfgPlan.setCmStatus(cmRecord.getCmStatus());
                referenceMfgPlan.setAuditRevision(referenceMfgPlan.getAuditRevision() + 1);
                referenceMfgPlan.setWhoModified(userInfo.getLoginId());
                referenceMfgPlan.setDateModified(dateUtils.getCurrentUTCDate());
                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(referenceMfgPlan, null);
            }
        }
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
    }

    private ChangeManagementResponseDTO getCmDataForCmRecord(Session session, CmRecord cmRecord, CmTypeHist typeHist, List<String> businessUnitList) {
        ChangeManagementResponseDTO response = new ChangeManagementResponseDTO();
        CmTypeHist cmType = null;
        CmAdditionalInfoDTO additionalInfoDTO = new CmAdditionalInfoDTO();
        boolean isCmViewOnly = true;
        if (!isNull(cmRecord)) {
            cmType = typeHist;
            additionalInfoDTO = getAdditionalInfo(session, cmRecord, businessUnitList);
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
        List<CmListResultDTO> cmResultList = cmRecordDAO.getCmList(session, null, null,
                businessUnit, businessUnitList, null, qOptions, 1, cmRecord.getCmsn(), null, false);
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
        CmRecord cmRecord = cmRecordDAO.getCmRecordByCmsn(request.getCmsn(), request.getBusinessUnit());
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
                "A", null, "T",null, null), buList); // TODO: need to fetch category for appliesToCM
        List<CmChangeDisposition> changeDispositionList = cmChangeDispositionDAO.getChangeDispositions(null, null, "A", buList);
        List<CmChangeClassification> changeClassificationList = cmChangeClassificationDAO.getChangeClassifications(null, null, "A", buList);
        List<CmChangePriority> changePriorityList = cmChangePriorityDAO.getChangePrioritys(null, null, "A", buList);

        response.setCmPwadmin(cmPwadmin);
        response.setChangeDispositionList(changeDispositionList);
        response.setChangeClassificationList(changeClassificationList);
        response.setChangePriorityList(changePriorityList);
        return response;
    }

    public void deleteCm(CmDeleteRequestDTO req) {
        cmRecordDAO.deleteCm(req.getBusinessUnit(), req.getCmsn());
    }

    public CmTaskPlanListResponseDTO getCmTaskPlanList(CmTaskPlanListRequestDTO request) {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        response.setCmTaskPlanList(cmTaskPlanDAO.getCmTaskPlanListByCmsn(request.getBusinessUnit(), request.getCmsn()));
        return response;
    }

    public CmTaskPlanListResponseDTO saveCmTaskPlans(CmTaskPlanSaveRequestDTO req) throws Exception {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        CmRecord cmRecord = cmRecordDAO.getCmRecordByCmsn(req.getCmsn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
        CmTypeHist cmType = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);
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
        boolean priorTaskCompleted = true;  // for 1st row all prior task are completed
        CmTaskPlan priorTaskPlan = new CmTaskPlan();
        CmTaskPlan headerTaskPlan = null;
        CmTaskPlanDTO headerTaskPlanDTO = null;
        StringBuilder headerTaskPlanStatus = new StringBuilder();
        boolean headerSave = false;
        List<CmTaskPlan> planListToSave = new ArrayList<>();
        Date currentDate = dateUtils.getCurrentUTCDate();
        boolean childTaskPlanDateNotCompleted = false;
        int numberOfChildTaskPlans = 0;

        for (CmTaskPlanDTO taskPlanFromReq : cmTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean taskComplete = false;
            CmTaskPlan taskPlanToSave = new CmTaskPlan();

            if (isNew) {
                canSave = true;

                updateTaskPlan(taskPlanFromReq, taskPlanToSave, cmType, req.getLoginId(), priorTaskPlan, headerTaskPlanStatus);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                CmTaskPlan taskPlanOrig = cmTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, cmType, req.getLoginId(), priorTaskPlan, headerTaskPlanStatus);
                updateTaskPlanMemoText(taskPlanFromReq, isNew);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);

                String[] excludedProperties = {"cmTaskPlanPk", "nextEscDate", "dateModified", "isResultTextRevised", "isTaskPlanTextRevised", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);

                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsResultTextRevised())) || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));

            }

            taskComplete = "T".equals(taskPlanFromReq.getTaskCompleting());

            // Send email when previous task is completed
            if (priorTaskCompleted && "T".equals(cmType.getSendTaskEmailPrior()) && "F".equals(taskPlanToSave.getIsHeader()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
//                notificationTemplateService.writeEmailRecordForCm(cmRecord, cmType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, true, taskPlanToSave, false);  TODO: testing
            }

            if (!isNull(taskPlanToSave.getDateCompleted()) && !taskPlanToSave.getPercentComplete().equals(new BigDecimal(100))) {
                taskPlanToSave.setPercentComplete(BigDecimal.valueOf(100));
                canSave = true;
            }

            if ("T".equals(taskPlanToSave.getIsHeader())) {
                if (numberOfChildTaskPlans > 0) {
                    headerSave |= modifyHeaderTaskPlan(headerTaskPlan, headerTaskPlanDTO, currentDate, childTaskPlanDateNotCompleted);
                }
                if (!isNull(headerTaskPlan) && (headerSave || !headerTaskPlanStatus.toString().equals(headerTaskPlan.getScheduleStatus()))) {
                    headerTaskPlan.setScheduleStatus(headerTaskPlanStatus.toString());
                    planListToSave.add(prepareTaskPlanBeforeSaving(headerTaskPlan, req.getLoginId(), currentDate, cmRecord, cmType));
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
                    planListToSave.add(prepareTaskPlanBeforeSaving(taskPlanToSave, req.getLoginId(), currentDate, cmRecord, cmType));
                }
            }

            if (isNullorEmpty(taskPlanToSave.getRiskAssessmentReq())) {
                taskPlanToSave.setRiskAssessmentReq("F");
            }

            priorTaskCompleted = taskComplete;
            priorTaskPlan = priorTaskCompleted ? taskPlanToSave : new CmTaskPlan();
            responseTaskPlanList.add(taskPlanToSave);
        }

        if (numberOfChildTaskPlans > 0) {
            headerSave |= modifyHeaderTaskPlan(headerTaskPlan, headerTaskPlanDTO, currentDate, childTaskPlanDateNotCompleted);
        }
        if (!isNull(headerTaskPlan) && (headerSave || !headerTaskPlanStatus.toString().equals(headerTaskPlan.getScheduleStatus()))) {
            headerTaskPlan.setScheduleStatus(headerTaskPlanStatus.toString());
            planListToSave.add(prepareTaskPlanBeforeSaving(headerTaskPlan, req.getLoginId(), currentDate, cmRecord, cmType));
        }

        cmTaskPlanDAO.saveOrUpdateCmTaskPlanList(planListToSave);

        String processingStatus = getCmProcessingScheduleStatusFromTaskPlans(cmTaskPlans);

//        if (!processingStatus.equals(cmRecord.getScheduleStatus())) { // TODO: need to confirm actual behavior
//            cmRecord.setScheduleStatus(processingStatus);
//            cmRecordDAO.saveOrUpdate(prepareCmRecordForSaving(cmRecord, req.getLoginId(), currentDate));
//        }

        response.setCmTaskPlanList(responseTaskPlanList);
        return response;
    }

    private void updateTaskPlan(CmTaskPlanDTO taskPlanFromReq, CmTaskPlan taskPlanOrig, CmTypeHist cmType, String loginId, CmTaskPlan priorTaskPlan, StringBuilder headerTaskPlanStatus) {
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
            Date indexDate = taskPlanFromReq.getDateActionDue() != null ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
            taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
        }

        // Clear last escalation fields on task completion
        if ("T".equals(taskPlanFromReq.getTaskCompleting())) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("T");
            taskPlanFromReq.setPercentComplete(BigDecimal.valueOf(100));
            taskPlanFromReq.setDateCompleted(dateToday);
            taskPlanFromReq.setCompletedBy(loginId);
        }

        // Clear completed date and completed by field on reopening
        if ("T".equals(taskPlanFromReq.getTaskReopening())) {
            taskPlanFromReq.setCompletedBy(null);
            taskPlanFromReq.setDateCompleted(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("F");
            taskPlanFromReq.setPercentComplete(BigDecimal.ZERO);
            if (!isNullorEmpty(taskPlanFromReq.getAssignTo()) && (taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && cmType.getEscNotifyWp() != null) {
                Date indexDate = taskPlanFromReq.getDateActionDue() != null ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(indexDate, cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }

        if ("T".equals(priorTaskPlan.getTaskComplete()) && "F".equals(taskPlanFromReq.getTaskComplete()) && taskPlanFromReq.getDaysRequired() > 0) {
            taskPlanFromReq.setDateActionDue(nextDateInRange.calculateNextDate(priorTaskPlan.getDateCompleted(), (int) taskPlanFromReq.getDaysRequired(), taskPlanFromReq.getBusinessUnit()));
            if (cmType.getEscNotifyWp() != null) {
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(taskPlanFromReq.getDateActionDue(), cmType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
            taskPlanFromReq.setScheduledStartDate(dateToday);
        }
        evaluateScheduleStatus(taskPlanFromReq, headerTaskPlanStatus, !StringHelper.areEqual(taskPlanFromReq.getScheduleStatus(), taskPlanOrig.getScheduleStatus()));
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

    private boolean modifyHeaderTaskPlan(CmTaskPlan headerTaskPlan, CmTaskPlanDTO headerTaskPlanDTO, Date currentDate, boolean childTaskPlanDateNotCompleted) {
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

    public CmTaskPlan prepareTaskPlanBeforeSaving(CmTaskPlan taskPlan, String loginId, Date currentDate, CmRecord cmRecord, CmTypeHist cmType) throws Exception {
        return prepareTaskPlanBeforeSaving(null, taskPlan, loginId, currentDate, cmRecord, cmType);
    }

    public CmTaskPlan prepareTaskPlanBeforeSaving(Session session, CmTaskPlan taskPlan, String loginId, Date currentDate, CmRecord cmRecord, CmTypeHist cmType) throws Exception {

        taskPlan.setRevision(taskPlan.getRevision() + 1);
        taskPlan.setWhoModified(loginId);
        taskPlan.setDateModified(currentDate);

        // Send email on assignedTo
        if (!isNull(cmRecord) && "T".equals(cmType.getSendTaskEmailAssigned()) && !isNullorEmpty(taskPlan.getAssignTo())) {
            if (isNull(session)) {
//                notificationTemplateService.writeEmailRecordForCm(cmRecord, cmType.getNotifiTempltTaskCompleted(),
//                        "", taskPlan.getAssignTo(), "", false, true, taskPlan, false); TODO: testing
            } else {
//                notificationTemplateService.writeEmailRecordForCm(session, cmRecord, cmType.getNotifiTempltTaskCompleted(),
//                        "", taskPlan.getAssignTo(), "", false, true, taskPlan, false); TODO: testing
            }
        }
        return taskPlan;
    }

    public String getCmProcessingScheduleStatusFromTaskPlans(List<CmTaskPlanDTO> taskPlanList) {
        String processingStatus = "Green";
        for (CmTaskPlanDTO taskPlan : taskPlanList) {
            GTaskCode taskCode = dmTaskCodeDAO.getDMTaskCode(Arrays.asList(taskPlan.getBusinessUnit()), taskPlan.getTaskCode(), "A");
            if (!isNull(taskCode) && "T".equals(taskCode.getAlwScheduleStatImpactApq())) { // TODO: change Apq to CM after field is available for CM
                if ("Late".equals(taskPlan.getScheduleStatus())) {
                    processingStatus = "Red";
                } else if ("Pending".equals(taskPlan.getScheduleStatus()) && !"Red".equals(processingStatus)) {
                    processingStatus = "Yellow";
                }
            }
        }
        return processingStatus;
    }

    public void evaluateScheduleStatus(CmTaskPlanDTO taskPlanFromReq, StringBuilder headerTaskPlanStatus, boolean updateHeaderOnly) {
        if (!updateHeaderOnly) {
            Date endDate = isNull(taskPlanFromReq.getDateExtended()) ? taskPlanFromReq.getDateActionDue() : taskPlanFromReq.getDateExtended();
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (isNull(endDate)) {
                return;
            } else if (!isNull(taskPlanFromReq.getDateCompleted())) {
                taskPlanFromReq.setScheduleStatus(endDate.before(taskPlanFromReq.getDateCompleted()) ? "Late" : "");
            } else if (!isNull(taskPlanFromReq.getScheduledStartDate())) {
                long timeRange = DateUtils.differenceInDays(taskPlanFromReq.getScheduledStartDate(), endDate);
                long timeElapsed = DateUtils.differenceInDays(taskPlanFromReq.getScheduledStartDate(), currentDate);
                if (timeElapsed > timeRange) {
                    taskPlanFromReq.setScheduleStatus("Late");
                } else {
                    long percentTimeRangeElapsed = (timeElapsed * 100) / timeRange;
                    taskPlanFromReq.setScheduleStatus(taskPlanFromReq.getPercentComplete().longValue() >= percentTimeRangeElapsed ? "" : "Pending");
                }
            } else {
                taskPlanFromReq.setScheduleStatus(endDate.before(currentDate) ? "Late" : "");
            }
        }

        if ("Late".equals(taskPlanFromReq.getScheduleStatus()) && !"Late".equals(headerTaskPlanStatus.toString())) {
            headerTaskPlanStatus.setLength(0);
            headerTaskPlanStatus.append("Late");
        } else if ("Pending".equals(taskPlanFromReq.getScheduleStatus()) && isNullorEmpty(headerTaskPlanStatus.toString())) {
            headerTaskPlanStatus.setLength(0);
            headerTaskPlanStatus.append("Pending");
        }
    }
}
