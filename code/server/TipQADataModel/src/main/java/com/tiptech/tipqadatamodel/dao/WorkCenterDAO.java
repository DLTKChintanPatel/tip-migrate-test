// LINT_TAG 33AE26816ED40EB79B9F578215B5377D3D3261CC263B06DC251FA54E96028E77
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author mob
 */

@Repository(value = "WorkCenterDAO")
@Transactional
public class WorkCenterDAO extends BaseDAO {
    
    public GWorkCenter getWorkCenter(String workCenter, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", workCenter));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return (GWorkCenter) queryList(GWorkCenter.class, conditions);
    }
    
    public List<GWorkCenter> getWorkCenterList(FindFormWorkCenterRequestDTO req, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        
        if(!StringHelper.isNullorEmpty(req.getrStatus())){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getrStatus()));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "workCenter", req.getWorkCenter()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", req.getWorkCenter()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "wcDesc", req.getDescription()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "wcDesc", req.getDescription()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "workCenter"));
        List<GWorkCenter> response = queryList(GWorkCenter.class, conditions, orders);
        return response;
    }
    
    public GWorkCenter getWorkCenterRecord(String workCenter, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        cr.add(Restrictions.eq("workCenter", workCenter));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        
        return (GWorkCenter) cr.uniqueResult();
    }
    
    public void updateSaveWorkCenter(GWorkCenter workCenter, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                workCenter.setRStatus("A");
                session.save(workCenter);
            }
            else{
                session.update(workCenter);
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
    
}
