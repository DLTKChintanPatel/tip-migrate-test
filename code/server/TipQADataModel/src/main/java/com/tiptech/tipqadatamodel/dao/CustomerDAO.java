/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.dto.CustomerListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


/**
 *
 * @author rs
 */
@Repository(value = "CustomerDAO")
@Transactional
public class CustomerDAO {
    
    
    public List<GCustomer> getActiveorDeactiveCustomerList(CustomerListRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  G_CUSTOMER.*, \n");
        sql.append("    G_CUSTOMER_SITES.CITY, \n"); 
        sql.append("    G_CUSTOMER_SITES.STATE, \n");
        sql.append("    G_CUSTOMER_SITES.STATE, \n");
        sql.append("    G_CUSTOMER_SITES.CUSTOMER_NAME_2 \n");
        sql.append("    FROM G_CUSTOMER \n");
        sql.append("    LEFT JOIN G_CUSTOMER_SITES ON(G_CUSTOMER.CUSTOMER_NUMBER = G_CUSTOMER_SITES.CUSTOMER_NUMBER) \n");
        sql.append("    AND (G_CUSTOMER.BUSINESS_UNIT = G_CUSTOMER_SITES.BUSINESS_UNIT) \n");
        
        if(!StringHelper.isNullorEmpty(req.getCustomer())){
            
        }

    return null;
    }
    
    
}
