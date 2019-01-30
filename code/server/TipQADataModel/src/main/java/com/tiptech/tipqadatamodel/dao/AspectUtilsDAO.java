// LINT_TAG 476D05BDC455C0BFCBE6F3E535E25274819BFB985F1F2681D8130B1EE925CB8F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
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
@Transactional
public class AspectUtilsDAO {


    @Autowired
    private SessionFactory sessionFactory;

    public Boolean save(GTransactLog gTransactLog) throws Exception {
        Boolean result = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(gTransactLog);
            tx.commit();
            result = true;
        } catch (Exception e) {
            e.printStackTrace();
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return result;
    }
    
//    @Transactional
//    public void insertLog(GTransactLog gTransactLog) {
//        Session session = sessionFactory.getCurrentSession();
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("INSERT INTO G_TRANSACT_LOG (TRANSACT_ID, TRANSACT_DATE, LOGINID, BUSINESS_UNIT, REQUEST, RESPONSE, OPERATION, USER_TYPE) ");
//        sb.append("VALUES (:TRANSACT_ID, :TRANSACT_DATE, :LOGINID, :BUSINESS_UNIT, :REQUEST, :RESPONSE, :OPERATION, :USER_TYPE) ");
//        
//        NativeQuery query = session.createNativeQuery(sb.toString());
//        query.setParameter("TRANSACT_ID", 1);
//        query.setParameter("TRANSACT_DATE", gTransactLog.getTransactDate());
//        query.setParameter("LOGINID", gTransactLog.getLoginId());
//        query.setParameter("BUSINESS_UNIT", gTransactLog.getBusinessUnit());
//
////        Clob clob; 
////        clob = org.hibernate.Hibernate.getLobCreator(session).createClob(gTransactLog.getRequest());
////        query.setParameter("REQUEST", clob);
////        clob = org.hibernate.Hibernate.getLobCreator(session).createClob(gTransactLog.getResponse());
////        query.setParameter("RESPONSE", clob);
//
//        query.setParameter("REQUEST", gTransactLog.getRequest());
//        query.setParameter("RESPONSE", gTransactLog.getResponse());
//
//        query.setParameter("OPERATION", gTransactLog.getOperation());
//        query.setParameter("USER_TYPE", gTransactLog.getUserType());
//        query.executeUpdate();
//    }   
//
    
}
