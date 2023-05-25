// LINT_TAG 744ACD1BC3B8FD2186B2075CCE95BA4A8F0F7C477E5B18B28391941DDCD82072
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtInterval;
import com.tiptech.tipqadatamodel.dto.GtIntervalRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtIntervalDAO")
@Transactional
public class GtIntervalDAO extends BaseDAO{
    
     @Autowired
    
    private SessionFactory sessionFactory;

    public List<GtInterval> getIntervalType(List<String> businessUnits, GtIntervalRequestDTO req) {

        List<QueryCondition> conditions = new ArrayList<>();
        
        if (!StringHelper.isNullorEmpty(req.getIntervalType())) {
            if (req.getIntervalType().contains("%") || req.getIntervalType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "intervalType", req.getIntervalType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "intervalType", req.getIntervalType()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getIntervalDesc())) {
            if (req.getIntervalDesc().contains("%") || req.getIntervalDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "intervalDesc", req.getIntervalDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "intervalDesc", req.getIntervalDesc()));
            }
        }
        
        if("T".equals(req.getAlwInterQtyCheckInUpdate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwInterQtyCheckInUpdate", "T"));
        } else if("F".equals(req.getAlwInterQtyCheckInUpdate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwInterQtyCheckInUpdate", "F"));
        }
        if("T".equals(req.getAlwInterQtyPmUpdate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwInterQtyPmUpdate", "T"));
        } else if("F".equals(req.getAlwInterQtyPmUpdate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwInterQtyPmUpdate", "F"));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getRstatus())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRstatus()));
        }
        
        return queryList(GtInterval.class, conditions);

    }

    public GtInterval getIntervalType(String intervalType, String rstatus,List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "intervalType", intervalType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        return querySingle(GtInterval.class, conditions);
    }

    public void saveOrUpdateIntervalType(GtInterval gtInterval, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtInterval);
            } else {
                session.update(gtInterval);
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

    public void deleteIntervalType(GtInterval interval) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(interval);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    


    
}
