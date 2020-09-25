// LINT_TAG 564FB565C60AC4A9B1D6F65FDC31FC4FDB4B09745CD6E5A7F824398689827898
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionSaveRequestDTO;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
        return subscriptionDAO.updateChSubscriptionRelation(req, userInfo.getLoginId());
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
        response.setSubscriptions(subscriptionDAO.getApqSubscriptionListByApqsn(request.getApqsn(), request.getLoginId(),
                request.getBusinessUnit(), false));
        return response;
    }
}