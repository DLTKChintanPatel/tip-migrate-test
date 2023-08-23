// LINT_TAG 8069176EE33A56A5E2038DCFB52A28EC195093C0691D0220B5611352ED37BFEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.DispositionManagerRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqaservices.service.NonconformanceDispositionManagerService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import java.util.ArrayList;
import java.util.List;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

/**
 *
 * @author lgh
 */
@RestController(value = "NonconformanceDispositionManagerController")
public class NonconformanceDispositionManagerController {

    final static Logger logger = LogManager.getLogger(NonconformanceDispositionManagerController.class);

    @Autowired
    private NonconformanceDispositionManagerService nonconformanceDispositionManagerService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private UserService userService;

    @Autowired
    private ServletContext context;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "getDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> getDispositionManagerData(@RequestBody NonconformanceGetRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return nonconformanceDispositionManagerService.getDispositionManagerData(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "getDispositionManagerAuditData", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> getDispositionManagerAuditData(@RequestBody NonconformanceGetRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return nonconformanceDispositionManagerService.getDispositionManagerAuditData(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/insertDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> insertDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return nonconformanceDispositionManagerService.insertDispositionManagerData(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/saveDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody
    DispositionManagerResponseDTO saveDispositionManagerData(@RequestBody DispositionManagerRequestDTO aRequest) {
        DispositionManagerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return nonconformanceDispositionManagerService.saveDispositionManagerData(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DispositionManagerResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveDispositionManagerData/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    DispositionManagerResponseDTO cleanup(@RequestBody DispositionManagerRequestDTO aRequest, HttpServletRequest request) {
        DispositionManagerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
        try {
                if (aRequest != null && aRequest.validate() && aRequest.getActionCompletedBy() != null) {
                    response = nonconformanceDispositionManagerService.saveDispositionManagerData(aRequest);
                }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DispositionManagerResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        //}
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), "", false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DispositionManagerResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DispositionManagerResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
    }else{
            throw new IllegalStateException("Unauthorized Access");
        }
        return response;
    }

    @RequestMapping(value = "/updateDispositionLine", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> updateDispositionLine(@RequestBody NcDispositionManagerSaveRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return nonconformanceDispositionManagerService.updateDispositionLine(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/insertDisposition", method = RequestMethod.PUT)
    public @ResponseBody
    Boolean insertDisposition(@RequestBody NcDispositionManagerSaveRequestDTO aRequest) {
        boolean response = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceDispositionManagerService.insertDisposition(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = false;
        }
        return response;
    }

}
