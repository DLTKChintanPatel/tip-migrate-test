// LINT_TAG D131747100CA98A8FA023A2BF9E8AF778BA47ADAEE673B8A55A7D371877302E3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateLowerDetailsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Ryali
 */
@Repository(value = "FmeTaskPlanTemplateDAO")
@Transactional
public class FmeTaskPlanTemplateDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(FmeTaskPlanTemplateDAO.class);
    @Autowired
    private SessionFactory sessionFactory;

    public List<FmeTaskPlanTemplateUpper> getFmeTaskPlanTemplate(String templateName, String templateDesc, String appliesToFME,
                                                            String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        //Used depricated createCriteria because this table hbm has composit key with Business Unit
        Criteria cr = session.createCriteria(FmeTaskPlanTemplateUpper.class);

        if(!StringHelper.isNullorEmpty(templateName)) {
            cr.add(Restrictions.like("templateName", templateName));
        }

        if(!StringHelper.isNullorEmpty(templateDesc)) {
            cr.add(Restrictions.like("templateDesc", templateDesc));
        }

        if(!StringHelper.isNullorEmpty(appliesToFME)) {
            cr.add(Restrictions.eq("appliesToFME", appliesToFME));
        }

        if(!StringHelper.isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<FmeTaskPlanTemplateUpper> fmeTaskPlanTemplateUpperList = cr.list();
        return fmeTaskPlanTemplateUpperList;
    }

    public List<FmeTaskPlanTemplateLower> getFmeTaskPlanTemplateLower(long templateUlsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        //Used depricated createCriteria because this table hbm has composit key with Business Unit
        Criteria cr = session.createCriteria(FmeTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("templateULSN", templateUlsn));
        cr.addOrder(Order.asc("fmeTaskSequence"));
        List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLowerList = cr.list();
        return fmeTaskPlanTemplateLowerList;
    }

    public FmeTaskPlanTemplateLower getUniqueFmeTaskPlanTemplateLower(long templateLlsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        //Used depricated createCriteria because this table hbm has composit key with Business Unit
        Criteria cr = session.createCriteria(FmeTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("templateLLSN", templateLlsn));
        cr.setMaxResults(1);
        FmeTaskPlanTemplateLower fmeTaskPlanTemplateLower = (FmeTaskPlanTemplateLower)cr.uniqueResult();
        return fmeTaskPlanTemplateLower;
    }

    public FmeTaskPlanTemplateLower getFmeTaskPlanTemplateLowerData(long templateLLSN, String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("templateLLSN", templateLLSN));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("fmeTaskSequence"));
       FmeTaskPlanTemplateLower fmeTaskPlanTemplateLower = (FmeTaskPlanTemplateLower) cr.uniqueResult();
        return fmeTaskPlanTemplateLower;
    }

    public Boolean deleteFmeTaskTemplateLowerData(Long templateLLSN, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM FME_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_LLSN = :TEMPLATE_LLSN AND BUSINESS_UNIT = :BUSINESS_UNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("TEMPLATE_LLSN", templateLLSN);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public boolean saveOrUpdateFmeTaskPlanTemplate(FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper) throws Throwable {
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            ZNextId fmeTaskPlanTemplateUpperNext = null;
            if (fmeTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                fmeTaskPlanTemplateUpperNext = getNext("FME_TASK_PLAN_TEMPLATE_UPPER", fmeTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
                fmeTaskPlanTemplateUpper.setTemplateULSN(fmeTaskPlanTemplateUpperNext.getNextId());
            }
            session.saveOrUpdate(fmeTaskPlanTemplateUpper);
            tx.commit();
            if(fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower()== null){
                fmeTaskPlanTemplateUpper.setFmeTaskPlanTemplateLower(new ArrayList<FmeTaskPlanTemplateLower>());
            }
            if (fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower().size() > 0) {
                for (FmeTaskPlanTemplateLower fmeTaskPlanTemplateLower : fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower()) {
                    ZNextId fmeTaskPlanTemplateLowerNext = null;
                    if (fmeTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                        fmeTaskPlanTemplateLower.setTemplateULSN(fmeTaskPlanTemplateUpperNext.getNextId());
                    } else {
                        fmeTaskPlanTemplateLower.setTemplateULSN(fmeTaskPlanTemplateUpper.getTemplateULSN());
                    }

                    if (fmeTaskPlanTemplateLower.getTemplateLLSN() == 0) {
                        fmeTaskPlanTemplateLowerNext = getNext("FME_TASK_PLAN_TEMPLATE_LOWER", fmeTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                        fmeTaskPlanTemplateLower.setTemplateLLSN(fmeTaskPlanTemplateLowerNext.getNextId());
                    }
                    session.saveOrUpdate(fmeTaskPlanTemplateLower);
                    tx.commit();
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

    public FmeTaskPlanTemplateUpper getFmeTaskPlanTemplate(List<String> businessUnitList, String templateName, long templateULSN, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeTaskPlanTemplateUpper.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("templateName", templateName));
        FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper = (FmeTaskPlanTemplateUpper) cr.uniqueResult();
        if (isNull(fmeTaskPlanTemplateUpper)) {
            return null;
        }
        return fmeTaskPlanTemplateUpper;
    }
     
    public List<FmeTaskPlanTemplateUpper> getFmeTaskPlanTemplateUpperList(String templateName, String templateDesc, String appliesToFME, String rStatus, List<String> businessUnitList) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(FmeTaskPlanTemplateUpper.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus", rStatus));

        if (!StringHelper.isNullorEmpty(templateName)) {
            if (templateName.contains("%") || templateName.contains("_")) {
                ca.add(Restrictions.like("templateName", templateName));
            } else {
                ca.add(Restrictions.eq("templateName", templateName));
            }
        }
        if (!StringHelper.isNullorEmpty(templateDesc)) {
            if (templateDesc.contains("%") || templateDesc.contains("_")) {
                ca.add(Restrictions.like("templateDesc", templateDesc));
            } else {
                ca.add(Restrictions.eq("templateDesc", templateDesc));
            }
        }
        if (!StringHelper.isNullorEmpty(appliesToFME)) {
            ca.add(Restrictions.eq("appliesToFME", appliesToFME));
        }
        List<FmeTaskPlanTemplateUpper> dmFmeTaskPlanList = ca.list();
        return dmFmeTaskPlanList;
    }
    
    public List<FmeTaskPlanTemplateLowerDetailsDTO> getFmeTaskPlanTemplateLowerList(long templateULSN, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  FME_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_LLSN,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.BUSINESS_UNIT,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_ULSN,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.ITEM,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.FUNCTIONS,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.REQUIREMENTS,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.WHO_MODIFIED,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.DATE_MODIFIED,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.TASK_SEQUENCE,");
        sql.append(" FME_TASK_PLAN_TEMPLATE_LOWER.ASSIGN_TO,");
        sql.append(" FROM FME_TASK_PLAN_TEMPLATE_LOWER");
        sql.append(" WHERE FME_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_ULSN = :templateULSN");
        sql.append(" AND FME_TASK_PLAN_TEMPLATE_LOWER.BUSINESS_UNIT IN (:businessUnitList) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateULSN", templateULSN);
        
        List<Object[]> queryResult = query.list();
        List<FmeTaskPlanTemplateLowerDetailsDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            FmeTaskPlanTemplateLowerDetailsDTO record = new FmeTaskPlanTemplateLowerDetailsDTO();
            record.setTemplateLLSN(!isNull(element[0]) ? ((Number)element[0]).longValue() : 0);
            record.setBusinessUnit((String)element[1]);
            record.setTemplateULSN(!isNull(element[2]) ? ((Number)element[2]).longValue() : 0);
            record.setItem((String)element[3]);
            record.setFunctions((String)element[4]);
            record.setRequirements((String)element[5]);
            record.setWhoModified((String)element[6]);
            record.setDateModified((Date)element[7]);
            record.setTaskSequence(!isNull(element[8]) ? ((Number)element[8]).longValue() : 0);
            record.setAssignTo((String)element[9]);
            response.add(record);
        }
        return response;
    }
}
