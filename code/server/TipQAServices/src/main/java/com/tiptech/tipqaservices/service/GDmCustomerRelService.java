// LINT_TAG CACE73810FB37FCA379798B1137A056698AE8815A90B30425815E51667D433B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.GDmCustomerRelDAO;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRelRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5597
 */
@Service(value = "GDmCustomerRelService")
@Scope("singleton")
public class GDmCustomerRelService {

    final static Logger logger = LogManager.getLogger(GDmCustomerRelService.class);

    @Autowired
    private GDmCustomerRelDAO gDmCustomerRelDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private CustomerDAO customerDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    public ResultDTO saveOrUpdateCustomerRel(GDmCustomerRelRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        
        //String success = "";
        GDmCustomerRel gDmCustomerRel = null;

        for (GDmCustomerRel gDmCustomerRelObj : req.getDmCustomerRelList()) {
            boolean isNew = false;
            if(gDmCustomerRelObj.getDmDocumentPk() == 0){
                isNew = true;
            }
            gDmCustomerRel = gDmCustomerRelDAO.getGDmCustomerRel(req.getDmDocumentPk(), gDmCustomerRelObj.getSiteId(), gDmCustomerRelObj.getBusinessUnit());
            if (gDmCustomerRel != null && gDmCustomerRelObj.getGDmCustomerRelPk() == 0) {
                response.setMessage("DUPLICATE_CUSTOMER");
                return response;
            } else {
                if(gDmCustomerRelObj.getSiteId()>0){
                  GCustomerSites customer  = gDmCustomerRelDAO.getValidCustomer(gDmCustomerRelObj.getSiteId(),gDmCustomerRelObj.getBusinessUnit());
                  if(customer == null){
                   response.setMessage("CUSTOMER_IS_NOT_VALID");
                   return response;
                  }
                  gDmCustomerRelObj.setCustomerPk(customer.getGCustomerSitesPk());
                } else {
                    List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
                    GCustomer customer = customerDAO.getCustomerRecord(gDmCustomerRelObj.getCustomer(), businessUnitList);
                    if(customer == null){
                        response.setMessage("CUSTOMER_IS_NOT_VALID");
                        return response;
                    }
                    gDmCustomerRelObj.setCustomerPk(customer.getGCustomerPk());
                    gDmCustomerRelObj.setGDmCustomerRelPk(customer.getGCustomerPk());
                }
                gDmCustomerRelObj.setDmDocumentPk(req.getDmDocumentPk());
                gDmCustomerRelObj.setDateModified(dateUtils.getCurrentDBDate());
                gDmCustomerRelObj.setWhoModified(userInfo.getLoginId());
                gDmCustomerRelDAO.saveGDmCustomerRel(gDmCustomerRelObj, isNew);
                //success = gDmCustomerRelObj.getGDmCustomerRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                //response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }

    public ResultDTO deleteGDmCustomerRel(GDmCustomerRel req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //GDmCustomerRel gDmCustomerRel = new GDmCustomerRel();
        //PropertyHelper.copyProperties(req, gDmCustomerRel); // todo need to remove few varibales for copying orginal bean
        isDeleted = gDmCustomerRelDAO.deleteGDmCustomersRel(req);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

}
