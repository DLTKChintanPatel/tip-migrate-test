// LINT_TAG 8F383A697AE535451DDCCB8538863FE7F45F8FBDE69DD1366059210FC542B21D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDmItemMasterDAO;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRequestDTO;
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
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    public ResultDTO saveOrUpdateGDmItemMasterRel(GDmItemMasterRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        GDmItemMasterRel gDmItemMasterRel = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        for (GDmItemMasterRel gDmItemMasterRelObj : req.getDmItemMasterRelList()) {
            if (StringHelper.isNullorEmpty(gDmItemMasterRelObj.getPartNumber())) {
                response.setMessage("INVALID_PART_NUM");
                return response;
            }
            gDmItemMasterRel = gDmItemMasterDAO.getGDmItemMasterRel(req.getDmsn(), gDmItemMasterRelObj.getPartNumber(), gDmItemMasterRelObj.getBusinessUnit());
            if (gDmItemMasterRel != null && gDmItemMasterRelObj.getGDmItemMasterRelPk() == 0) {
                response.setMessage("DUPLICATE_PART_NUMBER_EXIST");
                return response;
            } else {
                GItemMaster gItemMaster  = gDmItemMasterDAO.getValidPartNumber(gDmItemMasterRelObj.getPartNumber(), businessUnits);
                if(gItemMaster == null){
                    response.setMessage("INVALID_PART_NUM");
                    return response;
                }
                gDmItemMasterRelObj.setDmsn(req.getDmsn());
                gDmItemMasterRelObj.setDateModified(dateUtils.getCurrentDBDate());
                gDmItemMasterRelObj.setWhoModified(userInfo.getLoginId());
                gDmItemMasterDAO.saveGDmItemMasterRel(gDmItemMasterRelObj);
                //response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }
    
    public ResultDTO deleteGDmItemMasterRel(GDmItemMasterRel req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //GDmItemMasterRel gDmItemMasterRel = new GDmItemMasterRel();
        //PropertyHelper.copyProperties(req, gDmItemMasterRel); // todo need to remove few varibales for copying orginal bean
        isDeleted = gDmItemMasterDAO.deleteGDmItemMastersRel(req);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }
    
}
