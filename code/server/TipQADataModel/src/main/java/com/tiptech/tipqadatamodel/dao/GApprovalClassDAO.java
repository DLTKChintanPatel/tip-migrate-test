// LINT_TAG 6DDA90939B04DF49E87BD92C6065DF89B7536FD6D45A14BCD45D05775D7FDFB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAppClass;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GApprovalClassDAO")
@Transactional
public class GApprovalClassDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
        
    public List<GAppClass> getSurveyApprovalClasses(List<String> businessUnitList, String rStatus, String appClass, String appDescription) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(StringUtils.isNotEmpty(rStatus) && "A".equals(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        } else if (StringUtils.isNotEmpty(rStatus) && "I".equals(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        }
        if(!StringHelper.isNullorEmpty(appClass)){
            if(appClass.contains("%") || appClass.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "appClass", appClass));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "appClass", appClass));
            }
        }
        if(!StringHelper.isNullorEmpty(appDescription)){
            if(appDescription.contains("%") || appDescription.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "appDescription", appDescription));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "appDescription", appDescription));
            }
        }
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "appClass"));
        return queryList(GAppClass.class, conditions, orders);
    }
    
    
    public GAppClass getSurveyApprovalClass(String approvalClass, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "appClass", approvalClass));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GAppClass surveyApprovalClasses = querySingle(GAppClass.class, conditions);
        return surveyApprovalClasses;
    }
    
    public Boolean createOrUpdateSurveyApprovalClass(GAppClass gAppClass) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        gAppClass.setDateRevised(dateUtils.getCurrentUTCDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gAppClass); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
}
