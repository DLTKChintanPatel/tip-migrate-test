// LINT_TAG 8069176EE33A56A5E2038DCFB52A28EC195093C0691D0220B5611352ED37BFEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.DispositionManagerRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcDispositionManagerSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDispositionManagerDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceDispositionManagerService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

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

    @RequestMapping(value = "getDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> getDispositionManagerData(@RequestBody NonconformanceGetRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                return nonconformanceDispositionManagerService.getDispositionManagerData(aRequest);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                return nonconformanceDispositionManagerService.getDispositionManagerAuditData(aRequest);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                return nonconformanceDispositionManagerService.insertDispositionManagerData(aRequest);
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
    List<NonconformanceDispositionManagerDTO> saveDispositionManagerData(@RequestBody DispositionManagerRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                return nonconformanceDispositionManagerService.saveDispositionManagerData(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/saveDispositionManagerData/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> cleanup(@RequestBody DispositionManagerRequestDTO aRequest, HttpServletRequest request) {
        List<NonconformanceDispositionManagerDTO> response = null;
        //if (aRequest.getActionCompletedBy() != null) {
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getActionCompletedBy() != null) {
                response = nonconformanceDispositionManagerService.saveDispositionManagerData(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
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
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
            response.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage(e.getMessage());
            response.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/updateDispositionLine", method = RequestMethod.PUT)
    public @ResponseBody
    List<NonconformanceDispositionManagerDTO> updateDispositionLine(@RequestBody NcDispositionManagerSaveRequestDTO aRequest) {
        List<NonconformanceDispositionManagerDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                return nonconformanceDispositionManagerService.updateDispositionLine(aRequest);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceDispositionManagerService.insertDisposition(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = false;
        }
        return response;
    }

}
