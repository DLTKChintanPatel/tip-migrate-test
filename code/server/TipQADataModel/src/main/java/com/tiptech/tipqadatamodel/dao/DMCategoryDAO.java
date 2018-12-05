// LINT_TAG B9EE3B754E0202E3EE5585A199309D524E7153D401A92AFD82388DEFB9C2E97
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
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
import org.hibernate.SQLQuery;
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
@Repository(value = "DMCategoryDAO")
@Transactional
public class DMCategoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
//    @Autowired
//    private DmCatToApprovalDAO dmCatToApprovalDAO;

    public boolean saveDMCategory(DmCategory dmCategory, boolean isNew) throws Throwable {
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(dmCategory);
//                for(DmCatToAprovals dmCatToAprovals: dmCatToAprovalsList){
//                   session.save(dmCatToAprovals);
//                }
            } else {
                session.update(dmCategory);
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        }
        return true;
    }

    public DmCategory getDMCategory(List<String> businessUnitList, long dmCategoryPk, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("dmCategoryPk", dmCategoryPk));
        DmCategory dmCategoryRecord = (DmCategory) cr.uniqueResult();
        Criteria cr1 = session.createCriteria(DmCatToAprovals.class); 
              dmCategoryRecord.setDmCatToAprovalsList(cr1.add(Restrictions.eq("dmCategory", dmCategoryRecord.getDmCategory())).list()); 
        
        if (isNull(dmCategoryRecord)) {
            return null;
        }
        return dmCategoryRecord;
    }
    
    public DmCategory dmCategoryCheck(String dmCategory) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmCategory.class);
        cr.add(Restrictions.eq("dmCategory", dmCategory));
        
        DmCategory dmCategoryRecord = (DmCategory) cr.uniqueResult();
        if (isNull(dmCategoryRecord)) {
            return null;
        }
        return dmCategoryRecord;
    }

    public List<DmCategory> getDMCategory(
            List<String> businessUnitList,
            String dmCategory,
            String dmCategoryDesc,
            String appliesToDmViewer,
            String rStatus) {

        List<DmCategory> dmCategoryList = null;
        List<DmCatToAprovals> dmCatToAprovalsList = null;
        List<DmCategory> dmCategoryReturnList = new ArrayList<DmCategory>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<DmCategory> criteria = builder.createQuery(DmCategory.class);
            Root<DmCategory> root = criteria.from(DmCategory.class);

            /**
             * Build Predicate List Begins
             */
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
            /**
             * Build Predicate List Ends
             */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            dmCategoryList = session.createQuery(criteria).getResultList();
            
            for(DmCategory dmCategoryObj:dmCategoryList){
               Criteria cr = session.createCriteria(DmCatToAprovals.class); 
              dmCatToAprovalsList =  cr.add(Restrictions.eq("dmCategory", dmCategoryObj.getDmCategory())).list(); 
                dmCategoryObj.setDmCatToAprovalsList(dmCatToAprovalsList);
                dmCategoryReturnList.add(dmCategoryObj);
            }
            
            
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCategoryReturnList;
    }

    public List<DmCategory> getDMCategoryList() {

        List<DmCategory> dmCategoryList = null;
        List<DmCatToAprovals> dmCatToAprovalsList = null;
        List<DmCategory> dmCategoryReturnList = new ArrayList<DmCategory>();
        try {
            Session session = sessionFactory.getCurrentSession();
            dmCategoryList = session.createQuery("from DmCategory").list();
            for(DmCategory dmCategory:dmCategoryList){
               Criteria cr = session.createCriteria(DmCatToAprovals.class); 
              dmCatToAprovalsList =  cr.add(Restrictions.eq("dmCategory", dmCategory.getDmCategory())).list(); 
                dmCategory.setDmCatToAprovalsList(dmCatToAprovalsList);
                dmCategoryReturnList.add(dmCategory);
            }
            
            
                         
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCategoryReturnList;
    }

    public List<DmCategory> deleteDmCategory(long dmCategoryPk) throws Exception {
        Transaction tx = null;
        List<DmCategory> dmCategoryList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            DmCategory dmCategory = session.load(DmCategory.class, dmCategoryPk);
            session.delete(dmCategory);
            tx.commit();
            dmCategoryList = getDMCategoryList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return dmCategoryList;
    }

}
