/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "SupplierMasterDAO")
@Transactional
public class SupplierMasterDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<SupplierListResultDTO> getSupplierList(String businessUnit, String queryRequest){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                "SELECT G_VENDOR.V_NUMBER, \n" +
                " G_VENDOR.V_NAME, \n" +
                " G_VENDOR.V_STATUS, \n" +
                " G_VENDOR.R_STATUS, \n" +
                " G_VENDOR.PARENT_V_NUMBER, \n" +
                " G_VENDOR.V_LAST_REC, \n" +
                " G_VENDOR.BUSINESS_UNIT, \n" +
                " G_VENDOR.V_LABOR_TYPE \n" +
                "FROM G_VENDOR \n" +
                "WHERE \n" + 
                " (G_VENDOR.BUSINESS_UNIT = :businessUnit)");
        
        //Must Start with and 
        if(queryRequest != null){
           sql.append(queryRequest);
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();
        List<SupplierListResultDTO> response = new ArrayList();
        for(Object item[] : queryResponse){
            SupplierListResultDTO supplier = new SupplierListResultDTO();
            supplier.setSupplier((String)item[0]);
            supplier.setSupplierName((String)item[1]);
            supplier.setSupplierStatus((String)item[2]);
            supplier.setMRPStatus((String)item[3]);
            supplier.setParentSupplierID((String)item[4]);
            supplier.setLastReceipt((Date)item[5]);
            supplier.setBusinessUnit((String)item[6]);
            supplier.setLaborType((String)item[7]);
           response.add(supplier);
        }
        

        return response;
    }
    
}
