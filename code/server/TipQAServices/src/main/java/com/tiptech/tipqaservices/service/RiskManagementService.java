// LINT_TAG 738761F0021E7D48649127EF1F09C79DA56D38FB7E5718E02F58BB4F097A79DB
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskEscalationDAO;
import com.tiptech.tipqadatamodel.dao.RskTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.RskVoidDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactRequestDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskListResultDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveRskEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.PotentialAreasOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignRskRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.RiskManagementRequestDTO;
import com.tiptech.tipqaservices.dto.RiskManagementResponseDTO;
import com.tiptech.tipqaservices.dto.RskActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.RskActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RskAdditionalInfoDTO;
import com.tiptech.tipqaservices.dto.RskApprovalListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskListResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.RskReverseRequestDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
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

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.IncRevLetter;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.TipUtils.dateEqual;
import static java.util.Objects.isNull;


@Service(value = "RiskManagementService")
@Scope("singleton")
public class RiskManagementService extends BaseDAO {

    final static Logger logger = LogManager.getLogger(RiskManagementService.class);

    @Autowired
    private RiskManagementDAO riskManagementDAO;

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
    private RskTypeDAO rskTypeDAO;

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
    private RskVoidDAO rskVoidDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private RskEscalationDAO rskEscalationDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService; //NOPMD

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private RskTaskPlanDAO rskTaskPlanDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private UtilService utilService;
    
    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    public RskListResponseDTO queryRskList(QueryRequestDTO request) throws Throwable {
        RskListResponseDTO response = new RskListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("RSK_RECORD.RSK_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        if (featureFlagService.isEnabled(FeatureFlagKeys.QUERYBUILDER_INCLUDE_INACTIVE_TYPES)) {
            if ("A".equals(request.getrStatus())) {
                qOptions.getCriteria().add("AND RSK_RECORD.RSK_STATUS NOT IN ('CLS', 'VD') ");
            } else if ("I".equals(request.getrStatus())) {
                qOptions.getCriteria().add("AND RSK_RECORD.RSK_STATUS IN ('CLS', 'VD') ");
            }
        }

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> rskTypesToView = allowDenyMap.get("RSKTypesView");
        List<String> rskTypesToEdit = allowDenyMap.get("RSKTypesEdit");

        List<RskListResultDTO> rskRecords = riskManagementDAO.getRskList(null, userInfo.getRestrictCustomer(),
                userInfo.getBusinessUnit(), businessUnitList, rskTypesToView, qOptions, maxplus,0, null, Boolean.TRUE.equals(request.getShowTaskPlanningDetail()),
                request.getSupplierSiteCodeMap(), userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode());
        if (!rskRecords.isEmpty() && max > 0 && rskRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }

        HashMap<String, String> rskTypesAvailableToViewOnly = new HashMap<>();

        //RskTypes which are available to view and/or edit
        for (String key : rskTypesToView) {
            rskTypesAvailableToViewOnly.put(key, key);
        }

        //Keep RskTypes which are available to view only(not available for edit)
        for (String key : rskTypesToEdit) {
            rskTypesAvailableToViewOnly.remove(key);
        }

        //Mark flag in read only RSKs.
        for (RskListResultDTO rskRecord : rskRecords) {
            if (rskTypesAvailableToViewOnly.containsKey(rskRecord.getRskType())) {
                rskRecord.setRskViewOnly(Boolean.TRUE);
            } else {
                rskRecord.setRskViewOnly(Boolean.FALSE);
            }
        }

        if(request.getShowTaskPlanningDetail() == null || !request.getShowTaskPlanningDetail()) {
            //Remove the Duplicates
            HashSet<Pair<Long, String>> seen = new HashSet<>();
            rskRecords.removeIf(e -> !seen.add(new ImmutablePair<>(e.getRsksn(), e.getBusinessUnit())));
        }
        if (max > 0 && rskRecords.size() > max) {
            rskRecords.subList(max, rskRecords.size()).clear();
        }

        response.setRskResultDTOList(rskRecords);

        return response;
    }

    private boolean validateForRestrictSupplier(String supplier) {
        return isNullorEmpty(userInfo.getRestrictSupplier()) ||  !isNullorEmpty(supplier);
    }

