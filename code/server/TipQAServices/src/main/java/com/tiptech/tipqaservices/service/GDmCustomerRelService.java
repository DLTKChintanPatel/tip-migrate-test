/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDmCustomerRelDAO;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmCustomerRelResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ResultDTO;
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

    public ResultDTO saveOrUpdateCustomerRel(GDmCustomerRelRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        GDmCustomerRel gDmCustomerRel = null;

        for (GDmCustomerRel gDmCustomerRelObj : req.getgDmCustomerRelList()) {
            gDmCustomerRel = gDmCustomerRelDAO.getGDmCustomerRel(req.getDmDocumentPk(), gDmCustomerRelObj.getSiteId(), gDmCustomerRelObj.getBusinessUnit());
            if (gDmCustomerRel != null && gDmCustomerRelObj.getGDmCustomerRelPk() == 0) {
                response.setMessage("DUPLICATE_SUPPLIER");
                return response;
            } else {
                gDmCustomerRelObj.setDmDocumentPk(req.getDmDocumentPk());
                gDmCustomerRelDAO.saveGDmCustomerRel(gDmCustomerRelObj);
                success = gDmCustomerRelObj.getGDmCustomerRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }

    public ResultDTO deleteGDmCustomerRel(GDmCustomerRelResponseDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        GDmCustomerRel gDmCustomerRel = new GDmCustomerRel();
        PropertyHelper.copyProperties(req, gDmCustomerRel); // todo need to remove few varibales for copying orginal bean
        isDeleted = gDmCustomerRelDAO.deleteGDmCustomerRel(gDmCustomerRel);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

}
