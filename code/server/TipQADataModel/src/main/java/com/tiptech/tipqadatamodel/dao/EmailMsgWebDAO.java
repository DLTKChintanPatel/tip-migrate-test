// LINT_TAG 6226D565772DA3A2EC8281D78AFA596BF826CEBAEAC348F800984FE42C071A53
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository(value = "EmailMsgWebDAO")
@Transactional
public class EmailMsgWebDAO extends BaseDAO {

    @Autowired
    SessionFactory sessionFactory;

    public List<GEmailMsgWeb> getEmailMsgWebs(
            Long msgId,
            String businessUnit
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT MSG_ID, \n"
                + "       RECIPIENT_CODE, \n"
                + "       RECIPIENT_TYPE, \n"
                + "       RECIPNT_EMAIL_ADDR, \n"
                + "       MESSAGE_TYPE, \n"
                + "       MESSAGE_TEXT, \n"
                + "       COMMENTS, \n"
                + "       ENTERED_DATE, \n"
                + "       SENT_DATE, \n"
                + "       R_STATUS, \n"
                + "       BUSINESS_UNIT, \n"
                + "       MESSAGE_TEXT_2, \n"
                + "       REPORT_TYPE, \n"
                + "       PRIMARY_LOGINS, \n"
                + "       CC_LOGINS, \n"
                + "       CC_EMAIL_ADDR, \n"
                + "       MESSAGE_MTSN, \n"
                + "       RECIPNT_EMAIL_ADDR2, \n"
                + "       CC_EMAIL_ADDR2, \n"
                + "       DOCUMENT_SN, \n"
                + "       G_EMAIL_MSG_WEB_PK, \n"
                + "       SITE_CODE, \n"
                + "       CONTENT, \n"
                + "       SUBJECT, \n"
                + "       FROM_EMAIL"
                + " FROM G_EMAIL_MSG_WEB ");
        sb.append(" WHERE BUSINESS_UNIT = :businessUnit ");
        if ( msgId != null ) {
            sb.append(" AND MSG_ID = :msgId ");
        }
        sb.append(" ORDER BY MSG_ID DESC ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        if (msgId != null) {
            query.setParameter("msgId", msgId);
        }
        query.setParameter("businessUnit", businessUnit);

        query.addEntity(GEmailMsgWeb.class);
        List<GEmailMsgWeb> response = query.list();
        