    private boolean isRskRecordModified(RskRecord previousVersion, RskRecord currentVersion) {
        String[] excludedProperties = {"rskRecordPk", "whoModified", "revision", "dateModified", "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised"};
        return  ("T".equalsIgnoreCase(currentVersion.getIsApprovalTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsClosureTextRevised()))
                || ("T".equalsIgnoreCase(currentVersion.getIsProcessingTextRevised()))
//                || ("T".equalsIgnoreCase(currentVersion.getIsRiskTextRevised()))
                || PropertyHelper.isModified(previousVersion, currentVersion, false, excludedProperties);
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        return (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
    }

    private void validateRskRecordIdentification(Session session, RskRecord rskRecord, RskTypeHist rskTypeHist, boolean userAcceptAllWarning,
                                                 Map<String, String> fails, List<String> businessUnitList) throws SQLException {

        String businessUnit = rskRecord.getBusinessUnit();
        ResultAndMessage resultPair;
        ValidationType validation;

        if("T".equals(rskTypeHist.getForceRskSummary()) && isNullorEmpty(rskRecord.getRskSummary())) {
            fails.put("rskSummary", "V");
        }

        validation = ValidationType.fromString(rskTypeHist.getPoNumberValidate());
        resultPair = validationService.validatePO(session, rskRecord.getRskPo(), rskRecord.getRskLn(), rskRecord.getReleaseNum(), rskRecord.getBusinessUnit(), "T", validation, false);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskPo", validation.getText());
        }


        // Reference comment from CA: rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(rskTypeHist.getSnValidate());
        resultPair = validationService.validateSupplier(session, rskRecord.getRskSupplier(), rskRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in RSK Type.
//        if (resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
        if (userInfo.isActivateSupplierBySiteCode()) {
                resultPair = validationService.validateSupplierSite(session, rskRecord.getSiteCode(), rskRecord.getBusinessUnit(), validation, rskRecord.getRskSupplier());
            if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
                fails.put("siteCode", validation.getText());
            }
        }

        validation = ValidationType.fromString(rskTypeHist.getPnValidate());
        resultPair = validationService.validatePart(session, rskRecord.getRskPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskPn", validation.getText());
        }

        validation = ValidationType.fromString(rskTypeHist.getProgramValidate());
        resultPair = validationService.validateProgram(session, rskRecord.getRskProgramcode(), rskRecord.getBusinessUnit(), validation,
                "", "", "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(rskTypeHist.getProjectValidate());
        resultPair = validationService.validateProject(session, rskRecord.getRskProject(), rskRecord.getBusinessUnit(), validation, "", "");
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskProject", validation.getText());
        }

        validation = ValidationType.fromString(rskTypeHist.getContractValidate());
        resultPair = validationService.validateContract(session, rskRecord.getRskContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("rskContract", validation.getText());
        }

        validation = ValidationType.fromString(rskTypeHist.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(session, rskRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(rskTypeHist.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(rskRecord.getCustomerNumber(), rskRecord.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("customerName", validation.getText());
        }
    }

    private void validateRskRecordAtNew(Session session, RskRecord rskRecord, RskTypeHist rskTypeHist, boolean userAcceptAllWarning,
                                             Map<String, String> fails) {
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(rskTypeHist.getOwnerValidate());
        resultPair = validationService.validateLoginidBumOrApprGrp(session, rskRecord.getOwner(), rskRecord.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptAllWarning)) {
            fails.put("owner", validation.getText());
        }
        if(rskRecord.getDueDate() == null) {
            fails.put("dueDate", "V");
        }
        if(isNullorEmpty(rskRecord.getCategory())) {
            fails.put("category", "V");
        }
    }

    private void validateRskRecordAtWp(RskRecord rskRecord, Map<String, String> fails) { //NOPMD
//        if(isNullorEmpty(rskRecord.getRiskAssessmentLevel())) {
//            fails.put("riskAssessmentLevel", "V");
//        }
    }

    private String validateRskRecord(Session session, RskRecord rskRecord, RskTypeHist rskTypeHist,
                                     boolean userAcceptAllWarning, boolean fromIdentification) throws JsonProcessingException, SQLException {
        Map<String, String> fails = new HashMap();
        String businessUnit = rskRecord.getBusinessUnit();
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

        this.validateRskRecordIdentification(session, rskRecord, rskTypeHist, userAcceptAllWarning || !fromIdentification, fails, businessUnitList);
        if(!fromIdentification) { // While creating there will be no owner field in identification
            this.validateRskRecordAtNew(session, rskRecord, rskTypeHist, userAcceptAllWarning, fails);
            if("WP".equals(rskRecord.getRskStatus())) {
                this.validateRskRecordAtWp(rskRecord, fails);
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private Long getWarnUserDays(RskTypeHist typeHist, String rskStatus) {
        switch (rskStatus) {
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

    private void setEscalationFields(RskTypeHist typeHist, RskRecord rskRecord) {
        Long warnDays = getWarnUserDays(typeHist, rskRecord.getRskStatus());
        if(isNull(warnDays) || warnDays == 0) {
            resetRskEscalationFields(rskRecord);
        } else {
            rskRecord.setLastEscLoginid(null);
            Date dateToConsider = getDateToConsiderForEscalationByStatus(rskRecord);
            rskRecord.setNextEscDate(nextDateInRange.calculateNextDateWithTime(dateToConsider, warnDays.intValue(), rskRecord.getBusinessUnit()));
        }
    }

    private Date getDateToConsiderForEscalationByStatus(RskRecord rskRecord) {
        Date dateToConsider;
        switch (rskRecord.getRskStatus()) {
            case "WP":
                dateToConsider = rskRecord.getDueDate();
                break;
            default:
                dateToConsider = dateUtils.getCurrentUTCDate();
                break;
        }
        return dateToConsider;
    }

    private void resetRskEscalationFields(RskRecord rskRecord) {
        rskRecord.setLastEscLoginid(null);
        rskRecord.setNextEscDate(null);
    }

    private boolean shouldUpdateEscalationFields(RskRecord previousRskRecord, RskRecord updatedRskRecord) {
        boolean shouldUpdateEscalation = false;
        if (!isNull(previousRskRecord)) {
            if (!isNull(updatedRskRecord)) {
                shouldUpdateEscalation |= !isNull(previousRskRecord.getDueDate())
                        || !dateEqual(previousRskRecord.getDueDate(), updatedRskRecord.getDueDate());
            }
            shouldUpdateEscalation = shouldUpdateEscalation || !isNull(updatedRskRecord.getNextEscDate());
        } else {
            shouldUpdateEscalation = !isNull(updatedRskRecord.getDueDate()) && !isNullorEmpty(updatedRskRecord.getRskWhoResp());
        }
        return shouldUpdateEscalation;
    }

    public void updateActionHistory(Session session,RskRecord rskRecord, String businessUnit, String loginId,
                                     String afterStatus, String beforeStatus, String agingMemo, long attachmentGrp) throws Exception {
        agingService.saveAgingInfo(session, "RSK", rskRecord.getRsksn(), beforeStatus, afterStatus, rskRecord.getRskWhoResp(), rskRecord.getRskDeptResp(),
                rskRecord.getRskRev(), agingMemo, loginId, businessUnit, attachmentGrp);
    }

    @Transactional
    public RskCreateOrUpdateResponseDTO createOrUpdate(RskCreateOrUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        RskCreateOrUpdateResponseDTO response = new RskCreateOrUpdateResponseDTO();
        boolean canSave;
        boolean updateAging = false;

        RskRecord requestRskRecord = req.getRskRecord();
        RskRecord originalRskRecordInDB = new RskRecord();
        String businessUnit = req.getBusinessUnit();
        if(isNullorEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean invalidRskRecord = false;
        if(requestRskRecord == null) {
            invalidRskRecord = true;
        } else if (!req.isIsCreating()) {
            originalRskRecordInDB = riskManagementDAO.getRskRecordByRskSn(session, requestRskRecord.getRsksn(), businessUnit);
            invalidRskRecord = isNull(originalRskRecordInDB);
        }

        if(invalidRskRecord) {
            response.setMessage("ADVANCE_PRODUCT_QUALITY_PLANNING_NOT_FOUND");
        } else if (!validateForRestrictSupplier(requestRskRecord.getRskSupplier())) {
            response.setMessage("RSK_SUPPLIER_NOT_BE_BLANK");
        } else if (isNullorEmpty(requestRskRecord.getRskType()) || requestRskRecord.getTypeRev() <= 0) {
            response.setMessage("RSKTYPE_REVESION_NOT_BE_BLANK");
        } else {
            RskRecord rskRecordToSave = new RskRecord();
            if (req.isIsUpdating() || req.isIsCreating()) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                RskTypeHist rskTypeHist = rskTypeDAO.getRskTypeHist(session, requestRskRecord.getRskType(), requestRskRecord.getTypeRev(), businessUnitList);
                BeanUtils.copyProperties(requestRskRecord, rskRecordToSave);
                if (!req.isIsCreating() && !isNull(originalRskRecordInDB)) {
                    rskRecordToSave.setRevision(originalRskRecordInDB.getRevision());
                }
                this.initializeOrUpdateRskRecord(rskRecordToSave, businessUnit, userInfo.getLoginId(), req.isIsCreating());
                this.updateMemoTextsForRskRecord(session, req, rskRecordToSave);
                canSave = req.isIsCreating() || (req.isIsUpdating() && this.isRskRecordModified(originalRskRecordInDB, rskRecordToSave));
                boolean fromIdentification = !isNullorEmpty(req.getScreenName()) && EnumTypes.RSK_SCREEN_NAME.RSK_IDENTIFICATION.getValue().equals(req.getScreenName());
                String errorMsg = this.validateRskRecord(session, rskRecordToSave, rskTypeHist, req.isUserAcceptedAllWarnings(), fromIdentification);
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidationFailed(true);
                } else if (canSave) {
                    if(req.isIsCreating() || shouldUpdateEscalationFields(originalRskRecordInDB, rskRecordToSave)) {
                        setEscalationFields(rskTypeHist, rskRecordToSave);
                    }
                    riskManagementDAO.updateRskRecord(session, rskRecordToSave);
                    if (req.isIsUpdating() && updateAging) {
                        this.updateActionHistory(session, rskRecordToSave, businessUnit, userInfo.getLoginId(), rskRecordToSave.getRskStatus(),
                                originalRskRecordInDB.getRskStatus(), "", 0);
                    } else if(req.isIsCreating()) {
                        this.updateActionHistory(session, rskRecordToSave, businessUnit, userInfo.getLoginId(), rskRecordToSave.getRskStatus(),
                                "-", "", 0);
                        creatingCustomElementsForRskRecord(session, rskRecordToSave, rskTypeHist);
                    }
                    session.flush();
                    response.setRskData(getRskDataForRskRecord(session, rskRecordToSave, rskTypeHist, businessUnitList));
                    response.setRskListRow(getRskListResultDTOForRsksn(session, rskRecordToSave, req.getConditions(), businessUnit, businessUnitList));
                }
            }
        }

        return response;
    }

    @Transactional
    public void deleteRsk(RskDeleteRequestDTO req) {
        riskManagementDAO.deleteRsk(sessionFactory.getCurrentSession(), req.getBusinessUnit(), req.getRsksn());
    }

    private void updateMemoTextsForRskRecord(Session session, RskCreateOrUpdateRequestDTO req, RskRecord rskRecordToSave) throws Exception {
        if("T".equals(rskRecordToSave.getIsProcessingTextRevised())) {
            rskRecordToSave.setProcessingMtsn(
                memosDAO.updateMemo(session, "RSK", req.getProcessingCommentText(), rskRecordToSave.getBusinessUnit(), 0L)
            );
        }
        if("T".equals(rskRecordToSave.getIsClosureTextRevised())) {
            rskRecordToSave.setClosureMtsn(
                memosDAO.updateMemo(session, "RSK", req.getClosureCommentText(), rskRecordToSave.getBusinessUnit(), 0L)
            );
        }
    }

    private RiskManagementResponseDTO getRskDataForRskRecord(Session session, RskRecord rskRecord, RskTypeHist typeHist, List<String> businessUnitList) {
        RiskManagementResponseDTO response = new RiskManagementResponseDTO();
        RskTypeHist rskType = null;
        RskAdditionalInfoDTO additionalInfoDTO = new RskAdditionalInfoDTO();
        Boolean isRskViewOnly = true;
        if (!isNull(rskRecord)) {
            rskType = typeHist;
            additionalInfoDTO = getRskAdditionalInfo(session, rskRecord, businessUnitList);
            isRskViewOnly = isRskTypeViewOnly(rskType);
        }

        response.setRskRecord(rskRecord);
        response.setRskType(rskType);
        response.setAdditionalInfo(additionalInfoDTO);
        response.setRskViewOnly(isRskViewOnly);

        return response;
    }

    private RskListResultDTO getRskListResultDTOForRsksn(Session session, RskRecord rskRecord, String conditions, String businessUnit, List<String> businessUnitList) throws Exception {
        QueryOptionsDTO qOptions = isNullorEmpty(conditions)
                ? new QueryOptionsDTO()
                : queryService.processQuery("RSK", conditions);
        List<RskListResultDTO> rskResultList = riskManagementDAO.getRskList(session, null,
                businessUnit, businessUnitList, null, qOptions, 1, rskRecord.getRsksn(), null);
        RskListResultDTO rskListRow = new RskListResultDTO();
        if(rskResultList != null && !rskResultList.isEmpty()) {
            rskListRow = rskResultList.get(0);
        } else {
            BeanUtils.copyProperties(rskRecord, rskListRow);
        }
        return rskListRow;
    }

    private void creatingCustomElementsForRskRecord(Session session, RskRecord rskRecord, RskTypeHist rskTypeHist) throws SQLException {

        //Lock custom element revisions
        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
        customElementRequest.setModuleFk(rskTypeHist.getRskTypePk());
        customElementRequest.setModuleRev(rskTypeHist.getTypeRev());
        customElementRequest.setModuleName("RSK");
        //Get all elements regardless of screen name
        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(session, customElementRequest);
        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
            Set <String> gUiElementKeySet = new HashSet<>();
            for (CustomElementDTO elementDTO: customElementsForForOtherScreen.getElements()) {
                String key = String.valueOf(elementDTO.getElementId()) + '#' + String.valueOf(elementDTO.getGUiElementsPk()) + '#' + String.valueOf(elementDTO.getRevision());
                if(!gUiElementKeySet.contains(key)) {
                    gUiElementKeySet.add(key);
                    GUiElementsRevisions elementRev = new GUiElementsRevisions("RSK",
                            rskRecord.getRsksn(),
                            elementDTO.getElementId(),
                            elementDTO.getGUiElementsPk(),
                            elementDTO.getRevision(),
                            rskRecord.getBusinessUnit());
                    session.saveOrUpdate(elementRev);
                }
            }
        }
    }

    private void initializeOrUpdateRskRecord(RskRecord rskRecord, String businessUnit, String loginId, boolean isCreating) {
        Date dateNow = dateUtils.getCurrentUTCDate();
        if (isCreating) {
            rskRecord.setRskStatus("NEW");
            rskRecord.setRskWhoResp(loginId);
            rskRecord.setRskDateCreat(dateNow);
            rskRecord.setRskInspector(loginId);
            rskRecord.setRskRev("A");
            rskRecord.setBusinessUnit(businessUnit);
            rskRecord.setScheduleStatus("Green"); // on Processing tab, WR-TWJ-783JMW0009.10
            rskRecord.setIsProcessingAttachRevised("F");
            rskRecord.setIsProcessingTextRevised("F");
            rskRecord.setIsApprovalAttachmentRevised("F");
            rskRecord.setIsApprovalTextRevised("F");
            rskRecord.setIsClosureAttachmentRevised("F");
            rskRecord.setIsClosureTextRevised("F");
            rskRecord.setTaskPlanComplete("F");
            rskRecord.setRskDocumentCompleted("F");
            rskRecord.setApprovalMtsn(0L);
            rskRecord.setRevision(0);
        }
        rskRecord.setWhoModified(loginId);
        rskRecord.setDateModified(dateNow);
        rskRecord.setRevision(rskRecord.getRevision() + 1);
    }

    public RskAdditionalInfoDTO getRskAdditionalInfo(Session session, RskRecord rskRecord, List<String> businessUnitList) {
        RskAdditionalInfoDTO additionalInfoDTO = new RskAdditionalInfoDTO();
        if (!isNull(rskRecord.getRskPn())) {
            GItemMaster gItem = session == null
                    ? itemDAO.getItemMaster(rskRecord.getRskPn(), businessUnitList)
                    : itemDAO.getItemMaster(rskRecord.getRskPn(), businessUnitList, session);
            if (gItem != null) {
                additionalInfoDTO.setPartDescription(gItem.getPartDesc());
            }
        }

        if (!isNullorEmpty(rskRecord.getRskProject())) {
            GProject gProject = projectDAO.getProject(rskRecord.getRskProject(), businessUnitList);
            if(gProject != null) {
                additionalInfoDTO.setRskProjectDesc(gProject.getProjectDesc());
            }
        }
        
        return additionalInfoDTO;
    }

    public boolean isRskTypeViewOnly(RskTypeHist typeHist) {
        boolean isRskViewOnly = true;
        if (!isNull(typeHist)) {
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> rskTypesToView = allowDenyMap.get("RSKTypesView");
            List<String> rskTypesToEdit = allowDenyMap.get("RSKTypesEdit");
            if (rskTypesToView.contains(typeHist.getType()) && !rskTypesToEdit.contains(typeHist.getType())) {
                isRskViewOnly = true;
            } else {
                isRskViewOnly = false;
            }
        }
        return isRskViewOnly;
    }

    public RiskManagementResponseDTO getRiskManagementData(RiskManagementRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(request.getRsksn(), request.getBusinessUnit());
        RskTypeHist rskType = null;
        if (!isNull(rskRecord)) {
            rskType = rskTypeDAO.getRskTypeHist(rskRecord.getRskType(), rskRecord.getTypeRev(), businessUnitList);
        }

        RiskManagementResponseDTO response = getRskDataForRskRecord(null, rskRecord, rskType, businessUnitList);
        return response;
    }

    public RskAuxiliaryDataResponseDTO getRskAuxiliaryData(BaseRequestDTO request) throws Exception {
        RskAuxiliaryDataResponseDTO response = new RskAuxiliaryDataResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        RskPwadmin rskPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), RskPwadmin.class);
        List<GCategory> categoryList = gCategoryDAO.getGCategoryList(new GCategoryListRequestDTO(null, null,
                "A", null, null, "T", null, null,null), buList);
        response.setRskPwadmin(rskPwAdmin);
        response.setCategoryList(categoryList);
        return response;
    }

    public RskVoidDataResponseDTO getRskVoidData(RskVoidDataRequestDTO req) {
        RskVoidDataResponseDTO response = new RskVoidDataResponseDTO();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> rskTypesToView = allowDenyMap.get("RSKTypesView");
        List<RskVoidDTO> list = rskVoidDAO.getRskVoidDataList(userInfo.getBusinessUnit(), req, rskTypesToView, userInfo.isActivateSupplierBySiteCode());
        response.setList(list);

        return response;

    }

    @Transactional
    public ResultDTO voidRskDocument(RskVoidRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getRsksn(), "RSK", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if (!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<RskAging> actionList = rskVoidDAO.getRskActionHistoryList(req.getRsksn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        RskAging last = actionList.get(0);
        long delay = agingService.calcAgingDelay(last.getActionDate(), now, req.getBusinessUnit());
        try {
            Session session = sessionFactory.getCurrentSession();
            RskRecord rsk = rskVoidDAO.getUniqueRskRecord(req.getBusinessUnit(), req.getRsksn());

            RskTypeHist rskTypeDetail = rskTypeDAO.getRskTypeHist(rsk.getRskType(), rsk.getTypeRev(), businessUnitList);
            String rskStatus = rsk.getRskStatus();
            boolean allowVoid = true;
            if("NEW".equals(rskStatus) && "F".equals(rskTypeDetail.getAlwVdFromNew())) {
                allowVoid = false;
            }
            if("WP".equals(rskStatus) && "F".equals(rskTypeDetail.getAlwVdFromWp())) {
                allowVoid = false;
            }
            if("WA".equals(rskStatus) && "F".equals(rskTypeDetail.getAlwVdFromWa())) {
                allowVoid = false;
            }
            if("WCL".equals(rskStatus) && "F".equals(rskTypeDetail.getAlwVdFromWcl())) {
                allowVoid = false;
            }
            if("CLS".equals(rskStatus) && "F".equals(rskTypeDetail.getAlwVdFromCls())) {
                allowVoid = false;
            }
            if(!allowVoid) {
                response.setSuccess(false);
                String msg1 = PropertyUtil.getString("RSK_VOID_NOT_ALLOWED");
                msg1 = msg1.replace("%1%", rskTypeDetail.getType());
                msg1 = msg1.replace("%2%", rskTypeDetail.getTypeRev()+"");
                msg1 = msg1.replace("%3%", rskStatus);
                response.setMessage(msg1);
                return response;
            } else {
                rsk.setRskStatus("VD");
                rsk.setWhoModified(userInfo.getLoginId());
                rsk.setDateModified(now);
                rsk.setRevision(rsk.getRevision() + 1);

                riskManagementDAO.updateRskRecord(session, rsk);

                List<CaLinkedDocuments> linkedDocuments = correctiveActionDAO.getAllCaLinkedDocumentList("RSK", req.getRsksn(), businessUnitList);
                for (CaLinkedDocuments linkedDocument : linkedDocuments) {
                    correctiveActionDAO.deleteCaLinkedDocument(linkedDocument);
                }

                // save memo text if present
                long mtsn = memosDAO.updateMemo("RSK", req.getVoidComment(), req.getBusinessUnit(), 0L);

                agingDAO.saveAgingInfo("RSK", req.getRsksn(), last.getAfterStat(), "VD", last.getAfterResp(),
                        last.getAfterDept(), last.getRevision(), userInfo.getLoginId(), req.getBusinessUnit(),
                        now, last.getActionDate(), mtsn, delay, req.getVoidAttachmentGrp(), session);

                response.setSuccess(true);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getRsksn(), "RSK", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    public ReportResponseDTO getRskTrackingReport(RskTrackingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "rskTrackingReport" + File.separator + "rskTrackingReport.jasper";
        response = fillRskTrackingReport(compiledReportFilePath, req);
        return response;
    }

    private ReportResponseDTO fillRskTrackingReport(String compiledReportFilePath, RskTrackingReportRequestDTO req) throws Exception {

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

        List<RskTrackingReportResultDTO> rskRecordList = riskManagementDAO.getRskRecordsForTrackingReport(buList, req, userInfo.isActivateSupplierBySiteCode());
        JRBeanCollectionDataSource rskRecord = new JRBeanCollectionDataSource(rskRecordList);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, rskRecord);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "RskTrackingReport.pdf");
        return response;
    }
    public RskListForEscResponseDTO getRskListForEscRsk(RskListEscalationRequestDTO request) {
        RskListForEscResponseDTO response = new RskListForEscResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());

        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("RSKTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setRskList(new ArrayList<>());
                return response;
            }
        }
        if(request.getSelectedRSKType() == null || request.getSelectedRSKType().isEmpty()) {
            List<RskType> types = rskEscalationDAO.getRskTypeListForBU(buList, editAllowedTypeList);
            List<String> typeList = new ArrayList<>();
            for (RskType item : types) {
                typeList.add(item.getType());
            }
            request.setSelectedRSKType(typeList);
        }
        List<RskRecord> getRskListForEscRsk = rskEscalationDAO.getRskListForEscRsk(request, buList);
        response.setRskList(getRskListForEscRsk);

        return response;
    }

    public RskTypeListResponseDTO getRskTypeListForEscRsk(BaseRequestDTO request) {
        RskTypeListResponseDTO responseDTO = new RskTypeListResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()){
            editAllowedTypeList = utilService.getViewAllowedTypeList("RSKTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                responseDTO.setRskTypeList(new ArrayList<>());
                return responseDTO;
            }
        }
        responseDTO.setRskTypeList(rskEscalationDAO.getRskTypeListForBU(businessUnitList, editAllowedTypeList));
        return responseDTO;
    }

    @Transactional
    public RskListForEscResponseDTO saveRskEscalationData(SaveRskEscalationDataRequestDTO request) throws Exception {
        RskListForEscResponseDTO response = new RskListForEscResponseDTO();
        RskListEscalationRequestDTO req = new RskListEscalationRequestDTO();

        RskRecord rskRecord = prepareRskRecordForSaving(request.getRskRecord(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate());

        Session session = sessionFactory.getCurrentSession();
        riskManagementDAO.updateRskRecord(session, rskRecord);

        copyProperties(request, req);
        req.setSelectedRSKStatus(request.getSelectedStatus());
        req.setSelectedRSKType(request.getRskType());
        response = getRskListForEscRsk(req);

        return response;
    }

    private boolean isAllowedToProcessRskRecord(String status, RskPwadmin rskPwAdmin) {
        boolean isAllowed;
        switch (status) {
            case "NEW":
                isAllowed = "T".equals(rskPwAdmin.getAllowProcNew());
                break;
            case "WP":
                isAllowed = "T".equals(rskPwAdmin.getAllowProcWp());
                break;
            case "WCL":
                isAllowed = "T".equals(rskPwAdmin.getAllowProcWcl());
                break;
            default:
                isAllowed = true;
                break;
        }
        return isAllowed;
    }

    private String getNextStatusForRsk(String currentStatus) {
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

    public String validateRskRecordProcessToNextStatus(Session session, String nextStatus, RskRecord rskRecord, RskProcessStatusRequestDTO req,
                                                       boolean noApprovalsExists, List<RskTaskPlan> rskTaskPlanList) {
        switch (nextStatus) {
            case "WA":
                if(rskTaskPlanList.isEmpty()) {
                    return "RISK_RECORD_CANNOT_BE_PROCESSED_WITH_NO_TASK_PLAN_ITEMS_IDENTIFIED";
                }
                if(noApprovalsExists && isNullorEmpty(req.getApprovalOrLoginId())) {
                    return "REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS"; // special message that will prompt for reassign form
                }
                break;
            case "WCL":
                List<RskAppr> openApprovals = riskManagementDAO.getApprovalsForRskRecord(session, rskRecord.getRsksn(), rskRecord.getBusinessUnit(), true);
                if(!openApprovals.isEmpty()) {
                    return "THIS_DOCUMENT_CANNOT_BE_PROCESSED_TO_WAITING_CLOSURE_AS_ONE_OR_MORE_OPEN_APPROVALS_EXIST";
                }
                break;
            case "CLS":
                if(!"T".equals(rskRecord.getRskDocumentCompleted())) {
                    return "THIS_DOCUMENT_CANNOT_BE_CLOSED_AS_RSKP_DOCUMENT_COMPLETE_IS_NOT_CHECKED";
                }
                break;
            default:
                break;
        }
        return null;
    }

    private boolean isTaskPlansComplete(List<RskTaskPlan> rskTaskPlanList) {
        boolean allComplete = true;
        for(RskTaskPlan rskTaskPlan : rskTaskPlanList) {
            if(isNull(rskTaskPlan.getDateCompleted())) {
                allComplete = false;
                break;
            }
        }
        return allComplete;
    }

    private List<String> getUnclosedCaList(Session session, List<RskTaskPlan> rskTaskPlanList, String businessUnit) {
        List<String> caNumberList = rskTaskPlanList.stream().map(item -> item.getCaNumber()).collect(Collectors.toList());
        if (!caNumberList.isEmpty()) {
            return correctiveActionDAO.getUnclosedCaList(session, caNumberList, businessUnit);
        } else {
            return new ArrayList<>();
        }
    }

    @Transactional
    public RskCreateOrUpdateResponseDTO processToNextStatus(RskProcessStatusRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return processToNextStatus(session, req, true);
    }

    public RskCreateOrUpdateResponseDTO processToNextStatus(Session session, RskProcessStatusRequestDTO req, boolean populateResponse) throws Exception {
        RskCreateOrUpdateResponseDTO response = new RskCreateOrUpdateResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        RskPwadmin rskPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), RskPwadmin.class);
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(session, req.getRsksn(), req.getBusinessUnit());
        RskTypeHist typeHist = rskTypeDAO.getRskTypeHist(session, rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
        Date currentDate = dateUtils.getCurrentUTCDate();
        String currentStatus = rskRecord.getRskStatus();
        String nextStatus = getNextStatusForRsk(rskRecord.getRskStatus());
        List<RskTypeApprGroupRelDTO> approvalsList = new ArrayList<>();
        List<RskTaskPlan> rskTaskPlanList = rskTaskPlanDAO.getRskTaskPlanListByRsksn(session, req.getBusinessUnit(), req.getRsksn());
        List<String> caNumberList = getUnclosedCaList(session, rskTaskPlanList, req.getBusinessUnit());
        if(!isTaskPlansComplete(rskTaskPlanList)) {
            response.setMessage("RECORD_CANNOT_BE_PROCESSED_AS_ONE_OR_MORE_TASK_PLANNING_RECORDS_HAVE_NOT_BEEN_COMPLETED");
        } else if ("WCL".equals(currentStatus) && "T".equals(typeHist.getReqAllLinkedCaCls()) && !caNumberList.isEmpty()) {
            response.setMessage(PropertyUtil.getString("THE_RSK_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_THE_RSK_RECORD").replace("%1%", String.join(", ", caNumberList)));
        } else {
            if ("WA".equals(nextStatus)) {
                approvalsList = rskTypeDAO.getRskTypeApprGroupRelList(session, typeHist.getType(), buList);
            }
            if (isAllowedToProcessRskRecord(currentStatus, rskPwAdmin) && !isNullorEmpty(nextStatus)) {
                String errorMsg = this.validateRskRecord(session, rskRecord, typeHist, true, false);
                if (!isNullorEmpty(errorMsg)) {
                    response.setValidationFailed(true);
                } else {
                    errorMsg = this.validateRskRecordProcessToNextStatus(session, nextStatus, rskRecord, req,
                            (approvalsList == null || approvalsList.isEmpty()), rskTaskPlanList);
                }
                if (!isNullorEmpty(errorMsg)) {
                    response.setMessage(errorMsg);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setApprovalOrLoginIdRequired("REQUIRE_APPROVAL_GROUP_ID_TO_PROCESS".equals(errorMsg));
                } else {
                    rskRecord.setWhoModified(userInfo.getLoginId());
                    rskRecord.setDateModified(currentDate);
                    rskRecord.setRevision(rskRecord.getRevision() + 1);
                    rskRecord.setRskStatus(nextStatus);

                    populateProcessDateBasedOnStatus(rskRecord, nextStatus, currentDate);
                    populateDataForNextRskStatus(session, rskRecord, typeHist, req, nextStatus, approvalsList);
                    if (req.getRskApprList() == null || req.getRskApprList().isEmpty()) {
                        req.setRskApprList(riskManagementDAO.getApprovalsForRskRecord(session, rskRecord.getRsksn(), rskRecord.getBusinessUnit(), false));
                    }
                    Set<String> emailSentToLogins = new HashSet<>(); //NOPMD
                    if (req.isReassignRskRecord()) {
                        emailSentToLogins = populateReassignFieldsAndSendEmail(rskRecord, typeHist, req.getReassignTo(), req.getReassignToCcLoginId(), //NOPMD
                                req.getReassignCommentText(), true, true, req.getRskApprList());
                    } else {
                        setEscalationFields(typeHist, rskRecord);
                    }
                    riskManagementDAO.updateRskRecord(session, rskRecord);
                    updateActionHistory(session, rskRecord, rskRecord.getBusinessUnit(), userInfo.getLoginId(), nextStatus,
                            currentStatus, req.getReassignCommentText(), req.getReassignCommentAttachmentGrp());
                    session.flush();
                    notificationTemplateService.sendRskSubscriptionEmailsWhileProcessing(rskRecord, "", nextStatus, emailSentToLogins); //TODO: Add notification template support
                    if (populateResponse) {
                        response.setRskData(getRskDataForRskRecord(session, rskRecord, typeHist, buList));
                        response.setRskListRow(getRskListResultDTOForRsksn(session, rskRecord, req.getConditions(), rskRecord.getBusinessUnit(), buList));
                    }
                }
            } else {
                response.setMessage("THIS_DOCUMENT_CANNOT_BE_PROCESSED_FROM_THE_CURRENT_STATUS");
            }
        }
        return response;
    }

    private void populateDataForNextRskStatus(Session session, RskRecord rskRecord, RskTypeHist typeHist,
                                              RskProcessStatusRequestDTO req,
                                              String nextStatus, List<RskTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = req.getReassignTo();
        switch (nextStatus) {
            case "WA":
                reassignGroupId = populateDataForWaitingApprovals(session, rskRecord, typeHist, req, approvalsList);
                break;
            case "WCL":
                reassignGroupId = populateDataForWaitingClosure(rskRecord, typeHist, req);
                break;
            default:
                break;
        }
        if (isNullorEmpty(reassignGroupId)) {
            reassignGroupId = rskRecord.getRskWhoResp();
        }
        req.setReassignTo(reassignGroupId);
        req.setReassignRskRecord(true);
    }

    private String populateDataForWaitingApprovals(Session session, RskRecord rskRecord, RskTypeHist typeHist,
                                                   RskProcessStatusRequestDTO req,
                                                   List<RskTypeApprGroupRelDTO> approvalsList) {
        String reassignGroupId = rskRecord.getRskWhoResp();
        List<RskAppr> rskApprList = new ArrayList<>();
        if (approvalsList == null) {
            approvalsList = new ArrayList<>();
        }
        if (approvalsList.isEmpty() && !isNullorEmpty(req.getApprovalOrLoginId())) {
            RskTypeApprGroupRelDTO relation = new RskTypeApprGroupRelDTO();
            relation.setGroupId(req.getApprovalOrLoginId());
            approvalsList.add(relation);
        }
        long order = 1;
        for (RskTypeApprGroupRelDTO relation : approvalsList) {
            rskApprList.add(addNewRequirementInRskApprovals(session, rskRecord, relation.getGroupId(), order));
            order = order + 1;
        }
        if (!rskApprList.isEmpty()) {
            reassignGroupId = rskApprList.get(0).getPresp();
        }
        if ("T".equals(typeHist.getAutoAssignAuthorWa())) {
            reassignGroupId = rskRecord.getRskInspector();
        }
        req.setRskApprList(rskApprList);
        return reassignGroupId;
    }

    private RskAppr addNewRequirementInRskApprovals(Session session, RskRecord rskRecord, String groupOrLoginId, long asmntOrder) {
        RskAppr rskAppr = new RskAppr();
        rskAppr.setRsksn(rskRecord.getRsksn());
        rskAppr.setRevision(rskRecord.getRskRev());
        rskAppr.setBusinessUnit(rskRecord.getBusinessUnit());
        rskAppr.setPresp(groupOrLoginId);
        rskAppr.setAsmntOrder(asmntOrder);
        riskManagementDAO.saveObject(session, rskAppr);
        return rskAppr;
    }

    private String populateDataForWaitingClosure(RskRecord rskRecord, RskTypeHist typeHist, RskProcessStatusRequestDTO req) {
        String reassignTo = req.getReassignTo();
        if ("T".equals(typeHist.getAutoAssignAuthorWcl())) {
            reassignTo = rskRecord.getRskInspector();
        }
        return reassignTo;
    }

    public Set<String> populateReassignFieldsAndSendEmail(RskRecord rskRecord, RskTypeHist typeHist,
                                                           String assignedTo, String ccLoginId, String comments, //NOPMD
                                                           boolean sendEmail, boolean isProcessing, List<RskAppr> rskApprList) {
        rskRecord.setRskWhoResp(assignedTo);
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(assignedTo, rskRecord.getBusinessUnit());
        rskRecord.setRskDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);

        Set<String> emailSentToLogins = new HashSet<>();
        if ("T".equals(typeHist.getResetEscIfReassign()) || isProcessing) {
            setEscalationFields(typeHist, rskRecord);
        }

        if (sendEmail && "T".equals(typeHist.getUseEmailForRsk())) {
            emailSentToLogins.addAll(
                    // sending emails in separate session
                    notificationTemplateService.writeEmailRecordForRsk(rskRecord, typeHist.getNotifiTempltReassigned(), comments,
                            assignedTo, ccLoginId, false, false, null, false)
                            .getRight()
            );
            if ("T".equals(typeHist.getActivateParallelEmails())) { //NOPMD
                for (RskAppr rskAppr : rskApprList) {
                    if (!rskAppr.getPresp().equals(assignedTo) && !emailSentToLogins.contains(rskAppr.getPresp())) {
                        // sending emails in separate session
                        emailSentToLogins.addAll(
                                notificationTemplateService.writeEmailRecordForRsk(rskRecord, typeHist.getNotifiTempltReassigned(), comments,
                                        rskAppr.getPresp(), "", false, false, null, true)
                                        .getRight()
                        );
                    }
                }
            }
        }
        return emailSentToLogins;
    }

    private void populateProcessDateBasedOnStatus(RskRecord rskRecord, String status, Date currentDate) {
        switch (status) {
            case "WP":
                rskRecord.setProcessDateWp(currentDate);
                break;
            case "WA":
                rskRecord.setProcessDateAppr(currentDate);
                break;
            case "WCL":
                rskRecord.setProcessDateWcl(currentDate);
                break;
            case "CLS":
                rskRecord.setProcessDateCls(currentDate);
                break;
            default: break;
        }
    }

    private void clearProcessDateUntilStatus(RskRecord rskRecord, String status) {
        switch (status) {
            case "NEW":
                rskRecord.setProcessDateWp(null);
            case "WP":
                rskRecord.setProcessDateAppr(null);
            case "WA":
                rskRecord.setProcessDateWcl(null);
            case "WCL":
                rskRecord.setProcessDateCls(null);
                break;
            default: break;
        }
    }

    @Transactional
    public RskCreateOrUpdateResponseDTO reassignRskRecord(ReassignRskRequestDTO req) throws Exception {
        RskCreateOrUpdateResponseDTO response = new RskCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        RskPwadmin rskPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), RskPwadmin.class);
        if("T".equals(rskPwAdmin.getAlwReassign())) {
            RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(session, req.getRsksn(), req.getBusinessUnit());
            RskTypeHist typeHist = rskTypeDAO.getRskTypeHist(session, rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReassignComment()) && isNullorEmpty(req.getReassignCommentText())) {
                response.setMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();
                rskRecord.setWhoModified(userInfo.getLoginId());
                rskRecord.setDateModified(currentDate);
                rskRecord.setRevision(rskRecord.getRevision() + 1);

                List<RskAppr> rskApprList = riskManagementDAO.getApprovalsForRskRecord(session, rskRecord.getRsksn(), rskRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(typeHist.getUseEmailForRsk()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                populateReassignFieldsAndSendEmail(rskRecord, typeHist, req.getNewRskWhoResp(), req.getCcLoginId(),
                        req.getReassignCommentText(), sendEmail, false, rskApprList);
                riskManagementDAO.updateRskRecord(session, rskRecord);
                updateActionHistory(session, rskRecord, rskRecord.getBusinessUnit(), rskRecord.getWhoModified(), rskRecord.getRskStatus(),
                        rskRecord.getRskStatus(), req.getReassignCommentText(), 0L);
                session.flush();

                response.setRskData(getRskDataForRskRecord(session, rskRecord, typeHist, buList));
                response.setRskListRow(getRskListResultDTOForRsksn(session, rskRecord, req.getConditions(), rskRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    private boolean isReverseAllowed(RskPwadmin rskPwadmin, RskRecord rskRecord) {
        return !("VD".equals(rskRecord.getRskStatus()) || "NEW".equals(rskRecord.getRskStatus()))
                && (("T".equals(rskPwadmin.getAlwRvrsRvsOther()) && !"CLS".equals(rskRecord.getRskStatus()))
                || ("T".equals(rskPwadmin.getAlwRvrsRvsCls()) && "CLS".equals(rskRecord.getRskStatus())));
    }

    @Transactional
    public RskCreateOrUpdateResponseDTO reverseRskRecord(RskReverseRequestDTO req) throws Exception {
        RskCreateOrUpdateResponseDTO response = new RskCreateOrUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        RskPwadmin rskPwAdmin = securityDAO.getPwadmin(session, userInfo.getSecurityGroups(), req.getBusinessUnit(), RskPwadmin.class);
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(session, req.getRsksn(), req.getBusinessUnit());

        String currentStatus = rskRecord.getRskStatus();
        String newStatus = req.getReverseToStatus();

        if(isReverseAllowed(rskPwAdmin, rskRecord) && !isNullorEmpty(newStatus)) {
            RskTypeHist typeHist = rskTypeDAO.getRskTypeHist(session, rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
            if("T".equals(typeHist.getForceReverseComment()) && isNullorEmpty(req.getComments())) {
                response.setMessage("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING");
            } else {
                Date currentDate = dateUtils.getCurrentUTCDate();
                rskRecord.setWhoModified(userInfo.getLoginId());
                rskRecord.setDateModified(currentDate);
                rskRecord.setRevision(rskRecord.getRevision() + 1);

                rskRecord.setRskStatus(newStatus);
                rskRecord.setRskRev(IncRevLetter(rskRecord.getRskRev()));
                setEscalationFields(typeHist, rskRecord);
                clearProcessDateUntilStatus(rskRecord, newStatus);

        riskManagementDAO.updateRskRecord(session, rskRecord);
        updateActionHistory(session, rskRecord, rskRecord.getBusinessUnit(), rskRecord.getRskWhoResp(), newStatus,
                currentStatus, req.getComments(), 0L);

        session.flush();
        if ("T".equals(typeHist.getUseEmailForRsk())) {
            notificationTemplateService.sendRskSubscriptionEmailsWhileProcessing(rskRecord, req.getComments(), newStatus, null);
        }

                response.setRskData(getRskDataForRskRecord(session, rskRecord, typeHist, buList));
                response.setRskListRow(getRskListResultDTOForRsksn(session, rskRecord, req.getConditions(), rskRecord.getBusinessUnit(), buList));
            }
        } else {
            response.setMessage("NOT_AUTHORIZED");
        }
        return response;
    }

    public RskApprovalsListResponseDTO getRskApprovalsList(RskApprovalsListRequestDTO request) {
        RskApprovalsListResponseDTO response = new RskApprovalsListResponseDTO();
        List<RskAppr> approvalsList = riskManagementDAO.getRskApprovalsList(request.getRsksn(), request.getBusinessUnit());
        response.setRskApprList(approvalsList);
        return response;
    }

    public RskApprovalsListResponseDTO saveApprovalList(RskApprovalsListSaveRequestDTO request) {
        RskApprovalsListResponseDTO response = new RskApprovalsListResponseDTO();
        riskManagementDAO.saveOrUpdateObjects(request.getRskApprList());
        response.setRskApprList(riskManagementDAO.getRskApprovalsList(request.getRsksn(), request.getBusinessUnit()));
        return response;
    }

    public RskApprovalsCreateOrUpdateResponseDTO createOrUpdateRskApproval(RskApprovalsCreateOrUpdateRequestDTO request) {
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(request.getRskAppr().getRsksn(), request.getBusinessUnit());
        RskApprovalsCreateOrUpdateResponseDTO response = new RskApprovalsCreateOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskAppr rskAppr = request.getRskAppr();
        if (request.getRskAppr().getRskApprPk() == 0) {
            List<RskAppr> existingRecord = riskManagementDAO.getRskApprovalsByPresp(rskAppr.getRsksn(), rskAppr.getPresp(), rskAppr.getBusinessUnit());
            if (existingRecord.stream().filter(row -> isNullorEmpty(row.getApprovalStatus())).count() >= 1) {
                response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                return response;
            }
            List<RskAppr> existingApprovalsRows = riskManagementDAO.getRskApprovalsList(rskRecord.getRsksn(), rskRecord.getBusinessUnit());
            for(RskAppr approvalRow : existingApprovalsRows) {
                //As new row will be prepended, all the other rows need to be updated to have incremented order
                approvalRow.setAsmntOrder(approvalRow.getAsmntOrder() + 1);
            }
            rskAppr.setRevision(rskRecord.getRskRev());
            existingApprovalsRows.add(rskAppr);
            riskManagementDAO.saveOrUpdateObjects(existingApprovalsRows);
        } else {
            boolean updateRskRecord = false;
            if ("REJ".equals(rskAppr.getApprovalStatus())) {
                String[] exclude = {"approvedby", "approvalStatus", "datetimeAppr", "revision", "rskApprPk"};
                RskAppr rskApprNew = new RskAppr();
                BeanUtils.copyProperties(rskAppr, rskApprNew, exclude);
                rskApprNew.setRevision(rskRecord.getRskRev());
                updateRskRecord = true;
                riskManagementDAO.saveOrUpdate(rskApprNew);
            }
            Date now = dateUtils.getCurrentUTCDate();
            rskAppr.setDatetimeAppr(now);
            rskAppr.setApprovedby(userInfo.getLoginId());
            riskManagementDAO.saveOrUpdate(rskAppr);
            if (!rskAppr.getApprovalStatus().equals("REJ")) {
                RskTypeHist typeHist = rskTypeDAO.getRskTypeHist(rskRecord.getRskType(), rskRecord.getTypeRev(), businessUnitList);
                if (!isNullorEmpty(request.getReassignTo())) {
                    updateRskRecord = true;
                    populateReassignFieldsAndSendEmail(rskRecord, typeHist, request.getReassignTo(), null, null, true, false, riskManagementDAO.getRskApprovalsList(rskRecord.getRsksn(), rskRecord.getBusinessUnit()));
                }
            }
            if(updateRskRecord) {
                riskManagementDAO.updateRskRecord(prepareRskRecordForSaving(rskRecord, userInfo.getLoginId(), now));
                response.setRskRecord(rskRecord);
            }
        }
        response.setRskApprList(riskManagementDAO.getRskApprovalsList(rskRecord.getRsksn(), rskRecord.getBusinessUnit()));
        return response;
    }

    public RskApprovalCommentsAttachResponseDTO updateRskApprovalCommentsAndAttach(RskApprovalCommentsAttachRequestDTO request) {
        RskApprovalCommentsAttachResponseDTO response = new RskApprovalCommentsAttachResponseDTO();
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(request.getRsksn(), request.getBusinessUnit());
        if (request.getCommentsText() != null) {
            rskRecord.setApprovalMtsn(memoService.saveMemo("RSK", request.getBusinessUnit(), request.getCommentsText(), request.getCommentsMtsn()));
            rskRecord.setIsApprovalTextRevised("T");
        }
        if (request.getAttachGrp() != null) {
            rskRecord.setAttachGrpAppr(request.getAttachGrp());
        }
        rskRecord.setDateModified(dateUtils.getCurrentUTCDate());
        rskRecord.setRevision(rskRecord.getRevision() + 1);
        rskRecord.setWhoModified(userInfo.getLoginId());
        riskManagementDAO.updateRskRecord(rskRecord);
        response.setRskRecord(rskRecord);
        return response;
    }

    public RskTaskPlanListResponseDTO getRskTaskPlanList(RskTaskPlanListRequestDTO request) {
        RskTaskPlanListResponseDTO response = new RskTaskPlanListResponseDTO();
        response.setRskTaskPlanList(
                rskTaskPlanDAO.convertRskTaskPlanDTOList(rskTaskPlanDAO.getRskTaskPlanListByRsksn(request.getBusinessUnit(), request.getRsksn())));
        return response;
    }

    public RskTaskPlanListResponseDTO saveRskTaskPlans(RskTaskPlanSaveRequestDTO req) {
        RskTaskPlanListResponseDTO response = new RskTaskPlanListResponseDTO();
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(req.getRsksn(), req.getRecordBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        RskTypeHist rskType = rskTypeDAO.getRskTypeHist(rskRecord.getRskType(), rskRecord.getTypeRev(), businessUnitList);
        List<RskTaskPlanDTO> rskTaskPlans = req.getRskTaskPlans();
        List<RskTaskPlan> rskTaskPlansFromDB = rskTaskPlanDAO.getRskTaskPlanListByRsksn(rskRecord.getBusinessUnit(), rskRecord.getRsksn());

        if (!isNull(rskTaskPlansFromDB)) {
            List<RskTaskPlan> taskPlansToDelete = new ArrayList<>();
            for (int i = 0; i < rskTaskPlansFromDB.size(); ++i) {
                boolean isFound = false;
                for (int j = 0; j < rskTaskPlans.size(); ++j) {
                    if (rskTaskPlans.get(j).getTpsn() != 0 && rskTaskPlansFromDB.get(i).getTpsn() == rskTaskPlans.get(j).getTpsn()) {
                        isFound = true;
                        rskTaskPlans.get(j).setIndex(i);
                        rskTaskPlans.get(j).setExistInDb("T");
                        break;
                    }
                }
                if (!isFound) {
                    taskPlansToDelete.add(rskTaskPlansFromDB.get(i));
                }
            }
            if (!taskPlansToDelete.isEmpty()) {
                rskTaskPlanDAO.deleteObjects(taskPlansToDelete);
            }
        }

        List<RskTaskPlan> responseTaskPlanList = new ArrayList<>();
        boolean priorTaskCompleted = false;
        RskTaskPlan priorTaskPlan = new RskTaskPlan();
        for (RskTaskPlanDTO taskPlanFromReq : rskTaskPlans) {
            boolean isNew = !"T".equals(taskPlanFromReq.getExistInDb());
            boolean canSave = false;
            boolean taskComplete = false;
            boolean isAssignToUpdated = false;
            RskTaskPlan taskPlanToSave = new RskTaskPlan();

            if (isNew) {
                canSave = true;
                isAssignToUpdated = !isNullorEmpty(taskPlanFromReq.getAssignTo());

                updateTaskPlan(taskPlanFromReq, taskPlanToSave, rskType, req.getLoginId(), priorTaskPlan);
                updateTaskPlanMemoText(taskPlanFromReq);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);
            } else {
                RskTaskPlan taskPlanOrig = rskTaskPlansFromDB.get(taskPlanFromReq.getIndex());
                BeanUtils.copyProperties(taskPlanOrig, taskPlanToSave);

                updateTaskPlan(taskPlanFromReq, taskPlanOrig, rskType, req.getLoginId(), priorTaskPlan);
                updateTaskPlanMemoText(taskPlanFromReq);

                BeanUtils.copyProperties(taskPlanFromReq, taskPlanToSave);

                String[] excludedProperties = {"rskTaskPlanPk", "nextEscDate", "dateModified", "isTaskPlanTextRevised", "revision"};
                boolean recordModified = PropertyHelper.isModified(taskPlanOrig, taskPlanToSave, false, excludedProperties);

                isAssignToUpdated = !isNullorEmpty(taskPlanToSave.getAssignTo()) && !taskPlanToSave.getAssignTo().equals(taskPlanOrig.getAssignTo());
                canSave = recordModified || ("T".equalsIgnoreCase(taskPlanFromReq.getIsTaskPlanTextRevised()));
            }

            taskComplete = "T".equals(taskPlanFromReq.getTaskCompleting());

            // Send email when previous task is completed
            if (priorTaskCompleted && "T".equals(rskType.getSendTaskEmailPrior()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
//            if (priorTaskCompleted && "T".equals(rskType.getSendTaskEmailPrior()) && "F".equals(taskPlanToSave.getIsHeader()) && !isNullorEmpty(taskPlanToSave.getAssignTo())) {
                RskTaskPlanDTO dto = new RskTaskPlanDTO();
                copyProperties(taskPlanToSave, dto);
                if(!isNullorEmpty(taskPlanToSave.getCaNumber())) {
                    Correct caRecord = correctiveActionDAO.getCaRecordByCaNumber(taskPlanToSave.getBusinessUnit(), taskPlanToSave.getCaNumber());
                    dto.setCaStatus(caRecord.getCaStatus());
                }
                notificationTemplateService.writeEmailRecordForRsk(rskRecord, rskType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "", false, true, dto, false); //TODO: Add notification template support
            }

            if (canSave) {
                taskPlanToSave.setRevision(taskPlanToSave.getRevision() + 1);
                taskPlanToSave.setWhoModified(req.getLoginId());
                taskPlanToSave.setDateModified(dateUtils.getCurrentUTCDate());
                rskTaskPlanDAO.saveOrUpdateRskTaskPlan(taskPlanToSave);
                RskTaskPlanDTO dto = new RskTaskPlanDTO();
                copyProperties(taskPlanToSave, dto);
                if(!isNullorEmpty(taskPlanToSave.getCaNumber())) {
                    Correct caRecord = correctiveActionDAO.getCaRecordByCaNumber(taskPlanToSave.getBusinessUnit(), taskPlanToSave.getCaNumber());
                    dto.setCaStatus(caRecord.getCaStatus());
                }
                // Send email on assignedTo - DISABLED to prevent duplicate emails
                // Email sending is now handled by the bulk email API (TaskPlanService.sendTaskPlanAssigneeEmailForRsk)
                // Called from client after save completes via /sendTaskPlanAssignEmails endpoint
//                if ("T".equals(rskType.getSendTaskEmailAssigned()) && isAssignToUpdated) {
//                     notificationTemplateService.writeEmailRecordForRsk(rskRecord, rskType.getNotifiTempltTaskCompleted(), "", taskPlanToSave.getAssignTo(), "",  false, true, dto, false); //TODO: Add notification template support
//                }
            }

            priorTaskCompleted = taskComplete;
            priorTaskPlan = priorTaskCompleted ? taskPlanToSave : new RskTaskPlan();
            responseTaskPlanList.add(taskPlanToSave);
        }

        response.setRskTaskPlanList(rskTaskPlanDAO.convertRskTaskPlanDTOList(responseTaskPlanList));
        return response;
    }

    private void updateTaskPlan(RskTaskPlanDTO taskPlanFromReq, RskTaskPlan taskPlanOrig, RskTypeHist rskType, String loginId, RskTaskPlan priorTaskPlan) { //NOPMD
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

        if ((taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && rskType.getEscNotifyWp() != null) {
            Date indexDate = taskPlanFromReq.getDateExtended() != null ? taskPlanFromReq.getDateExtended() : taskPlanFromReq.getDateActionDue();
            taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDateWithTime(indexDate, rskType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
        }

        // Clear last escalation fields on task completion
        if ("T".equals(taskPlanFromReq.getTaskCompleting())) {
            taskPlanFromReq.setNextEscDate(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("T");
            taskPlanFromReq.setDateCompleted(dateToday);
            taskPlanFromReq.setCompletedBy(loginId);
        }

        // Clear copleted date and completed by field on reopening
        if ("T".equals(taskPlanFromReq.getTaskReopening())) {
            taskPlanFromReq.setCompletedBy(null);
            taskPlanFromReq.setDateCompleted(null);
            taskPlanFromReq.setLastEscLoginid(null);
            taskPlanFromReq.setTaskComplete("F");
            if ((taskPlanFromReq.getDateActionDue() != null || taskPlanFromReq.getDateExtended() != null) && rskType.getEscNotifyWp() != null) {
                Date indexDate = taskPlanFromReq.getDateExtended() != null ? taskPlanFromReq.getDateExtended() : taskPlanFromReq.getDateActionDue();
                taskPlanFromReq.setNextEscDate(nextDateInRange.calculateNextDateWithTime(indexDate, rskType.getEscNotifyWp().intValue(), taskPlanFromReq.getBusinessUnit()));
            }
        }
    }

    private void updateTaskPlanMemoText(RskTaskPlanDTO taskPlan) {
        if ("T".equals(taskPlan.getIsTaskPlanTextRevised())) {
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("RSK", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), taskPlan.getTaskPlanMtsn()));
        } else if(!isNull(taskPlan.getTaskPlanMtsnToDelete())) {
            memosDAO.handleCancelledMemo("RSK", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanMtsn(), taskPlan.getTaskPlanMtsnToDelete());
        }
//        if ("T".equals(taskPlan.getIsResultTextRevised())) {
//            taskPlan.setResultMtsn(memoService.saveMemo("RSK", taskPlan.getBusinessUnit(), taskPlan.getTaskResultText(), taskPlan.getResultMtsn()));
//        }
    }

    public RskActionHistoryListResponseDTO getRskActionHistoryList(RskActionHistoryListRequestDTO request) {
        RskActionHistoryListResponseDTO response = new RskActionHistoryListResponseDTO();
        response.setRskAgingList(riskManagementDAO.getRskActionHistoryList(request.getRsksn(), request.getBusinessUnit()));
        return response;
    }

    public RskTypeToRptTypeRelListResponseDTO getRskTypeToRptTypeRelList(BaseRequestDTO req){
        RskTypeToRptTypeRelListResponseDTO response = new RskTypeToRptTypeRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setRskTypeToRskProcessReportList(riskManagementDAO.getRskTypeToRptTypeRelList(businessUnits));
        return response;
    }

    public RskPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        RskPwadmin rskPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), RskPwadmin.class);;
        RskPwAdminResponseDTO response = new RskPwAdminResponseDTO();
        response.setRskPwadmin(rskPwAdmin);
        return response;
    }

    public PotentialAreasOfImpactResponseDTO getPotentialAreasOfImpactList(PotentialAreasOfImpactRequestDTO req) {
        PotentialAreasOfImpactResponseDTO response = new PotentialAreasOfImpactResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        if(!isNullorEmpty(req.getRskType())) {
            List<RskTypePotAreaOfImpactRelDTO> rskTypePotAreaOfImpactRelList = rskTypeDAO.getRskTypePotAreaOfImpactRelList(req.getRskType(), businessUnits);
            if(rskTypePotAreaOfImpactRelList != null && rskTypePotAreaOfImpactRelList.size() > 0) {
                List<String> typeList = new ArrayList<>();
                for(RskTypePotAreaOfImpactRelDTO relList : rskTypePotAreaOfImpactRelList) {
                    typeList.add(relList.getPotentialAreasOfImpactName());
                }
                req.setPotAreaOfImpactNameList(typeList);
            }
        }
        response.setPotentialAreasOfImpactList(riskManagementDAO.getPotentialAreasOfImpactList(req, businessUnits));
        return response;
    }

    public PotentialAreasOfImpactSaveUpdateResponseDTO saveUpdateRskPotentialAreasOfImpactRecord(PotentialAreasOfImpactSaveUpdateRequestDTO request) throws Exception {
        PotentialAreasOfImpactSaveUpdateResponseDTO response = new PotentialAreasOfImpactSaveUpdateResponseDTO();

        RskPotAreaOfImpact rskPotAreaOfImpact = null;
        boolean newCode = request.getRskPotAreaOfImpact().getRskPotAreaOfImpactPk() == 0;
        if (request.getRskPotAreaOfImpact().getRskPotAreaOfImpactPk() > 0) {
            rskPotAreaOfImpact = riskManagementDAO.getPotentialAreasOfImpact(request.getRskPotAreaOfImpact().getRskPotAreaOfImpactPk());
            if(rskPotAreaOfImpact == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            } else {
                if (!rskPotAreaOfImpact.getPotAreaOfImpactName().equals(request.getRskPotAreaOfImpact().getPotAreaOfImpactName())) {
                    newCode = true;
                }
            }
        }

        if (newCode || request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(RskPotAreaOfImpact.class,
                    "potAreaOfImpactName", request.getRskPotAreaOfImpact().getPotAreaOfImpactName(),
                    request.getBusinessUnit(), newCode, request.isReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        if (request.getRskPotAreaOfImpact().getRskPotAreaOfImpactPk() > 0 && !isNull(rskPotAreaOfImpact)) {
            copyProperties(request.getRskPotAreaOfImpact(), rskPotAreaOfImpact, new String[]{ "rskPotAreaOfImpactPk" });
        } else {
            rskPotAreaOfImpact = request.getRskPotAreaOfImpact();
        }
        
        rskPotAreaOfImpact.setDateRevised(dateUtils.getCurrentUTCDate());
        rskPotAreaOfImpact.setRevisedBy(userInfo.getLoginId());
        riskManagementDAO.saveOrUpdate(rskPotAreaOfImpact);
        response.setRskPotAreaOfImpact(codeMaintenanceUtilDAO.querySingleCode(RskPotAreaOfImpact.class, 
                "potAreaOfImpactName", rskPotAreaOfImpact.getPotAreaOfImpactName(), request.getBusinessUnit()));
        return response;
    }

    public RskApprovalsListResponseDTO saveApprovalList(RskApprovalListSaveRequestDTO request) {
        RskApprovalsListResponseDTO response = new RskApprovalsListResponseDTO();
        riskManagementDAO.saveOrUpdateObjects(request.getRskApprList());
        response.setRskApprList(riskManagementDAO.getRskApprovalsList(request.getRsksn(), request.getBusinessUnit()));
        return response;
    }

    public RskRecord prepareRskRecordForSaving(RskRecord rskRecord, String loginId, Date currentDate) {
        if(rskRecord != null) {
            rskRecord.setWhoModified(loginId);
            rskRecord.setDateModified(currentDate);
            rskRecord.setRevision(rskRecord.getRevision() + 1);
        }
        return rskRecord;
    }
}
