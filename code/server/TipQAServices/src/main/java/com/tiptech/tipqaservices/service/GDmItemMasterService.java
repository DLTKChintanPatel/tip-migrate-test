// LINT_TAG 510EE0B5C47220E6DA611F50C48E34A2642BBA3B6BA105F3E8C847DEC3F120BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.GDmItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartNumberRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ResultDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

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

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private SupplierMasterDAO supplierMasterDAO;

    public ResultDTO saveOrUpdateGDmItemMasterRel(GDmItemMasterRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        GDmItemMasterRel gDmItemMasterRel = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        if (dmDocument == null) {
            response.setMessage("ENTER_VALID_DOCUMENT_NUMBER");
            return response;
        }
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);

        for (GDmItemMasterRel gDmItemMasterRelObj : req.getDmItemMasterRelList()) {
            GItemMaster gItemMaster  = StringHelper.isNullorEmpty(gDmItemMasterRelObj.getPartNumber()) ? null : gDmItemMasterDAO.getValidPartNumber(gDmItemMasterRelObj.getPartNumber(), businessUnits);
            if (gItemMaster == null && !"O".equals(dmType.getPnValidate()) && !req.getWarningsAccepted()) {
                response.setMessage("INVALID_PART_NUM");
                return response;
            }
            gDmItemMasterRel = gDmItemMasterDAO.getGDmItemMasterRel(req.getDmsn(), gDmItemMasterRelObj.getPartNumber(), gDmItemMasterRelObj.getBusinessUnit());
            if (gDmItemMasterRel != null && gDmItemMasterRelObj.getGDmItemMasterRelPk() != gDmItemMasterRel.getGDmItemMasterRelPk() ) {
                response.setMessage("DUPLICATE_PART_NUMBER_EXIST");
                return response;
            } else {
                gDmItemMasterRelObj.setDmsn(req.getDmsn());
                gDmItemMasterRelObj.setDateModified(dateUtils.getCurrentUTCDate());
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

    public List<SupplierPartNumberRelDTO> getGDmItemMasterRelList(GDmItemMasterRequestDTO req) throws Exception {
        List<String> partNumberList = new ArrayList<>();
        for (GDmItemMasterRel gDmItemMasterRel : req.getDmItemMasterRelList()) {
            if (gDmItemMasterRel.getPartNumber() != null && !gDmItemMasterRel.getPartNumber().isEmpty()) {
                partNumberList.add(gDmItemMasterRel.getPartNumber());
            }
        }
        return supplierMasterDAO.getSupplierPartNumberRelList(req.getBusinessUnit(), partNumberList, req.getDmsn(), req.isDeletingAssociatedPN());
    }
    
}
