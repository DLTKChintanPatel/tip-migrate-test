// LINT_TAG 949620009138A457F084FEC3A99C73C85A2B1F278F01C4CF2E441FB5CA9A6BEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang.StringUtils;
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

@Repository(value = "KeywordDAO")
@Transactional
public class KeywordDAO extends BaseDAO{
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean saveKeyword(GKeyword gKeyword, boolean isNew) throws Throwable {
        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(gKeyword);
            } else {
                session.update(gKeyword);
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
    
    
    
    public GKeyword getGKeyword(List<String> businessUnitList, long gKeywordPk, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GKeyword.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("GKeywordPk", gKeywordPk));
        GKeyword gKeywordRecord = (GKeyword) cr.uniqueResult();
        if(isNull(gKeywordRecord)){
            return null;
        }
        return gKeywordRecord;
    }
    
    public List<DmCategory> getDMCategory(
            List<String> businessUnitList, 
            String dmCategory,
            String dmCategoryDesc,
            String appliesToDmViewer,
            String rStatus) {

        List<DmCategory> dmCategoryList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<DmCategory> criteria = builder.createQuery(DmCategory.class);
            Root<DmCategory> root = criteria.from(DmCategory.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>(6);
            if (!StringHelper.isNullorEmpty(dmCategory)) {
                if (dmCategory.contains("%") || dmCategory.contains("_")) {
                    predicates.add(builder.like(root.<String>get("dmCategory"), dmCategory));
                } else {
                    predicates.add(builder.equal(root.get("dmCategory"), dmCategory));
                }
            }

            if (!StringHelper.isNullorEmpty(dmCategoryDesc)) {
                if (dmCategoryDesc.contains("%") || dmCategoryDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("dmCategoryDesc"), dmCategoryDesc));
                } else {
                    predicates.add(builder.equal(root.get("dmCategoryDesc"), dmCategoryDesc));
                }
            }

            
            if (!StringHelper.isNullorEmpty(rStatus)) {
                predicates.add(builder.equal(root.get("RStatus"), rStatus));
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            }
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            dmCategoryList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCategoryList;
    }
    
    public List<GKeyword> getGKeywordList() {

        List<GKeyword> gKeywordList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
           gKeywordList = session.createQuery("from GKeyword").list();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return gKeywordList;
    }
    
    
    public List<GKeyword> deleteGKeyword(long gKeywordPk) throws Exception{
        Transaction tx = null;
        List<GKeyword> gKeywordList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GKeyword dmCategory = session.load(GKeyword.class, gKeywordPk);
            session.delete(dmCategory);
            tx.commit();
            gKeywordList = getGKeywordList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return gKeywordList;
    }
}
