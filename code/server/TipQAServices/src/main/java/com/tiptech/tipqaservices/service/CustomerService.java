// LINT_TAG 6993C7CE8B9A6479EFFEF59B210D24944491BD48D53F610C7261A7D1DAC3764A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqaservices.dto.CustomerRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultCustomerSiteResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Paul
 */
@Service(value = "CustomerService")
@Scope("singleton")
public class CustomerService {
    
    final static Logger logger = LogManager.getLogger(CustomerService.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private CustomerDAO customerDAO;
    
    
   public CustomerResponseDTO getCustomer(CustomerRequestDTO req) {
       CustomerResponseDTO response = new CustomerResponseDTO();
       
       List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       
       GCustomer cust = customerDAO.getCustomerRecord( req.getCustomerNumber(), buList );
       
       response.setCustomer( cust );
       
       return response;
   }
   
    public DefaultCustomerSiteResponseDTO getDefaultCustomerSite(CustomerRequestDTO req) {
        DefaultCustomerSiteResponseDTO response = new DefaultCustomerSiteResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GCustomer cust = customerDAO.getCustomerRecord( req.getCustomerNumber(), buList );
        response.setCustomer( cust );
        if(cust != null) {
           GCustomerSites defaultSite = customerDAO.getDefaultCustomerSite(cust.getCustomerNumber(), buList);
           response.setCustomerSite(defaultSite);
        }
        return response;
    }
    
}
