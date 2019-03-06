// LINT_TAG 4F1B1D29341BB82F57B338E08B48070B8ABFD2B1A2C5F737EAC0D9FEAB214E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionSaveRequestDTO;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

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
    
    public NcSubscriptionListResponseDTO getNcSubscriptionList(NcSubscriptionListRequestDTO req){
        NcSubscriptionListResponseDTO response = new NcSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getNcSubscriptionList(null, req));
        return response;
    }
    
    public BaseDTO updateNcSubscriptionRelation(NcSubscriptionUpdateRequestDTO req) {
        return subscriptionDAO.updateNcSubscriptionRelation(req, userInfo.getLoginId());
    }
    
    public BaseDTO saveNcSubscriptionRelation(NcSubscriptionSaveRequestDTO req) {
        req.getRelation().setWhoModified(userInfo.getLoginId());
        req.getRelation().setDateModified(utilDAO.getDBCurrentDate());
        return subscriptionDAO.saveNcSubscriptionRelation(req.getRelation());
    }
    
    public BaseDTO deleteNcSubscriptionRelation(NcSubscriptionDeleteRequestDTO req) {
        return subscriptionDAO.deleteNcSubscriptionRelation(req);
    }
    
    public CaSubscriptionListResponseDTO getCaSubscriptionList(CaSubscriptionListRequestDTO req){
        CaSubscriptionListResponseDTO response = new CaSubscriptionListResponseDTO();
        response.setSubscriptions(subscriptionDAO.getCaSubscriptionList(null, req));
        return response;
    }
    
    public BaseDTO updateCaSubscriptionRelation(CaSubscriptionUpdateRequestDTO req) {
        return subscriptionDAO.updateCaSubscriptionRelation(req, userInfo.getLoginId());
    }
    
    public BaseDTO saveCaSubscriptionRelation(CaSubscriptionSaveRequestDTO req) {
        req.getRelation().setWhoModified(userInfo.getLoginId());
        req.getRelation().setDateModified(utilDAO.getDBCurrentDate());
        return subscriptionDAO.saveCaSubscriptionRelation(req.getRelation());
    }
    
    public BaseDTO deleteCaSubscriptionRelation(CaSubscriptionDeleteRequestDTO req) {
        return subscriptionDAO.deleteCaSubscriptionRelation(req);
    }
}