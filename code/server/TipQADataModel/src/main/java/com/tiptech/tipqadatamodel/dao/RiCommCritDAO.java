// LINT_TAG EE18BDB82B1B48204214677FE274ECE26600FAB1BD68F1BA3038BCE07F4D5B3C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiMemoText;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.awt.print.Book;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Join;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.model.Organization;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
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

    //Method for API Call to get RI Common Criteria List and Memo Text
    public List<RiCommCrit> getRiCommonCriteriaListAndMemoText(String critCode, String critDesc, String classification, Date revisedDateFrom, Date revisedDateTo,
                                                    String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId){
        List<RiCommCrit> responseList = null;
        ArrayList<RiCommCrit> response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(2048);

            sql.append("SELECT RIC.*,RMT.MEMO_TEXT \n");
            sql.append("FROM RI_COMM_CRIT RIC \n");
            sql.append("LEFT JOIN RI_MEMO_TEXT RMT ON RMT.MTSN =RIC.INST_MTSN AND RMT.BUSINESS_UNIT =RIC.BUSINESS_UNIT   \n");

            SQLQuery query = session.createSQLQuery(sql.toString());

            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    sql.append("AND RIC.CRIT_CODE LIKE :critCode \n");
                } else {
                    sql.append("AND RIC.CRIT_CODE = :critCode \n");
                }
            }

            if (!isNullorEmpty(critDesc)) {
                if (critDesc.contains("%") || critDesc.contains("_")) {
                    sql.append("AND RIC.CRIT_DESC LIKE :critDesc \n");
                } else {
                    sql.append("AND RIC.CRIT_DESC = :critDesc \n");
                }
            }

            if (!isNullorEmpty(machineDataDeviceId)) {
                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
                    sql.append("AND RIC.MACHINE_DEVICE_ID LIKE :machineDataDeviceId \n");
                } else {
                    sql.append("AND RIC.MACHINE_DEVICE_ID = :machineDataDeviceId \n");
                }
            }

            if (!isNullorEmpty(classification)) {
                if (classification.contains("%") || classification.contains("_")) {
                    sql.append("AND RIC.CLASSIFICATION LIKE :classification \n");
                } else {
                    sql.append("AND RIC.CLASSIFICATION = :classification \n");
                }
            }

            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    sql.append("AND RIC.REVISED_BY LIKE :revisedBy \n");
                } else {
                    sql.append("AND RIC.REVISED_BY = :revisedBy \n");
                }
            }

            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    sql.append("AND RIC.SKILL_LEVEL LIKE :skillLevel \n");
                } else {
                    sql.append("AND RIC.SKILL_LEVEL = :skillLevel \n");
                }
            }

