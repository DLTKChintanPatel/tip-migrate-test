/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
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
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<FindFormCustomerResponseDTO> getCustomerList(FindFormCustomerRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  G_CUSTOMER.CUSTOMER_NUMBER, G_CUSTOMER.CUSTOMER_NAME,  G_CUSTOMER_SITES.CUSTOMER_NAME_2,  \n");
        sql.append("    G_CUSTOMER_SITES.CITY, \n"); 
        sql.append("    G_CUSTOMER_SITES.STATE, \n");
        sql.append("    G_CUSTOMER_SITES.COUNTRY, \n");
        sql.append("    G_CUSTOMER_SITES.HOST_ADDRESS_ID, \n");
        sql.append("    G_CUSTOMER.BUSINESS_UNIT \n");
        sql.append("    FROM G_CUSTOMER \n");
        sql.append("    LEFT JOIN G_CUSTOMER_SITES ON(G_CUSTOMER.CUSTOMER_NUMBER = G_CUSTOMER_SITES.CUSTOMER_NUMBER) \n");
        sql.append("    AND (G_CUSTOMER.BUSINESS_UNIT = G_CUSTOMER_SITES.BUSINESS_UNIT) \n");
        sql.append("    WHERE  G_CUSTOMER.BUSINESS_UNIT IN (:businessUnit) AND G_CUSTOMER.R_STATUS = 'A' \n");
        
        if(!StringHelper.isNullorEmpty(req.getCustomer())){
            if(req.getCustomer().contains("%")){
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NUMBER like :customer) \n");
            }
            else{
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NUMBER = :customer) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerName())){
            if(req.getCustomerName().contains("%")){
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NAME like :customerName) \n");
            }
            else{
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NAME = :customerName) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerName2())){
            if(req.getCustomerName2().contains("%")){
                sql.append("  AND (G_CUSTOMER_SITES.CUSTOMER_NAME_2 like :customerName2) \n");
            }
            else{
                sql.append("  AND (G_CUSTOMER_SITES.CUSTOMER_NAME_2 = :customerName2) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCity())){            
            if(req.getCity().contains("%")){
                sql.append("  AND (G_CUSTOMER_SITES.CITY like :city) \n");
            }
            else{            
                sql.append("  AND (G_CUSTOMER_SITES.CITY = :city) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getState())){
            if(req.getState().contains("%")){
                sql.append("  AND (G_CUSTOMER_SITES.STATE like :state) \n");
            }
            else{              
                sql.append("  AND (G_CUSTOMER_SITES.STATE = :state) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCountry())){
            if(req.getCountry().contains("%")){
                sql.append("  AND (G_CUSTOMER_SITES.COUNTRY like :country) \n");
            }
            else{             
                sql.append("  AND (G_CUSTOMER_SITES.COUNTRY = :country) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getHostAddressId())){
            if(req.getHostAddressId().contains("%")){
                sql.append("  AND (G_CUSTOMER_SITES.HOST_ADDRESS_ID like :hostAddressId) \n");
            }
            else{ 
                sql.append("  AND (G_CUSTOMER_SITES.HOST_ADDRESS_ID = :hostAddressId) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getAppliesToFracas())){
            sql.append("  AND (G_CUSTOMER.APPLIES_TO_FRACAS = :appliesToFracas) \n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnitList);
        
        if(!StringHelper.isNullorEmpty(req.getCustomer())){
            query.setParameter("customer", req.getCustomer());
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerName())){
            query.setParameter("customerName", req.getCustomerName());
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerName2())){
            query.setParameter("customerName2", req.getCustomerName2());
        }
        if(!StringHelper.isNullorEmpty(req.getCity())){
            query.setParameter("city", req.getCity());
        }
        if(!StringHelper.isNullorEmpty(req.getState())){
            query.setParameter("state", req.getState());
        }
        if(!StringHelper.isNullorEmpty(req.getCountry())){
            query.setParameter("country", req.getCountry());
        }
        if(!StringHelper.isNullorEmpty(req.getHostAddressId())){
            query.setParameter("hostAddressId", req.getHostAddressId());
        }
        if(!StringHelper.isNullorEmpty(req.getAppliesToFracas())){
            query.setParameter("appliesToFracas", req.getAppliesToFracas());
        }
        
        List<Object[]> queryList = query.list();
        
        List<FindFormCustomerResponseDTO> response = new ArrayList<>();
        for(Object[] element : queryList){
            FindFormCustomerResponseDTO record = new FindFormCustomerResponseDTO(element);
            response.add(record);
        }

        return response;
    }
    
    public GCustomer getCustomerRecord(String customerNumber, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomerRecord(customerNumber, buList, session);
    }

    public GCustomer getCustomerRecord(String customerNumber, List<String> buList, Session session) {
        Criteria ca = session.createCriteria(GCustomer.class);
        ca.add(Restrictions.in("businessUnit", buList));
        ca.add(Restrictions.eq("customerNumber", customerNumber));
        GCustomer customerRecord = (GCustomer)ca.uniqueResult();
        return customerRecord;
    }
    
    
}
