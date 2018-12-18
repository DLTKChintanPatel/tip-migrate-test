// LINT_TAG 9FB23D4BC92CA572108D83C96A966056F77A612BAC19D5FBE03F8897E19690E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
//import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.ChCostWorkTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChEnvironmentDAO;
import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.dao.ProductGroupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.ChActionHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.ChApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.ChApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.ChBaseDTO;
import com.tiptech.tipqaservices.dto.ChCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChRecordGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintHandlingDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "ComplaintHnadlingService")
@Scope("singleton")
public class ComplaintHandlingService {
    
    final static Logger logger = LogManager.getLogger(ComplaintHandlingService.class);

//    @Autowired 
//    private AgingDAO agingDAO;
    
    @Autowired 
    private ComplaintHandlingDAO complaintHandlingDAO;
    
    @Autowired 
    private ChTypeDAO chTypeDAO;
    
    @Autowired 
    private BusinessUnitService businessUnitService;
    
    @Autowired 
    private DateUtils dateUtils;
    
    @Autowired 
    private AgingService agingService;
    
    @Autowired
    private NextDateInRange nextDateInRange;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private SecurityDAO securityDao;
    
    @Autowired
    private CustomerDAO customerDao;
    
    @Autowired
    private ChSourceDAO chSourceDao;
    
    @Autowired
    private GComplaintCodeDAO complaintCodeDao;
    
    @Autowired
    private ProductGroupDAO productGroupDao;
    
    @Autowired
    private ChEnvironmentDAO chEnvironmentDAO;
    
    @Autowired
    private ChCostWorkTypeDAO chCostWorkTypeDAO;
    
    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private UserService userService;
    
