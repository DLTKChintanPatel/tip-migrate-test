// LINT_TAG D7955015FC0302D630CD3982A16F58211E3AF1EDCA2DD64412D4D6A9EE16FEA1
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import java.util.List;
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
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    public NcSubscriptionListResponseDTO getNcSubscriptionList(NcSubscriptionListRequestDTO req){
        NcSubscriptionListResponseDTO response = new NcSubscriptionListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setSubscriptions(subscriptionDAO.getNcSubscriptionList(req, businessUnits));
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
}