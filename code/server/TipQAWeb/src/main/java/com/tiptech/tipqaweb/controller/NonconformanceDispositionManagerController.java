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
import com.tiptech.tipqaservices.service.NonconformanceDispositionManagerService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */

@Controller
public class NonconformanceDispositionManagerController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceDispositionManagerController.class);
    
    @Autowired
    private NonconformanceDispositionManagerService nonconformanceDispositionManagerService;
    
    @RequestMapping(value = "getDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceDispositionManagerDTO> getDispositionManagerData(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return nonconformanceDispositionManagerService.getDispositionManagerData(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<NonconformanceDispositionManagerDTO> response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            return response;
        }        
    }
    
    @RequestMapping(value = "getDispositionManagerAuditData", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceDispositionManagerDTO> getDispositionManagerAuditData(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return nonconformanceDispositionManagerService.getDispositionManagerAuditData(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<NonconformanceDispositionManagerDTO> response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            return response;
        }        
    }
    
    @RequestMapping(value = "/insertDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceDispositionManagerDTO> insertDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO aRequest){
        try{
            return nonconformanceDispositionManagerService.insertDispositionManagerData(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<NonconformanceDispositionManagerDTO> response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            return response;
        }
    }
    
    @RequestMapping(value = "/saveDispositionManagerData", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceDispositionManagerDTO> saveDispositionManagerData(@RequestBody DispositionManagerRequestDTO aRequest){
        try{
            return nonconformanceDispositionManagerService.saveDispositionManagerData(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<NonconformanceDispositionManagerDTO> response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            return response;
        }
    }
    
    @RequestMapping(value = "/updateDispositionLine", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceDispositionManagerDTO> updateDispositionLine(@RequestBody NcDispositionManagerSaveRequestDTO aRequest){
        try{
            return nonconformanceDispositionManagerService.updateDispositionLine(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<NonconformanceDispositionManagerDTO> response = new ArrayList();
            response.add(new NonconformanceDispositionManagerDTO());
            response.get(0).setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            return response;
        }
    }
    
    @RequestMapping(value = "/insertDisposition", method = RequestMethod.PUT)
    public @ResponseBody Boolean insertDisposition(@RequestBody NcDispositionManagerSaveRequestDTO aRequest){
        boolean response = false;
        try{
            response = nonconformanceDispositionManagerService.insertDisposition(aRequest);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
}
