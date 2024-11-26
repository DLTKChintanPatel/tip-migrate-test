// LINT_TAG B162B6B6AF0D09F070C926BAC2C85359913E64EBE4825DD5AFB54D8118F304EF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import javax.persistence.criteria.Subquery;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.query.NativeQuery;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiCommCritDAO")
@Transactional
public class RiCommCritDAO extends BaseDAO {
    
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

        if(!isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }

        if(!isNullorEmpty(requestData.getDefectLocation())){
            predicates.add(builder.equal(root.get("defectLocation"), requestData.getDefectLocation()));
        }

        if(!isNullorEmpty(requestData.getReferenceLocation())){
            predicates.add(builder.equal(root.get("referenceLocation"), requestData.getReferenceLocation()));
        }

        if(!isNullorEmpty(requestData.getClassification())){
            predicates.add(builder.equal(root.get("classification"), requestData.getClassification()));
        }

        if(!isNullorEmpty(requestData.getSkillLevel())){
            predicates.add(builder.equal(root.get("skillLevel"), requestData.getSkillLevel()));
        }
        if(!isNullorEmpty(requestData.getAccountability())){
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
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCommCritHist> criteriaQuery = builder.createQuery(RiCommCritHist.class);
            Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
            Root<RiCommCritHist> root = criteriaQuery.from(RiCommCritHist.class);
            Root<RiCommCritHist> subRoot = criteriaQuery.from(RiCommCritHist.class);
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.equal(subRoot.get("critCode"), critCode));
            predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
            subquery.select(builder.max(subRoot.get("critRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

            predicates = new ArrayList<>();
            predicates.add(builder.equal(root.get("critCode"), critCode));
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(root.get("critRev"), subquery));

            criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            response = session.createQuery(criteriaQuery).uniqueResult();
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

    public List<RiCommCritHist> getRiCommCritHistList(long risn, List<String> critCodeList, String businessUnit) {
        List<RiCommCritHist> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        sql.append( "SELECT A.BUSINESS_UNIT, A.CRIT_CODE, A.CRIT_REV, B.CRIT_SN, A.MEASUREMENT_TYPE, A.NUMBER_ROWS_PER_PIECE, A.PRELOAD_QTY_TYPE\n" +
                    "FROM RI_COMM_CRIT_HIST A \n" +
                    "INNER JOIN \n" +
                    "( \n" +
                    "    SELECT \n" +
                    "        CRIT_CODE, CRIT_REV, CRIT_SN \n" +
                    "    FROM RI_RESULT \n" +
                    "    WHERE \n" +
                    "        RI_RESULT.BUSINESS_UNIT IN (:businessUnit) \n" +
                    "        AND RI_RESULT.RISN = :risn \n" +
                    "        AND " + getInClause("CRIT_CODE", critCodeList) +
                    ") B ON \n" +
                    "    A.CRIT_CODE = B.CRIT_CODE \n" +
                    "    AND A.CRIT_REV = B.CRIT_REV \n" +
                    "    ORDER BY B.CRIT_SN \n"
        );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> querylist = query.list();
        for(Object obj[] : querylist) {
            RiCommCritHist tempCrit = new RiCommCritHist();
            tempCrit.setBusinessUnit((String) obj[0]);
            tempCrit.setCritCode(!isNull(obj[1]) ? (String) obj[1] : null);
            tempCrit.setCritRev(!isNull(obj[2]) ? ((BigDecimal) obj[2]).longValue() : null);
            tempCrit.setCritSn(!isNull(obj[3]) ? ((BigDecimal) obj[3]).longValue() : null);
            tempCrit.setMeasurementType(!isNull(obj[4]) ? (String) obj[4] : null);
            tempCrit.setNumberRowsPerPiece(!isNull(obj[5]) ? ((BigDecimal) obj[5]).longValue() : null);
            tempCrit.setPreloadQtyType(!isNull(obj[6]) ? (String) obj[6] : null);
            response.add(tempCrit);
        }
        return response;
    }
    

    
}
