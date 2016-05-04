//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.NonconformCloseRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseResponseDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseSaveRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseSaveResponseDTO;
import com.tiptech.tipqaweb.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformProcessToCloseResponseDTO;
import com.tiptech.tipqaweb.service.NonconformanceClosureService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NonconformanceClosureController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceClosureController.class);

    @Autowired
    private NonconformanceClosureService nonconformanceClosureService;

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
