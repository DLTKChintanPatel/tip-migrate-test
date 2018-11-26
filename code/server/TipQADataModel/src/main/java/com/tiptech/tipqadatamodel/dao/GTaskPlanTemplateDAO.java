// LINT_TAG E83AD73E7FF79F7B519834990EE0633B3141E0042907A373234D4CB0D65E5EBF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Ryali
 */

@Repository(value = "GTaskPlanTemplateDAO")
@Transactional
public class GTaskPlanTemplateDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GTaskPlanTemplateDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GTaskPlanTemplateUpper> getTemplateNameList(String templateName, String templateDesc, List<String> businessUnit) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        if (!StringHelper.isNullorEmpty(templateName)) {
            cr.add(Restrictions.eq("templateName", templateName));
        }
        if (!StringHelper.isNullorEmpty(templateDesc)) {
            cr.add(Restrictions.eq("templateDesc", templateDesc));
        }
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.addOrder(Order.asc("templateName"));
        List<GTaskPlanTemplateUpper> gTaskPlantemplateNameData = cr.list();
        return gTaskPlantemplateNameData;
    }
    
    public List<GTaskPlanTemplateLower> getGTaskPlanTemplateLowerData(long templateULSN, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("templateUlsn", templateULSN));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("taskSequence"));
        cr.addOrder(Order.asc("taskCode"));
        List<GTaskPlanTemplateLower> gTaskPlanTemplateLower = cr.list();
        return gTaskPlanTemplateLower;
    }
    
    public void saveUpdateDefectLocationDefectData(GTaskPlanTemplateLower gTaskPlanTemplateLower) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId gTaskPlanTemplateLowerNext = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (gTaskPlanTemplateLower.getTemplateLLSN()== 0) {
                gTaskPlanTemplateLowerNext = getNext("G_TASK_PLAN_TEMPLATE_LOWER", gTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                gTaskPlanTemplateLower.setTemplateLLSN(gTaskPlanTemplateLowerNext.getNextId());
            }
            session.saveOrUpdate(gTaskPlanTemplateLower);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }
    
     public Boolean deleteTaskCodeTemplateData(Long templateLLSN, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_LLSN = :TEMPLATE_LLSN AND BUSINESS_UNIT = :businessUnit");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("TEMPLATE_LLSN", templateLLSN);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }
    
}
