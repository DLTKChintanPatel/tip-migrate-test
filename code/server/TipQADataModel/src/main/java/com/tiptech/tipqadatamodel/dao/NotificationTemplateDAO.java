// LINT_TAG C63B97F842B267ECB0D3E9E5FBB9DBAC05073243826723A56B6C8AA8C53BE764
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository(value = "NotificationTemplateDAO")
@Transactional
public class NotificationTemplateDAO extends BaseDAO {

    @Autowired
    SessionFactory sessionFactory;

    public List<GNotificationTemplate> getNotificationTemplates(
            String moduleType,
            List<String> businessUnitList
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT G_NOTIFICATION_TEMPLATE_PK, "
                + "DESCRIPTION, "
                + "BUSINESS_UNIT, "
                + "MODULE_TYPE, "
                + "SUBJECT, "
                + "FROM_EMAIL, "
                + "REVISED_BY, "
                + "DATE_REVISED, "
                + "CONTENT\n" 
                + "FROM G_NOTIFICATION_TEMPLATE ");
        sb.append(" WHERE BUSINESS_UNIT IN :businessUnit ");
        if(moduleType != null && !moduleType.isEmpty()) {
            sb.append(" AND MODULE_TYPE = :moduleType ");
        }
        sb.append(" ORDER BY DESCRIPTION ASC ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnit", businessUnitList);
        if(moduleType != null && !moduleType.isEmpty()) {
            query.setParameter("moduleType", moduleType);
        }
        
        query.addEntity(GNotificationTemplate.class);
        List<GNotificationTemplate> response = query.list();
        for(GNotificationTemplate element: response) {
            element.setContentText(element.getContent());
        }
        
