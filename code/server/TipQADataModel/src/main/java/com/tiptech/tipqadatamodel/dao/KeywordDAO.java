// LINT_TAG 1002DE1B048EB3D91A7EC3C4C5CA87F91DD104BA6AE959FCF6536CCC57182E23
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Ryali
 */
@Repository(value = "KeywordDAO")
@Transactional
public class KeywordDAO extends BaseDAO{
    
//    public boolean saveKeyword(GKeyword gKeyword, boolean isNew) throws Throwable {
//        Transaction tx = null;
//        try(Session session = sessionFactory.openSession()) {
//            tx = session.beginTransaction();
//            tx.setTimeout(1000);
//            if(isNew) {
//                session.persist(gKeyword);
//            } else {
//                session.updateRelation(gKeyword);
//            }
//            tx.commit();
//        } catch (Throwable e) {
//            if(tx != null) {
//                tx.rollback();
//            }
//            logger.error(e.getMessage());
//            throw (e);
//        }
//        return true;
//    }
//    public GKeyword dmGKeywordCheck(String gKeyword,String BusinessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GKeyword.class);
//        cr.add(Restrictions.eq("keyword", gKeyword));
//        cr.add(Restrictions.eq("businessUnit", BusinessUnit));
//        
//        GKeyword gKeywordRecord = (GKeyword) cr.uniqueResult();
//        if (isNull(gKeywordRecord)) {
//            return null;
//        }
//        return gKeywordRecord;
//    }
//    public GKeyword getGKeyword(List<String> businessUnitList, long gKeywordPk, String rstatus) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GKeyword.class);
//        cr.add(Restrictions.in("businessUnit", businessUnitList));
//        if (StringUtils.isNotEmpty(rstatus)) {
//            cr.add(Restrictions.eq("RStatus", rstatus));
//        }
//        cr.add(Restrictions.eq("GKeywordPk", gKeywordPk));
//        GKeyword gKeywordRecord = (GKeyword) cr.uniqueResult();
//        if(isNull(gKeywordRecord)){
//            return null;
//        }
//        return gKeywordRecord;
//    }
    public GKeyword getGKeyword(List<String> businessUnitList, String keyword) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GKeyword.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("keyword", keyword));
        GKeyword gKeywordRecord = (GKeyword) cr.uniqueResult();
        if(isNull(gKeywordRecord)){
            return null;
        }
        return gKeywordRecord;
    }
    
    public List<GKeyword> getGKeyword(
            List<String> businessUnitList, 
            String keyword,
            String rStatus) {

        List<GKeyword> gKeywordList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GKeyword> criteria = builder.createQuery(GKeyword.class);
            Root<GKeyword> root = criteria.from(GKeyword.class);

            final List<Predicate> predicates = new ArrayList<>(6);
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            predicates.add(builder.equal(root.get("RStatus"), rStatus));

            /**
             * Build Predicate List Begins
             */
            if (!StringHelper.isNullorEmpty(keyword)) {
                if (keyword.contains("%") || keyword.contains("_")) {
                    predicates.add(builder.like(root.<String>get("keyword"), keyword));
                } else {
                    predicates.add(builder.equal(root.get("keyword"), keyword));
                }
            }
            /**
             * Build Predicate List Ends
             */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            criteria.orderBy(builder.asc(root.get("keyword")));
            gKeywordList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return gKeywordList;
    }
    
//    public List<GKeyword> getGKeywordList() {
//
//        List<GKeyword> gKeywordList = null;
//        try {
//            Session session = sessionFactory.getCurrentSession();
//           gKeywordList = session.createQuery("from GKeyword").list();
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//        }
//        return gKeywordList;
//    }
//    
    public BaseDTO deleteOrReactivateGKeyword(long gKeywordPk, String revisedBy, Date dateRevised) throws Exception {
        BaseDTO response = new BaseDTO();
            Session session = sessionFactory.getCurrentSession();
    
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GKeyword> criteria = builder.createQuery(GKeyword.class);
        Root<GKeyword> root = criteria.from(GKeyword.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("GKeywordPk"), gKeywordPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
    
        List<GKeyword> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            GKeyword record = recordList.get(0);
            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateModified(dateRevised);
            record.setWhoModified(revisedBy);
            session.update(record);
        } else {
            response.setMessage("G_KEYWORD_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
