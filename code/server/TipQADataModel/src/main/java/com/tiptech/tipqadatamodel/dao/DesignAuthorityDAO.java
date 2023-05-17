// LINT_TAG 75D055142AD2C120848F5D8951902E02AC41126A86F44770F077C490434F0924
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.ArrayList;

/**
 *
 * @author rs
 */

@Repository(value = "DesignAuthorityDAO")
@Transactional
public class DesignAuthorityDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GDesignAuthority> getDesignAuthorityList(String designAuthority, String description, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!StringHelper.isNullorEmpty(designAuthority)){
            if(designAuthority.contains("%") || designAuthority.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "designAuthority", designAuthority));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "designAuthority", designAuthority));
            }
        }

        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "description", description));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "description", description));
            }
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "designAuthority"));

        return queryList(GDesignAuthority.class, conditions);
    }
    
    public void updateSaveDesignAuthority(GDesignAuthority designAuthority, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                designAuthority.setRStatus("A");
                session.save(designAuthority);
            }
            else{
                session.update(designAuthority);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public GDesignAuthority getDesignAuthorityCode(String value, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "designAuthority", value));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return querySingle(GDesignAuthority.class, conditions);
    }
}
