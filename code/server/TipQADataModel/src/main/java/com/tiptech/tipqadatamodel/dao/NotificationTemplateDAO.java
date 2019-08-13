// LINT_TAG B3576AFAFFF62C1D94D7C5FE6D26302A76875CD67DA902EDB311FA2FD5997485
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import java.sql.SQLException;
import java.util.List;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnit", businessUnitList);
        if(moduleType != null && !moduleType.isEmpty()) {
            query.setParameter("moduleType", moduleType);
        }
        
        query.addEntity(GNotificationTemplate.class);
        List<GNotificationTemplate> response = query.list();
        for(GNotificationTemplate element: response) {
            if(element.getContent() == null) {
                element.setContentText("");
            } else {
                try {
                    element.setContentText(element.getContent().getSubString(1, (int)element.getContent().length()));
                } catch (SQLException e) {
                    // TODO: 
                }
            }
        }
        
        return response;
    }

    public GNotificationTemplate getNotificationTemplate(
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
        if(moduleType != null && !moduleType.isEmpty()) {
            sb.append(" AND DESCRIPTION = :description ");
        }
        Session session = sessionFactory.getCurrentSession();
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
            if(element.getContent() == null) {
                element.setContentText("");
            } else {
                try {
                    element.setContentText(element.getContent().getSubString(1, (int)element.getContent().length()));
                } catch (SQLException e) {
                    // TODO: 
                }
            }
        }
        if(response == null || response.isEmpty()) {
            return null;
        }
        return response.get(0);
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
        insertNCDefaultNotificationTemplate(businessUnit);
        insertNCDefaultEscalationTemplate(businessUnit);
        insertDefaultNotificationTemplate(businessUnit, "DM", "Notification", "'Document Management Default Notification DM Document &lt;DM_DOCUMENT.DMSN&gt; at Status &lt;DM Status&gt; in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; was assigned to &lt;DM_DOCUMENT.WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) on &lt;DM_DOCUMENT.DATE_MODIFIED&gt;.'");
        insertDefaultNotificationTemplate(businessUnit, "DM", "Escalation", "'Document &lt;DM_DOCUMENT.DMSN&gt; Title &lt;DM Title&gt; Owner &lt;DM_DOCUMENT.OWNER&gt; (&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL&gt;) in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; is assigned to &lt;DM_DOCUMENT.DM_WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated.'");
        insertDefaultNotificationTemplate(businessUnit, "CA", "Notification", "'Corrective Action Default Notification CA Document &lt;CA Number&gt; at Status &lt;CA Status&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; was assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CORRECT.DATE_MODIFIED&gt;.'");
        insertDefaultNotificationTemplate(businessUnit, "CA", "Escalation", "'Corrective &lt;CA Number&gt; Part Number &lt;Part Number&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; is assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escelated.'");
        insertCHDefaultNotificationTemplate(businessUnit);
        insertCHDefaultEscalationTemplate(businessUnit);
    }
    
    public boolean insertNCDefaultNotificationTemplate(String businessUnit) {
        boolean isSuccess = false;
        try {
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)\n" 
                    + " VALUES ('Default NC Notification Template',"
                    + " :businessUnit ,"
                    + " 'NC',"
                    + " 'TIPQA Alert',"
                    + " 'SMTP_USERNAME',"
                    + " 'NC document &lt;NC Number&gt; Quantity Nonconforming &lt;NC_QTY_NC&gt; at Status &lt;NC Status&gt; in Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt; was assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) by &lt;NONCONFORM.WHO_MODIFIED&gt; ( &lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL&gt; ) on &lt;NONCONFORM.DATE_MODIFIED&gt; &lt;WITH_COMMENTS&gt;' "
                    + " )");
            Session session = sessionFactory.getCurrentSession();
            System.out.println("sql.toString()" + sql.toString());
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            isSuccess = true;
        } catch (Exception e){
            throw e;
        }
        return isSuccess;
    }

    public boolean insertNCDefaultEscalationTemplate(String businessUnit) {
        boolean isSuccess = false;
        try {
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)\n" 
                    + " VALUES ('Default NC Escalation Template',"
                    + " :businessUnit ,"
                    + " 'NC',"
                    + " 'TIPQA Alert',"
                    + " 'SMTP_USERNAME',"
                    + " 'Nonconformance &lt;NC Number&gt; Part Number &lt;Part Number&gt; Quantity &lt;NC_QTY_NC&gt; is assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated. Last Action &lt;NONCONFORM.DATE_MODIFIED&gt; Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt;. NC Summary: &lt;NONCONFORM.NC_SUMMARY&gt;' "
                    + " )");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            isSuccess = true;
        } catch (Exception e){
            throw e;
        }
        return isSuccess;
    }

    public boolean insertCHDefaultNotificationTemplate(String businessUnit) {
        boolean isSuccess = false;
        try {
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)\n"
                    + " VALUES ('Default CH Notification Template',"
                    + " :businessUnit ,"
                    + " 'CH',"
                    + " 'TIPQA Alert',"
                    + " 'SMTP_USERNAME',"
                    + " 'Complaint Handling Default Notification CH Document &lt;Ch Number&gt; at Status &lt;Ch Status&gt; in Business Unit &lt;CH IDENTIFICATION BUSINESS UNIT&gt; was assigned to &lt;CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CH_IDENTIFICATION.DATE_MODIFIED&gt;.' "
                    + " )");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            isSuccess = true;
        } catch (Exception e){
            throw e;
        }
        return isSuccess;
    }

    public boolean insertCHDefaultEscalationTemplate(String businessUnit) {
        boolean isSuccess = false;
        try {
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)\n"
                    + " VALUES ('Default CH Escalation Template',"
                    + " :businessUnit ,"
                    + " 'CH',"
                    + " 'TIPQA Alert',"
                    + " 'SMTP_USERNAME',"
                    + " 'CH Document &lt;CH_IDENTIFICATION.CANUMBER&gt; Customer &lt;CUSTOMER_NUMBER&gt; in Business Unit &lt;CH_IDENTIFICATION.BUSINESS_UNIT&gt; is assigned to &lt;CH_IDENTIFICATION.CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escelated.' "
                    + " )");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            isSuccess = true;
        } catch (Exception e){
            throw e;
        }
        return isSuccess;
    }

    public boolean insertDefaultNotificationTemplate(String businessUnit, String moduleType, String notificationType, String content) {
        boolean isSuccess = false;
        try {
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)\n"
                    + " VALUES ('Default " + moduleType + " " + notificationType + " Template',"
                    + " :businessUnit ,"
                    + " '" + moduleType + "',"
                    + " 'TIPQA Alert',"
                    + " 'SMTP_USERNAME',"
                    + " " + content + " "
                    + " )");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            isSuccess = true;
        } catch (Exception e){
            throw e;
        }
        return isSuccess;
    }

}
