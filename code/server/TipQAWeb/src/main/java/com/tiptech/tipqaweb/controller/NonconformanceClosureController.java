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
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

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
      
    @RequestMapping(value = "/getNonconformanceClosureInfo", method = RequestMethod.PUT)
    public NonconformCloseResponseDTO getNonconformanceClosureInfo(@RequestBody NonconformCloseRequestDTO request){
        try{
            NonconformCloseResponseDTO response = nonconformanceClosureService.getNonconformanceClosureInfo(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformCloseResponseDTO response = new NonconformCloseResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
        
    @RequestMapping(value = "/nonconformanceClosureSave", method = RequestMethod.PUT)
    public NonconformCloseSaveResponseDTO nonconformanceClosureSave(@RequestBody NonconformCloseSaveRequestDTO request){
        try{
            NonconformCloseSaveResponseDTO response = nonconformanceClosureService.nonconformanceClosureSave(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformCloseSaveResponseDTO response = new NonconformCloseSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/nonconformanceClosureCleanup", method = RequestMethod.PUT)
    public NonconformCloseSaveResponseDTO nonconformanceClosureCleanup(@RequestBody NonconformCloseSaveRequestDTO aRequest, HttpServletRequest request){
        NonconformCloseSaveResponseDTO response = new NonconformCloseSaveResponseDTO();
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(aRequest.getLoginId());
            userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } 
        try{
            response = nonconformanceClosureService.nonconformanceClosureSave(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }          
        return response;
    }
        
    @RequestMapping(value = "/processToClose", method = RequestMethod.PUT)
    public NonconformProcessToCloseResponseDTO processToClose(@RequestBody NonconformProcessToCloseRequestDTO request){
        try{
            NonconformProcessToCloseResponseDTO response = nonconformanceClosureService.processToClose(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformProcessToCloseResponseDTO response = new NonconformProcessToCloseResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/nonconformanceCheckTaskIsComplete", method = RequestMethod.PUT)
    public boolean nonconformanceCheckTaskIsComplete(@RequestBody NonconformProcessToCloseRequestDTO params){
        boolean response = false;
        try{
            response = nonconformanceClosureService.nonconformanceCheckTaskIsComplete(params);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
        return response;
    }
}
