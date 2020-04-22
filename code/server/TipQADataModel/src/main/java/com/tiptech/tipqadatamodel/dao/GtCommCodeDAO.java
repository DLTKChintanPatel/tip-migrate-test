// LINT_TAG DF18E4C432D07DB230A863CD15B72A11F057F6D2CA18855C0DC506F651F89E81
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.dto.GtCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtCommCodeDAO")
@Transactional
public class GtCommCodeDAO {
    
    final static Logger logger = LogManager.getLogger(GtCommCodeDAO.class);	
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtCommCode> getProcedureCode(List<String> businessUnits, GtCommCodeRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCode.class);

        if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                cr.add(Restrictions.like("commRefNum", req.getCommRefNum()));
            } else {
                cr.add(Restrictions.eq("commRefNum", req.getCommRefNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCommDesc())) {
            if (req.getCommDesc().contains("%") || req.getCommDesc().contains("_")) {
                cr.add(Restrictions.like("commDesc", req.getCommDesc()));
            } else {
                cr.add(Restrictions.eq("commDesc", req.getCommDesc()));
            }
        }
        
         if("T".equals(req.getAppliesToCalibration())) {
            cr.add(Restrictions.eq("appliesToCalibration", "T"));
        } else if("F".equals(req.getAppliesToCalibration())) {
            cr.add(Restrictions.eq("appliesToCalibration", "F"));
        }
        
         if("T".equals(req.getAppliesToPm())) {
            cr.add(Restrictions.eq("appliesToPm", "T"));
        } else if("F".equals(req.getAppliesToPm())) {
            cr.add(Restrictions.eq("appliesToPm", "F"));
        }
        
         
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        // RStaus & priority   
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       
        cr.addOrder(Order.asc("commRefNum"));
        List<GtCommCode> list = cr.list();
        return list;

    }

    public GtCommCode getProcedureCode(String commRefNum,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        logger.log(Level.INFO, "19. About to check GtCommCode uniqueness");
        GtCommCode response = (GtCommCode) cr.uniqueResult();
        logger.log(Level.INFO, "20. Finished checking GtCommCode uniqueness :\n"+response);
        return response;
    }
    
    public GtCommCode duplicateProcedureCode(String commRefNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        logger.log(Level.INFO, "21. About to check GtCommCode uniqueness");
        GtCommCode response = (GtCommCode) cr.uniqueResult();
        logger.log(Level.INFO, "22. Finished checking GtCommCode uniqueness :\n"+response);
        return response;
    }
    public GtCommCode getGtCommCode(String commRefNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        logger.log(Level.INFO, "21. About to check GtCommCode uniqueness");
        GtCommCode response = (GtCommCode) cr.uniqueResult();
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
