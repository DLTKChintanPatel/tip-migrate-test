// LINT_TAG DD636018BE230D521A6EF1A2AFC981D9CBBF3644A3A4E783C07D6E9F52C15C5C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Ryali
 */

@Repository(value = "DmTaskCodeDAO")
@Transactional
public class DmTaskCodeDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger( DmTaskCodeDAO.class );
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean saveDMTaskCode(GTaskCode dmTaskCode, boolean isNew) throws Throwable {
        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(dmTaskCode);
            } else {
                session.update(dmTaskCode);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        }
        return true;
    }
    
    public GTaskCode getDMTaskCode(List<String> businessUnitList, String taskCode, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.in("RStatus", "A","I"));
        }
        cr.add(Restrictions.eq("taskCode", taskCode));
        GTaskCode dmTaskCodeRecord = (GTaskCode) cr.uniqueResult();
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
    
    
    public List<GTaskCode> getDMTaskCode(
            List<String> businessUnitList, 
            String taskCode,
            String taskDesc,
            String taskPlanCompletion,
            String appliesToDM,
            String rStatus) {

/*        List<GTaskCode> dmTaskCodeList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GTaskCode> criteria = builder.createQuery(GTaskCode.class);
            Root<GTaskCode> root = criteria.from(GTaskCode.class);

            
            final List<Predicate> predicates = new ArrayList<>(6);
            if (!StringHelper.isNullorEmpty(taskCode)) {
                if (taskCode.contains("%") || taskCode.contains("_")) {
                    predicates.add(builder.like(root.<String>get("taskCode"), taskCode));
                } else {
                    predicates.add(builder.equal(root.get("taskCode"), taskCode));
                }
            }

            if (!StringHelper.isNullorEmpty(taskDesc)) {
                if (taskDesc.contains("%") || taskDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("taskDesc"), taskDesc));
                } else {
                    predicates.add(builder.equal(root.get("taskDesc"), taskDesc));
                }
            }

            
            if (!StringHelper.isNullorEmpty(taskPlanCompletion)) {
                predicates.add(builder.equal(root.get("taskPlanCompletion"), taskPlanCompletion));
            }
            
            if (!StringHelper.isNullorEmpty(appliesToDM)) {
                predicates.add(builder.equal(root.get("appliesToDM"), appliesToDM));
            }
            
            if (!StringHelper.isNullorEmpty(rStatus)) {
                predicates.add(builder.equal(root.get("RStatus"), rStatus));
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList.get(0)));
            }
            
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            dmTaskCodeList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        */
        

        //New Code
        
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        try {
        session = sessionFactory.getCurrentSession();
        cr = session.createCriteria(GTaskCode.class);
        if (!StringHelper.isNullorEmpty(taskCode)) {
            if (taskCode.contains("%") || taskCode.contains("_")) {
                cr.add(Restrictions.like("taskCode", taskCode));
            } else {
                cr.add(Restrictions.eq("taskCode", taskCode));
            }
        }
        if (!StringHelper.isNullorEmpty(taskDesc)) {
            if (taskDesc.contains("%") || taskDesc.contains("_")) {
                cr.add(Restrictions.like("taskDesc", taskDesc));
            } else {
                cr.add(Restrictions.eq("taskDesc", taskDesc));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if (!StringHelper.isNullorEmpty(rStatus)) {
            cr.add(Restrictions.eq("RStatus", rStatus));
        }
        }catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        
        List<GTaskCode> list = cr.list();
        return list;
        
    }
    
    public List<GTaskCode> getDMTaskCodeList() {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
//        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GTaskCode> dmTaskCodeList = cr.list();
//        try {
//            Session session = sessionFactory.getCurrentSession();
//           dmTaskCodeList = session.createQuery("from DmTaskCode").list();
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//        }

        return dmTaskCodeList;
    }
    
    public List<GTaskCode> deleteDmTaskCode(long dmTaskCodePk) throws Exception{
        Transaction tx = null;
        List<GTaskCode> dmTaskCodeList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GTaskCode dmTaskCode = session.load(GTaskCode.class, dmTaskCodePk);
            session.delete(dmTaskCode);
            tx.commit();
            dmTaskCodeList = getDMTaskCodeList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return dmTaskCodeList;
    }
    
}
