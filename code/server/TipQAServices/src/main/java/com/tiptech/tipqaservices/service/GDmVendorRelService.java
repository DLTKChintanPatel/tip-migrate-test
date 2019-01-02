/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
@Service(value = "GDmVendorRelService")
@Scope("singleton")
public class GDmVendorRelService {

    final static Logger logger = LogManager.getLogger(GDmVendorRelService.class);

    @Autowired
    private GDmVendorRelDAO gDmVendorRelDAO;
    
    @Autowired
    GVendorDAO gVendorDAO;

    public ResultDTO saveOrUpdateGDmVendorRel(GDmVendorRelRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        GDmVendorRel gDmVendorRel = null;

        for (GDmVendorRel gDmVendorRelObj : req.getDmVendorRelList()) {
            gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel(req.getDmsn(), gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getSiteCode(), gDmVendorRelObj.getBusinessUnit());
            if (gDmVendorRel != null && gDmVendorRelObj.getGDmVendorRelPk() == 0) {
                response.setMessage("DUPLICATE_SUPPLIER");
                return response;
            } else {
                if(!StringHelper.isNullorEmpty(gDmVendorRelObj.getSupplier())){
                  GVendor vednor  = gVendorDAO.getGVendor(gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getBusinessUnit());
                  if(vednor == null){
                   response.setMessage("SUPPLIER_IS_NOT_VALID");
                   return response;
                  }
                }
                gDmVendorRelObj.setDmsn(req.getDmsn());
                gDmVendorRelDAO.saveGDmVendorRel(gDmVendorRelObj);
                success = gDmVendorRelObj.getGDmVendorRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }

    public ResultDTO deleteGDmVendorRel(GDmVendorRel req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //GDmVendorRel gDmVendorRel = new GDmVendorRel();
        //PropertyHelper.copyProperties(req, gDmVendorRel);
        isDeleted = gDmVendorRelDAO.deleteGDmVendorsRel(req);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

}
