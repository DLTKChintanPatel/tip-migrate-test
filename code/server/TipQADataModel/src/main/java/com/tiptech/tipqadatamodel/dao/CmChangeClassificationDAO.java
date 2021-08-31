// LINT_TAG 1EACB6456735A9DD8C3299F5C5B0F6AD05D49DA567D520F1505BC2D19B4944E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmChangeClassificationDAO")
@Transactional
public class CmChangeClassificationDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public CmChangeClassification getChangeClassification (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "changeClassification", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmChangeClassification.class, conditions);
    }
    
    public List<CmChangeClassification> getChangeClassifications(String changeClassification, String changeClassificationDesc, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!StringHelper.isNullorEmpty(changeClassification)) {
            if(changeClassification.contains("%") || changeClassification.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "changeClassification", changeClassification));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "changeClassification", changeClassification));
            }
        }
        if(!StringHelper.isNullorEmpty(changeClassificationDesc)) {
            if(changeClassificationDesc.contains("%") || changeClassificationDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "changeClassificationDesc", changeClassificationDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "changeClassificationDesc", changeClassificationDesc));
            }
        }
        
        return queryList(CmChangeClassification.class, conditions);
    } 
    
    public void updateSaveChangeClassification(CmChangeClassification changeClassification, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(changeClassification);
            }
            else{
                session.update(changeClassification);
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

    public List<CmChangeClassification> getChangeClassificationList(List<String> changeClassificationList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "changeClassification", changeClassificationList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(CmChangeClassification.class, conditions);
    }
}
