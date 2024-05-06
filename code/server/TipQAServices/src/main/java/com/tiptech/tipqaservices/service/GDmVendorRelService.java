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
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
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
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.domain.DmDocument;

import static java.util.Objects.isNull;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqadatamodel.dao.DmNotificationDAO;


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
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private DmNotificationDAO dmNotificationsDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    public GDmVendorRelResponseDTO saveOrUpdateGDmVendorRel(GDmVendorRelRequestDTO req) throws Exception, Throwable {
        GDmVendorRelResponseDTO response = new GDmVendorRelResponseDTO();
        String success = "";
        GDmVendorRel gDmVendorRel = null;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());

        for (GDmVendorRel gDmVendorRelObj : req.getDmVendorRelList()) {
            GVendor vednor = StringHelper.isNullorEmpty(gDmVendorRelObj.getSupplier()) ? null : gVendorDAO.getGVendor(gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getBusinessUnit());
            if(vednor == null){
                response.setMessage("SUPPLIER_IS_NOT_VALID");
                return response;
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
                response.setMessage("DUPLICATE_SUPPLIER");
                return response;
            } else {
                gDmVendorRelObj.setDmsn(req.getDmsn());
                gDmVendorRelObj.setWhoModified(userInfo.getLoginId());
                gDmVendorRelObj.setDateModified(dateUtils.getCurrentUTCDate());
                if (StringHelper.isNullorEmpty(gDmVendorRelObj.getNotification())) {
                    gDmVendorRelObj.setNotification("T");
                }
                long latestRevision = gVendorDAO.getMaxSupplierRevision(vednor.getVNumber(), vednor.getBusinessUnit());
                gDmVendorRelDAO.saveGDmVendorRel(gDmVendorRelObj, latestRevision);
                success = gDmVendorRelObj.getGDmVendorRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel(req.getDmsn(), gDmVendorRelObj.getSupplier(), gDmVendorRelObj.getSiteCode(), gDmVendorRelObj.getBusinessUnit());
                response.setDmVendorRel(gDmVendorRel);

                java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> dmNotifications =  updateNotificationGridForGDmVendorRel(req, gDmVendorRel);
                response.setDmNotifications(dmNotifications);
            }
        }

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

    public java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> updateNotificationGridForGDmVendorRel(GDmVendorRelRequestDTO req, GDmVendorRel gDmVendorRel) throws Exception, Throwable {
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        java.util.List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        com.tiptech.tipqadatamodel.domain.DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);
        if (dmDocument != null && !dmDocument.getDmStatus().equals("OBS") && !dmDocument.getDmStatus().equals("VD")) {

            com.tiptech.tipqadatamodel.dto.DmSupplierDTO dmSupplierDTO = new com.tiptech.tipqadatamodel.dto.DmSupplierDTO(gDmVendorRel);

            com.tiptech.tipqadatamodel.dto.DmSupplierDTO[] suppliers = {dmSupplierDTO};
            java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> notificationList = dmDocumentService.getDmWrNotificationList(dmDocument.getDmTypeCode(),
                    dmDocument.getDmsn(), dmDocument.getDocRev(), req.getBusinessUnit(),
                    dmDocument.getDeptNumber(), suppliers, null);
            for (com.tiptech.tipqadatamodel.domain.DmNotifications note : notificationList) {
                com.tiptech.tipqadatamodel.domain.DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                        note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                if (isNull(exst)) {
                    dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                }
            }

            java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> dmNotificationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                    dmDocument.getBusinessUnit(), dmDocument.getDmsn());
            java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> updatedDmNotificationList = dmDocumentService.getDmRelNotificationList(dmNotificationsList);
            for(com.tiptech.tipqadatamodel.domain.DmNotifications note : updatedDmNotificationList) {
                com.tiptech.tipqadatamodel.domain.DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                        note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                if(isNull(exst)) {
                    dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                }
            }
            dmNotificationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                    dmDocument.getBusinessUnit(), dmDocument.getDmsn());
            java.util.Set<String> notifiedLogins = new java.util.HashSet<>();
            for(com.tiptech.tipqadatamodel.domain.DmNotifications dmNotification: dmNotificationsList){
                notificationTemplateService.writeEmailRecordForDm(dmDocument,
                        dmType.getDmTypeExt().getNotiTempltReassigned(), "", false,
                        dmNotification.getApprovalGroup(), "", false);
                notifiedLogins.add(dmNotification.getApprovalGroup());
            }
        }
        return dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(), req.getBusinessUnit(), req.getDmsn());
    }

}
