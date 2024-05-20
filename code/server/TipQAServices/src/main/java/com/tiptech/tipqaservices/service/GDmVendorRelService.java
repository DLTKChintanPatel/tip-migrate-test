// LINT_TAG 677CCC2281B87D9F44597C51718855D0B1E4B21C8C8B07A2E48D930C9D614952
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestFromSmDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private SrSetupDAO srSetupDAO;

    public GDmVendorRelResponseDTO saveOrUpdateGDmVendorRel(GDmVendorRelRequestDTO req) throws Exception, Throwable {
        GDmVendorRelResponseDTO response = new GDmVendorRelResponseDTO();
        String success = "";
        GDmVendorRel gDmVendorRel = null;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        response.setMessage("DEFAULT_MESSAGE");
        for (GDmVendorRel gDmVendorRelObj : req.getDmVendorRelList()) {
            GVendor vednor = StringHelper.isNullorEmpty(gDmVendorRelObj.getSupplier()) ? null : gVendorDAO.getGVendor(gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getBusinessUnit());
            if(vednor == null){
                response.setMessage("SUPPLIER_IS_NOT_VALID");
                return response;
            }
            SrSetup srSetup = srSetupDAO.getActiveCategory( vednor.getSrCategory(), vednor.getBusinessUnit() );
            if( req.getAutoAssociateSuppliers() != null && req.getAutoAssociateSuppliers() && !srSetup.getIntegrateSmPartStatusDm().equals("T")) {
                continue;
            }
            if (StringHelper.isNullorEmpty(gDmVendorRelObj.getSiteCode())) {
                if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                    response.setMessage("SITE_CODE_IS_NOT_VALID");
                    return response;
                } else {
                    gDmVendorRelObj.setSiteCode(userInfo.getDefaultSiteCode());
                }
            }
            gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel(req.getDmsn(), gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getSiteCode(), gDmVendorRelObj.getBusinessUnit());
            if (gDmVendorRel != null && gDmVendorRelObj.getGDmVendorRelPk() == 0) {
                if (req.getIgnoreDuplicate()) {
                    continue;
                }
                response.setMessage("DUPLICATE_SUPPLIER");
                return response;
            } else {
                gDmVendorRelObj.setDmsn(req.getDmsn());
                gDmVendorRelObj.setWhoModified(userInfo.getLoginId());
                gDmVendorRelObj.setDateModified(dateUtils.getCurrentUTCDate());
                if(StringHelper.isNullorEmpty(gDmVendorRelObj.getNotification())){
                    gDmVendorRelObj.setNotification("T");
                }
                long latestRevision = gVendorDAO.getMaxSupplierRevision(vednor.getVNumber(), vednor.getBusinessUnit());
                gDmVendorRelDAO.saveGDmVendorRel(gDmVendorRelObj, latestRevision);
                success = gDmVendorRelObj.getGDmVendorRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel(req.getDmsn(), gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getSiteCode(), gDmVendorRelObj.getBusinessUnit());
                response.setDmVendorRel(gDmVendorRel);
            }
        }
        return response;
    }

    public BaseDTO saveOrUpdateGDmVendorRelFromSm(GDmVendorRelRequestFromSmDTO req) throws Exception, Throwable {
        BaseDTO response = new BaseDTO();
        GVendor vendor = gVendorDAO.getGVendor(req.getSupplier(), req.getBusinessUnit());
        for (GDmVendorRel gDmVendorRelObj : req.getDmVendorRelList()) {
            gDmVendorRelObj.setWhoModified(userInfo.getLoginId());
            gDmVendorRelObj.setDateModified(dateUtils.getCurrentUTCDate());
            long latestRevision = gVendorDAO.getMaxSupplierRevision(vendor.getVNumber(), vendor.getBusinessUnit());
            gDmVendorRelDAO.saveGDmVendorRel(gDmVendorRelObj, latestRevision);
        }
        response.setMessage("RECORD_SAVE");
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        return response;
    }

    public ResultDTO deleteGDmVendorRel(GDmVendorRel req) {
        ResultDTO response = new ResultDTO();
        GDmVendorRel gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel( req.getDmsn(),
                req.getSupplier(),
                req.getSiteCode(),
                req.getBusinessUnit() );
        long latestRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplier(), req.getBusinessUnit());
        boolean isDeleted = gDmVendorRelDAO.deleteGDmVendorRel(gDmVendorRel, latestRevision, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate());
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

}
