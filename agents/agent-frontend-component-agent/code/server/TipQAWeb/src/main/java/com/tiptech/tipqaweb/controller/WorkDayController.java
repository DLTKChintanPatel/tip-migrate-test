// LINT_TAG 96C32B8845CB64C0BC2C42EB478EFEC1A04DC698A072DA6EDB85C8FF300A1653
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DateRangeRequestDTO;
import com.tiptech.tipqaservices.dto.DateRequestDTO;
import com.tiptech.tipqaservices.dto.DateResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.WorkDayRequestDTO;
import com.tiptech.tipqaservices.dto.WorkDaysNewRequestDTO;
import com.tiptech.tipqaservices.dto.WorkDaysResponseDTO;
import com.tiptech.tipqaservices.service.WorkDaysService;
import com.tiptech.tipqaservices.util.NextDateInRange;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "WorkDayController")
public class WorkDayController {

    final static Logger logger = LogManager.getLogger(WorkDayController.class);

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private WorkDaysService workDaysService;

    @Autowired
    private HttpSession httpSession;
   
    @RequestMapping(value = "/getNextDateInRange", method = RequestMethod.PUT)
    public DateResponseDTO getNextDateInRange(@RequestBody DateRequestDTO request) {
        DateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDiscrepancy336", "CAfrmCaProcess1", "SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = new DateResponseDTO();
                    Date nextDate = nextDateInRange.getNextDateInRange(request.getIndexDate(), request.getOffset(), request.getBusinessUnit());
                    if (request.getIndexDate().compareTo(nextDate) == 0) {
                        nextDate = dateUtils.addDay(request.getIndexDate(), request.getOffset());
                    }
                    response.setNextDateInRange(nextDate);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "workday/getWorkDays", method = RequestMethod.PUT)
    public WorkDaysResponseDTO getWorkDays(@RequestBody DateRangeRequestDTO req) {
        WorkDaysResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkDays332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workDaysService.getWorkDays(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkDaysResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "workday/deleteWorkDay", method = RequestMethod.PUT)
    public SuccessDTO deleteWorkDay(@RequestBody WorkDayRequestDTO req) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkDays332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workDaysService.deleteWorkDay(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "workday/saveWorkDay", method = RequestMethod.PUT)
    public SuccessDTO saveWorkDay(@RequestBody WorkDayRequestDTO req) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkDays332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workDaysService.saveWorkDay(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "workday/newWorkDays", method = RequestMethod.PUT)
    public WorkDaysResponseDTO newWorkDays(@RequestBody WorkDaysNewRequestDTO req) {
        WorkDaysResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkDays332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workDaysService.newWorkDays(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkDaysResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
