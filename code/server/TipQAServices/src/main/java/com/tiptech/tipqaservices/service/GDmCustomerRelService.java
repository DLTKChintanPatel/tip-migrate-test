// LINT_TAG 7F7E8C56A6EBC5DC2629A81A885F3FE5C6D4326C1289987CD895CADF86E54F49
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
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import static java.util.Objects.isNull;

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

            if(gDmCustomerRelObj.getSiteId()>0){
              GCustomerSites customerSites  = gDmCustomerRelDAO.getValidCustomer(gDmCustomerRelObj.getSiteId(),gDmCustomerRelObj.getBusinessUnit());
              if(customerSites == null){
                   response.setMessage("INVALID_CUSTOMER");
                   return response;
              }
            }
            List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
            GCustomer customer = StringHelper.isNullorEmpty(gDmCustomerRelObj.getCustomer()) ? null : customerDAO.getCustomerRecord(gDmCustomerRelObj.getCustomer(), businessUnitList);
            if(customer == null){
                response.setMessage("INVALID_CUSTOMER");
                return response;
            }
            gDmCustomerRelObj.setgCustomerPk(customer.getGCustomerPk());
            gDmCustomerRelObj.setDmDocumentPk(req.getDmDocumentPk());


            gDmCustomerRel = gDmCustomerRelDAO.getGDmCustomerRel(gDmCustomerRelObj.getgDmCustomerRelId().getDmDocument(), gDmCustomerRelObj.getSiteId(), gDmCustomerRelObj.getgDmCustomerRelId().getgCustomer(), gDmCustomerRelObj.getBusinessUnit());
            if (gDmCustomerRel != null && gDmCustomerRelObj.getDmDocumentPk()== 0) {
                response.setMessage("WARRING_DUPLICATE_CUSTOMER_RECORD");
                return response;
            } 

            gDmCustomerRelObj.setDateModified(dateUtils.getCurrentUTCDate());
            gDmCustomerRelObj.setWhoModified(userInfo.getLoginId());
            if(StringHelper.isNullorEmpty(gDmCustomerRelObj.getNotification())){
                gDmCustomerRelObj.setNotification("T");
            }
            gDmCustomerRelDAO.saveGDmCustomerRel(gDmCustomerRelObj, isNew);
            //success = gDmCustomerRelObj.getGDmCustomerRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
            //response.setMessage(success);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            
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