    public ChCreateAndUpdateRequestDTO createOrUpdateCh(ChCreateAndUpdateRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        ChIdentification request = req.getChRecord();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        if(!isNullorEmpty(request.getChType())){
            ChIdentification chRecord = null;
            String previousResp ="";
            String previousStatus ="";
            long chPkTemp = 0;
//            BigDecimal previousChQtyCh = BigDecimal.ZERO;

            if(req.isIsChUpdating()){
                chRecord = complaintHandlingDAO.getChRecord(req.getChsn(),req.getBusinessUnit());
                if(chRecord == null){
                    req.setMessage("CH_RECORD_NOT_FOUND");
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }else{
                    previousResp = chRecord.getChWhoResp();
                    previousStatus = chRecord.getChStatus();
                    chPkTemp = chRecord.getChIdentificationPk();
//                    previousChQtyCh = chRecord.getChQtyCh();
                    request.setRevision(chRecord.getRevision()+1);
                }
            }else if(req.isIsChCreating()){
                chRecord = new ChIdentification();
            }
            if(chRecord != null){
                ChType chType;
                Date now = dateUtils.getCurrentDBDate();
                if (req.isIsChCreating()) {
                    chType = chTypeDAO.getChType(request.getChType(), 0, businessUnits);
                } else {
                    chType = chTypeDAO.getChType(request.getChType(), request.getChTypeRev(), businessUnits);
                }
                String resp = validateChRecordData(request, chType, req.isUserAcceptedAllWarnings());
                if (!("".equals(resp))) {
                    req.setMessage(resp);
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }

                BeanUtils.copyProperties(request, chRecord, PropertyHelper.getNullPropertyNames(request));
                this.initializeOrUpdateCh(req, chRecord, businessUnits, now);
                if(chPkTemp != 0){
                    chRecord.setChIdentificationPk(chPkTemp);
                }

                if(req.isIsChCreating()){
                    chRecord.setChDateCreat(now);
                    complaintHandlingDAO.saveChRecord(chRecord);
                    saveChSerialMaster(req.getSerialMaster(), chRecord.getChsn());
                    agingService.saveAgingInfo("CH", chRecord.getChsn(), "-", chRecord.getChStatus(),
                            chRecord.getChWhoResp(), chRecord.getChDeptResp(), chRecord.getChRev(),
                            null, userInfo.getLoginId(), userInfo.getBusinessUnit());

                }
                else if(req.isIsChUpdating()) {
                    complaintHandlingDAO.updateChRecord(chRecord);
                    if (!previousStatus.equals(chRecord.getChStatus()) || !previousResp.equals(chRecord.getChWhoResp())) {
                        agingService.saveAgingInfo("CH", chRecord.getChsn(), previousStatus, chRecord.getChStatus(),
                            chRecord.getChWhoResp(), chRecord.getChDeptResp(), chRecord.getChRev(),
                            null, userInfo.getLoginId(), chRecord.getBusinessUnit());
                    }
                }

                req.setChRecord(chRecord);
                
                if(req.isIsChCreating()) {
                    //Lock custom element revisions
                    CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                    customElementRequest.setModuleFk(chType.getChTypePk());
                    customElementRequest.setModuleRev(chType.getTypeRev());
                    customElementRequest.setModuleName("CH");
                    //Get all elements regardless of screen name
                    CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(customElementRequest); 
                    if(!customElementsForForOtherScreen.getElements().isEmpty()) {
                        for(int i=0; i<customElementsForForOtherScreen.getElements().size(); i++){
                            GUiElementsRevisions elementRev = new GUiElementsRevisions("CH", chRecord.getChsn(), customElementsForForOtherScreen.getElements().get(i).getElementId(), customElementsForForOtherScreen.getElements().get(i).getGUiElementsPk(), customElementsForForOtherScreen.getElements().get(i).getRevision(), chRecord.getBusinessUnit());
                            customElementDao.saveOrUpdateElementRevision(elementRev);
                        }
                    }
                }
            }
        }else{
            req.setMessage(PropertyUtil.getString("CH_TYPE_CAN_NOT_BE_LEFT_BLANK"));
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }
    
    private void initializeOrUpdateCh(ChCreateAndUpdateRequestDTO request, ChIdentification chRecord, List<String> businessUnits, Date now) throws SQLException{
        ChIdentification req = request.getChRecord();
        ChType chType = chTypeDAO.getChType(req.getChType(), req.getChTypeRev(), businessUnits);
        if(request.isIsChCreating()){
            chRecord.setChStatus("NEW");
            chRecord.setChSerials(booleanToSimpleString(request.isIsSerialized()));
            chRecord.setChDateCreat(now);
            chRecord.setChDateAware(now);
            chRecord.setChSerials(request.getSerialMaster().isEmpty()? "F" : "T");

            //Set next escalation date
            if(chType.getEscNotifyNew() != null && chType.getEscNotifyNew() > 0){
                chRecord.setNextEscDate(nextDateInRange.calculateNextDate(now, chType.getEscNotifyNew(), req.getBusinessUnit()));
            }
            //Default Values
            chRecord.setChRev("A");
            chRecord.setEditSerials("T");
            chRecord.setPopupComplete("F");
            chRecord.setAttachGrpAppr(0);
            chRecord.setIsIdentPopupRevised("F");
            chRecord.setIsIdentPopupRevised("F");
            chRecord.setProduct("F");
            chRecord.setSystemic("F");
            chRecord.setIsApprovalAttachmentRevised("F");
            chRecord.setChWhoResp(request.getLoginId());
            chRecord.setIsApprovalTextRevised("F");
            chRecord.setRevision(chRecord.getRevision() + 1);
        }
        chRecord.setWhoModified(request.getLoginId());
        chRecord.setDateModified(now);
        chRecord.setChDeptResp(userInfo.getDeptResp());
    }
    
    private void saveChSerialMaster(List<ChSerialMaster> serials, long chsn) throws IllegalAccessException, InvocationTargetException{
        for (ChSerialMaster serialRecord: serials) {
            if(!isNull(serialRecord.getSn())){
                boolean isNew = false;
                ChSerialMaster chSerialMaster = complaintHandlingDAO.getChSerialMaster(chsn, serialRecord.getSn(), serialRecord.getBusinessUnit());

                if (isNull(serialRecord)) {
                    chSerialMaster = new ChSerialMaster();
                    isNew = true;
                }
                chSerialMaster.setBusinessUnit(serialRecord.getBusinessUnit());
                chSerialMaster.setChsn(chsn);
                chSerialMaster.setSn(serialRecord.getSn());
                chSerialMaster.setStoredUid(serialRecord.getStoredUid());
                chSerialMaster.setRawUid(serialRecord.getRawUid());
                if (isNew) {
                    complaintHandlingDAO.saveChSerialMaster(chSerialMaster);
                } else {
                    complaintHandlingDAO.saveChSerialMaster(chSerialMaster);
                }
                BeanUtils.copyProperties(chSerialMaster, serialRecord, PropertyHelper.getNullPropertyNames(serialRecord));
            }
        }
    }
    
    private String validateChRecordData(ChIdentification chRecord, ChType chType, boolean userAcceptedWarnings) throws Exception {

        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        String businessUnit = chRecord.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        //  We shouldn't be returning a static message as it won't be translated
        //  correctly on client.  We want to return a key/value pair for each failure,
        //  and let the client construct the warning message according to it's needs.
        //
        //  Validation warnings that the user has already accepted can be ignored, however
        //  an error is always an error.
        //
        //  Some fields can be locked. In theory we should not do validation on those
        //  as the user can't edit them. However this would be a case of a bad setup
        //  for CH Type, and should be corrected there not worked around in code

        ValidationType validation = ValidationType.Off;

        validation = ValidationType.fromString(chType.getCustomerValidate());
        resultPair = validationService.validateCustomer(chRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerNumber", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getCustomerTypeValidate());
        resultPair = validationService.validateCustomer(chRecord.getCustomerType(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerType", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getValidateFracasIdentifier());
        resultPair = validationService.validateFracasIdentifier(chRecord.getFracasIdentifier(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("fracasIdentifier", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getSourceValidate());
        resultPair = validationService.validateChSource(chRecord.getSourceCode(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("sourceCode", validation.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }
    
     private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }
     
    public ChPwadminResponseDTO getPwadmin(pwAdminRequestDTO request) throws Exception{
        ChPwadmin chPwadmin = getPwadmin(request.getBusinessUnit());
        ChPwadminResponseDTO response = new ChPwadminResponseDTO();
        response.setChPwadmin(chPwadmin);
        return response;
    }
    
    public ChPwadmin getPwadmin(String businessUnit) throws Exception{
        ChPwadmin chPwadmin = securityDao.getPwadmin(userInfo.getSecurityGroups(), businessUnit, ChPwadmin.class);
        return chPwadmin;
    }
    
    
    public ComplaintHandlingDTO getChRecord(ChRecordGetRequestDTO aRequest) throws Exception {
        ComplaintHandlingDTO chResponse = new ComplaintHandlingDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(aRequest.getBusinessUnit());

        ChIdentification chRecord = new ChIdentification();
        if(aRequest.getChnumber()!= null){
            chRecord = complaintHandlingDAO.getChRecord(aRequest.getChnumber(), aRequest.getBusinessUnit());
        }
        else{
            chRecord = complaintHandlingDAO.getChRecord(aRequest.getChsn(), aRequest.getBusinessUnit());
        }
        chResponse.setChIdentification(chRecord);
        List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChComplaint> chComplaints = complaintHandlingDAO.getChComplaints(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChEvaluation> chEvaluations = complaintHandlingDAO.getChEvaluations(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChCca> chCca = complaintHandlingDAO.getChCauseCorrectiveActions(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChAppr> chApprovals = complaintHandlingDAO.getChApprovals(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChClosure> chClosures = complaintHandlingDAO.getChClosures(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChSerialMaster> serialMaster = complaintHandlingDAO.getChSerialMaster(chRecord.getChsn(), chRecord.getBusinessUnit());
        chResponse.setChProducts(chProducts);
        chResponse.setChComplaints(chComplaints);
        chResponse.setChEvaluations(chEvaluations);
        chResponse.setChCca(chCca);
        chResponse.setChApprovals(chApprovals);
        chResponse.setChClosures(chClosures);
        chResponse.setSerialMaster(serialMaster);
        chResponse.setSerialized(!serialMaster.isEmpty());
        
        ChType chType = chTypeDAO.getChType(chResponse.getChIdentification().getChType(), chResponse.getChIdentification().getChTypeRev(), businessUnits);
        chResponse.setChTypeObj(chType);
        
        ChPwadmin chPwadmin = this.getPwadmin(chRecord.getBusinessUnit());
        chResponse.setChPwadmin(chPwadmin);
        
        List<ChCustomerType> customerTypes = customerDao.getCustomerType(businessUnits, "A");
        List<ChSource> sourceCodes = chSourceDao.getChSource(businessUnits, "A");
        List<GComplaintCode> complaintCodes = complaintCodeDao.getComplaintCodes(null, null, "A", businessUnits);
        List<ChProductGroup> productGroups = productGroupDao.getProductGroupList(null, null, businessUnits);
        List<ChProductSubgroup> productSubGroups = productGroupDao.getProductSubGroupList(null, null, businessUnits);
        List<ChEnvironment> environmentCodes = chEnvironmentDAO.getChEnvironment(businessUnits, "A");
        List<ChCostWorkType> chCostWorkType = chCostWorkTypeDAO.getCostWorkType(businessUnits, "A");    
        List<GFracasIdentifier> gFracasIdentifierList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnits, "A");
        chResponse.setCustomerTypes(customerTypes);
        chResponse.setSourceCodes(sourceCodes);
        chResponse.setComplaintCodes(complaintCodes);
        chResponse.setProductGroups(productGroups);
        chResponse.setProductSubGroups(productSubGroups);
        chResponse.setEnvironmentCodes(environmentCodes);
        chResponse.setChCostWorkType(chCostWorkType);
        chResponse.setgFracasIdentifierList(gFracasIdentifierList);
        
        //TODO : Get codes based on CH Type relations
       
        if(!aRequest.isIsChViewOnly()){
            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(chRecord.getChsn(), "CH", aRequest.getLoginId(), chRecord.getBusinessUnit());
            if (!lockResponse.isSuccess()) {
                chResponse.setRecordAlreadyLocked(true);
                chResponse.setMessage(lockResponse.getMessage());
                chResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }else{
                chResponse.setRecordAlreadyLocked(false);
            }
        }

        return chResponse;
    }
    
    public ChApprovalsListResponseDTO getChApprovals(ChApprovalsListRequestDTO request) throws Exception{
        ChApprovalsListResponseDTO response = new ChApprovalsListResponseDTO();
        List<ChAppr> approvalGroups = complaintHandlingDAO.getChApprovals(request.getChsn(), request.getBusinessUnit());
        response.setApprovalsResponseDTO(approvalGroups);
        return response;
    }
    
    public ChActionHistoryResponseDTO getChActionHistoryList(ChBaseDTO request) throws Exception{
        ChActionHistoryResponseDTO response = new ChActionHistoryResponseDTO();
        List<ChAging> actionHistoryList = complaintHandlingDAO.getActionHistory(request.getChsn(), request.getBusinessUnit());
        response.setChActionHistoryList(actionHistoryList);
        return response;
    }
    
    public ChTypeListResponseDTO getChTypesToCreate(ChTypeRequestDTO request)throws Exception {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //Update the allow deny map in userInfo
        Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        userInfo.setAllowDenyMap(allowDenyMap);

        List<String> chTypesToCreate = allowDenyMap.get("CHTypesCreate");

        List<ChType> chTypeList = complaintHandlingDAO.getChTypesToCreate(chTypesToCreate, businessUnitList);
        response.setChTypeList(chTypeList);
        return response;
    }

}
