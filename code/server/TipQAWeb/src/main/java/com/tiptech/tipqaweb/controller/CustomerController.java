// LINT_TAG 1134030C4C1183DDA21F51A9562BF9EF06E17C91C0D64A0204AB6585704685F7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CustomerRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultCustomerSiteResponseDTO;
import com.tiptech.tipqaservices.service.CustomerService;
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
 * @author Paul
 */
@RestController(value = "CustomerController")
public class CustomerController {
    
    final static Logger logger = LogManager.getLogger(CustomerController.class);
    
    @Autowired
    private CustomerService customerService;
    
    @RequestMapping(value = "customer/getCustomer", method = RequestMethod.PUT)
    public @ResponseBody CustomerResponseDTO getCustomer(@RequestBody CustomerRequestDTO req){
        CustomerResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = customerService.getCustomer(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new CustomerResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "customer/getCustomerDefaultSite", method = RequestMethod.PUT)
    public @ResponseBody DefaultCustomerSiteResponseDTO getCustomerDefaultSite(@RequestBody CustomerRequestDTO req){
        DefaultCustomerSiteResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = customerService.getDefaultCustomerSite(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new DefaultCustomerSiteResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
}
