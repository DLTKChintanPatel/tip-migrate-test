/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDuplicateCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.SupplierCommunicationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "SupplierCommunicationController")
public class SupplierCommunicationController {
    final static Logger logger = LogManager.getLogger(SupplierCommunicationController.class);    
    
    @Autowired
    SupplierCommunicationService supplierCommunicationService;
    
    @RequestMapping(value = "/supplierCommunication/getLetterSetupList", method = RequestMethod.PUT)
    public SupplierCommunicationResponseDTO getLetterSetupList(@RequestBody BaseRequestDTO request){
        try {
            return supplierCommunicationService.getLetterSetupList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierCommunicationResponseDTO response = new SupplierCommunicationResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    } 
    
    @RequestMapping(value = "/supplierCommunication/saveLetterSetup", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO saveLetterSetup(@RequestBody SupplierCommunicationSaveRequestDTO request){
        try {
            return supplierCommunicationService.saveLetterSetup(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    } 
    
    @RequestMapping(value = "/supplierCommunication/deleteLetterSetup", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO deleteLetterSetup(@RequestBody SupplierCommunicationSaveRequestDTO request){
        try {
            return supplierCommunicationService.deleteLetterSetup(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    } 
    
    @RequestMapping(value = "/supplierCommunication/getLetterSetupDetails", method = RequestMethod.PUT)
    public SupplierCommunicationDetailResponseDTO getLetterSetupDetails(@RequestBody SupplierCommunicationDetailRequestDTO request){
        try {
            return supplierCommunicationService.getLetterSetupDetails(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierCommunicationDetailResponseDTO response = new SupplierCommunicationDetailResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    } 
    
    @RequestMapping(value = "/supplierCommunication/checkForDuplicateLetterType", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO checkForDuplicateLetterType(@RequestBody SupplierCommunicationDuplicateCheckRequestDTO request){
        try {
            return supplierCommunicationService.checkForDuplicateLetterType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    } 
}