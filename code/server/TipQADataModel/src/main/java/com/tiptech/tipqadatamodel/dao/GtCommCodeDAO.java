// LINT_TAG 7CF20CBEC8455118F966BF7B292BA9FC522CFCE0C1E5B7196787D2B74080201E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.dto.GtCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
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
 * @author SriHarsha
 */
@Repository(value = "GtCommCodeDAO")
@Transactional
public class GtCommCodeDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(GtCommCodeDAO.class);	
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtCommCode> getProcedureCode(List<String> businessUnits, GtCommCodeRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "commRefNum", req.getCommRefNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", req.getCommRefNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCommDesc())) {
            if (req.getCommDesc().contains("%") || req.getCommDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "commDesc", req.getCommDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "commDesc", req.getCommDesc()));
            }
        }
        
         if("T".equals(req.getAppliesToCalibration())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCalibration", "T"));
        } else if("F".equals(req.getAppliesToCalibration())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCalibration", "F"));
        }
        
         if("T".equals(req.getAppliesToPm())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPm", "T"));
        } else if("F".equals(req.getAppliesToPm())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPm", "F"));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getStatus()));
        }
        // RStaus & priority   
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "commRefNum"));
        List<GtCommCode> list = queryList(GtCommCode.class, conditions, orders);
        return list;

    }

    public GtCommCode getProcedureCode(String commRefNum,String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commRefNum));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        logger.log(Level.INFO, "19. About to check GtCommCode uniqueness");
        GtCommCode response = querySingle(GtCommCode.class, conditions);
        logger.log(Level.INFO, "20. Finished checking GtCommCode uniqueness :\n"+response);
        return response;
    }
    
    public GtCommCode getGtCommCode(String commRefNum, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commRefNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        logger.log(Level.INFO, "21. About to check GtCommCode uniqueness");
        GtCommCode response = querySingle(GtCommCode.class, conditions);
        logger.log(Level.INFO, "22. Finished checking GtCommCode uniqueness :\n"+response);
        return response;
    }
    public void saveOrUpdateProcedureCode(GtCommCode gtCommCode, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtCommCode);
            } else {
                session.update(gtCommCode);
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

    public void deleteProcedureCode(GtCommCode commcode) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(commcode);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

}