        return response;
    }
    
    public GNotificationTemplate getNotificationTemplate(
            String description,
            String moduleType,
            List<String> businessUnitList
    ) {
        Session session = sessionFactory.getCurrentSession();
        return getNotificationTemplate(session, description, moduleType, businessUnitList);
    }

    public GNotificationTemplate getNotificationTemplate(
            Session session, 
            String description,
            String moduleType,
            List<String> businessUnitList
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT G_NOTIFICATION_TEMPLATE_PK, "
                + "DESCRIPTION, "
                + "BUSINESS_UNIT, "
                + "MODULE_TYPE, "
                + "SUBJECT, "
                + "FROM_EMAIL, "
                + "REVISED_BY, "
                + "DATE_REVISED, "
                + "CONTENT\n" 
                + "FROM G_NOTIFICATION_TEMPLATE ");
        sb.append(" WHERE BUSINESS_UNIT IN :businessUnit ");
        if(moduleType != null && !moduleType.isEmpty()) {
            sb.append(" AND MODULE_TYPE = :moduleType ");
        }
        if(description != null && !description.isEmpty()) {
            sb.append(" AND DESCRIPTION = :description ");
        }
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnit", businessUnitList);
        if(moduleType != null && !moduleType.isEmpty()) {
            query.setParameter("moduleType", moduleType);
        }
        if(description != null && !description.isEmpty()) {
            query.setParameter("description", description);
        }
        
        query.addEntity(GNotificationTemplate.class);
        List<GNotificationTemplate> response = query.list();
        for(GNotificationTemplate element: response) {
            element.setContentText(element.getContent());
        }
        if(response == null || response.isEmpty()) {
            return null;
        }
        return response.get(0);
    }


    public List<GNotificationTemplate> getNotificationTemplateList(
            List<String> descriptionList,
            String moduleType,
            List<String> businessUnitList
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT G_NOTIFICATION_TEMPLATE_PK, "
                + "DESCRIPTION, "
                + "BUSINESS_UNIT, "
                + "MODULE_TYPE, "
                + "SUBJECT, "
                + "FROM_EMAIL, "
                + "REVISED_BY, "
                + "DATE_REVISED, "
                + "CONTENT\n"
                + "FROM G_NOTIFICATION_TEMPLATE ");
        sb.append(" WHERE BUSINESS_UNIT IN :businessUnit ");
        sb.append(" AND MODULE_TYPE = :moduleType ");
        sb.append(" AND DESCRIPTION in :descriptionList ");
        NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(sb.toString());
        query.setParameterList("businessUnit", businessUnitList);
        query.setParameter("moduleType", moduleType);
        query.setParameterList("descriptionList", descriptionList);

        query.addEntity(GNotificationTemplate.class);
        List<GNotificationTemplate> response = query.list();
        for(GNotificationTemplate element: response) {
            element.setContentText(element.getContent());
        }
        return response;
    }


    public String getDmRecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT DM_TYPE_CODE FROM DM_TYPE_EXT ")
                .append(" WHERE ")
                .append(" BUSINESS_UNIT IN (:businessUnitList) ")
                .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" OR NOTI_TEMPLT_REASSIGNED = :templateDescription ")
                .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }
    
    public String getAmRecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT AUDIT_TYPE_CODE FROM AM_TYPE_EXT ")
                .append(" WHERE ")
                .append(" BUSINESS_UNIT IN (:businessUnitList) ")
                .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" OR NOTI_TEMPLT_TO_BE_AUDITED = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ASSIGNED = :templateDescription ")
                .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }
    
    public String getGtRecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT GTYPE FROM GT_TYPE_EXT ")
                .append(" WHERE ")
                .append(" BUSINESS_UNIT IN (:businessUnitList) ")
                .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }
    
    public String getNcRecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT TYPE_CODE FROM NC_TYPE_EXT ")
           .append(" WHERE ")
           .append(" BUSINESS_UNIT IN (:businessUnitList) ")
           .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ASSIGNED = :templateDescription ")
                .append(" OR NOTI_TEMPLT_APPROVED = :templateDescription ")
                .append(" OR USE_EMAIL_FOR_TASK_COMPLETED = :templateDescription ")
                .append(" OR NOTI_TEMPLT_REASSIGNED = :templateDescription ")
            .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }

    public String getCcRecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT A.TYPE_CODE FROM CH_TYPE_EXT A JOIN CH_TYPE B ")
                .append(" ON A.CH_TYPE_PK = B.CH_TYPE_PK  ")
                .append(" AND B.R_STATUS = 'A'  ")
                .append(" AND A.BUSINESS_UNIT IN (:businessUnitList) ")
                .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" OR NOTI_TEMPLT_REASSIGNED = :templateDescription ")
                .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }

    public String getCARecordTypeRelatedToTemplate(GNotificationTemplate template, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT TYPE_CODE FROM CA_TYPE_EXT ")
                .append(" WHERE ")
                .append(" BUSINESS_UNIT IN (:businessUnitList) ")
                .append(" AND ( ")
                .append(" NOTI_TEMPLT_WARN_USER = :templateDescription ")
                .append(" OR NOTI_TEMPLT_ESCALATION = :templateDescription ")
                .append(" OR NOTI_TEMPLT_REASSIGNED = :templateDescription ")
                .append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateDescription", template.getDescription());
        List<Object> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0);
        }
        return response;
    }

    public boolean saveNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        try {
            if(template.getgNotificationTemplatePk() > 0) {
                isSuccess = updateNotificationTemplate(template);
            } else {
                isSuccess = insertNotificationTemplate(template);
            }
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }
    
    public boolean insertNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sb = new StringBuilder(200);
            sb.append("INSERT INTO G_NOTIFICATION_TEMPLATE\n" +
                " (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, REVISED_BY, DATE_REVISED, CONTENT)\n" +
                " VALUES(:description, :businessUnit, :moduleType, :subject, :fromEmail, :revisedBy, :dateRevised, :content)");

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("description", template.getDescription());
            query.setParameter("businessUnit", template.getBusinessUnit());
            query.setParameter("moduleType", template.getModuleType());
            query.setParameter("subject", template.getSubject());
            query.setParameter("fromEmail", template.getFromEmail());
            query.setParameter("revisedBy", template.getRevisedBy());
            query.setParameter("dateRevised", template.getDateRevised());
            query.setParameter("content", template.getContentText());
            query.executeUpdate();
            isSuccess = true;
        } catch (HibernateException e) {
            throw e;
        }
        return isSuccess;
    }
    
    public boolean updateNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sb = new StringBuilder(200);
            sb.append("UPDATE G_NOTIFICATION_TEMPLATE\n" +
                    " SET DESCRIPTION= :description, BUSINESS_UNIT= :businessUnit, MODULE_TYPE= :moduleType,"
                    + " SUBJECT= :subject, FROM_EMAIL= :fromEmail, "
                    + " REVISED_BY= :revisedBy, DATE_REVISED= :dateRevised, CONTENT= :content \n" +
                    " WHERE G_NOTIFICATION_TEMPLATE_PK= :gNotificationTemplatePk ");

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("description", template.getDescription());
            query.setParameter("businessUnit", template.getBusinessUnit());
            query.setParameter("moduleType", template.getModuleType());
            query.setParameter("subject", template.getSubject());
            query.setParameter("fromEmail", template.getFromEmail());
            query.setParameter("revisedBy", template.getRevisedBy());
            query.setParameter("dateRevised", template.getDateRevised());
            query.setParameter("content", template.getContentText());
            query.setParameter("gNotificationTemplatePk", template.getgNotificationTemplatePk());
            query.executeUpdate();
            isSuccess = true;
        } catch (HibernateException e) {
            throw e;
        }
        return isSuccess;
    }

    public boolean deleteNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        Session session = sessionFactory.getCurrentSession();
        try {
            StringBuilder sql = new StringBuilder(256);
            sql.append("DELETE FROM G_NOTIFICATION_TEMPLATE  \n");
            sql.append("WHERE G_NOTIFICATION_TEMPLATE_PK = :gNotificationTemplatePk \n");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("gNotificationTemplatePk", template.getgNotificationTemplatePk());

            query.executeUpdate();
            isSuccess = true;
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }
    
    public void insertDefaultNotificationTemplates(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        insertDefaultNotificationTemplates(session, businessUnit);
    }
    
    public void insertDefaultNotificationTemplates(Session session, String businessUnit) {
        insertNCDefaultNotificationTemplate(session, businessUnit);
        insertNCDefaultEscalationTemplate(session, businessUnit);
        insertDefaultNotificationTemplate(session, businessUnit, "DM", "Notification", "'Document Management Default Notification DM Document &lt;DM_DOCUMENT.DMSN&gt; at Status &lt;DM Status&gt; in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; was assigned to &lt;DM_DOCUMENT.WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) on &lt;DM_DOCUMENT.DATE_MODIFIED&gt;.'");
        insertDefaultNotificationTemplate(session, businessUnit, "DM", "Escalation", "'Document &lt;DM_DOCUMENT.DMSN&gt; Title &lt;DM Title&gt; Owner &lt;DM_DOCUMENT.OWNER&gt; (&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL&gt;) in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; is assigned to &lt;DM_DOCUMENT.DM_WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated.'");
        insertDefaultNotificationTemplate(session, businessUnit, "CA", "Notification", "'Corrective Action Default Notification CA Document &lt;CA Number&gt; at Status &lt;CA Status&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; was assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CORRECT.DATE_MODIFIED&gt;.'");
        insertDefaultNotificationTemplate(session, businessUnit, "CA", "Escalation", "'Corrective &lt;CA Number&gt; Part Number &lt;Part Number&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; is assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escalated.'");
        insertDefaultNotificationTemplate(session, businessUnit, "AM", "Notification", "'Audit &lt;Sequence Number&gt; was assigned to &lt;Assigned To&gt; for completion on &lt;Audit Due Date&gt;. Status of audit is &lt;Audit Status&gt;.'");
        insertDefaultNotificationTemplate(session, businessUnit, "SN", "Notification", "'<p>The Following Configuration has been changed:</p><p>&lt;Upper Level&gt;</p><p><br></p><p>Lower level Part Numbers Added:</p><p>&lt;Added Data&gt;</p><p><br></p><p>Lower level Part Numbers Removed:</p><p>&lt;Removed Data&gt;</p><p><br></p><p>On: &lt;Sysdate&gt;</p><p>By: &lt;Current User&gt;</p>.'");
        insertDefaultNotificationTemplate(session, businessUnit, "GT", "Program Notification", getDefaultGtProgramNotificationTemplate());
        insertCHDefaultNotificationTemplate(session, businessUnit);
        insertCHDefaultEscalationTemplate(session, businessUnit);
        insertDashboardDefaultNotificationTemplate(session, businessUnit);
        insertDefaultNotificationTemplate(session, businessUnit, "APQ", "Escalation", "'<p><span style=\"font-size: 12px;\">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: </span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>'");
        insertDefaultNotificationTemplate(session, businessUnit, "APQ", "Task Plan", "'<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style=\"font-size: 12px;\">Who Modified&gt;</span> ( &lt;<span style=\"font-size: 12px;\">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'");
        insertDefaultNotificationTemplate(session, businessUnit, "APQ", "Warn User", "'TIPQA Alert - APQ Escalation - Warn User', 'SMTP_USERNAME', '<p><span style=\"font-size: 12px;\">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;APQ Summary&gt;</span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>'");
        insertDefaultNotificationTemplate(session, businessUnit, "APQ", "Reassignment", "'TIPQA Alert - APQ Assignment', 'SMTP_USERNAME', '<p><span style=\"font-size: 12px;\">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style=\"font-size: 12px;\"> was assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) <span style=\"font-size: 12px;\"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;APQ Summary&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>'");
        insertDefaultNotificationTemplate(session, businessUnit, "FME", "Warn User", "<p><span style=\"font-size: 12px;\">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;FME Summary&gt;</span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>");
        insertDefaultNotificationTemplate(session, businessUnit, "FME", "Task Plan", "<p>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt;<A0> &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;<span style=\"font-size: 12px;\">Who Modified&gt;</span> ( &lt;<span style=\"font-size: 12px;\">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>");
        insertDefaultNotificationTemplate(session, businessUnit, "FME", "Escalation", "<p><span style=\"font-size: 12px;\">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: </span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>");
        insertDefaultNotificationTemplate(session, businessUnit, "FME", "Reassignment", "<p><span style=\"font-size: 12px;\">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style=\"font-size: 12px;\"> was assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) <span style=\"font-size: 12px;\"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;FME Summary&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>");
        insertDefaultNotificationTemplate(session, businessUnit, "RSK", "Warn User", "<p><span style=\"font-size: 12px;\">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Revised By&gt; ( &lt;Revised By Details&gt; ) on &lt;Date Modified&gt; <span>&lt;WITH_COMMENTS&gt; </span> with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;RSK Summary&gt;</span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - RSK Escalation - Warn User");
        insertDefaultNotificationTemplate(session, businessUnit, "RSK", "Task Plan", "<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt;<A0> &lt;Task Item&gt; was assigned to &lt;Assign To&gt; (&lt;Assign To Details&gt;) on &lt;Date Modified&gt; by &lt;<span style=\"font-size: 12px;\">Revised By&gt;</span> ( &lt;<span style=\"font-size: 12px;\">Revised By Details</span>&gt; ) on &lt;Date Modified&gt; <span>&lt;WITH_COMMENTS&gt; </span> </p><p><br></p><p>Task Description: <span>&lt; TASK_DESCRIPTION &gt;</span></p><p>Task Date Due: &lt;Task Date Due&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert - RSK Task Assignment");
        insertDefaultNotificationTemplate(session, businessUnit, "RSK", "Escalation", "<p><span style=\"font-size: 12px;\">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; by </span>&lt;Revised By&gt; (&lt;Revised By Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; <span>&lt;WITH_COMMENTS&gt; </span> with action overdue.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;RSK Summary&gt;</span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - RSK Escalation");
        insertDefaultNotificationTemplate(session, businessUnit, "RSK", "Reassignment", "<p><span style=\"font-size: 12px;\">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style=\"font-size: 12px;\"> was assigned to </span>&lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) <span style=\"font-size: 12px;\"> on </span>&lt;Date Modified&gt; by &lt;Revised By&gt; ( &lt;Revised By Details&gt; ) on &lt;Date Modified&gt;<span>&lt;WITH_COMMENTS&gt; </span>.</p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;RSK Summary&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - RSK Assignment");
        insertNotificationTemplateWithDescription(session, businessUnit, "INTERFACE", "DEFAULT Agent Error Notification", "<p>The following agent has logged an error in the Maintenance tab of the agent reported below: Interface Profile: &lt;INTERFACE_PROFILE&gt; Agent Name: &lt;AGENT_NAME&gt;</p><p><br></p>", "Interface Profile: <INTERFACE_PROFILE> Agent <AGENT_NAME> Error Logged in Maintenance");
        insertNotificationTemplateWithDescription(session, businessUnit, "OPERATION_CODE", "Shop Floor Witness Notification", "<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require a Witness to be performed for the Approval Group &lt;Approval Group&gt;</p>", "TIPQA Alert - Witness Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>");
        insertNotificationTemplateWithDescription(session, businessUnit, "OPERATION_CODE", "Shop Floor Inspection Notification", "<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require an Inspection to be performed for the Approval Group &lt;Approval Group&gt;</p>", "TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code> Action Item <Action Item #>");
        insertNotificationTemplateWithDescription(session, businessUnit, "SFE", "SFE Action Item Notification", "<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Action Item &lt;Action Item Number&gt; has been assigned to you for Action. &lt;Action Item Summary&gt;</p>", "TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>");
        insertDefaultNotificationTemplate(session, businessUnit, "CM", "Escalation", "<p><span style=\"font-size: 12px;\">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style=\"font-size: 12px;\"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: </span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - CM Escalation");
        insertDefaultNotificationTemplate(session, businessUnit, "CM", "Task Plan", "<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style=\"font-size: 12px;\">Who Modified&gt;</span> ( &lt;<span style=\"font-size: 12px;\">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert - CM Task Assignment");
        insertDefaultNotificationTemplate(session, businessUnit, "CM", "Warn User", "<p><span style=\"font-size: 12px;\">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;CM Summary&gt;</span></p><p><span style=\"font-size: 12px;\">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - CM Escalation - Warn User");
        insertDefaultNotificationTemplate(session, businessUnit, "CM", "Reassignment", "<p><span style=\"font-size: 12px;\">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style=\"font-size: 12px;\"> was assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) <span style=\"font-size: 12px;\"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style=\"font-size: 12px;\">Summary: &lt;CM Summary&gt;</span></p><p><br></p><p><span style=\"font-size: 12px;\">&lt;Record Link&gt;</span></p>", "TIPQA Alert - CM Notification");
        insertDefaultNotificationTemplate(session, businessUnit, "CM", "Notification", "<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert - CM Assignment");
        insertDefaultNotificationTemplate(session, businessUnit, "APQ", "Notification", "<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert");
        insertDefaultNotificationTemplate(session, businessUnit, "RSK", "Notification", "<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert");
        insertDefaultNotificationTemplate(session, businessUnit, "FME", "Notification", "<p>Failure Mode and Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>", "TIPQA Alert");
        insertNotificationTemplateWithDescription(session, businessUnit, "PLAN_APPR_TYPE_MFG", "Default Mfg. Plan Template", "<p>Plan Number &lt;Plan Number&gt; Plan Revision &lt;Plan Revision&gt; for Part Number &lt;Part Number&gt; Part Description &lt;Part Description&gt; Part Revision &lt;Part Revision&gt; Business Unit &lt;Business Unit&gt; is at an Approval Status of &#39;Waiting&#39;  for the following Responsible For Approval Login / Approval Group : &lt;Responsible for Approval&gt; </p>", "TIPQA Alert");
        insertNotificationTemplateWithDescription(session, businessUnit, "PLAN_APPR_TYPE_WO", "Default Work Order Template", "<p>Work Order &lt;Work Order&gt; Change Event &lt;Change Event Number&gt; for Part Number &lt;Part Number&gt; Part Description &lt;Part Description&gt; Part Revision &lt;Part Revision&gt; Business Unit &lt;Business Unit&gt; is at an Approval Status of &#39;Waiting&#39;  for the following Responsible For Approval Login / Approval Group : &lt;Responsible for Approval&gt; </p>", "TIPQA Alert");
    }

    private String getDefaultGtProgramNotificationTemplate() {
        return "'<p>GT Asset &lt;ASSET_NUMBER&gt; in  Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) has Been Checked out to Customer (&lt;CUSTOMER_NUMBER&gt;).</p><p><br></p><p>Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;</p><p>&lt;CHECKED_OUT_BY&gt; &lt;CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL&gt;</p>'";
    }
    private boolean insertNCDefaultNotificationTemplate(Session session, String businessUnit) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default NC Notification Template");
        newTemplate.setModuleType("NC");
        newTemplate.setSubject("TIPQA Alert");
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent("NC document &lt;NC Number&gt; Quantity Nonconforming &lt;NC_QTY_NC&gt; at Status &lt;NC Status&gt; in Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt; was assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) by &lt;NONCONFORM.WHO_MODIFIED&gt; ( &lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL&gt; ) on &lt;NONCONFORM.DATE_MODIFIED&gt; &lt;WITH_COMMENTS&gt;");
        session.save(newTemplate);
        return true;
    }

    private boolean insertNCDefaultEscalationTemplate(Session session, String businessUnit) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default NC Escalation Template");
        newTemplate.setModuleType("NC");
        newTemplate.setSubject("TIPQA Alert");
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent("Nonconformance &lt;NC Number&gt; Part Number &lt;Part Number&gt; Quantity &lt;NC_QTY_NC&gt; is assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated. Last Action &lt;NONCONFORM.DATE_MODIFIED&gt; Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt;. NC Summary: &lt;NONCONFORM.NC_SUMMARY&gt;");
        session.save(newTemplate);
        return true;
    }

    private boolean insertCHDefaultNotificationTemplate(Session session, String businessUnit) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default CH Notification Template");
        newTemplate.setModuleType("CH");
        newTemplate.setSubject("TIPQA Alert");
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent("Complaint Handling Default Notification CH Document &lt;Ch Number&gt; at Status &lt;Ch Status&gt; in Business Unit &lt;CH IDENTIFICATION BUSINESS UNIT&gt; was assigned to &lt;CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CH_IDENTIFICATION.DATE_MODIFIED&gt;.");
        session.save(newTemplate);
        return true;
    }

    private boolean insertCHDefaultEscalationTemplate(Session session, String businessUnit) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default CH Escalation Template");
        newTemplate.setModuleType("CH");
        newTemplate.setSubject("TIPQA Alert");
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent("CH Document &lt;CH_IDENTIFICATION.CANUMBER&gt; Customer &lt;CUSTOMER_NUMBER&gt; in Business Unit &lt;CH_IDENTIFICATION.BUSINESS_UNIT&gt; is assigned to &lt;CH_IDENTIFICATION.CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escalated.");
        session.save(newTemplate);
        return true;
    }

    private boolean insertDefaultNotificationTemplate(Session session, String businessUnit, String moduleType, String notificationType, String content) {

        return insertDefaultNotificationTemplate(session, businessUnit, moduleType, notificationType, content, null);
    }

    private boolean insertDefaultNotificationTemplate(Session session, String businessUnit, String moduleType, String notificationType, String content, String subject) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default " + moduleType + " " + notificationType + " Template");
        newTemplate.setModuleType(moduleType);
        if(StringHelper.isNullorEmpty(subject)) {
            newTemplate.setSubject("TIPQA Alert");
        }
        else {
            newTemplate.setSubject(subject);
        }
        if("Default GT Program Notification Template".equals(newTemplate.getDescription())) {
            newTemplate.setSubject("Asset Number <ASSET_NUMBER> has Been Checked out to Customer <CUSTOMER_NUMBER>");
        }
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent(content);
        session.save(newTemplate);
        return true;
    }

    // TODO: insertDefaultNotificationTemplate and insertNotificationTemplateWithDescription can be used together to reduce redundancy
    private boolean insertNotificationTemplateWithDescription(Session session, String businessUnit, String moduleType,
                                                              String description, String content, String subjectStr) {
        try {
            GNotificationTemplate newTemplate = new GNotificationTemplate();
            newTemplate.setBusinessUnit(businessUnit);
            newTemplate.setDescription(description);
            newTemplate.setModuleType(moduleType);
            String subject = StringHelper.isNullorEmpty(subjectStr) ? "TIPQA Alert" : subjectStr;
            newTemplate.setSubject(subject);
            newTemplate.setContent(content);
            newTemplate.setFromEmail("SMTP_USERNAME");
            session.save(newTemplate);
        } catch (Exception ex) {
            System.out.println(ex.getStackTrace());
            return false;
        }
        return true;
    }

    public GNotificationTemplate getNotificationTemplateByPk(long gNotificationTemplatePk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "gNotificationTemplatePk", gNotificationTemplatePk));
        GNotificationTemplate response = querySingle(session, GNotificationTemplate.class, conditions);
        response.setContentText(response.getContent());
        return response;
    }

    private void insertDashboardDefaultNotificationTemplate(Session session, String businessUnit) {
        session.save(prepareTemplateForDashboard(businessUnit, true));
        session.save(prepareTemplateForDashboard(businessUnit, false));
    }

    private GNotificationTemplate prepareTemplateForDashboard(String businessUnit, boolean isHigh) {
        GNotificationTemplate newTemplate = new GNotificationTemplate();
        newTemplate.setBusinessUnit(businessUnit);
        newTemplate.setDescription("Default " + (isHigh ? "High" : "Low") + " Alert Notification");
        newTemplate.setModuleType("DASHBO");
        newTemplate.setSubject("Trend <Trend Name> Has Reached " + (isHigh ? "or Exceeded the High" : "or Gone Below the Low") + " Alert");
        newTemplate.setFromEmail("SMTP_USERNAME");
        newTemplate.setContent("The email is being sent to let you know that the Dashboard Trend &lt;Trend Name&gt;, has " +
                "reached " + (isHigh ? "or exceeded the high" : "or gone below the low") + " limit &lt;Limit&gt; with the Value of &lt;Value&gt;.");
        return newTemplate;
    }

    public List<GNotificationTemplate> getNotificationTemplatesByDescriptionList(
            String moduleType,
            String businessUnit,
            List<String> descriptionList
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT G_NOTIFICATION_TEMPLATE_PK, "
                + "DESCRIPTION, "
                + "BUSINESS_UNIT, "
                + "MODULE_TYPE, "
                + "SUBJECT, "
                + "FROM_EMAIL, "
                + "REVISED_BY, "
                + "DATE_REVISED, "
                + "CONTENT\n"
                + "FROM G_NOTIFICATION_TEMPLATE ");
        sb.append(" WHERE BUSINESS_UNIT = :businessUnit ");
        sb.append(" AND MODULE_TYPE = :moduleType ");
        if(descriptionList != null && !descriptionList.isEmpty()) {
            sb.append(" AND DESCRIPTION in :descriptionList ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("moduleType", moduleType);
        if(descriptionList != null && !descriptionList.isEmpty()) {
            query.setParameterList("descriptionList", descriptionList);
        }

        query.addEntity(GNotificationTemplate.class);
        List<GNotificationTemplate> response = query.list();
        for(GNotificationTemplate element: response) {
            element.setContentText(element.getContent());
        }

        return response;
    }

    public List<GNotificationTemplate> getNotificationTemplateList(List<String> descriptions, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "description", descriptions));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<GNotificationTemplate> gNotificationTemplates = queryList(GNotificationTemplate.class, conditions);
        return gNotificationTemplates;
    }

    public Map<String, Pair<Long,String>> getNotificationTemplatePkByDescriptionForModule(
            List<String> descriptionList,
            String moduleType,
            List<String> businessUnitList
    ) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT G_NOTIFICATION_TEMPLATE_PK, "
                + "DESCRIPTION, "
                + "BUSINESS_UNIT "
                + "FROM G_NOTIFICATION_TEMPLATE ");
        sb.append(" WHERE BUSINESS_UNIT IN :businessUnit ");
        sb.append(" AND MODULE_TYPE = :moduleType ");
        sb.append(" AND DESCRIPTION in :descriptionList ");
        NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(sb.toString());
        query.setParameterList("businessUnit", businessUnitList);
        query.setParameter("moduleType", moduleType);
        query.setParameterList("descriptionList", descriptionList);

        Map<String, Pair<Long,String>> resultMap = new HashMap<>();
        List<Object[]> response = query.list();
        for(Object[] row: response) {
            resultMap.put(
                    StringHelper.getStringValueFromQueryResult(row[1]),
                    new Pair<>((row[0] != null) ? ((BigDecimal) row[0]).longValueExact() : 0L, StringHelper.getStringValueFromQueryResult(row[2]))
            );
        }
        return resultMap;
    }
}
