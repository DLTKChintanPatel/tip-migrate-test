// LINT_TAG 58B7543DA2F8B612AE23A94F568F2E765D4FA7A303F4369EB7917B70A11B00FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GEmailMsg;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "EmailDAO")
@Transactional
public class EmailDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public void updateEmailMsg(Session session, long docSn, String msgType, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("UPDATE G_EMAIL_MSG SET R_STATUS = 'D' ");
        sql.append(" WHERE DOCUMENT_SN = :DOCUMENT_SN ");
        sql.append(" AND MESSAGE_TYPE = :MESSAGE_TYPE ");
        sql.append(" AND BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND R_STATUS = 'A' ");

        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("DOCUMENT_SN", docSn);
        query.setParameter("MESSAGE_TYPE", msgType);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        query.executeUpdate();
    }
    
    public void insertEmailMsg(GEmailMsg anEmail, Session session ) throws Exception {
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG", anEmail.getBusinessUnit(), "MSG_ID");
            anEmail.setMsgId(zNextIdGEmailMsg.getNextId());
        }
        
        session.saveOrUpdate(anEmail);
    }
    
    public void insertEmailMsg(GEmailMsg anEmail) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG", anEmail.getBusinessUnit(), "MSG_ID");
            anEmail.setMsgId(zNextIdGEmailMsg.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            session.saveOrUpdate(anEmail);
            
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }
    
    public void insertEmailMsg(Session session, GEmailMsg anEmail) throws Exception {
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG", anEmail.getBusinessUnit(), "MSG_ID");
            anEmail.setMsgId(zNextIdGEmailMsg.getNextId());
        }
        
        if(session == null){
             session = sessionFactory.getCurrentSession();
        }
        
        session.saveOrUpdate(anEmail);
    }
    
    public GEmailMsg getEmailMsg(long GEmailMsgPk) {
     
        return null;
    }

}
