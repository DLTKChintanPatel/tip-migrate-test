// LINT_TAG 84F308FD563ADF25F0DF95109727EFA0F5696582FAC5C2D6D8FA667DDC8ED73E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.criterion.Subqueries;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiCommCritDAO")
@Transactional
public class RiCommCritDAO {
    
    final static Logger logger = LogManager.getLogger(RiCommCritDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiCommCrit> getRiCommonCriteriaList(String critCode, String critDesc, String classification, Date revisedDateFrom, Date revisedDateTo, 
            String revisedBy, String skillLevel, String accountability, List<String> businessUnitList){
        List<RiCommCrit> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCommCrit> criteria = builder.createQuery(RiCommCrit.class);
            Root<RiCommCrit> root = criteria.from(RiCommCrit.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    predicates.add(builder.like(root.<String>get("critCode"), critCode));
                } else {
                    predicates.add(builder.equal(root.get("critCode"), critCode));
                }
            }

            if (!isNullorEmpty(critDesc)) {
                if (critDesc.contains("%") || critDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("critDesc"), critDesc));
                } else {
                    predicates.add(builder.equal(root.get("critDesc"), critDesc));
                }
            }
            
            if (!isNullorEmpty(classification)) {
                if (classification.contains("%") || classification.contains("_")) {
                    predicates.add(builder.like(root.<String>get("classification"), classification));
                } else {
                    predicates.add(builder.equal(root.get("classification"), classification));
                }
            }
            
            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    predicates.add(builder.like(root.<String>get("whoModified"), revisedBy));
                } else {
                    predicates.add(builder.equal(root.get("whoModified"), revisedBy));
                }
            }
            
            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    predicates.add(builder.like(root.<String>get("skillLevel"), skillLevel));
                } else {
                    predicates.add(builder.equal(root.get("skillLevel"), skillLevel));
                }
            }
            
//            if (!StringHelper.isNullorEmpty(rStatus)) {
//                predicates.add(builder.equal(root.get("RStatus"), rStatus));
//            }
            
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            }
            
            if(!isNullorEmpty((accountability))) {
                predicates.add(builder.equal(root.get("accountability"), accountability));
            }
                        
            if(revisedDateFrom != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("critDate"), revisedDateFrom));
            }
            
            if(revisedDateTo != null){
                predicates.add(builder.lessThanOrEqualTo(root.<Date>get("critDate"), revisedDateTo));
            }
            
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }
    
    
    public RiCommCrit getRiCommonCriteria(String critCode, String businessUnit){
        RiCommCrit response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCommCrit> criteria = builder.createQuery(RiCommCrit.class);
            Root<RiCommCrit> root = criteria.from(RiCommCrit.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.equal(root.get("critCode"), critCode));
            
            
            if (businessUnit != null && !businessUnit.isEmpty()) {
                predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
            }
            
            
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            response = session.createQuery(criteria).uniqueResult();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return response;
    }
    
    public RiCommCritHist getRiCommonCriteriaHistRecord(String critCode, String businessUnit){
        RiCommCritHist response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(RiCommCritHist.class);
            Projection proj = Projections.max("critRev");
            maxRevisionQuery.add(Restrictions.eq("critCode", critCode));
            maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
            maxRevisionQuery.setProjection(proj);

            Criteria cr = session.createCriteria(RiCommCritHist.class);
            cr.add(Restrictions.eq("critCode", critCode));
            cr.add(Restrictions.le("businessUnit", businessUnit));
            cr.add(Subqueries.propertyEq("critRev", maxRevisionQuery));
            response = (RiCommCritHist) cr.uniqueResult();
            return response;
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return response;

    }
    
        // This method saves the RI Common Criteria and it's history record for maintenance screen
    public void saveRiCommonCriteriaAndHist ( RiCommCrit riCommonCriteria, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            RiCommCritHist riCommCritHist = new RiCommCritHist();
            PropertyHelper.copyProperties( riCommonCriteria, riCommCritHist, PropertyHelper.getNullPropertyNames( riCommonCriteria ) );
            if(isNew){
                session.save( riCommonCriteria );
            }
            else{
                session.update( riCommonCriteria );
            }
            session.save( riCommCritHist );
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    // This method saves the Ip Criteria and it's history record for maintenance screen
    public void deleteRiCommonCriteria ( RiCommCrit riCommonCriteria ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete( riCommonCriteria );
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
}
