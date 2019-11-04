// LINT_TAG E751A3C1CE42F3C6E6A3B0832AA3C2323275CD76DB11513935F6FC6E4C021562
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.sql.SQLException;
import java.util.List;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        if (msgId != null) {
            query.setParameter("msgId", msgId);
        }
        query.setParameter("businessUnit", businessUnit);

        query.addEntity(GEmailMsgWeb.class);
        List<GEmailMsgWeb> response = query.list();
        for (GEmailMsgWeb element : response) {
            if (element.getContent() == null) {
                element.setContentText("");
            } else {
                try {
                    element.setContentText(element.getContent().getSubString(1, (int) element.getContent().length()));
                } catch (SQLException e) {
                }
            }
        }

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
        org.hibernate.Session session = sessionFactory.getCurrentSession();
        return insertEmailMsgWebRecord(session, emailMsg);
    }

    public boolean insertEmailMsgWebRecord(org.hibernate.Session session, GEmailMsgWeb emailMsg) {
        boolean isSuccess = false;
        try {
            ZNextId msgId = getNext("G_EMAIL_MSG_WEB", emailMsg.getBusinessUnit(), "MSG_ID");
            emailMsg.setMsgId(msgId.getNextId());
            session.save(emailMsg);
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
        boolean isSuccess = false;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sb = new StringBuilder();
            sb.append("UPDATE G_EMAIL_MSG_WEB \n"
                    + "SET    RECIPIENT_CODE = :recipientCode, \n"
                    + "       RECIPIENT_TYPE = :recipientType, \n"
                    + "       RECIPNT_EMAIL_ADDR = :recipntEmailAddr, \n"
                    + "       MESSAGE_TYPE = :messageType, \n"
                    + "       MESSAGE_TEXT = :messageText, \n"
                    + "       COMMENTS = :comments, \n"
                    + "       ENTERED_DATE = :enteredDate, \n"
                    + "       SENT_DATE = :sentDate, \n"
                    + "       R_STATUS = :rStatus, \n"
                    + "       MESSAGE_TEXT_2 = :messageText2, \n"
                    + "       REPORT_TYPE = :reportType, \n"
                    + "       PRIMARY_LOGINS = :primaryLogins, \n"
                    + "       CC_LOGINS = :ccLogins, \n"
                    + "       CC_EMAIL_ADDR = :ccEmailAddr, \n"
                    + "       MESSAGE_MTSN = :messageMtsn, \n"
                    + "       RECIPNT_EMAIL_ADDR2 = :recipntEmailAddr2, \n"
                    + "       CC_EMAIL_ADDR2 = :ccEmailAddr2, \n"
                    + "       DOCUMENT_SN = :documentSn, \n"
                    + "       SITE_CODE = :siteCode, \n"
                    + "       CONTENT = :content, \n"
                    + "       SUBJECT = :subject, \n"
                    + "       FROM_EMAIL = :fromEmail \n"
                    + "WHERE  MSG_ID = :msgId AND BUSINESS_UNIT = :businessUnit ");

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("recipientCode", emailMsg.getRecipientCode());
            query.setParameter("recipientType", emailMsg.getRecipientType());
            query.setParameter("recipntEmailAddr", emailMsg.getRecipntEmailAddr());
            query.setParameter("messageType", emailMsg.getMessageType());
            query.setParameter("messageText", emailMsg.getMessageText());
            query.setParameter("comments", emailMsg.getComments());
            query.setParameter("enteredDate", emailMsg.getEnteredDate());
            query.setParameter("sentDate", emailMsg.getSentDate());
            query.setParameter("rStatus", emailMsg.getrStatus());
            query.setParameter("messageText2", emailMsg.getMessageText2());
            query.setParameter("reportType", emailMsg.getReportType());
            query.setParameter("primaryLogins", emailMsg.getPrimaryLogins());
            query.setParameter("ccLogins", emailMsg.getCcLogins());
            query.setParameter("ccEmailAddr", emailMsg.getCcEmailAddr());
            query.setParameter("messageMtsn", emailMsg.getMessageMtsn());
            query.setParameter("recipntEmailAddr2", emailMsg.getRecipntEmailAddr2());
            query.setParameter("ccEmailAddr2", emailMsg.getCcEmailAddr2());
            query.setParameter("documentSn", emailMsg.getDocumentSn());
            query.setParameter("siteCode", emailMsg.getSiteCode());
            query.setParameter("content", emailMsg.getContentText());
            query.setParameter("subject", emailMsg.getSubject());
            query.setParameter("fromEmail", emailMsg.getFromEmail());
            // unique key
            query.setParameter("msgId", emailMsg.getMsgId());
            query.setParameter("businessUnit", emailMsg.getBusinessUnit());
            query.executeUpdate();
            isSuccess = true;
        } catch (HibernateException e) {
            throw e;
        }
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
