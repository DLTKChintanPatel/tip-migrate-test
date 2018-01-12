/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.dto.CustomerListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CustomerListResponseDTO;
import com.tiptech.tipqaservices.dto.FindAssigneeResponseDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.service.LookupService;
import java.util.List;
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
 * @author Dhaivat
 */

@RestController(value = "LookupController")
public class LookupController {

    final static Logger logger = LogManager.getLogger(LookupController.class);

    @Autowired
    private LookupService lookupService;

    @RequestMapping(value = "/find/partNumberList", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO findPartNumbers(@RequestBody FindPartNumberRequestDTO req) throws Exception{
        FindPartNumberResponseDTO response = null;
        try {    
            response = lookupService.findPartNumberList(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/find/supplierList", method = RequestMethod.PUT)
    public @ResponseBody FindSupplierResponseDTO findSupplierList(@RequestBody FindSupplierRequestDTO req) throws Exception{
        FindSupplierResponseDTO response = null;
        try {    
            response = lookupService.findSupplierList(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindSupplierResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/find/Assignee", method = RequestMethod.PUT)
    public @ResponseBody FindAssigneeResponseDTO findAssigneeList(@RequestBody FindAssigneeRequestDTO req) throws Exception{
        FindAssigneeResponseDTO response = null;
        try {    
            response = lookupService.findAssignee(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindAssigneeResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/find/contract", method = RequestMethod.PUT)
    public @ResponseBody GetContractListRequestDTO findContractList(@RequestBody GetContractRequestDTO req) throws Exception{
        GetContractListRequestDTO response = null;
        try {    
            response = lookupService.getContractList(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GetContractListRequestDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getActiveorDeactiveCustomerList", method = RequestMethod.PUT)
    public CustomerListResponseDTO getActiveorDeactiveCustomerList(@RequestBody CustomerListRequestDTO req) {
        CustomerListResponseDTO response = null;
        try {
             response = lookupService.getActiveorDeactiveCustomerList(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CustomerListResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
