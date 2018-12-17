// LINT_TAG FE5441A49C1791FD282C5353930C0832B396DAE9D360799360F3B879BD789FB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang.StringUtils;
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
public class GTaskPlanTemplateDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GTaskPlanTemplateDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    

    public List<GTaskPlanTemplateUpper> getTemplateNameList(String templateName, String rstatus, List<String> businessUnit, long templateULSN,String appliesToDM) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        List<GTaskPlanTemplateUpper> gTaskPlantemplateNameList = new ArrayList<GTaskPlanTemplateUpper>();
        if (!StringHelper.isNullorEmpty(templateName)) {
            cr.add(Restrictions.eq("templateName", templateName));
        }
        if (!StringHelper.isNullorEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        if (!StringHelper.isNullorEmpty(appliesToDM)) {
            cr.add(Restrictions.eq("appliesToDM", appliesToDM));
        }
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.addOrder(Order.asc("templateName"));
        List<GTaskPlanTemplateUpper> gTaskPlantemplateNameData = cr.list();
        for (GTaskPlanTemplateUpper template : gTaskPlantemplateNameData) {
            List<GTaskPlanTemplateLower> gtaskPlanTemplateLower = null;
            Criteria cr1 = session.createCriteria(GTaskPlanTemplateLower.class);
            cr1.add(Restrictions.in("businessUnit", businessUnit));
            cr1.add(Restrictions.eq("templateULSN", template.getTemplateULSN()));
            gtaskPlanTemplateLower = cr1.list();
            template.setGtaskPlanTemplateLower(gtaskPlanTemplateLower);
            gTaskPlantemplateNameList.add(template);

        }

        return gTaskPlantemplateNameList;
    }

    public GTaskPlanTemplateLower getGTaskPlanTemplateLowerData(long templateLLSN, String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("templateLLSN", templateLLSN));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("taskSequence"));
        cr.addOrder(Order.asc("taskCode"));
       GTaskPlanTemplateLower gTaskPlanTemplateLower = (GTaskPlanTemplateLower) cr.uniqueResult();
        return gTaskPlanTemplateLower;
    }

    public Boolean deleteTaskCodeTemplateData(Long templateLLSN, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_LLSN = :TEMPLATE_LLSN AND BUSINESS_UNIT = :BUSINESS_UNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("TEMPLATE_LLSN", templateLLSN);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public boolean saveOrUpdateGTaskPlanTemplate(GTaskPlanTemplateUpper gTaskPlanTemplateUpper) throws Throwable {
       
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            ZNextId gTaskPlanTemplateUpperNext = null;
            if (gTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                gTaskPlanTemplateUpperNext = getNext("G_TASK_PLAN_TEMPLATE_UPPER", gTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
                gTaskPlanTemplateUpper.setTemplateULSN(gTaskPlanTemplateUpperNext.getNextId());
            }
            session.saveOrUpdate(gTaskPlanTemplateUpper);
            tx.commit();
            if(gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()== null){
                gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(new ArrayList<GTaskPlanTemplateLower>());
            }
            if (gTaskPlanTemplateUpper.getGtaskPlanTemplateLower().size() > 0) {
                for (GTaskPlanTemplateLower gTaskPlanTemplateLower : gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()) {
                    ZNextId gTaskPlanTemplateLowerNext = null;
                    if (gTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                        gTaskPlanTemplateLower.setTemplateULSN(gTaskPlanTemplateUpperNext.getNextId());
                    } else {
                        gTaskPlanTemplateLower.setTemplateULSN(gTaskPlanTemplateUpper.getTemplateULSN());
                    }

                    if (gTaskPlanTemplateLower.getTemplateLLSN() == 0) {
                        gTaskPlanTemplateLowerNext = getNext("G_TASK_PLAN_TEMPLATE_LOWER", gTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                        gTaskPlanTemplateLower.setTemplateLLSN(gTaskPlanTemplateLowerNext.getNextId());
                    }
                    GTaskCode gTaskCode=null;
                        gTaskCode = getDMTaskCode(gTaskPlanTemplateLower.getTaskCode());
                        if(gTaskCode==null){
                        return false;
                        }else{
                           session.saveOrUpdate(gTaskPlanTemplateLower);
                            tx.commit();
                        }
                }
            }
            
            session.close();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        }
        return true;
    }

    public GTaskPlanTemplateUpper getGTaskPlanTemplate(List<String> businessUnitList, String templateName, long templateULSN, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("templateName", templateName));
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = (GTaskPlanTemplateUpper) cr.uniqueResult();
        if (isNull(gTaskPlanTemplateUpper)) {
            return null;
        }
        return gTaskPlanTemplateUpper;
    }
    
    
    public GTaskCode getDMTaskCode(String taskCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.eq("taskCode", taskCode));
        GTaskCode dmTaskCodeRecord = (GTaskCode) cr.uniqueResult();
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
}
