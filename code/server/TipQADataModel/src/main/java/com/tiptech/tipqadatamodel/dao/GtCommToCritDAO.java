// LINT_TAG E41F41FE287CA6324D9C272AE5C7980B03346F6789C0EB68A562DFB9373771C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import com.tiptech.tipqadatamodel.dto.GtCommToCritRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Pankaj
 */

@Repository(value = "GtCommToCritDAO")
@Transactional
public class GtCommToCritDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCommToCrit> getCommonRelation(List<String> businessUnits, GtCommToCritRequestDTO req){
        
        Session session=sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        
        if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "commRefNum", req.getCommRefNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", req.getCommRefNum()));
            }
        }
       
        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", req.getCritCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critCode", req.getCritCode()));
            }
        }
        
        if (req.getCritCodeOrder() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "critCodeOrder", req.getCritCodeOrder()));
        }
        
/*(        if (!StringHelper.isNullorEmpty(req.getBusinessUnit())) {
            if (req.getBusinessUnit().contains("%") || req.getBusinessUnit().contains("_")) {
                cr.add(Restrictions.like("BusineesUnit", req.getBusinessUnit()));
             } else {
                cr.add(Restrictions.eq("BusineesUnit", req.getBusinessUnit()));
            }
       }*/
   
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GtCommToCrit> list = queryList(GtCommToCrit.class, conditions, session);

        return list;
    }
    
    public GtCommToCrit getCommonRelation(String CritCode,String commRefNum, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commRefNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", CritCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        GtCommToCrit response = querySingle(GtCommToCrit.class, conditions);
        
        return response;
    }
    
    public void saveOrUpdateCommonRelation(GtCommToCrit gtCommToCrit, boolean isNewRecord)throws Exception{
        
        Transaction tx = null;
        
        Session session=sessionFactory.openSession();
        try{
            tx=session.beginTransaction();
            tx.setTimeout(1000);
            if(isNewRecord){
                session.save(gtCommToCrit);
            }else{
                session.update(gtCommToCrit);
            }
            
            tx.commit();
            session.close();
        }catch(Exception e){
            if(tx !=null){
                
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
    }
    
     public void deleteCommonCalibration(GtCommToCrit gtCommToCrit) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(gtCommToCrit);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }

    }

    
}
