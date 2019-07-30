// LINT_TAG 8AED4F170C83ABF392C06D0F892A54D7DD489097ED8171C0C8B21024305CC172
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import java.util.ArrayList;
import java.util.List;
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,
                "businessUnit",
                businessUnitList));
        if(moduleType != null && !moduleType.isEmpty()){
            conditions.add(new QueryCondition(ConditionType.EQ,
                    "moduleType",
                    moduleType));
        }
        List<GNotificationTemplate> response = queryList(
                GNotificationTemplate.class,
                conditions);
        return response;
    }

    public GNotificationTemplate getNotificationTemplate(
            String description,
            String moduleType,
            List<String> businessUnitList
    ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,
                "businessUnit",
                businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ,
                "moduleType",
                moduleType));
        conditions.add(new QueryCondition(ConditionType.EQ,
                "description",
                description));
        GNotificationTemplate response = querySingle(
                GNotificationTemplate.class,
                conditions);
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
        List<Object[]> recordTypeList = query.list();
        String response = null;
        if(recordTypeList != null && !recordTypeList.isEmpty()) {
            response = (String) recordTypeList.get(0)[0];
        }
        return response;
    }

    public boolean saveNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        Session session = sessionFactory.getCurrentSession();
        try {
            session.saveOrUpdate(template);
            isSuccess = true;
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }

    public boolean deleteNotificationTemplate(GNotificationTemplate template) {
        boolean isSuccess = false;
        Session session = sessionFactory.getCurrentSession();
        try {
            session.delete(template);
            isSuccess = true;
        } catch (Exception ex) {
            throw ex;
        }
        return isSuccess;
    }
}
