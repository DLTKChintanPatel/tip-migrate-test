// LINT_TAG 9AE1E79A2942740DA81F8F430B22ACA422911CA3B0C9F33ED200CBEEDFC0F3EA
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NonconformCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceClosureService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;

@RestController(value = "NonconformanceClosureController")
public class NonconformanceClosureController {

    final static Logger logger = LogManager.getLogger(NonconformanceClosureController.class);

    @Autowired
    private NonconformanceClosureService nonconformanceClosureService;

    @Autowired
    private UserService userService;

    @Autowired
    private ServletContext context;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/getNonconformanceClosureInfo", method = RequestMethod.PUT)
    public NonconformCloseResponseDTO getNonconformanceClosureInfo(@RequestBody NonconformCloseRequestDTO request) {
        NonconformCloseResponseDTO response = null;
        //This end point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = nonconformanceClosureService.getNonconformanceClosureInfo(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformCloseResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nonconformanceClosureSave", method = RequestMethod.PUT)
    public NonconformCloseSaveResponseDTO nonconformanceClosureSave(@RequestBody NonconformCloseSaveRequestDTO request) {
        NonconformCloseSaveResponseDTO response = null;
        //This end point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = nonconformanceClosureService.nonconformanceClosureSave(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformCloseSaveResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nonconformanceClosureCleanup", method = RequestMethod.PUT)
    public NonconformCloseSaveResponseDTO nonconformanceClosureCleanup(@RequestBody NonconformCloseSaveRequestDTO aRequest, HttpServletRequest request) {
        NonconformCloseSaveResponseDTO response = null;
        //This end point is not being called from front-end
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformCloseSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceClosureService.nonconformanceClosureSave(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformCloseSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformCloseSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/processToClose", method = RequestMethod.PUT)
    public NonconformProcessToCloseResponseDTO processToClose(@RequestBody NonconformProcessToCloseRequestDTO request) {
        NonconformProcessToCloseResponseDTO response = null;
        //This end point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                //NonconformProcessToCloseResponseDTO response = nonconformanceClosureService.processToClose(request);
                response = nonconformanceClosureService.processToClose(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //NonconformProcessToCloseResponseDTO response = new NonconformProcessToCloseResponseDTO();
            response = new NonconformProcessToCloseResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nonconformanceCheckTaskIsComplete", method = RequestMethod.PUT)
    public boolean nonconformanceCheckTaskIsComplete(@RequestBody NonconformProcessToCloseRequestDTO params) {
        //This end point is not being called from front-end
        boolean response = false;
        try {
            if (params != null && params.validate()) {
                response = nonconformanceClosureService.nonconformanceCheckTaskIsComplete(params);
            }
        } catch (Exception e) {
            //e.printStackTrace();
            logger.error(e.getMessage(), e);
            response = false;
        }
        return response;
    }
}
