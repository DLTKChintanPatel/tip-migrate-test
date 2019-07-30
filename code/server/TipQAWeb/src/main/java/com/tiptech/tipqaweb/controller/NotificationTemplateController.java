// LINT_TAG 9629175A7391B45CD98094DA3FAC85BE0E90FEBA5DB6CE681EB43641CEA07B2E
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GetNotificationTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveNotificationTemplateDTO;
import com.tiptech.tipqaservices.service.NotificationTemplateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "NotificationTemplateController")
public class NotificationTemplateController {
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    NotificationTemplateService notificationTemplateService;
    
    @RequestMapping(value = "/notificationTemplate/getNotificationTemplates", method = RequestMethod.PUT)
    public @ResponseBody GetNotificationTemplateResponseDTO getNotificationTemplates(@RequestBody GetNotificationTemplateRequestDTO request) {
        GetNotificationTemplateResponseDTO response = new GetNotificationTemplateResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = notificationTemplateService.getNotificationTemplates(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/notificationTemplate/saveNotificationTemplate", method = RequestMethod.PUT)
     public @ResponseBody SaveNotificationTemplateDTO saveNotificationTemplate(@RequestBody SaveNotificationTemplateDTO request) {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        try {
            if (request != null && request.validate()) {
                response = notificationTemplateService.saveNotificationTemplate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/notificationTemplate/deleteNotificationTemplate", method = RequestMethod.PUT)
     public @ResponseBody SaveNotificationTemplateDTO deleteNotificationTemplate(@RequestBody SaveNotificationTemplateDTO request) {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        try {
            if (request != null && request.validate()) {
                response = notificationTemplateService.deleteNotificationTemplate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
