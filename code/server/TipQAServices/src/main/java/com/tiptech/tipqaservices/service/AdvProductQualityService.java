// LINT_TAG 7FC908F1337E1ADFBA732DF9FAF1965670A234D15C4C8989699620000380A762
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;


@Service(value = "AdvProductQualityService")
@Scope("singleton")
public class AdvProductQualityService extends BaseDAO {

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


    public ApqListResponseDTO queryApqList(QueryRequestDTO request) throws Throwable {
        ApqListResponseDTO response = new ApqListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup();
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
//        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
//TODO check if special request necessary
//        if (!qOptions.getSpecialRequests().isEmpty()) {
//            specialHandling(qOptions);
//        }

        //Project access
//        String cond = projectAccess.createProjectSQL("APQ_RECORD.APQ_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
//        qOptions.getCriteria().add(cond);

        //TODO add allow deny map
//        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
//        List<String> caTypesToView = allowDenyMap.get("CATypesView");
//        List<String> caTypesToEdit = allowDenyMap.get("CATypesEdit");

        List<ApqListResultDTO> tempApqRecords = advProductQualityDAO.getApqList(userInfo.getSuppliers(), userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, new ArrayList<>(), null, maxplus);
        if (!tempApqRecords.isEmpty() && max > 0 && tempApqRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
//        List<ApqListResultDTO> caRecords = new ArrayList<>();


//        HashMap<String, String> caTypesAvailableToViewOnly = new HashMap<>();
//
//        //CATypes which are available to view and/or edit
//        for (String key : caTypesToView) {
//            caTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
//        }
//
//        //Keep CATypes which are available to view only(not available for edit)
//        for (String key : caTypesToEdit) {
//            caTypesAvailableToViewOnly.remove(key);    //Key and value both are same
//        }
//
//        //Mark flag in read only CAs.
//        for (CAListResultDTO caRecord : caRecords) {
//            if (caTypesAvailableToViewOnly.containsKey(caRecord.getCaType())) {
//                caRecord.setIsCaViewOnly(Boolean.TRUE);
//            } else {
//                caRecord.setIsCaViewOnly(Boolean.FALSE);
//            }
//        }

        //Set Pwadmin object for CA in response
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), ApqPwadmin.class);


        while (max > 0 && tempApqRecords.size() > max) {
            tempApqRecords.remove(max);
        }
        response.setApqResultDTOList(tempApqRecords);

        response.setApqPwadmin(apqPwAdmin);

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

    private String validateApqRecord(Session session, ApqRecord apqRecord, ApqTypeHist apqTypeHist, boolean userAcceptAllWarning) {
        return ""; // TODO:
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
        if(!isNull(warnDays)) {
            apqRecord.setLastEscLoginid(null);
            apqRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentDBDate(), warnDays.intValue(), apqRecord.getBusinessUnit()));
        }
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
        } else if (validateForRestrictSupplier(requestApqRecord.getApqSupplier())) {
            response.setMessage("APQ_SUPPLIER_NOT_BE_BLANK");
        } else if (isNullorEmpty(requestApqRecord.getApqType()) || requestApqRecord.getTypeRev() <= 0) {
            response.setMessage("APQTYPE_REVESION_NOT_BE_BLANK");
        } else {
            ApqRecord apqRecordToSave = new ApqRecord();
            if (req.isIsUpdating() || req.isIsCreating()) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(session, apqRecordToSave.getApqType(), apqRecordToSave.getTypeRev(), businessUnitList);
                String[] excludedProperties1 = {"apqRecordPk"};
                BeanUtils.copyProperties(requestApqRecord, apqRecordToSave, excludedProperties1);

                this.initializeOrUpdateApqRecord(apqRecordToSave, businessUnit, userInfo.getLoginId(), req.isIsCreating());
                canSave = req.isIsCreating() || (req.isIsUpdating() && this.isApqRecordModified(originalApqRecordInDB, apqRecordToSave));


                if(req.isIsCreating() || req.isIsUpdating()){
                    String errorMsg = this.validateApqRecord(session, apqRecordToSave, apqTypeHist, req.isUserAcceptedAllWarnings());
                    if (!isNullorEmpty(errorMsg)) {
                        response.setMessage(errorMsg);
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    } else if (canSave) {
                        setEscalationFields(apqTypeHist, apqRecordToSave);
                        advProductQualityDAO.updateApqRecord(session, apqRecordToSave);
                        response.setApqRecord(apqRecordToSave);
                        if (req.isIsUpdating() && updateAging) {
                            this.updateActionHistory(session, apqRecordToSave, businessUnit, userInfo.getLoginId(), apqRecordToSave.getApqStatus(),
                                    originalApqRecordInDB.getApqStatus(), "", 0);
                        } else if(req.isIsCreating()) {
                            this.updateActionHistory(session, apqRecordToSave, businessUnit, userInfo.getLoginId(), apqRecordToSave.getApqStatus(),
                                    "-", "", 0);
                            creatingCustomElementsForApqRecord(session, apqRecordToSave, apqTypeHist);
                        }
                    }
                }
            }
        }

        return response;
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

}
