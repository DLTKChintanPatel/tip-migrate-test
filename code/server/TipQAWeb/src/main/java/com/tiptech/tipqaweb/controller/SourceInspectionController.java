/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SiInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.SiInitiateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import com.tiptech.tipqaservices.service.InspectionService;
import com.tiptech.tipqaservices.service.SourceInspectionService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Anand
 */

@RestController(value = "SourceInspectionController")
public class SourceInspectionController {
    
    @Autowired
    private SourceInspectionService sourceInspectionService;    
    
    final static Logger logger = LogManager.getLogger(SourceInspectionController.class);
    
    @RequestMapping(value = "/si/list", method = RequestMethod.PUT)
    public @ResponseBody SiListResponseDTO getSiList(@RequestBody SiListRequestDTO req){
        SiListResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiList(req);
        } catch (Exception e) {
            response = new SiListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    @RequestMapping(value = "/si/createBegin", method = RequestMethod.PUT)
    public @ResponseBody SiCreateBeginResponseDTO getSiconfig(@RequestBody SiCreateBeginRequestDTO req){
        SiCreateBeginResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiconfig(req);
        } catch (Exception e) {
            response = new SiCreateBeginResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/si/create", method = RequestMethod.PUT)
    public @ResponseBody SiCreateResponseDTO getSiList(@RequestBody SiCreateRequestDTO req){
        SiCreateResponseDTO response = null;
        try {
            response = sourceInspectionService.SiCreate(req);
        } catch (Exception e) {
            response = new SiCreateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/si/getSIRecords", method = RequestMethod.PUT)
    public @ResponseBody SiRecordsResponseDTO getSiList(@RequestBody SiRecordsRequestDTO req){
        SiRecordsResponseDTO response = null;
        try {
            response = sourceInspectionService.getSIRecord(req);
        } catch (Exception e) {
            response = new SiRecordsResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/si/getSiIdentification", method = RequestMethod.PUT)
    public @ResponseBody SiIdentificationResponseDTO getInspectionRecord(@RequestBody SiIdentificationRequestDTO req){
        SiIdentificationResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiIdentification(req);
        } catch (Exception e) {
            response = new SiIdentificationResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/si/criteriaInitiate", method = RequestMethod.PUT)
    public @ResponseBody SiInitiateResponseDTO getSiInitiationParam(@RequestBody SiInitiateRequestDTO req){
        SiInitiateResponseDTO response = null;
        try {
            response = sourceInspectionService.SiCritInitiate(req);
        } catch (Exception e) {
            response = new SiInitiateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/si/save", method = RequestMethod.PUT)
    public SaveSourceInspectionRowRequestDTO ipInspectionSave(@RequestBody SaveSourceInspectionRowRequestDTO req){
        try {
            sourceInspectionService.saveInspectionRow(req);
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage("Service failed due to unexpected exception."); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }
    
}
