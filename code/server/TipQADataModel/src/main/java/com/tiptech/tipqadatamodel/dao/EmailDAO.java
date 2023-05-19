// LINT_TAG 1460716240A7AA1E09F4C52EF14DC5D52F812F22C9ED26B0C14CD0488E6A3A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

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
        
        sql.append("UPDATE G_EMAIL_MSG_WEB SET R_STATUS = 'D' ");
        sql.append(" WHERE DOCUMENT_SN = :DOCUMENT_SN ");
        sql.append(" AND MESSAGE_TYPE = :MESSAGE_TYPE ");
        sql.append(" AND BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND R_STATUS = 'A' ");

        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("DOCUMENT_SN", docSn);
        query.setParameter("MESSAGE_TYPE", msgType);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        query.executeUpdate();
    }
    
    public void insertEmailMsg(GEmailMsgWeb anEmail, Session session ) throws Exception {
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG_WEB", anEmail.getBusinessUnit(), "MSG_ID");
            anEmail.setMsgId(zNextIdGEmailMsg.getNextId());
        }
        
        session.saveOrUpdate(anEmail);
    }
    
    public void insertEmailMsg(GEmailMsgWeb anEmail) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG_WEB", anEmail.getBusinessUnit(), "MSG_ID");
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
    
    public void insertEmailMsg(Session session, GEmailMsgWeb anEmail) throws Exception {
        ZNextId zNextIdGEmailMsg = null;
        
        if (anEmail.getMsgId() == 0) {
            zNextIdGEmailMsg = getNext("G_EMAIL_MSG_WEB", anEmail.getBusinessUnit(), "MSG_ID");
            anEmail.setMsgId(zNextIdGEmailMsg.getNextId());
        }
        
        if(session == null){
             session = sessionFactory.getCurrentSession();
        }
        
        session.saveOrUpdate(anEmail);
    }
    
    public List<GEmailMsgWeb> getEmailMsg(String businessUnit) {
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
       List<GEmailMsgWeb> response =  queryList(GEmailMsgWeb.class, conditions);
       return response;
    }

}
