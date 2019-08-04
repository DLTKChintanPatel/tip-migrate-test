// LINT_TAG 115029AC834CD4FAEC1290AC21685CAAB6901953A66653807926BF2DA441C2A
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
            sb.append("INSERT INTO v710_dev.dbo.G_NOTIFICATION_TEMPLATE\n" +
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
            sb.append("UPDATE v710_dev.dbo.G_NOTIFICATION_TEMPLATE\n" +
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
}