        return response;
    }
    
    public boolean saveOrUpdateEmailMsgWeb(GEmailMsgWeb emailMsg) {
        boolean isSuccess = false;
        try {
            if(emailMsg.getMsgId()> 0) {
                isSuccess = updateEmailMsgWebRecord(emailMsg);
            } else {
                isSuccess = insertEmailMsgWebRecord(emailMsg);
            }
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }
    
    public boolean insertEmailMsgWebRecord(GEmailMsgWeb emailMsg) {
        Session session = sessionFactory.getCurrentSession();
        return insertEmailMsgWebRecord(session, emailMsg);
    }

    public boolean insertEmailMsgWebRecord(Session session, GEmailMsgWeb emailMsg) {
        boolean isSuccess = false;
        if(session == null || !session.isOpen()){
            session = sessionFactory.getCurrentSession();
        }
        try {
            ZNextId msgId = getNext("G_EMAIL_MSG_WEB", emailMsg.getBusinessUnit(), "MSG_ID");
            if(msgId != null && msgId.getNextId() > 0) {
                emailMsg.setMsgId(msgId.getNextId());
                session.save(emailMsg);
            }
            //DDD : Following code throws exception for some reason. Just use session.save per above 
//            StringBuilder sb = new StringBuilder();
//            sb.append("INSERT INTO G_EMAIL_MSG_WEB \n"
//                    + "            (MSG_ID, \n"
//                    + "             RECIPIENT_CODE, \n"
//                    + "             RECIPIENT_TYPE, \n"
//                    + "             RECIPNT_EMAIL_ADDR, \n"
//                    + "             MESSAGE_TYPE, \n"
//                    + "             MESSAGE_TEXT, \n"
//                    + "             COMMENTS, \n"
//                    + "             ENTERED_DATE, \n"
//                    + "             SENT_DATE, \n"
//                    + "             R_STATUS, \n"
//                    + "             BUSINESS_UNIT, \n"
//                    + "             MESSAGE_TEXT_2, \n"
//                    + "             REPORT_TYPE, \n"
//                    + "             PRIMARY_LOGINS, \n"
//                    + "             CC_LOGINS, \n"
//                    + "             CC_EMAIL_ADDR, \n"
//                    + "             MESSAGE_MTSN, \n"
//                    + "             RECIPNT_EMAIL_ADDR2, \n"
//                    + "             CC_EMAIL_ADDR2, \n"
//                    + "             DOCUMENT_SN, \n"
//                    + "             SITE_CODE, \n"
////                    + "             CONTENT, \n"
//                    + "             SUBJECT, \n"
//                    + "             FROM_EMAIL) \n"
//                    + "VALUES     ( :msgId, \n"
//                    + "             :recipientCode, \n"
//                    + "             :recipientType, \n"
//                    + "             :recipntEmailAddr, \n"
//                    + "             :messageType, \n"
//                    + "             :messageText, \n"
//                    + "             :comments, \n"
//                    + "             :enteredDate, \n"
//                    + "             :sentDate, \n"
//                    + "             :rStatus, \n"
//                    + "             :businessUnit, \n"
//                    + "             :messageText2, \n"
//                    + "             :reportType, \n"
//                    + "             :primaryLogins, \n"
//                    + "             :ccLogins, \n"
//                    + "             :ccEmailAddr, \n"
//                    + "             :messageMtsn, \n"
//                    + "             :recipntEmailAddr2, \n"
//                    + "             :ccEmailAddr2, \n"
//                    + "             :documentSn, \n"
//                    + "             :siteCode, \n"
////                    + "             :content, \n"
//                    + "             :subject, \n"
//                    + "             :fromEmail) ");
//
//            NativeQuery query = session.createNativeQuery(sb.toString());
//            query.setParameter("msgId", emailMsg.getMsgId());
//            query.setParameter("recipientCode", emailMsg.getRecipientCode());
//            query.setParameter("recipientType", emailMsg.getRecipientType());
//            query.setParameter("recipntEmailAddr", emailMsg.getRecipntEmailAddr());
//            query.setParameter("messageType", emailMsg.getMessageType());
//            query.setParameter("messageText", emailMsg.getMessageText());
//            query.setParameter("comments", emailMsg.getComments());
//            query.setParameter("enteredDate", emailMsg.getEnteredDate());
//            query.setParameter("sentDate", emailMsg.getSentDate());
//            query.setParameter("rStatus", emailMsg.getrStatus());
//            query.setParameter("businessUnit", emailMsg.getBusinessUnit());
//            query.setParameter("messageText2", emailMsg.getMessageText2());
//            query.setParameter("reportType", emailMsg.getReportType());
//            query.setParameter("primaryLogins", emailMsg.getPrimaryLogins());
//            query.setParameter("ccLogins", emailMsg.getCcLogins());
//            query.setParameter("ccEmailAddr", emailMsg.getCcEmailAddr());
//            query.setParameter("messageMtsn", emailMsg.getMessageMtsn());
//            query.setParameter("recipntEmailAddr2", emailMsg.getRecipntEmailAddr2());
//            query.setParameter("ccEmailAddr2", emailMsg.getCcEmailAddr2());
//            query.setParameter("documentSn", emailMsg.getDocumentSn());
//            query.setParameter("siteCode", emailMsg.getSiteCode());
////            query.setParameter("content", emailMsg.getContentText());
//            query.setParameter("subject", emailMsg.getSubject());
//            query.setParameter("fromEmail", emailMsg.getFromEmail());
//            query.executeUpdate();
            isSuccess = true;
        } catch (HibernateException e) {
            throw e;
        }
        return isSuccess;
    }
    

    public boolean updateEmailMsgWebRecord(GEmailMsgWeb emailMsg) {
        Session session = sessionFactory.getCurrentSession();
        return updateEmailMsgWebRecord(session, emailMsg);
    }

    public boolean updateEmailMsgWebRecord(Session session,GEmailMsgWeb emailMsg) {
        boolean isSuccess = false;
        session.update(emailMsg);
        return isSuccess;
    }
    
    public boolean deleteEmailMsgWeb(GEmailMsgWeb emailMsg) {
        boolean isSuccess = false;
        Session session = sessionFactory.getCurrentSession();
        try {
            StringBuilder sql = new StringBuilder(256);
            sql.append("DELETE FROM G_EMAIL_MSG_WEB  \n");
            sql.append("WHERE MSG_ID = :msgId AND BUSINESS_UNIT = :businessUnit \n");

            NativeQuery query = session.createNativeQuery(sql.toString());
            // unique key
            query.setParameter("msgId", emailMsg.getMsgId());
            query.setParameter("businessUnit", emailMsg.getBusinessUnit());

            query.executeUpdate();
            isSuccess = true;
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }

}
