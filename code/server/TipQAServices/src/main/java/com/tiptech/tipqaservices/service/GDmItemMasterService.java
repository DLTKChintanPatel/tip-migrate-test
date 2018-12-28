/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDmItemMasterDAO;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRequestDTO;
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
@Service(value = "GDmItemMasterService")
@Scope("singleton")
public class GDmItemMasterService {
    
     final static Logger logger = LogManager.getLogger(GDmItemMasterService.class);

    @Autowired
    private GDmItemMasterDAO gDmItemMasterDAO;

    public ResultDTO saveOrUpdateGDmItemMasterRel(GDmItemMasterRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        GDmItemMasterRel gDmItemMasterRel = null;

        for (GDmItemMasterRel gDmItemMasterRelObj : req.getGDmItemMasterRelList()) {
            gDmItemMasterRel = gDmItemMasterDAO.getGDmItemMasterRel(req.getDmsn(), gDmItemMasterRelObj.getPartNumber(), gDmItemMasterRelObj.getBusinessUnit());
            if (gDmItemMasterRel != null && gDmItemMasterRelObj.getGDmItemMasterRelPk() == 0) {
                response.setMessage("DUPLICATE_SUPPLIER");
                return response;
            } else {
                gDmItemMasterRelObj.setDmsn(req.getDmsn());
                gDmItemMasterDAO.saveGDmItemMasterRel(gDmItemMasterRelObj);
                success = gDmItemMasterRelObj.getGDmItemMasterRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }
    
    public ResultDTO deleteGDmItemMasterRel(GDmItemMasterRelResponseDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        GDmItemMasterRel gDmItemMasterRel = new GDmItemMasterRel();
        PropertyHelper.copyProperties(req, gDmItemMasterRel); // todo need to remove few varibales for copying orginal bean
        isDeleted = gDmItemMasterDAO.deleteGDmItemMasterRel(gDmItemMasterRel);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }
    
}
