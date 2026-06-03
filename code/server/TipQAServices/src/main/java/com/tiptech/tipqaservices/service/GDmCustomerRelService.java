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
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dto.DmCustomersDTO;
import java.util.Set;
import java.util.HashSet;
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

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private com.tiptech.tipqadatamodel.dao.DmNotificationDAO dmNotificationsDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    public ResultDTO saveOrUpdateCustomerRel(GDmCustomerRelRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        GDmCustomerRel gDmCustomerRel = null;
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());

        for (GDmCustomerRel gDmCustomerRelObj : req.getDmCustomerRelList()) {
            boolean isNew = (gDmCustomerRelObj.getDmDocumentPk() == 0);

            if(gDmCustomerRelObj.getSiteId()>0){
                GCustomerSites customerSites  = gDmCustomerRelDAO.getValidCustomer(gDmCustomerRelObj.getSiteId(),gDmCustomerRelObj.getBusinessUnit());
                if(customerSites == null){
                    response.setMessage("INVALID_CUSTOMER");
                    return response;
                }
            }

            GCustomer customer = StringHelper.isNullorEmpty(gDmCustomerRelObj.getCustomer()) ? null : customerDAO.getCustomerRecord(gDmCustomerRelObj.getCustomer(), businessUnitList);
            if(customer == null){
                response.setMessage("INVALID_CUSTOMER");
                return response;
            }

            // These 2 lines need to be here before the query. Otherwise, hibernate will throw TransientObjectException.
            gDmCustomerRelObj.setgCustomerPk(customer.getGCustomerPk());
            gDmCustomerRelObj.setDmDocumentPk(req.getDmDocumentPk());
            gDmCustomerRel = gDmCustomerRelDAO.getGDmCustomerRel(
                    gDmCustomerRelObj.getgDmCustomerRelId().getDmDocument(),
                    gDmCustomerRelObj.getSiteId(),
                    gDmCustomerRelObj.getgDmCustomerRelId().getgCustomer(),
                    gDmCustomerRelObj.getBusinessUnit()
            );
            if (gDmCustomerRel != null && isNew) {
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
            List<DmNotifications> dmNotifications =  updateNotificationGridForGDmCustomerRel(req, gDmCustomerRelObj);
            response.setDmNotifications(dmNotifications);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            
        }
        return response;
    }

    public ResultDTO deleteGDmCustomerRel(GDmCustomerRel req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
//        GDmCustomerRel gDmCustomerRel = new GDmCustomerRel();
//        com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties(req, gDmCustomerRel); // todo need to remove few varibales for copying orginal bean
        // The grid row for a customer added in the current session (via the Find Form) carries no
        // gCustomerPk, so the delete would key on G_CUSTOMER_PK = 0 and remove nothing. Resolve the PK
        // from the customer number here, mirroring the save path (saveOrUpdateCustomerRel).
        if (req.getgCustomerPk() <= 0 && !StringHelper.isNullorEmpty(req.getCustomer())) {
            List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
            GCustomer customer = customerDAO.getCustomerRecord(req.getCustomer(), businessUnitList);
            if (customer != null) {
                req.setgCustomerPk(customer.getGCustomerPk());
            }
        }
        isDeleted = gDmCustomerRelDAO.deleteGDmCustomersRel(req);
        if (isDeleted) {
            response.setSuccess(true);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } else {
            response.setSuccess(false);
            response.setMessage("DELETE_FAILED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public List<DmNotifications> updateNotificationGridForGDmCustomerRel(GDmCustomerRelRequestDTO req,  GDmCustomerRel gDmCustomerRel) throws Exception, Throwable {
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);
        //From the process flow, we are adding records for associated customer when document is processed from WA to WR status
        //Here we are addressing a scenario  when user associates a new customer when document status is already WR or REL
        //for WR and REL we need to update notification grid but only send out emails when document status is REL
        if (dmDocument.getDmStatus().equals("REL") || dmDocument.getDmStatus().equals("WR")) {

            DmCustomersDTO dmCustomersDTO = new DmCustomersDTO(gDmCustomerRel);

            DmCustomersDTO[] customers = {dmCustomersDTO};
            List<DmNotifications> notificationList = dmDocumentService.getDmWrNotificationList(dmDocument.getDmTypeCode(),
                    dmDocument.getDmsn(), dmDocument.getDocRev(), req.getBusinessUnit(),
                    dmDocument.getDeptNumber(), null, customers);
            for (DmNotifications note : notificationList) {
                DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                        note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                if (isNull(exst)) {
                    dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                }
            }

            //Add corresponding loginId/approval group record only when user have added customer after document is released
            // Only send email if the document is released
            if(dmDocument.getDmStatus().equals("REL")) {
            List<DmNotifications> dmNotificationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                    dmDocument.getBusinessUnit(), dmDocument.getDmsn());
            List<DmNotifications> updatedDmNotificationList = dmDocumentService.getDmRelNotificationList(dmNotificationsList);
            for(DmNotifications note : updatedDmNotificationList) {
                DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                        note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                if(isNull(exst)) {
                    dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                }
            }

                dmNotificationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                        dmDocument.getBusinessUnit(), dmDocument.getDmsn());
                Set<String> notifiedLogins = new HashSet<>();
                for(DmNotifications dmNotification: dmNotificationsList){
                    notificationTemplateService.writeEmailRecordForDm(dmDocument,
                            dmType.getDmTypeExt().getNotiTempltReassigned(), "", false,
                            dmNotification.getApprovalGroup(), "", false, notifiedLogins);
                }
            }

        }
        return dmDocumentDAO.getDmNotificationsList(null, req.getBusinessUnit(), req.getDmsn());
    }

}
