// LINT_TAG FAA1D0C1C59F92F3D568C61463D9B56576BE27D012F8F86CC03684F70CB56C
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.ApqEscalationDAO;
import com.tiptech.tipqadatamodel.dao.ApqTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.ApqVoidDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.ApqListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveApqEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.AdvProductQualityRequestDTO;
import com.tiptech.tipqaservices.dto.AdvProductQualityResponseDTO;
import com.tiptech.tipqaservices.dto.ApqAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.ApqAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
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
import javax.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.TipUtils.dateEqual;
import static com.tiptech.tipqadatamodel.util.TipUtils.stringEqual;
import static java.util.Objects.isNull;


@Service(value = "AdvProductQualityService")
@Scope("singleton")
public class AdvProductQualityService extends BaseDAO {

    final static Logger logger = LogManager.getLogger(AdvProductQualityService.class);

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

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
    private ApqTaskPlanDAO apqTaskPlanDAO;


    public ApqListResponseDTO queryApqList(QueryRequestDTO request) throws Throwable {
        ApqListResponseDTO response = new ApqListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup();
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("APQ_RECORD.APQ_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> apqTypesToView = allowDenyMap.get("APQTypesView");
        List<String> apqTypesToEdit = allowDenyMap.get("APQTypesEdit");

        List<ApqListResultDTO> apqRecords = advProductQualityDAO.getApqList(userInfo.getSuppliers(), userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, apqTypesToView, qOptions, maxplus);
        if (!apqRecords.isEmpty() && max > 0 && apqRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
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
                apqRecord.setApqViewOnly(Boolean.TRUE);
            } else {
                apqRecord.setApqViewOnly(Boolean.FALSE);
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
                                                 Map<String, String> fails, List<String> businessUnitList) {

        String businessUnit = apqRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(apqTypeHist.getForceApqSummary()) && isNullorEmpty(apqRecord.getApqSummary())) {
            fails.put("apqSummary", "V");
        }

        validation = ValidationType.fromString(apqTypeHist.getPoNumberValidate());
        resultPair = validationService.validatePO(session, apqRecord.getApqPo(), apqRecord.getApqLn(), apqRecord.getReleaseNum(), apqRecord.getBusinessUnit(), "T", validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqPo", validation.getText());
        }


        // Reference comment from CA: rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(apqTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, apqRecord.getApqSupplier(), apqRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in APQ Type.
        if (resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
            resultPair = validationService.validateSupplierSite(session, apqRecord.getSiteCode(), apqRecord.getBusinessUnit(), validation, apqRecord.getApqSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(apqTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, apqRecord.getApqPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqPn", validation.getText());
        }

        validation = ValidationType.fromString(apqTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, apqRecord.getApqProgramcode(), apqRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(apqTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, apqRecord.getApqProject(), apqRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqProject", validation.getText());
        }

        validation = ValidationType.fromString(apqTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, apqRecord.getApqContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("apqContract", validation.getText());
        }

        validation = ValidationType.fromString(apqTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, apqRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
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
                                     boolean userAcceptAllWarning, boolean isCreating) throws JsonProcessingException {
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

        this.validateApqRecordIdentification(session, apqRecord, apqTypeHist, userAcceptAllWarning, fails, businessUnitList);
        if(!isCreating) { // While creating there will be no owner field in identification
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
            if(dateToConsider == null) {
                apqRecord.setNextEscDate(null);
            } else {
                apqRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateToConsider, warnDays.intValue(), apqRecord.getBusinessUnit()));
            }
        }
    }

    private Date getDateToConsiderForEscalationByStatus(ApqRecord apqRecord) {
        Date dateToConsider;
        switch (apqRecord.getApqStatus()) {
            case "WP":
                dateToConsider = apqRecord.getDueDate();
                break;
            default:
                dateToConsider = dateUtils.getCurrentDBDate();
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

    private void updateActionHistory(Session session,ApqRecord apqRecord, String businessUnit, String loginId,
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

                String errorMsg = this.validateApqRecord(session, apqRecordToSave, apqTypeHist, req.isUserAcceptedAllWarnings(), req.isIsCreating());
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

    private void updateMemoTextsForApqRecord(Session session, ApqCreateOrUpdateRequestDTO req, ApqRecord apqRecordToSave) throws Exception {
        if("T".equals(apqRecordToSave.getIsProcessingTextRevised())) {
            memosDAO.updateMemo(session, "APQ", req.getProcessingCommentText(), apqRecordToSave.getBusinessUnit(), 0L);
        }
        if("T".equals(apqRecordToSave.getIsRiskTextRevised())) {
            memosDAO.updateMemo(session, "APQ", req.getRiskAssessmentCommentText(), apqRecordToSave.getBusinessUnit(), 0L);
        }
        if("T".equals(apqRecordToSave.getIsClosureTextRevised())) {
            memosDAO.updateMemo(session, "APQ", req.getClosureCommentText(), apqRecordToSave.getBusinessUnit(), 0L);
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
            isApqViewOnly = isApqTypeViewOnly(apqType);
        }

        response.setApqRecord(apqRecord);
        response.setApqType(apqType);
        response.setAdditionalInfo(additionalInfoDTO);
        response.setApqViewOnly(isApqViewOnly);

        return response;
    }

    private ApqListResultDTO getApqListResultDTOForApqsn(Session session, ApqRecord apqRecord, String conditions, String businessUnit, List<String> businessUnitList) throws Exception {
        QueryOptionsDTO qOptions = isNullorEmpty(conditions)
                ? new QueryOptionsDTO()
                : queryService.processQuery("APQ", conditions);
        List<ApqListResultDTO> apqResultList = advProductQualityDAO.getApqList(session, null, null,
                businessUnit, businessUnitList, null, qOptions, 1, apqRecord.getApqsn());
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
            for (CustomElementDTO elementDTO: customElementsForForOtherScreen.getElements()) {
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

    private void initializeOrUpdateApqRecord(ApqRecord apqRecord, String businessUnit, String loginId, boolean isCreating) {
        Date dateNow = dateUtils.getCurrentDBDate();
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
        apqRecord.setWhoModified(loginId);
        apqRecord.setDateModified(dateNow);
        apqRecord.setRevision(apqRecord.getRevision() + 1);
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
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), ApqPwadmin.class);
        response.setApqPwadmin(apqPwAdmin);
        return response;
    }

    public ApqVoidDataResponseDTO getApqVoidData(ApqVoidDataRequestDTO req) {
        ApqVoidDataResponseDTO response = new ApqVoidDataResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<ApqVoidDTO> list = apqVoidDAO.getApqVoidDataList(businessUnitList, req);
        response.setList(list);

        return response;

    }

    @Transactional
    public ResultDTO voidApqDocument(ApqVoidRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getApqsn(), "APQ", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<ApqAging> actionList = apqVoidDAO.getApqActionHistoryList(req.getApqsn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentDBDate();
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

        List<ApqTrackingReportResultDTO> apqRecordList = advProductQualityDAO.getApqRecordsForTrackingReport(buList, req);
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
        if(request.getSelectedAPQType() == null || request.getSelectedAPQType().isEmpty()) {
            List<ApqType> types = apqEscalationDAO.getApqTypeListForBU(buList);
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
        responseDTO.setApqTypeList(apqEscalationDAO.getApqTypeListForBU(buList));
        return responseDTO;
    }

    @Transactional
    public ApqListForEscResponseDTO saveApqEscalationData(SaveApqEscalationDataRequestDTO request) throws Exception {
        ApqListForEscResponseDTO response = new ApqListForEscResponseDTO();
        ApqListEscalationRequestDTO req = new ApqListEscalationRequestDTO();

        request.getApqRecord().setDateModified(dateUtils.getCurrentDBDate());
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

    public String validateApqRecordProcessToNextStatus(Session session, String nextStatus, ApqRecord apqRecord) {
        switch (nextStatus) {
            case "WA":
                if(!"T".equals(apqRecord.getRiskCompleted())) {
                    return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_APPROVAL_AS_RISK_ASSESSMENT_LEVEL_IS_NOT_CHECKED";
                }
                break;
            case "WCL":
                List<ApqAppr> openApprovals = advProductQualityDAO.getOpenApprovalsForApqRecord(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit());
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

    private boolean shouldReassignToAuthor(String toStatus, ApqTypeHist typeHist) {
        boolean response = false;
        switch(toStatus) {
            case "WA":
                response = "T".equals(typeHist.getAutoAssignAuthorWa());
                break;
            case "WCL":
                response = "T".equals(typeHist.getAutoAssignAuthorWcl());
                break;
            default: break;
        }
        return response;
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
        Date currentDate = dateUtils.getCurrentDBDate();
        String currentStatus = apqRecord.getApqStatus();
        String nextStatus = getNextStatusForApq(apqRecord.getApqStatus());
        if(isAllowedToProcessApqRecord(currentStatus, apqPwAdmin) && !isNullorEmpty(nextStatus)) {
            String errorMsg = this.validateApqRecord(session, apqRecord, typeHist, true, false);
            if (!isNullorEmpty(errorMsg)) {
                response.setValidationFailed(true);
            } else {
                errorMsg = this.validateApqRecordProcessToNextStatus(session, nextStatus, apqRecord);
            }
            if (!isNullorEmpty(errorMsg)) {
                response.setMessage(errorMsg);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            } else {
                apqRecord.setWhoModified(userInfo.getLoginId());
                apqRecord.setDateModified(currentDate);
                apqRecord.setRevision(apqRecord.getRevision() + 1);
                apqRecord.setApqStatus(nextStatus);
                populateProcessDateBasedOnStatus(apqRecord, nextStatus, currentDate);
                if(shouldReassignToAuthor(nextStatus, typeHist) && !stringEqual(apqRecord.getApqInspector(), apqRecord.getApqWhoResp())) {
                    req.setReassignApqRecord(true);
                    req.setReassignTo(apqRecord.getApqInspector());
                }
                if(req.isReassignApqRecord()) {
                    populateReassignFieldsAndSendEmail(session, apqRecord, typeHist, req.getReassignTo(), req.getReassignToCcLoginId(),
                            req.getReassignCommentText(), true, true);
                } else {
                    setEscalationFields(typeHist, apqRecord);
                }
                advProductQualityDAO.updateApqRecord(session, apqRecord);
                updateActionHistory(session, apqRecord, apqRecord.getBusinessUnit(), apqRecord.getApqWhoResp(), nextStatus, currentStatus, "", 0L);
                if(populateResponse) {
                    response.setApqData(getApqDataForApqRecord(session, apqRecord, typeHist, buList));
                    response.setApqListRow(getApqListResultDTOForApqsn(session, apqRecord, req.getConditions(), apqRecord.getBusinessUnit(), buList));
                }
            }
        } else {
            response.setMessage("THIS_DOCUMENT_CANNOT_BE_PROCESSED_FROM_THE_CURRENT_STATUS");
        }
        return response;
    }

    private void populateReassignFieldsAndSendEmail(Session session, ApqRecord apqRecord, ApqTypeHist typeHist,
                                                    String assignedTo, String ccLoginId, String comments,
                                                    boolean sendEmail, boolean isProcessing) throws Exception {
        apqRecord.setApqWhoResp(assignedTo);
        if ("T".equals(typeHist.getResetEscIfReassign()) || isProcessing) {
            setEscalationFields(typeHist, apqRecord);
        }

        if(sendEmail && "T".equals(typeHist.getUseEmailForApq())) {
            notificationTemplateService.writeEmailRecordForApq(session, apqRecord, typeHist.getNotifiTempltReassigned(), comments,
                    assignedTo, ccLoginId, false, true, false, null);
        }
    }

    private void populateProcessDateBasedOnStatus(ApqRecord apqRecord, String status, Date currentDate) {
        if(currentDate == null) {
            currentDate = dateUtils.getCurrentDBDate();
        }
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

    public ApqTaskPlanListResponseDTO getApqTaskPlanList(ApqTaskPlanListRequestDTO request) {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();
        response.setApqTaskPlanList(apqTaskPlanDAO.getApqTaskPlanListByApqsn(request.getBusinessUnit(), request.getApqsn()));
        return response;
    }

    public ApqTaskPlanListResponseDTO saveApqTaskPlans(ApqTaskPlanSaveRequestDTO req) {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(req.getApqsn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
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
        boolean priorTaskCompleted = true;  // for 1st row all prior task are completed
        ApqTaskPlan priorTaskPlan = new ApqTaskPlan();
        priorTaskPlan.setTaskComplete("T"); // for 1st row all prior task are completed
        for (ApqTaskPlanDTO taskPlanFromReq : apqTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean taskComplete = false;
            ApqTaskPlan taskPlanToSave = new ApqTaskPlan();

            if (isNew) {
                canSave = true;

                updateTaskPlan(taskPlanFromReq, taskPlanToSave, apqType, req.getLoginId(), priorTaskPlan);
                updateTaskPlanMemoText(taskPlanFromReq);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                ApqTaskPlan taskPlanOrig = apqTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, apqType, req.getLoginId(), priorTaskPlan);
                updateTaskPlanMemoText(taskPlanFromReq);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);

                String[] excludedProperties = {"apqTaskPlanPk", "nextEscDate", "dateModified", "isResultTextRevised", "isTaskPlanTextRevised", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);

                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsResultTextRevised())) || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));
            }

            taskComplete = "T".equals(taskPlanFromReq.getTaskCompleting());

            // Send email when previous task is completed
            if (priorTaskCompleted && "T".equals(apqType.getSendTaskEmailPrior()) && "F".equals(taskPlanToSave.getIsHeader()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
                notificationTemplateService.writeEmailRecordForApq(apqRecord, apqType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, false, true, taskPlanToSave);
            }

            if (canSave) {
                taskPlanToSave.setRevision(taskPlanToSave.getRevision() + 1);
                taskPlanToSave.setWhoModified(req.getLoginId());
                taskPlanToSave.setDateModified(dateUtils.getCurrentDBDate());
                apqTaskPlanDAO.saveOrUpdateApqTaskPlan(taskPlanToSave);

                // Send email on assignedTo
                if ("T".equals(apqType.getSendTaskEmailAssigned()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
                    notificationTemplateService.writeEmailRecordForApq(apqRecord, apqType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, false, true, taskPlanToSave);
                }
            }

            priorTaskCompleted = taskComplete;
            priorTaskPlan = priorTaskCompleted ? taskPlanToSave : new ApqTaskPlan();
            responseTaskPlanList.add(taskPlanToSave);
        }

        response.setApqTaskPlanList(responseTaskPlanList);
        return response;
    }

    private void updateTaskPlan(ApqTaskPlanDTO taskPlanFromReq, ApqTaskPlan taskPlanOrig, ApqTypeHist apqType, String loginId, ApqTaskPlan priorTaskPlan) {
        Date dateToday = dateUtils.getCurrentDBDate();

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
            taskPlanFromReq.setCompletedBy(loginId);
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

        if ("T".equals(priorTaskPlan.getTaskComplete()) && "F".equals(taskPlanFromReq.getTaskCompleting()) && taskPlanFromReq.getDaysRequired() == 10) {
            taskPlanFromReq.setDateActionDue(nextDateInRange.calculateNextDate(priorTaskPlan.getDateCompleted(), 10, taskPlanFromReq.getBusinessUnit()));
            if (apqType.getEscNotifyWp() != null) {
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDate(taskPlanFromReq.getDateActionDue(), apqType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
            taskPlanFromReq.setScheduledStartDate(dateToday);
        }
    }

    private void updateTaskPlanMemoText(ApqTaskPlanDTO taskPlan) {
        if ("T".equals(taskPlan.getIsTaskPlanTextRevised())) {
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("APQ", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), taskPlan.getTaskPlanMtsn()));
        }
        if ("T".equals(taskPlan.getIsResultTextRevised())) {
            taskPlan.setResultMtsn(memoService.saveMemo("APQ", taskPlan.getBusinessUnit(), taskPlan.getTaskResultText(), taskPlan.getResultMtsn()));
        }
    }
}
