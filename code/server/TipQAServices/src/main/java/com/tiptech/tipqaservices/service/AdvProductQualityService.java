// LINT_TAG 7FC908F1337E1ADFBA732DF9FAF1965670A234D15C4C8989699620000380A762
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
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

    public ApqCreateOrUpdateResponseDTO createOrUpdate(ApqCreateOrUpdateRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = new ApqCreateOrUpdateResponseDTO();

        boolean isSuccess = false;
        boolean canSave = false;
        boolean updateAging = false;

        ApqRecord requestApqRecord = req.getApqRecord();
        ApqRecord apqRecordDb = new ApqRecord();
        String businessUnit = req.getBusinessUnit();
        if(isNullorEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean invalidApqRecord = false;
        if(requestApqRecord == null) {
            invalidApqRecord = true;
        } else if (!req.isCreating()) {
            apqRecordDb = advProductQualityDAO.getApqRecordByApqSn(requestApqRecord.getApqsn(), businessUnit);
            invalidApqRecord = isNull(apqRecordDb);
        }

        if(invalidApqRecord) {
            response.setMessage("ADVANCE_PRODUCT_QUALITY_PLANNING_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else {
            // TODO:
        }

//        boolean validSupplier = (
//                isNullorEmpty(userInfo.getRestrictSupplier())
//                || (
//                        !isNullorEmpty(userInfo.getRestrictSupplier())
//                                && requestApqRecord != null && !isNullorEmpty(requestApqRecord.getApqSupplier())
//                )
//        );
//        if (requestCaRecord != null && !isNullorEmpty(requestCaRecord.getCaType()) && requestCaRecord.getTypeRev() != 0 && validSupplier) {
//            Correct caRecord = null;
//            Correct originalCaRecord = new Correct();
//            if (request.isIsCaUpdating()) {
//                caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), requestCaRecord.getCasn());
//                BeanUtils.copyProperties(caRecord, originalCaRecord);
//                this.updateCaMemoText(request);
//                updateAging = (!TipUtils.dateEqual(caRecord.getCaExtension(), requestCaRecord.getCaExtension()) && !isNullorEmpty(request.getDateExtendedComments()));
//
//                if (caRecord == null) {
//                    response.setMessage("CORRECTIVE_ACTION_NOT_FOUND");
//                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                }
//            } else if (request.isIsCaCreating()) {
//                caRecord = new Correct();
//                canSave = true;
//            }
//            if ((request.isIsCaUpdating() || request.isIsCaCreating()) && isNullorEmpty(response.getMessage())) {
//                String[] excludedProperties1 = {"correctPk"};
//                BeanUtils.copyProperties(requestCaRecord, caRecord, excludedProperties1);
//                this.initializeOrUpdateCA(request, caRecord);
//                if (request.isIsCaUpdating()) {
//                    String[] excludedProperties = {"correctPk", "whoModified", "revision", "dateModified", "isFollowupTextRevised", "isApprovalTextRevised", "isEffectTextRevised"};
//                    canSave = (PropertyHelper.isModified(originalCaRecord, caRecord, false, excludedProperties)
//                            || ("T".equalsIgnoreCase(caRecord.getIsFollowupTextRevised()))
//                            || ("T".equalsIgnoreCase(caRecord.getIsApprovalTextRevised()))
//                            || ("T".equalsIgnoreCase(caRecord.getIsEffectTextRevised())));
//
//                }
//                List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//
//                CaType caType = null;
//                if (request.isIsCaCreating()) {
//                    caType = caTypeDAO.getCaType(requestCaRecord.getCaType(), 0, businessUnitList);
//                } else {
//                    caType = caTypeDAO.getCaType(requestCaRecord.getCaType(), requestCaRecord.getTypeRev(), businessUnitList);
//                }
//
//
//                if((request.isIsCaCreating() || request.isIsCaUpdating())
//                        && (isNullorEmpty(caRecord.getModLinkFrom()) || !("AM").equals(caRecord.getModLinkFrom()))){ // #37304 : Ignore validation when creating CA from AM, perform validation in all other cases
//                    String resp = validateCorrectiveActionData(caRecord, caType, request.getUserAcceptedAllWarnings());
//                    if (!isNullorEmpty(resp)) {
//                        response.setMessage(resp);
//                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                        return response;
//                    }
//                }
//
//                if("WCA".equals(caRecord.getCaStatus()) && ((caRecord.getCaDateReq() != null && !caRecord.getCaDateReq().equals(originalCaRecord.getCaDateReq())) || (caRecord.getCaDateReq() == null && originalCaRecord.getCaDateReq() != null) || (caRecord.getCaExtension() != null && !caRecord.getCaExtension().equals(originalCaRecord.getCaExtension())) || (caRecord.getCaExtension() == null && originalCaRecord.getCaExtension() != null))) {
//                    Date date = null;
//                    if (caRecord.getCaExtension() != null) {
//                        date = caRecord.getCaExtension();
//                    } else if (caRecord.getCaDateReq() != null) {
//                        date = caRecord.getCaDateReq();
//                    }
//                    Integer escNotifyWCA = caType.getEscNotifyWca();
//                    if (escNotifyWCA != null && date != null) {
//                        caRecord.setNextEscDate(nextDateInRange.calculateNextDate(date, escNotifyWCA, caRecord.getBusinessUnit()));
//                    } else {
//                        caRecord.setLastEscLoginid("");
//                        caRecord.setNextEscDate(null);
//                    }
//                }
//
//
//                //changed caType
//                if(originalCaRecord != null && originalCaRecord.getCaType() != null && !originalCaRecord.getCaType().equals(caRecord.getCaType())) {
//                    //change esc date
//                    if(("NEW").equals(originalCaRecord.getCaStatus()) && caType.getEscNotifyNew() != null) {
//                        caRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentDBDate(), caType.getEscNotifyNew(), caType.getBusinessUnit()));
//                    }
//                    //change modlinks
//                    if(!isNullorEmpty(caRecord.getModLinkFrom()) && ("AM").equals(caRecord.getModLinkFrom())){
//                        List<AmResult> amResults = auditDAO.getAmResultForCa(originalCaRecord.getModLinkSn(), originalCaRecord.getBusinessUnit(), originalCaRecord.getCanumber());
//                        for (AmResult amResult : amResults){
//                            amResult.setCaNumber(caRecord.getCanumber());
//                            auditDAO.saveOrUpdate(amResult);
//                        }
//                    } else if(!isNullorEmpty(caRecord.getModLinkFrom()) && ("NC").equals(caRecord.getModLinkFrom())) {
//                        List<Ncline> nclines = nonconformanceDAO.getNclineForCa(originalCaRecord.getCanumber(), originalCaRecord.getModLinkSn(), originalCaRecord.getBusinessUnit());
//                        for (Ncline ncline : nclines){
//                            ncline.setCanumber(caRecord.getCanumber());
//                            nonconformanceDAO.saveOrUpdate((ncline));
//                        }
//                    }
//                }
//
//                // Insert/updateRelation record into CORRECT/history table.
//                if (canSave) {
//                    isSuccess = correctiveActionDAO.updateCaRecord(caRecord);
//                    if (isSuccess) {
//                        response.setCaRecord(caRecord);
//                        if (request.isIsCaUpdating() && updateAging) {
//                            this.updateActionHistory(caRecord, request.getBusinessUnit(), request.getLoginId(), caRecord.getCaStatus(), originalCaRecord.getCaStatus(), request.getDateExtendedComments());
//                        } else if(request.isIsCaCreating()) {
//                            this.updateActionHistory(caRecord, request.getBusinessUnit(), request.getLoginId(), caRecord.getCaStatus(), "-", "");
//                        }
//                        if (request.isIsCaCreating() && caRecord.getCaNcnumber() != null ) {
//                            String substr = StringHelper.extractEndingNumber(caRecord.getCaNcnumber());
//                            if(substr != null) {
//                                long ncsn = 0;
//                                try {
//                                    ncsn = Long.parseLong(substr);
//                                } catch (NumberFormatException e) {
//                                    logger.debug("Unable to parse: " + substr, e);
//                                    ncsn = 0;
//                                }
//                                if(ncsn > 0) {
//                                    CaLinkedDocuments linkedDocument = new CaLinkedDocuments();
//                                    linkedDocument.setBusinessUnit(caRecord.getBusinessUnit());
//                                    linkedDocument.setModLinkSn(ncsn);
//                                    linkedDocument.setModLinkFrom("NC");
//                                    linkedDocument.setModLinkNum(request.getModLinkNum());
//                                    linkedDocument.setCasn(caRecord.getCasn());
//                                    linkedDocument.setIsmaster("T");
//                                    correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
//                                }
//                            }
//                        }
//                    }
//                } else {
//                    response.setCaRecord(originalCaRecord);
//                }
//                if (isSuccess) {
//                    CorrectiveActionRequestDTO params = new CorrectiveActionRequestDTO(
//                            caRecord.getBusinessUnit(), caRecord.getCasn(), caRecord.getTypeRev(), caRecord.getCaType(), caRecord.getCaSupplier(), caRecord.getSiteCode(), false, request.getLoginId());
//                    CorrectiveActionResponseDTO caData = getCorrectiveAction(params);
//                    response.setCaCauseCodes(caData.getCaCauseCodes());
//                    response.setRiskAssessmentLevels(caData.getRiskAssessmentLevels());
//                    response.setCaCode(caData.getCaCode());
//                    response.setCaDefectLocation(caData.getCaDefectLocation());
//                    response.setCaProcessCodes(caData.getCaProcessCodes());
//                    response.setCaCategories(caData.getCaCategories());
//                    response.setSubtierSuppliers(caData.getSubtierSuppliers());
//                    response.getCaRecord().setPartDescription(caData.getCaResults().getPartDescription());
//                    response.getCaRecord().setMslLevel(caData.getCaResults().getPartDescription());
//
//                    if(request.isIsCaCreating()) {
//                        //Lock custom element revisions
//                        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
//                        customElementRequest.setModuleFk(caType.getCaTypePk());
//                        customElementRequest.setModuleRev(caType.getTypeRev());
//                        customElementRequest.setModuleName("CA");
//                        //Get all elements regardless of screen name
//                        CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
//                        if (!customElementsForForOtherScreen.getElements().isEmpty()) {
//                            for (int i = 0; i < customElementsForForOtherScreen.getElements().size(); i++) {
//                                GUiElementsRevisions elementRev = new GUiElementsRevisions("CA", response.getCaRecord().getCasn(), customElementsForForOtherScreen.getElements().get(i).getElementId(), customElementsForForOtherScreen.getElements().get(i).getGUiElementsPk(), customElementsForForOtherScreen.getElements().get(i).getRevision(), response.getCaRecord().getBusinessUnit());
//                                customElementDao.saveOrUpdateElementRevision(elementRev);
//                            }
//                        }
//
//                        //Save the associated documents
//                        List<CaLinkedDocuments> caLinkedDocList = new ArrayList<>();
//                        if(request.getInitialLinkedDocuments() != null) {
//                            for(int i=0; i < request.getInitialLinkedDocuments().size(); i++) {
//                                CaLinkedDocuments linkedDocument = request.getInitialLinkedDocuments().get(i);
//                                if (linkedDocument.getCaLinkedDocumentsPk() == 0 && linkedDocument.getCasn() == 0) {
//                                    if("AM".equals(linkedDocument.getModLinkFrom())) {
//                                        linkedDocument.setModLinkSn(Long.valueOf(linkedDocument.getModLinkNum()));
//                                    } else {
//                                        if(!isNullorEmpty(linkedDocument.getModLinkNum())) {
//                                            long paddedCasn = Long.valueOf(linkedDocument.getModLinkNum().substring(2));
//                                            linkedDocument.setModLinkSn(paddedCasn);
//                                        }
//                                    }
//                                    linkedDocument.setCasn(caRecord.getCasn());
//                                    linkedDocument.setBusinessUnit(caRecord.getBusinessUnit());
//                                    correctiveActionDAO.updateSaveCaLinkedDocument(linkedDocument);
//                                    caLinkedDocList.add(linkedDocument);
//                                }
//                            }
//                        }
//                        response.setCaLinkedDocuments(caLinkedDocList);
//                    }
//                }
//            }
//        } else {
//            response.setMessage(PropertyUtil.getString("CATYPE_CAREVESION_CASUPPLIER_NOT_BE_BLANK"));
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//            isSuccess = false;
//        }
//        response.setIsSuccess(isSuccess);

        return response;
    }

}
