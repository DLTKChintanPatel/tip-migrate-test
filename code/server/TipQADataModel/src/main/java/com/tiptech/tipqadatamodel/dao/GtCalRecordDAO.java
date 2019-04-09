/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository("GtCalRecordDAO")
@Transactional
public class GtCalRecordDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtCalRecordDAO.class);
    
    public GtCalRecord getGtCalRecord(String businessUnit, long gtsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalRecord.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("gtsn", gtsn));

        GtCalRecord gtMaster = (GtCalRecord) cr.uniqueResult();
        return gtMaster;
    }
    
    public void updateGtCalRecord(GtCalRecord gtCalRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.update(gtCalRecord);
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
