// LINT_TAG 4BC83319054C30BD1D29F38920BA3FBEB5D69A8BC49A90E3A1326D756D7BAF08
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqadatamodel.dto.TimeZoneListDTO;
import com.tiptech.tipqaservices.service.UtilService;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author aef
 */
@RestController(value = "UtilController")
@Scope("singleton")
public class UtilController {
    
    final static Logger logger = LogManager.getLogger(UtilController.class);
    
    @Autowired
    private UtilService utilService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "getCurrentDBDate", method = RequestMethod.PUT)
    public @ResponseBody
    CurrentDateResponseDTO getCurrentDBTime(){
        CurrentDateResponseDTO response = new CurrentDateResponseDTO();
        //this end-point is being called from app.component
        try {
            response = utilService.getCurrentUTCDate();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CurrentDateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
        
    }

    @RequestMapping(value = "getAllTimeZoneList", method = RequestMethod.PUT)
    public @ResponseBody TimeZoneListDTO getAllTimeZoneList() {
        TimeZoneListDTO response = new TimeZoneListDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACtsAcBumInterface487"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = utilService.getAllTimeZoneInfo();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new TimeZoneListDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
