// LINT_TAG EE18BDB82B1B48204214677FE274ECE26600FAB1BD68F1BA3038BCE07F4D5B3C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

import com.tiptech.tipqadatamodel.util.StringHelper;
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
import org.hibernate.query.NativeQuery;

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
            String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId){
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
            
            if (!isNullorEmpty(machineDataDeviceId)) {
                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
                    predicates.add(builder.like(root.<String>get("machineDataDeviceId"), machineDataDeviceId));
                } else {
                    predicates.add(builder.equal(root.get("machineDataDeviceId"), machineDataDeviceId));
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
            criteria.orderBy(
                builder.asc(root.get("critCode"))
            );
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }
    
    public RiCommCrit getRiCommonCriteria(String critCode, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCommCrit> criteria = builder.createQuery(RiCommCrit.class);
        Root<RiCommCrit> root = criteria.from(RiCommCrit.class);
        
        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<RiCommCrit> response = session.createQuery(criteria).getResultList();
        if (!response.isEmpty()) {
            return response.get(0);
        }
        return null;
    }

    public RiCommCrit getRiCommonCriteriaByRequest(RiCommCrit requestData)
    {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCommCrit> criteria = builder.createQuery(RiCommCrit.class);
        Root<RiCommCrit> root = criteria.from(RiCommCrit.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(requestData.getBusinessUnit()));
        predicates.add(builder.in(root.get("RStatus")).value("A"));

        if(!StringHelper.isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getDefectLocation())){
            predicates.add(builder.equal(root.get("defectLocation"), requestData.getDefectLocation()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getReferenceLocation())){
            predicates.add(builder.equal(root.get("referenceLocation"), requestData.getReferenceLocation()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getClassification())){
            predicates.add(builder.equal(root.get("classification"), requestData.getClassification()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getSkillLevel())){
            predicates.add(builder.equal(root.get("skillLevel"), requestData.getSkillLevel()));
        }
        if(!StringHelper.isNullorEmpty(requestData.getAccountability())){
            predicates.add(builder.equal(root.get("accountability"), requestData.getAccountability()));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCommCrit> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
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
    
    public List<RiCommCritHist> getRiCommonCriteriaHistoryList(String critCode, String businessUnit){
        List<RiCommCritHist> response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCommCritHist> criteria = builder.createQuery(RiCommCritHist.class);
            Root<RiCommCritHist> root = criteria.from(RiCommCritHist.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.equal(root.get("critCode"), critCode));
            predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
            
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            criteria.orderBy(builder.desc(root.get("critRev")));
            response = session.createQuery(criteria).list();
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
    public void saveRiCommonCriteriaAndHist ( RiCommCrit riCommonCriteria, boolean isNew, List<RiCritRequiredTools> requiredToolsList, Long instMtsnHist) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            RiCommCritHist riCommCritHist = new RiCommCritHist();
            PropertyHelper.copyProperties( riCommonCriteria, riCommCritHist, PropertyHelper.getNullPropertyNames( riCommonCriteria ) );
            riCommCritHist.setInstMtsn(instMtsnHist);   //38948 - HIST record should have mtsn of *_MEMO_HIST table
            if(isNew){
                session.save( riCommonCriteria );
            }
            else{
                session.update( riCommonCriteria );
            }
            session.save( riCommCritHist );

            if(requiredToolsList != null){
                for(RiCritRequiredTools item: requiredToolsList){
                    item.setCritCode(riCommonCriteria.getCritCode());
                    item.setCritSn(riCommonCriteria.getCritSn());
                    item.setCritRev(riCommonCriteria.getCritRev());
                    item.setBusinessUnit(riCommonCriteria.getBusinessUnit());
                    session.save(item);
                }
            }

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
    
    
    public List<Object[]> getCommonCritUsageList(String critCode, List<String> businessUnitList){
        List<Object[]> response = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT 'C'            AS CRIT_TYPE,\n" +
                "       C.CRIT_CODE,\n" +
                "       C.COMM_REF_NUM AS CODE,\n" +
                "       (SELECT COMM_DESC\n" +
                "          FROM G_COMM_CODE\n" +
                "         WHERE     COMM_REF_NUM = C.COMM_REF_NUM\n" +
                "               AND BUSINESS_UNIT = C.BUSINESS_UNIT)\n" +
                "           AS DESCRIPTION,\n" +
                "       C.CRIT_CODE_ORDER,\n" +
                "       C.BUSINESS_UNIT,\n" +
                "       C.WAREHOUSE\n" +
                "  FROM RI_COMM_TO_CRIT C\n" +
                " WHERE     C.CRIT_CODE = :critCode \n" +
                "       AND (C.BUSINESS_UNIT IN (:businessUnitList))\n" +
                "UNION ALL\n" +
                "SELECT 'Q'           AS CRIT_TYPE,\n" +
                "       C.CRIT_CODE,\n" +
                "       C.CLAUSE_CODE AS CODE,\n" +
                "       (SELECT CLAUSE_DESC\n" +
                "          FROM G_CLAUSE_CODE\n" +
                "         WHERE     CLAUSE_CODE = C.CLAUSE_CODE\n" +
                "               AND BUSINESS_UNIT = C.BUSINESS_UNIT)\n" +
                "           AS DESCRIPTION,\n" +
                "       C.CRIT_CODE_ORDER,\n" +
                "       C.BUSINESS_UNIT,\n" +
                "       C.WAREHOUSE\n" +
                "  FROM RI_CLAUSE_TO_CRIT C\n" +
                " WHERE     C.CRIT_CODE = :critCode \n" +
                "       AND (C.BUSINESS_UNIT IN (:businessUnitList))\n" +
                "UNION ALL\n" +
                "SELECT 'P'          AS CRIT_TYPE,\n" +
                "       C.CRIT_CODE,\n" +
                "       C.PART_GROUP AS CODE,\n" +
                "       (SELECT PART_GROUP_DESC\n" +
                "          FROM G_PART_GROUP\n" +
                "         WHERE PART_GROUP = C.PART_GROUP AND BUSINESS_UNIT = C.BUSINESS_UNIT)\n" +
                "           AS DESCRIPTION,\n" +
                "       C.CRIT_CODE_ORDER,\n" +
                "       C.BUSINESS_UNIT,\n" +
                "       C.WAREHOUSE\n" +
                "  FROM RI_PGRP_TO_CRIT C\n" +
                " WHERE     C.CRIT_CODE = :critCode \n" +
                "       AND (C.BUSINESS_UNIT IN (:businessUnitList))");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("critCode", critCode);
        response = query.list();
        
        return response;
    }
    

    
}
