// LINT_TAG A81C049C73DE462C89AE2B4CEC4A38612D994F4B5F73AEFC7884E7E8DD11D434
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.ApqSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.ChSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.CmSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.FmeSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.RskSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.CmSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CmSubscriptionSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmSubscriptionSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeSubscriptionSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeSubscriptionSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.RskSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.RskSubscriptionSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskSubscriptionSaveUpdateResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
            req.getRelation().setDateModified(utilDAO.getCurrentUTCDate());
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
            req.getRelation().setDateModified(utilDAO.getCurrentUTCDate());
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
        req.getRelation().setDateModified(utilDAO.getCurrentUTCDate());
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
            apqSubscriptionRelation.setDateModified(utilDAO.getCurrentUTCDate());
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

    public CmSubscriptionListResponseDTO getCmSubscriptionList(CmSubscriptionListRequestDTO request){
        CmSubscriptionListResponseDTO response = new CmSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getCmSubscriptionListByCmsn(null, request.getCmsn(),
                request.getBusinessUnit(), false));
        return response;
    }

    public CmSubscriptionSaveUpdateResponseDTO updateSaveCmSubscriptionRelation(CmSubscriptionSaveUpdateRequestDTO request) throws Exception {
        CmSubscriptionSaveUpdateResponseDTO response = new CmSubscriptionSaveUpdateResponseDTO();
        CmSubscriptionInfoDTO cmSubscriptionRelation = request.getCmSubscriptionRelation();
        CmSubscriptionRelation newCmSubscriptionRelation = subscriptionDAO.getCmSubscriptionRelationByCmSnLoginId(cmSubscriptionRelation.getLoginid(),
                cmSubscriptionRelation.getCmsn(), cmSubscriptionRelation.getBusinessUnit());
        if (request.isIsNew() && !Objects.isNull(newCmSubscriptionRelation)) {
            response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
            return response;
        } else {
            newCmSubscriptionRelation = new CmSubscriptionRelation();
        }

        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(cmSubscriptionRelation.getLoginid());

        if(isNullorEmpty(validationResp.getMessage())){
            cmSubscriptionRelation.setWhoModified(userInfo.getLoginId());
            cmSubscriptionRelation.setDateModified(utilDAO.getCurrentUTCDate());
            BeanUtils.copyProperties(cmSubscriptionRelation, newCmSubscriptionRelation);
            subscriptionDAO.saveOrUpdate(newCmSubscriptionRelation);
            newCmSubscriptionRelation = subscriptionDAO.getCmSubscriptionRelationByCmSnLoginId(cmSubscriptionRelation.getLoginid(),
                    cmSubscriptionRelation.getCmsn(), cmSubscriptionRelation.getBusinessUnit());
            cmSubscriptionRelation.setCmSubscriptionRelationPk(newCmSubscriptionRelation.getCmSubscriptionRelationPk());
            response.setCmSubscriptionRelation(cmSubscriptionRelation);
        } else {
            response.setMessage(validationResp.getMessage());
        }

        return response ;
    }

    public BaseDTO deleteCmSubscriptionRelation(CmSubscriptionDeleteRequestDTO request) {
        BaseDTO response = new CmSubscriptionSaveUpdateResponseDTO();
        CmSubscriptionRelation cmSubscriptionRelationToDelete = subscriptionDAO.getCmSubscriptionRelationByCmSnLoginId(request.getLoginId(),
                request.getCmsn(), request.getBusinessUnit());

        if (Objects.isNull(cmSubscriptionRelationToDelete)) {
            response.setMessage("CM_SUBSCRIPTION_RELATION_NOT_FOUND");
        } else {
            subscriptionDAO.deleteObject(cmSubscriptionRelationToDelete);
        }
        return response ;
    }

    public FmeSubscriptionListResponseDTO getFmeSubscriptionList(FmeSubscriptionListRequestDTO request){
        FmeSubscriptionListResponseDTO response = new FmeSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getFmeSubscriptionListByFmesn(null, request.getFmesn(),
                request.getBusinessUnit(), false));
        return response;
    }

    public FmeSubscriptionSaveUpdateResponseDTO updateSaveFmeSubscriptionRelation(FmeSubscriptionSaveUpdateRequestDTO request) throws Exception {
        FmeSubscriptionSaveUpdateResponseDTO response = new FmeSubscriptionSaveUpdateResponseDTO();
        FmeSubscriptionInfoDTO fmeSubscriptionRelation = request.getFmeSubscriptionRelation();
        FmeSubscriptionRelation newFmeSubscriptionRelation = subscriptionDAO.getFmeSubscriptionRelationByFmeSnLoginId(fmeSubscriptionRelation.getLoginid(),
                fmeSubscriptionRelation.getFmesn(), fmeSubscriptionRelation.getBusinessUnit());
        if (request.isIsNew() && !Objects.isNull(newFmeSubscriptionRelation)) {
            response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
            return response;
        } else {
            newFmeSubscriptionRelation = new FmeSubscriptionRelation();
        }

        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(fmeSubscriptionRelation.getLoginid());

        if(isNullorEmpty(validationResp.getMessage())){
            fmeSubscriptionRelation.setWhoModified(userInfo.getLoginId());
            fmeSubscriptionRelation.setDateModified(utilDAO.getCurrentUTCDate());
            BeanUtils.copyProperties(fmeSubscriptionRelation, newFmeSubscriptionRelation);
            subscriptionDAO.saveOrUpdate(newFmeSubscriptionRelation);
            newFmeSubscriptionRelation = subscriptionDAO.getFmeSubscriptionRelationByFmeSnLoginId(fmeSubscriptionRelation.getLoginid(),
                    fmeSubscriptionRelation.getFmesn(), fmeSubscriptionRelation.getBusinessUnit());
            fmeSubscriptionRelation.setFmeSubscriptionRelationPk(newFmeSubscriptionRelation.getFmeSubscriptionRelationPk());
            response.setFmeSubscriptionRelation(fmeSubscriptionRelation);
        } else {
            response.setMessage(validationResp.getMessage());
        }

        return response ;
    }

    public BaseDTO deleteFmeSubscriptionRelation(FmeSubscriptionDeleteRequestDTO request) {
        BaseDTO response = new FmeSubscriptionSaveUpdateResponseDTO();
        FmeSubscriptionRelation fmeSubscriptionRelationToDelete = subscriptionDAO.getFmeSubscriptionRelationByFmeSnLoginId(request.getLoginId(),
                request.getFmesn(), request.getBusinessUnit());

        if (Objects.isNull(fmeSubscriptionRelationToDelete)) {
            response.setMessage("FME_SUBSCRIPTION_RELATION_NOT_FOUND");
        } else {
            subscriptionDAO.deleteObject(fmeSubscriptionRelationToDelete);
        }
        return response ;
    }

    public RskSubscriptionListResponseDTO getRskSubscriptionList(RskSubscriptionListRequestDTO request){
        RskSubscriptionListResponseDTO response = new RskSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getRskSubscriptionListByRsksn(null, request.getRsksn(),
                request.getBusinessUnit(), false));
        return response;
    }

    public RskSubscriptionSaveUpdateResponseDTO updateSaveRskSubscriptionRelation(RskSubscriptionSaveUpdateRequestDTO request) throws Exception {
        RskSubscriptionSaveUpdateResponseDTO response = new RskSubscriptionSaveUpdateResponseDTO();
        RskSubscriptionInfoDTO rskSubscriptionRelation = request.getRskSubscriptionRelation();
        RskSubscriptionRelation newRskSubscriptionRelation = subscriptionDAO.getRskSubscriptionRelationByRskSnLoginId(rskSubscriptionRelation.getLoginid(),
                rskSubscriptionRelation.getRsksn(), rskSubscriptionRelation.getBusinessUnit());
        if (request.isIsNew() && !Objects.isNull(newRskSubscriptionRelation)) {
            response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
            return response;
        } else {
            newRskSubscriptionRelation = new RskSubscriptionRelation();
        }

        validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(rskSubscriptionRelation.getLoginid());

        if(isNullorEmpty(validationResp.getMessage())){
            rskSubscriptionRelation.setWhoModified(userInfo.getLoginId());
            rskSubscriptionRelation.setDateModified(utilDAO.getCurrentUTCDate());
            BeanUtils.copyProperties(rskSubscriptionRelation, newRskSubscriptionRelation);
            subscriptionDAO.saveOrUpdate(newRskSubscriptionRelation);
            newRskSubscriptionRelation = subscriptionDAO.getRskSubscriptionRelationByRskSnLoginId(rskSubscriptionRelation.getLoginid(),
                    rskSubscriptionRelation.getRsksn(), rskSubscriptionRelation.getBusinessUnit());
            rskSubscriptionRelation.setRskSubscriptionRelationPk(newRskSubscriptionRelation.getRskSubscriptionRelationPk());
            response.setRskSubscriptionRelation(rskSubscriptionRelation);
        } else {
            response.setMessage(validationResp.getMessage());
        }

        return response ;
    }

    public BaseDTO deleteRskSubscriptionRelation(RskSubscriptionDeleteRequestDTO request) {
        BaseDTO response = new RskSubscriptionSaveUpdateResponseDTO();
        RskSubscriptionRelation rskSubscriptionRelationToDelete = subscriptionDAO.getRskSubscriptionRelationByRskSnLoginId(request.getLoginId(),
                request.getRsksn(), request.getBusinessUnit());

        if (Objects.isNull(rskSubscriptionRelationToDelete)) {
            response.setMessage("RSK_SUBSCRIPTION_RELATION_NOT_FOUND");
        } else {
            subscriptionDAO.deleteObject(rskSubscriptionRelationToDelete);
        }
        return response ;
    }
}