//            if (!StringHelper.isNullorEmpty(rStatus)) {
//                predicates.add(builder.equal(root.get("RStatus"), rStatus));
//            }

            if (businessUnitList !=null && !businessUnitList.isEmpty()) {
                    sql.append("AND RIC.BUSINESS_UNIT IN ( :businessUnitList ) ");
            }

            if(!isNullorEmpty((accountability))) {
                sql.append("AND RIC.ACCOUNTABILITY = :accountability ");
            }

            if(revisedDateFrom != null) {
                sql.append("AND RIC.CRIT_DATE >= :revisedDateFrom \n");
            }

            if(revisedDateTo != null){
                sql.append("AND RIC.CRIT_DATE < :revisedDateTo \n");
            }

            List<Object[]> qlist = query.list();

            response = new ArrayList<>();
            for (Object item[] : qlist) {
                RiCommCrit obj = new RiCommCrit();
                obj.setCritCode((item[0] != null) ? ((String) item[0]) :null );
                obj.setCritRev((item[1] != null) ? ((BigDecimal) item[1]).longValue() : null);
                obj.setCritDesc((item[2] != null) ? ((String) item[2]) :null );
                obj.setAql((item[3] != null) ? ((BigDecimal) item[3]) : null);
                obj.setMeasurementReq((item[4] != null) ? ((String) item[4]) :null );
                obj.setCritDate((item[5] != null) ? (Date) item[5] : null);
                obj.setWhoModified((item[6] != null) ? ((String) item[6]) :null );
                obj.setSpecMin((item[7] != null) ? ((BigDecimal) item[7]) : null);
                obj.setSpecMax((item[8] != null) ? ((BigDecimal) item[8]) : null);
                obj.setTarget((item[9] != null) ? ((BigDecimal) item[9]) : null);
                obj.setPlanCode((item[10] != null) ? ((String) item[10]) :null );
                obj.setUnits2((item[11] != null) ? ((String) item[11]) :null );
                obj.setFirstarticle((item[12] != null) ? ((String) item[12]) :null );
                obj.setLotByLot((item[13] != null) ? ((String) item[13]) :null );
                obj.setClassification((item[14] != null) ? ((String) item[14]) :null );
                obj.setInspectionLevel((item[15] != null) ? ((String) item[15]) :null );
                obj.setPeriodicInsp((item[16] != null) ? ((String) item[16]) :null );
                obj.setPercentQty((item[17] != null) ? ((BigDecimal) item[17]).longValue() : null);
                obj.setSkillLevel((item[18] != null) ? ((String) item[18]) :null );
                obj.setInstMtsn((item[19] != null) ? ((BigDecimal) item[19]).longValue() : null);
                obj.setEngineering((item[20] != null) ? ((String) item[20]) :null );
                obj.setAppliesToCertify((item[21] != null) ? ((String) item[21]) :null );
                obj.setCritSn((item[22] != null) ? ((BigDecimal) item[22]).longValue() : null);
                obj.setSourceInsp((item[23] != null) ? ((String) item[23]) :null );
                obj.setSpcCritSn((item[24] != null) ? ((BigDecimal) item[24]).longValue() : null);
                obj.setAttachmentGrp((item[25] != null) ? ((BigDecimal) item[25]).longValue() : null);
                obj.setBusinessUnit((item[26] != null) ? ((String) item[26]) :null );
                obj.setApprovedBy((item[27] != null) ? ((String) item[27]) :null );
                obj.setDateApproved((item[28] != null) ? (Date) item[28] : null);
                obj.setCritStatus((item[29] != null) ? ((String) item[29]) :null );
                obj.setAccountability((item[30] != null) ? ((String) item[30]) :null );
                obj.setReferenceLocation((item[31] != null) ? ((String) item[31]) :null );
                obj.setAttachmentGrpTemplate((item[32] != null) ? ((BigDecimal) item[32]).longValue() : null);
                obj.setNegativeTolerance((item[33] != null) ? ((BigDecimal) item[33]) : null);
                obj.setBilateralTolerance((item[34] != null) ? ((BigDecimal) item[34]) : null);
                obj.setPositiveTolerance((item[35] != null) ? ((BigDecimal) item[35]) : null);
                obj.setMeasurementType((item[36] != null) ? ((String) item[36]) :null );
                obj.setToleranceType((item[37] != null) ? ((String) item[37]) :null );
                obj.setPreloadQtyType((item[38] != null) ? ((String) item[38]) :null );
                obj.setNumberRowsPerPiece((item[39] != null) ? ((BigDecimal) item[39]).longValue() : null);
                obj.setAttachmentGrpViewable((item[40] != null) ? ((BigDecimal) item[40]).longValue() : null);
                obj.setGdtPrimary((item[41] != null) ? ((String) item[41]) :null );
                obj.setGdtDescription((item[42] != null) ? ((String) item[42]) :null );
                obj.setToolNumbersRequired((item[43] != null) ? ((String) item[43]) :null );
                obj.setMinimumNumberToolsRequired((item[44] != null) ? ((BigDecimal) item[44]).longValue() : null);
                obj.setAllowAttributeSpecs((item[45] != null) ? ((String) item[45]) :null );
                obj.setDefectLocation((item[46] != null) ? ((String) item[46]) :null );
                obj.setRiCommCritPk((item[47] != null) ? ((BigDecimal) item[47]).longValue() : null);
                obj.setMinimumDecimalPrecision((item[48] != null) ? ((BigDecimal) item[48]).longValue() : null);
                obj.setInstText((item[53] != null) ? ((String) item[53]) :null );
                obj.setMachineCapable((item[49] != null) ? ((String) item[49]) :null );
                obj.setMachineDataRetrievalMethod((item[50] != null) ? ((String) item[50]) :null );
                obj.setMachineDataDeviceId((item[51] != null) ? ((String) item[51]) :null );
                obj.setMachineDataTestName((item[52] != null) ? ((String) item[52]) :null );
                response.add(obj);
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return response;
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
