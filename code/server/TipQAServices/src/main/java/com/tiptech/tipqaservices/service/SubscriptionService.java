// LINT_TAG 99D7043D7BF2F01EB1F58630ED0DFB29271080A2C268ABFFE7FF36EF91D3971D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.ApqSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.ChSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionSaveRequestDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.Objects;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


@Service(value = "SubscriptionService")
@Scope("singleton")
public class SubscriptionService {

    final static Logger logger = LogManager.getLogger(SubscriptionService.class);

    @Autowired
    private SubscriptionDAO subscriptionDAO;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    
    public NcSubscriptionListResponseDTO getNcSubscriptionList(NcSubscriptionListRequestDTO req){
        NcSubscriptionListResponseDTO response = new NcSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getNcSubscriptionList(null, req, false));
        return response;
    }
    
    public BaseDTO updateNcSubscriptionRelation(NcSubscriptionUpdateRequestDTO req) throws Exception {
        BaseDTO response = null;
        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(req.getLoginId().toLowerCase());
        if(isNullorEmpty(validationResp.getMessage())){
            response = subscriptionDAO.updateNcSubscriptionRelation(req, userInfo.getLoginId());
        }
        else{
            response = new BaseDTO();
            response.setMessage(validationResp.getMessage());
        }
        return response ;
    }
    
    public BaseDTO saveNcSubscriptionRelation(NcSubscriptionSaveRequestDTO req) throws Exception {
        BaseDTO response = null;
        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(req.getRelation().getLoginid().toLowerCase());
        if(isNullorEmpty(validationResp.getMessage())){
            req.getRelation().setWhoModified(userInfo.getLoginId());
            req.getRelation().setDateModified(utilDAO.getDBCurrentDate());
            response = subscriptionDAO.saveNcSubscriptionRelation(req.getRelation());
        }
        else{
            response = new BaseDTO();
            response.setMessage(validationResp.getMessage());
        }
        
        return response;
    }
    
    public BaseDTO deleteNcSubscriptionRelation(NcSubscriptionDeleteRequestDTO req) {
        return subscriptionDAO.deleteNcSubscriptionRelation(req);
    }
    
    public CaSubscriptionListResponseDTO getCaSubscriptionList(CaSubscriptionListRequestDTO req){
        CaSubscriptionListResponseDTO response = new CaSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getCaSubscriptionList(null, req, false));
        return response;
    }
    
    public BaseDTO updateCaSubscriptionRelation(CaSubscriptionUpdateRequestDTO req) throws Exception {
        BaseDTO response = null;
        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(req.getLoginId().toLowerCase());
        if(isNullorEmpty(validationResp.getMessage())){
            response = subscriptionDAO.updateCaSubscriptionRelation(req, userInfo.getLoginId());
        }
        else{
            response = new BaseDTO();
            response.setMessage(validationResp.getMessage());
        }
        return response ;
    }
    
    public BaseDTO saveCaSubscriptionRelation(CaSubscriptionSaveRequestDTO req) throws Exception {
        BaseDTO response = null;
        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(req.getRelation().getLoginid().toLowerCase());
        if(isNullorEmpty(validationResp.getMessage())){
            req.getRelation().setWhoModified(userInfo.getLoginId());
            req.getRelation().setDateModified(utilDAO.getDBCurrentDate());
            response = subscriptionDAO.saveCaSubscriptionRelation(req.getRelation());
        }
        else{
            response = new BaseDTO();
            response.setMessage(validationResp.getMessage());
        }
        
        return response;
    }
    
    public BaseDTO deleteCaSubscriptionRelation(CaSubscriptionDeleteRequestDTO req) {
        return subscriptionDAO.deleteCaSubscriptionRelation(req);
    }
    
    public ChSubscriptionListResponseDTO getChSubscriptionList(ChSubscriptionListRequestDTO req){
        ChSubscriptionListResponseDTO response = new ChSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getChSubscriptionList(null, req, false));
        return response;
    }
    
    public BaseDTO updateChSubscriptionRelation(ChSubscriptionUpdateRequestDTO req) {
        BaseDTO response = new BaseDTO();
        ChSubscriptionRelation oldSubscriptionRelationRecord = subscriptionDAO.getChSubscriptionRelationByChSnLoginId(req.getLoginId(),
                req.getChsn(), req.getBusinessUnit());
        if(oldSubscriptionRelationRecord != null && oldSubscriptionRelationRecord.getChSubscriptionRelationPk() != req.getChSubscriptionRelationPk()) {
            response.setMessage("DUPLICATE_SUBSCRIBED_LOGIN_ID");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else {
            response = subscriptionDAO.updateChSubscriptionRelation(req, userInfo.getLoginId());
        }
        return response;
    }
    
    public BaseDTO saveChSubscriptionRelation(ChSubscriptionSaveRequestDTO req) {
        req.getRelation().setWhoModified(userInfo.getLoginId());
        req.getRelation().setDateModified(utilDAO.getDBCurrentDate());
        return subscriptionDAO.saveChSubscriptionRelation(req.getRelation());
    }
    
    public BaseDTO deleteChSubscriptionRelation(ChSubscriptionDeleteRequestDTO req) {
        return subscriptionDAO.deleteChSubscriptionRelation(req);
    }

    public ApqSubscriptionListResponseDTO getApqSubscriptionList(ApqSubscriptionListRequestDTO request){
        ApqSubscriptionListResponseDTO response = new ApqSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getApqSubscriptionListByApqsn(null, request.getApqsn(),
                request.getBusinessUnit(), false));
        return response;
    }

    public ApqSubscriptionSaveUpdateResponseDTO updateSaveApqSubscriptionRelation(ApqSubscriptionSaveUpdateRequestDTO request) throws Exception {
        ApqSubscriptionSaveUpdateResponseDTO response = new ApqSubscriptionSaveUpdateResponseDTO();
        ApqSubscriptionInfoDTO apqSubscriptionRelation = request.getApqSubscriptionRelation();
        ApqSubscriptionRelation newApqSubscriptionRelation = subscriptionDAO.getApqSubscriptionRelationByApqSnLoginId(apqSubscriptionRelation.getLoginid(),
                apqSubscriptionRelation.getApqsn(), apqSubscriptionRelation.getBusinessUnit());
        if (request.isIsNew() && !Objects.isNull(newApqSubscriptionRelation)) {
            response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
            return response;
        } else {
            newApqSubscriptionRelation = new ApqSubscriptionRelation();
        }

        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(apqSubscriptionRelation.getLoginid());

        if(isNullorEmpty(validationResp.getMessage())){
            apqSubscriptionRelation.setWhoModified(userInfo.getLoginId());
            apqSubscriptionRelation.setDateModified(utilDAO.getDBCurrentDate());
            BeanUtils.copyProperties(apqSubscriptionRelation, newApqSubscriptionRelation);
            subscriptionDAO.saveOrUpdate(newApqSubscriptionRelation);
            newApqSubscriptionRelation = subscriptionDAO.getApqSubscriptionRelationByApqSnLoginId(apqSubscriptionRelation.getLoginid(),
                    apqSubscriptionRelation.getApqsn(), apqSubscriptionRelation.getBusinessUnit());
            apqSubscriptionRelation.setApqSubscriptionRelationPk(newApqSubscriptionRelation.getApqSubscriptionRelationPk());
            response.setApqSubscriptionRelation(apqSubscriptionRelation);
        } else {
            response.setMessage(validationResp.getMessage());
        }

        return response ;
    }

    public BaseDTO deleteApqSubscriptionRelation(ApqSubscriptionDeleteRequestDTO request) {
        BaseDTO response = new ApqSubscriptionSaveUpdateResponseDTO();
        ApqSubscriptionRelation apqSubscriptionRelationToDelete = subscriptionDAO.getApqSubscriptionRelationByApqSnLoginId(request.getLoginId(),
                request.getApqsn(), request.getBusinessUnit());

        if (Objects.isNull(apqSubscriptionRelationToDelete)) {
            response.setMessage("APQ_SUBSCRIPTION_RELATION_NOT_FOUND");
        } else {
            subscriptionDAO.deleteObject(apqSubscriptionRelationToDelete);
        }
        return response ;
    }
}