/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.List;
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

/**
 *
 * @author Dhaivat
 */
@Repository( value = "SfeClockDAO" )
@Transactional
public class SfeClockDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger( SfeClockDAO.class );
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<SfeClock> getSfeClock(String loginid, String workOrder, String businessUnit, String allTimeCharges) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SfeClock.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if("F".equals(allTimeCharges)){
            cr.add(Restrictions.eq("loginid", loginid));
        }
        cr.addOrder(Order.asc("clockInOutTime"));
        List<SfeClock>  sfeClockList = cr.list();
        return sfeClockList;
    }
    
    public Boolean saveSfeClockRecord(SfeClock sfeClockRecord) {
        Transaction tx = null;
        ZNextId zNextIdSfeClock = null;
        if(sfeClockRecord.getClockSn() == 0){
            zNextIdSfeClock = getNext("SFE_CLOCK", sfeClockRecord.getBusinessUnit(), "clockSn");
            sfeClockRecord.setClockSn(zNextIdSfeClock.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(sfeClockRecord);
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
