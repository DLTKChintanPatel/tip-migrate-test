// LINT_TAG 785C408EC887FC79D0D4B827322B23151956BC94C00EE6625BB51CC60C47C36B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "CountryCodeDAO")
@Transactional
public class CountryCodeDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(CountryCodeDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GCountryCode> getCountryCodeList(String countryCode, String countryName) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(countryCode)){
            if(countryCode.contains("%") || countryCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "countryCode", countryCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "countryCode", countryCode));
            }
        }
        if(!StringHelper.isNullorEmpty(countryName)){
            if(countryName.contains("%") || countryName.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "countryName", countryName));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "countryName", countryName));
            }
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "countryCode"));

        return queryList(GCountryCode.class, conditions, orders);
    }
    
    public GCountryCode getCountryCode(String countryCodeName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "countryCode", countryCodeName));
        return querySingle(GCountryCode.class, conditions);
    }
    
    public List<GCountryCode> getCountryCodeList(String countryCode, String countryName, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(countryCode)){
            if(countryCode.contains("%") || countryCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "countryCode", countryCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "countryCode", countryCode));
            }
        }
        if(!StringHelper.isNullorEmpty(countryName)){
            if(countryName.contains("%") || countryName.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "countryName", countryName));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "countryName", countryName));
            }
        }
        if(!StringHelper.isNullorEmpty(rStatus)) {
            if(rStatus.contains("%") || rStatus.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "RStatus", rStatus));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
            }
        }
        return queryList(GCountryCode.class, conditions);
    }
    
    public boolean saveOrUpdateCountryCode(GCountryCode gCountryCode, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew) {
                session.save(gCountryCode);
            } else {
                session.update(gCountryCode);
            }
            
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }

    public List<GCountryCode> getGCountryCodeList(List<String> codeList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "countryCode", codeList));
        return queryList(GCountryCode.class, conditions);
    }
}
