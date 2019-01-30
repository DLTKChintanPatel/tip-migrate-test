/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.util.Date;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "AspectUtilsDAO")
//@Transactional
public class AspectUtilsDAO {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdate(GTransactLog gTransactLog) throws Exception {
        Transaction tx = null;
//        Session session = sessionFactory.getCurrentSession();
//        session.close();

        Session session = sessionFactory.openSession();
        
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
//            Date dt = dateUtils.getDateTime();
//            gTransactLog.setTransactDate(dt);
            session.save(gTransactLog);

            tx.commit();
            session.close();
        } catch (Exception e) {
            e.printStackTrace();
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

}
