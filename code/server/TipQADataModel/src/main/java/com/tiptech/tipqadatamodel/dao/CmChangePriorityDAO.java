// LINT_TAG BE18024B798D3B8950F48DAE62AEF8483AEF2373099FE0AB3FF78D71A245B23B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmChangePriorityDAO")
@Transactional
public class CmChangePriorityDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public CmChangePriority getChangePriority (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "changePriority", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmChangePriority.class, conditions);
    }
    
    public List<CmChangePriority> getChangePrioritys(String changePriority, String changePriorityDesc, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!StringHelper.isNullorEmpty(changePriority)) {
            if(changePriority.contains("%") || changePriority.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "changePriority", changePriority));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "changePriority", changePriority));
            }
        }
        if(!StringHelper.isNullorEmpty(changePriorityDesc)) {
            if(changePriorityDesc.contains("%") || changePriorityDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "changePriorityDesc", changePriorityDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "changePriorityDesc", changePriorityDesc));
            }
        }
        
        return queryList(CmChangePriority.class, conditions);
    } 
    
    public void updateSaveChangePriority(CmChangePriority changePriority, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(changePriority);
            }
            else{
                session.update(changePriority);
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

    public List<CmChangePriority> getChangePriorityList(List<String> changePriorityList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "changePriority", changePriorityList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(CmChangePriority.class, conditions);
    }
}
