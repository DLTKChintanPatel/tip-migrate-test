/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqaservices.dto.CustomerRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerResponseDTO;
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
    
}
