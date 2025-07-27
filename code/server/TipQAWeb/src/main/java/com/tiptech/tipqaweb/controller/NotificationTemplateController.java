// LINT_TAG 30FFC16A56FB5A93047DF3B97ADC708E7DAE227415CF657B4A19F6C920BC7200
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "NotificationTemplateController")
public class NotificationTemplateController {
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    private HttpSession httpSession;

    /*
    * This API is called from the following areas:
    * AM/APQ/CA/CH/CM/DM/FME/GT/NC/RSK/SN/TCM Notification Template
    * Notification find forms (AM/APQ/CA/CH/CM/DM/FME/GT/NC/RSK Type, SN/TCM Parameter, Interface Agents>Options, Business Unit>Interface>General, Conditional Formatting Modal)
    * */
    @RequestMapping(value = "/notificationTemplate/getNotificationTemplates", method = RequestMethod.PUT)
    public @ResponseBody GetNotificationTemplateResponseDTO getNotificationTemplates(@RequestBody GetNotificationTemplateRequestDTO request) {
        GetNotificationTemplateResponseDTO response = new GetNotificationTemplateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {
                "AMfrmAmType472", "AMfrmNotificationTemplate472", "APQfrmApqType1080", "APQfrmNotificationTemplate1080",
                "DMfrmDmType651", "DMfrmNotificationTemplate651", "CAfrmCaType416", "CAfrmNotificationTemplate416",
                "CHfrmChType506", "CHfrmNotificationTemplate506", "FMEfrmFmeType", "FMEfrmNotificationTemplate1111",
                "GTfrmGtType475", "GTfrmNotificationTemplate475", "MDfrmPlanningApprovalType953", "NCfrmNcType372",
                "NCfrmNotificationTemplate372", "RSKfrmRskType1124", "RSKfrmNotificationTemplate1124",
                "SNfrmNotificationTemplate482", "TCMfrmNotificationTemplate1010"
        };
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = notificationTemplateService.getNotificationTemplates(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is only being called from find-form components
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
        //This end-point is only being called from find-form components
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
