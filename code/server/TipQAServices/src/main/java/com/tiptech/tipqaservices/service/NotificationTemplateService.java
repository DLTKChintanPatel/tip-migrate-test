// LINT_TAG 329874D0112AEEE0B31AAB92C24EF4177F2036E80431594A50A39F3D0B10D20E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveNotificationTemplateDTO;
import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NotificationTemplateService")
@Scope("singleton")
public class NotificationTemplateService {

    final static Logger logger = LogManager.getLogger(InterfaceService.class);

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    public GetNotificationTemplateResponseDTO getNotificationTemplates(GetNotificationTemplateRequestDTO request) {
        GetNotificationTemplateResponseDTO response = new GetNotificationTemplateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        response.setNotificationTemplateList(notificationTemplateDAO.getNotificationTemplates(request.getModuleType(), businessUnitList));
        return response;
    }

    public SaveNotificationTemplateDTO saveNotificationTemplate(SaveNotificationTemplateDTO request) throws SQLException, InvalidParameterException, IOException {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(),
                template.getModuleType(),
                businessUnitList);
        if (template.getgNotificationTemplatePk() == 0 && existingTemplate != null) {
            response.setMessage("A_DUPLICATE_NOTIFICATION_TEMPLATE_EXISTS_PLEASE_REENTER");
        } else {
            template.setDateRevised(dateUtils.getCurrentDBDate());
            template.setRevisedBy(userInfo.getLoginId());
            if(request.isContentEdited()) {
                template.setContentText(request.getContent());
            }
            notificationTemplateDAO.saveNotificationTemplate(template);
            response.setTemplate(notificationTemplateDAO.getNotificationTemplate(
                    template.getDescription(),
                    template.getModuleType(),
                    businessUnitList));
        }
        return response;
    }

    public SaveNotificationTemplateDTO deleteNotificationTemplate(SaveNotificationTemplateDTO request) {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(),
                template.getModuleType(),
                businessUnitList);
        if(template.getgNotificationTemplatePk() > 0 && existingTemplate != null) {
            boolean isRelatedToRecordType = false;
            String relatedModuleType = "";
            String relatedRecordType = "";
            switch(template.getModuleType()) {
                case "DM":
                    relatedModuleType = "DM";
                    relatedRecordType = notificationTemplateDAO.getDmRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "NC":
                    relatedModuleType = "NC";
                    relatedRecordType = notificationTemplateDAO.getNcRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CH":
                    relatedModuleType = "CH";
                    relatedRecordType = notificationTemplateDAO.getCcRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CA":
                    relatedModuleType = "CA";
                    relatedRecordType = notificationTemplateDAO.getCARecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                default:
                    break;
            }
            // TODO: check for ModuleType = CH, CA
            if(isRelatedToRecordType) {
                response.setMessage("THIS_NOTIFICATION_TEMPLATE_IS_USED_IN_THE_FOLLOWING_MODULETYPE_TYPES_RECORDTYPE_CANNOT_DELETE");
                response.setModuleType(relatedModuleType);
                response.setRecordType(relatedRecordType);
            } else {
                notificationTemplateDAO.deleteNotificationTemplate(existingTemplate);
            }
        }
        return response;
    }
}
