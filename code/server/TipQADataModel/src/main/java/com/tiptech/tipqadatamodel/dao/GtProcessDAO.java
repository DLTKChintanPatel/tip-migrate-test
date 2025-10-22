// LINT_TAG 9F7547C0F7C038099475DFEB5F71D2F905504E04F4C6D64467DFF684D0F9ABFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCalResult;
import com.tiptech.tipqadatamodel.domain.GtCalResultHist;
import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtNumResult;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dao.DynamicColumnManager;
import com.tiptech.tipqadatamodel.enums.GtProcessColumns;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.UnaryOperator;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository("GtProcessDAO")
@Transactional
public class GtProcessDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(GtProcessDAO.class);
    
    @Autowired
    private GtMasterDAO gtMasterDAO;
    
    @Autowired
    private PaginationUtilDAO paginationUtilDAO;
    
    public List<GtProcessItemDTO> queryGtProcessList(List<String> buList, QueryOptionsDTO qOptions,
                                                     String statusOptions, String inspStatus, String inspType,
                                                     QueryRequestDTO req, int limit, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        
        List<GtProcessItemDTO> records = new ArrayList<>();
        
        List<SelectDTO> selects = qOptions.getSelects();
        
        StringBuilder sql = new StringBuilder(4096);
        
        gtMasterDAO.gtMasterSelect(sql);
        sql.append(", \n");
        sql.append("GT_CAL_RECORD.GTSN, \n");
        sql.append("GT_CAL_RECORD.START_DATE, \n");
        sql.append("GT_CAL_RECORD.COMPLETE_DATE, \n");
        //if inspection is in waiting status it should be looking at the gtMaster
        if(!StringHelper.isNullorEmpty(req.getStatus()) && "W".equals(req.getStatus())) {
            sql.append("GT_MASTER.CAL_DUE_DATE AS CR_CAL_DUE_DATE, \n"); 
        } else {
            sql.append("GT_CAL_RECORD.CAL_DUE_DATE AS CR_CAL_DUE_DATE, \n"); 
        }
        sql.append("GT_CAL_RECORD.NEXT_CAL_DATE, \n");
        sql.append("GT_CAL_RECORD.END_LOGINID, \n");
        sql.append("GT_CAL_RECORD.V_NUMBER AS CR_V_NUMBER, \n");
        sql.append("GT_CAL_RECORD.SITE_CODE AS CR_SITE_CODE, \n");
        sql.append("GT_CAL_RECORD.CAL_COMPLETE, \n");
        sql.append("GT_CAL_RECORD.PM_COMPLETE AS CR_PM_COMPLETE, \n");
        sql.append("GT_CAL_RECORD.CERTIFICATE_NUM AS CR_CERTIFICATE_NUM, \n");
        sql.append("GT_CAL_RECORD.CALIBRATION_COST AS CR_CALIBRATION_COST, \n");
        sql.append("GT_CAL_RECORD.CAL_ADJ_REQ, \n");
        sql.append("GT_CAL_RECORD.NCSN, \n");
        sql.append("GT_CAL_RECORD.CAL_PASS_FAIL, \n");
        sql.append("GT_CAL_RECORD.CAL_RECORD_MTSN, \n");
        sql.append("GT_CAL_RECORD.ATTACHMENT_GRP AS REMARK_GRP, \n");
        sql.append("GT_CAL_RECORD.STARTED_BY AS CAL_AUTHOR, \n");
        sql.append("GT_CAL_RECORD.WHO_MODIFIED AS CAL_WHO_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.DATE_MODIFIED AS CAL_DATE_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.TEMPERATURE, \n");
        sql.append("GT_CAL_RECORD.HUMIDITY, \n");
        sql.append("GT_CAL_RECORD.COMM_REF_NUM AS CAL_COMM_REF_NUM, \n");
        sql.append("G_VENDOR.V_NAME \n");
        if(("P".equals(inspType) && ("W".equals(inspStatus) || "S".equals(inspStatus))) || "C".equals(inspType)) {	//Load from GT_PREVENT_MAINTENANCE if status is W or S else GT_PREVENT_MAINTENANCE_HIST
            sql.append(", GT_PREVENT_MAINTENANCE.PM_TYPE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.LAST_PM_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.NEXT_PM_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.PM_DUE_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.PM_STATUS AS PM_PM_STATUS, \n");
            sql.append("GT_PREVENT_MAINTENANCE.PM_COMPLETE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.INTERVAL_TYPE, \n");
            sql.append("GT_PREVENT_MAINTENANCE.PM_INTERVAL_FREQUENCY, \n");
            sql.append("GT_PREVENT_MAINTENANCE.MAINTAINED_INT_OR_EXT, \n");
            sql.append("GT_PREVENT_MAINTENANCE.COMM_REF_NUM AS CR_COMM_REF_NUM, \n");
            sql.append("GT_PREVENT_MAINTENANCE.GT_PM_SN");
        } else if (inspType != null) {
            sql.append(", GT_PREVENT_MAINTENANCE_HIST.PM_TYPE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.NEXT_PM_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_DUE_DATE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_STATUS AS PM_PM_STATUS, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_COMPLETE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.INTERVAL_TYPE, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_INTERVAL_FREQUENCY, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.MAINTAINED_INT_OR_EXT, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.COMM_REF_NUM AS CR_COMM_REF_NUM, \n");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.GT_PM_SN");
        } else {
            //Do Nothing
    }
        
        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        sql.append( "FROM GT_MASTER \n" );
        sql.append( "LEFT JOIN GT_CAL_RECORD ON (GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) ");
        sql.append( "AND (GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) \n");
        if( "W".equals(inspStatus) ) {
            sql.append( "AND (GT_CAL_RECORD.GTSN = 0) \n"); //Our intention is to not join with this table if status is W
        }
        sql.append( "LEFT JOIN GT_PREVENT_MAINTENANCE ON (GT_MASTER.TOOL_NUM = GT_PREVENT_MAINTENANCE.TOOL_NUM) ");
        sql.append( "AND (GT_MASTER.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE.BUSINESS_UNIT) \n");
        if("C".equals(inspType)) {  
            sql.append( "AND (1 = 2) \n"); //Don't worry about join if it's calibration
        } else if(!"W".equals(inspStatus) ) {
            sql.append( "AND (GT_CAL_RECORD.GTSN = GT_PREVENT_MAINTENANCE.GTSN) \n");
        }
        sql.append("LEFT JOIN G_VENDOR ON (GT_CAL_RECORD.V_NUMBER = G_VENDOR.V_NUMBER) ");
        sql.append("AND (G_VENDOR.BUSINESS_UNIT IN ( :buList )) \n");
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }

        sql.append( "WHERE GT_MASTER.BUSINESS_UNIT = :busUnit \n" );
        sql.append( "AND GT_MASTER.R_STATUS = :rStatus \n" );
        if(req.getScheduledAssetsOnly()) {
            if ("C".equals(inspType)) {
                if(!StringHelper.isNullorEmpty(req.getStatus()) && "W".equals(req.getStatus())) {
                    sql.append("AND GT_MASTER.CAL_DUE_DATE IS NOT NULL \n");
                } else {
                    sql.append("AND GT_CAL_RECORD.CAL_DUE_DATE IS NOT NULL \n");
                }
            } else {
                sql.append("AND GT_PREVENT_MAINTENANCE.PM_DUE_DATE IS NOT NULL \n");
            }
        }
        
        if(StringUtils.isNotEmpty(statusOptions)) {
            sql.append(statusOptions);
        }
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        sql.append(" ORDER BY GT_MASTER.GT_MASTER_PK \n");

        logger.debug("queryGtProcessList: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", buList.get(0));
        query.setParameter("rStatus", rStatus);
        query.setParameterList("buList", buList);
        if (limit > 0L) {
            query.setMaxResults(limit);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
        
        for(Object[] item : queryResponse) {
            GtProcessItemDTO dto = new GtProcessItemDTO();
            int idx = gtMasterDAO.masterLoad(item, 0, dto);
            idx++;
            dto.setGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setStartDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setCompleteDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setCrCalDueDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setNextCalDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setEndLoginid((String)item[idx]);
            idx++;
            dto.setvNumber((String)item[idx]);
            idx++;
            dto.setCrSiteCode((String)item[idx]);
            idx++;
            dto.setCalComplete((String)item[idx]);
            idx++;
            dto.setCrPmComplete((String)item[idx]);
            idx++;
            dto.setCrCertificateNum((String)item[idx]);
            idx++;
            dto.setCrCalibrationCost(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCalAdjReq((String)item[idx]);
            idx++;
            dto.setNcsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setCalPassFail((String)item[idx]);
            idx++;
            dto.setCalRecordMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRemarkGrp(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setCalAuthor((String)item[idx]);
            idx++;
            dto.setCalWhoModified((String)item[idx]);
            idx++;
            dto.setCalDateModified(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setTemperature(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setHumidity(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCalCommRefNum((String)item[idx]);
            idx++;
            dto.setvName((String)item[idx]);
            idx++;
            if(item.length > 145) {
                dto.setPmType((String) item[idx]);
                idx++;
                dto.setLastPmDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setNextPmDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setPmDueDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setPmStatus((String) item[idx]);
                idx++;
                dto.setPmComplete((String) item[idx]);
                idx++;
                dto.setIntervalType((String) item[idx]);
                idx++;
                dto.setPmIntervalFrequency(item[idx] != null ? (BigDecimal) item[idx] : null);
                idx++;
                dto.setMaintainedIntOrExt((String) item[idx]);
                idx++;
                dto.setCrCommRefNum((String) item[idx]);
                idx++;
                dto.setGtPmSn(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : null);

                List<CustomDataDTO> addFields = new ArrayList<>();
                if (selects != null && selects.size() > 0) {
                    for (SelectDTO s : selects) {
                        idx++;
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(item[idx]);
                        addFields.add(data);
                    }
                }
                dto.setAdditionalFields(addFields);
            }
            
            records.add(dto);
        }

        return records;
    }
    
    public long saveGtNumResult ( GtNumResult gtNumResult ) throws Exception {
        Transaction tx = null;
        ZNextId gtNumResultNext = null;
        boolean newGtNumResult = gtNumResult.getNumResultSn() == 0;
        if ( gtNumResult.getNumResultSn() == 0 ) {
            gtNumResultNext = getNext( "GT_NUM_RESULT", gtNumResult.getBusinessUnit(), "NUM_RESULT_SN" );
            gtNumResult.setNumResultSn( gtNumResultNext.getNextId() );
            logger.info( "NEXT ID=" + gtNumResultNext.getNextId() + " PEICE=" + gtNumResult.getPiece() );
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if ( newGtNumResult ) {
                session.save( gtNumResult );
            } else {
                session.update( gtNumResult );
            }
            tx.commit();
            session.close();
        } catch ( Exception iae ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( iae );
            throw exception;

        }
        return gtNumResult.getNumResultSn();
    }
    
    public List<GtNumResult> getGtNumResultList ( String businessUnit, long gtsn, String critCode, String critType ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"critType", critType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        List<GtNumResult> numList =  queryList(GtNumResult.class, conditions);
        return numList;
    }

    public List<GtNumResult> getGtNumResultList ( String businessUnit, long gtsn, String critCode, String critType, long critSn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"critType", critType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        List<GtNumResult> numList = queryList(GtNumResult.class, conditions);
        return numList;
    }

    public List<GtNumResult> getGtNumResultListByGtsn ( String businessUnit, long gtsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        List<GtNumResult> numList =  queryList(GtNumResult.class, conditions);
        return numList;
    }
    
    public GtNumResult getGtNumResult ( String businessUnit, long numResultSn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"numResultSn", numResultSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        logger.log(Level.INFO, "23. About to check GtNumResult uniqueness");
        GtNumResult num =querySingle(GtNumResult.class, conditions);
        logger.log(Level.INFO, "24. Finished checking GtNumResult uniqueness :\n"+num);
        return num;
    }
    
    public void saveGtCalResult ( GtCalResult gtResult ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            GtCalResultHist gtCalResultHist = new GtCalResultHist();
            session.saveOrUpdate( gtResult );
            PropertyHelper.copyProperties( gtResult, gtCalResultHist, PropertyHelper.getNullPropertyNames( gtResult ) );
            session.save( gtCalResultHist );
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
    
    public List<GtCalResult> getGtCalResultList ( String businessUnit, long gtsn ) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        List<GtCalResult> inspections = queryList(GtCalResult.class, conditions);
        return inspections;
    }
    
    public GtCalResult getGtCalResult ( String businessUnit, long gtsn, String critCode ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        logger.log(Level.INFO, "25. About to check GtCalResult uniqueness");
        GtCalResult inspection = querySingle(GtCalResult.class, conditions);
        logger.log(Level.INFO, "26. Finished checking GtCalResult uniqueness :\n"+inspection);
        return inspection;
    }
        
    public GtCalResult getGtCalResult ( String businessUnit, long gtsn, String critCode, String critType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"critType", critType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        logger.log(Level.INFO, "27. About to check GtCalResult uniqueness");
        //As there is no unique index defined on gtsn, critCode, critType and businessUnit on GT_CAL_RESULT table
        //criteria.uniqueResult() may face exception
        //That's why the list has been fetched and the first one has been returned to fix the exception temporarily
        List<GtCalResult> inspections =  queryList(GtCalResult.class, conditions);
        if(inspections != null && inspections.size() > 0) {
            return inspections.get(0);
        } else {
            return null;
        }
//        GtCalResult inspection = (GtCalResult) cr.uniqueResult();
//        logger.log(Level.INFO, "28. Finished checking GtCalResult uniqueness :\n"+inspection);
//        return inspection;
    }

    public GtCalResult getGtCalResult ( String businessUnit, long gtsn, String critCode, String critType, long critSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"critType", critType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));

        logger.log(Level.INFO, "27. About to check GtCalResult uniqueness");
        //As there is no unique index defined on gtsn, critCode, critType and businessUnit on GT_CAL_RESULT table
        //criteria.uniqueResult() may face exception
        //That's why the list has been fetched and the first one has been returned to fix the exception temporarily
        List<GtCalResult> inspections =  queryList(GtCalResult.class, conditions);
        if(inspections != null && inspections.size() > 0) {
            return inspections.get(0);
        } else {
            return null;
        }
//        GtCalResult inspection = (GtCalResult) cr.uniqueResult();
//        logger.log(Level.INFO, "28. Finished checking GtCalResult uniqueness :\n"+inspection);
//        return inspection;
    }
   
    public void deleteGtCalResults(Session session, String businessUnit, long gtsn ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
            sb.append( "DELETE FROM GT_CAL_RESULT WHERE BUSINESS_UNIT = :businessUnit AND GTSN = :gtsn  " );
            NativeQuery query = session.createNativeQuery( sb.toString() );

            query.setParameter( "businessUnit", businessUnit );
            query.setParameter( "gtsn", gtsn );
            query.executeUpdate();
    }
    
    public void deleteGtCalResultsHist(Session session, String businessUnit, long gtsn ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
            sb.append( "DELETE FROM GT_CAL_RESULT_HIST WHERE BUSINESS_UNIT = :businessUnit AND GTSN = :gtsn  " );
            NativeQuery query = session.createNativeQuery( sb.toString() );

            query.setParameter( "businessUnit", businessUnit );
            query.setParameter( "gtsn", gtsn );
            query.executeUpdate();
    }
    
    public List<GtCommToCrit> getGtComToCritList ( String businessUnit, String commRefNum ) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCommToCrit> criteria = builder.createQuery(GtCommToCrit.class);
        Root<GtCommToCrit> root = criteria.from(GtCommToCrit.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("commRefNum"), commRefNum));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GtCommToCrit> critList = session.createQuery(criteria).getResultList();
        
        return critList;
    }
    
    public List<GtCommToCrit> getGtComToCritList ( List<String> buList, String commRefNum ) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCommToCrit> criteria = builder.createQuery(GtCommToCrit.class);
        Root<GtCommToCrit> root = criteria.from(GtCommToCrit.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("commRefNum"), commRefNum));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GtCommToCrit> critList = session.createQuery(criteria).getResultList();
        
        return critList;
    }
    
    public void saveGtCalResultSkillOverride(GSkillLevelOverride skillOverride) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        session.save(skillOverride);
    }
    
    public GtProcessItemDTO getGtProcessItemForReport(String businessUnit, String toolNum, Long gtsn) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(4096);
        sql.append(getGtProcessReportSql(false, !isNull(gtsn)));
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (isNull(gtsn)) {
            query.setParameter("toolNum", toolNum);
        }
        else {
            query.setParameter("gtsn", gtsn);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setFirstResult(0);
        query.setMaxResults(1);
        Object[] item = (Object[]) query.uniqueResult();

        GtProcessItemDTO dto = new GtProcessItemDTO();
        int idx = gtMasterDAO.masterLoad(item, 0, dto);
        idx++;
        dto.setGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        dto.setStartDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        dto.setCompleteDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        dto.setvNumber((String)item[idx]);
        idx++;
        dto.setCrSiteCode((String)item[idx]);
        idx++;
        dto.setCrCalDueDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        dto.setNextCalDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        dto.setCrCertificateNum((String)item[idx]);
        idx++;
        dto.setCalAdjReq((String)item[idx]);
        idx++;
        dto.setCrCalibrationCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        dto.setNcsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        dto.setCalPassFail((String)item[idx]);
        idx++;
        dto.setCalRecordMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        dto.setRemarkGrp(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        dto.setCalAuthor((String)item[idx]);
        idx++;
        dto.setCalWhoModified((String)item[idx]);
        idx++;
        dto.setCalDateModified(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        dto.setTemperature(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        dto.setHumidity(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        dto.setCalCommRefNum((String)item[idx]);
        idx++;
        return dto;
    }
    
    
    
    public String getGtProcessReportSql(boolean isSelectAll, boolean isGtsn) {
        StringBuilder sql = new StringBuilder(4096);
        
        if (isSelectAll) {
            sql.append("SELECT GT_MASTER.*"); // We shouldn't be doing this, but this does not appear to be used anywhere except to provide visible SQL to the user
        } else {
            gtMasterDAO.gtMasterSelect(sql);
        }
        sql.append(", \n");
        sql.append("GT_CAL_RECORD.GTSN, \n");
        sql.append("GT_CAL_RECORD.START_DATE, \n");
        sql.append("GT_CAL_RECORD.COMPLETE_DATE, \n");
        sql.append("GT_CAL_RECORD.V_NUMBER AS CR_V_NUMBER, \n");
        sql.append("GT_CAL_RECORD.SITE_CODE AS CR_SITE_CODE, \n");
        sql.append("GT_CAL_RECORD.CAL_DUE_DATE AS CR_CAL_DUE_DATE, \n");
        sql.append("GT_CAL_RECORD.NEXT_CAL_DATE, \n");
        sql.append("GT_CAL_RECORD.CERTIFICATE_NUM AS CR_CERTIFICATE_NUM, \n");
        sql.append("GT_CAL_RECORD.CAL_ADJ_REQ, \n");
        sql.append("GT_CAL_RECORD.CALIBRATION_COST AS CR_CALIBRATION_COST, \n");
        sql.append("GT_CAL_RECORD.NCSN, \n");
        sql.append("GT_CAL_RECORD.CAL_PASS_FAIL, \n");
        sql.append("GT_CAL_RECORD.CAL_RECORD_MTSN, \n");
        sql.append("GT_CAL_RECORD.ATTACHMENT_GRP AS REMARK_GRP, \n");
        sql.append("GT_CAL_RECORD.STARTED_BY AS CAL_AUTHOR, \n");
        sql.append("GT_CAL_RECORD.WHO_MODIFIED AS CAL_WHO_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.DATE_MODIFIED AS CAL_DATE_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.TEMPERATURE, \n");
        sql.append("GT_CAL_RECORD.HUMIDITY, \n");
        sql.append("GT_CAL_RECORD.COMM_REF_NUM AS CAL_COMM_REF_NUM \n");
        sql.append("FROM GT_MASTER \n" );
        sql.append("LEFT JOIN GT_CAL_RECORD ON (GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) ");
        sql.append("WHERE GT_MASTER.BUSINESS_UNIT = :businessUnit \n");
        if (isGtsn) {
            sql.append("AND GT_CAL_RECORD.GTSN = :gtsn \n");
            sql.append("ORDER BY GT_CAL_RECORD.GTSN \n");
        } else {
            sql.append("AND GT_MASTER.TOOL_NUM = :toolNum \n");
            sql.append("ORDER BY GT_MASTER.TOOL_NUM \n");
        }
        
        return sql.toString();
    }

    public List<GtCalRecord> getGtCalRecordList(List<String> toolNum, List<Long> gtsn, String businessUnit){
        if (!isNull(gtsn) && gtsn.size() > 0) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.IN, "gtsn", gtsn));
            return queryList(GtCalRecord.class, conditions);
        }
        else {
            List<GtCalRecord> response = new ArrayList<>();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.IN, "toolNum", toolNum));
            List<GtMaster> gtMasterRecords = queryList(GtMaster.class, conditions);
            for (GtMaster gtMaster : gtMasterRecords) {
                GtCalRecord gtCalRecord = new GtCalRecord();
                PropertyHelper.copyProperties( gtMaster, gtCalRecord);
                response.add(gtCalRecord);
            }
            return response;
        }
    }
    
    public Map<Long, List<GtProcessItemDTO>> getGtProcessListForPagination(
            List<String> buList, QueryOptionsDTO qOptions, String statusOptions, String inspStatus, 
            String inspType, Boolean scheduledAssetsOnly, 
            Map<String, String> loadOptions, Boolean exportingData, String rStatus) {

        String compositeKeyExpression = getCompositeKeyExpression(inspType, inspStatus);
        Session session = sessionFactory.getCurrentSession();
        Map<Long, List<GtProcessItemDTO>> resultMap = new HashMap<>();
        List<GtProcessItemDTO> records = new ArrayList<>();
        
        // Clear any previous filter parameters for this thread
        paginationUtilDAO.clearParameterBindingFilterParameters();
        
        // Extract pagination parameters
        Long skipRows = 0L;
        Long takeRows = 0L;
        if (loadOptions != null && loadOptions.containsKey("skip")) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        if (loadOptions != null && loadOptions.containsKey("take")) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        
        // Handle sorting following NC pattern
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        
        // Handle filtering following NC pattern
        String filterString = "";
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = GtProcessColumns.toMap();
            
            // CHANGE: 2025-01-08 11:25 - Pre-process filter JSON to remove problematic numeric column searches
            String originalFilter = loadOptions.get("filter");
            String cleanedFilter = removeProblematicNumericFilters(originalFilter);
            filterString = paginationUtilDAO.handleGtProcessSpecialFields(cleanedFilter);
            if (StringHelper.isNullorEmpty(filterString)) {
                filterString = paginationUtilDAO.getFilterStringWithParameterBinding(cleanedFilter, columnMapping);
            }
            filterString = filterString.replace("#compositeKey", compositeKeyExpression);
            
            // Apply GT Process specific filter clause modifications
            if (!StringHelper.isNullorEmpty(filterString)) {
                filterString = getGtProcessFilterClauseModifier(inspType).apply(filterString);
                //Data for CAL_DUE_DATE fetches from GT_CAL_RECORD table if GT record status is not waiting.
                if(!StringHelper.isNullorEmpty(inspStatus) && !"W".equals(inspStatus)) {
                    filterString = filterString.replace("GT_MASTER.CAL_DUE_DATE", "GT_CAL_RECORD.CAL_DUE_DATE");
                }
            }
        }
        
        List<SelectDTO> selects = qOptions.getSelects();
        
        // Update enum with custom fields like NC does
        if (selects != null && selects.size() > 0) {
            paginationUtilDAO.updateEnumWithCustomFields(selects);
        }
        
        StringBuilder sql = new StringBuilder(8192);
        
        // Build main query with pagination support using CTE pattern
        sql.append("WITH GT_PROCESS_PAGINATED AS ( ");
        
        // Use existing gtMasterSelect method (already includes SELECT DISTINCT)
        gtMasterDAO.gtMasterSelect(sql);
        sql.append(", \n");
        sql.append("GT_CAL_RECORD.GTSN, \n");
        sql.append("GT_CAL_RECORD.START_DATE, \n");
        sql.append("GT_CAL_RECORD.COMPLETE_DATE, \n");
        
        // Add the conditional CAL_DUE_DATE logic from existing method
        if(!StringHelper.isNullorEmpty(inspStatus) && "W".equals(inspStatus)) {
            sql.append("GT_MASTER.CAL_DUE_DATE AS CR_CAL_DUE_DATE, \n");
        } else {
            sql.append("GT_CAL_RECORD.CAL_DUE_DATE AS CR_CAL_DUE_DATE, \n");
        }
        
        sql.append("GT_CAL_RECORD.NEXT_CAL_DATE, \n");
        sql.append("GT_CAL_RECORD.END_LOGINID, \n");
        sql.append("GT_CAL_RECORD.V_NUMBER AS CR_V_NUMBER, \n");
        sql.append("GT_CAL_RECORD.SITE_CODE AS CR_SITE_CODE, \n");
        sql.append("GT_CAL_RECORD.CAL_COMPLETE, \n");
        sql.append("GT_CAL_RECORD.PM_COMPLETE AS CR_PM_COMPLETE, \n");
        sql.append("GT_CAL_RECORD.CERTIFICATE_NUM AS CR_CERTIFICATE_NUM, \n");
        sql.append("GT_CAL_RECORD.CALIBRATION_COST AS CR_CALIBRATION_COST, \n");
        sql.append("GT_CAL_RECORD.CAL_ADJ_REQ, \n");
        sql.append("GT_CAL_RECORD.NCSN, \n");
        sql.append("GT_CAL_RECORD.CAL_PASS_FAIL, \n");
        sql.append("GT_CAL_RECORD.CAL_RECORD_MTSN, \n");
        sql.append("GT_CAL_RECORD.ATTACHMENT_GRP AS REMARK_GRP, \n");
        sql.append("GT_CAL_RECORD.STARTED_BY AS CAL_AUTHOR, \n");
        sql.append("GT_CAL_RECORD.WHO_MODIFIED AS CAL_WHO_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.DATE_MODIFIED AS CAL_DATE_MODIFIED, \n");
        sql.append("GT_CAL_RECORD.TEMPERATURE, \n");
        sql.append("GT_CAL_RECORD.HUMIDITY, \n");
        sql.append("GT_CAL_RECORD.COMM_REF_NUM AS CAL_COMM_REF_NUM, \n");
        sql.append("G_VENDOR.V_NAME, \n");
        
        // Add composite key expression for unique row identification
        sql.append(compositeKeyExpression).append(" AS COMPOSITE_KEY \n");
        
        // Add PM fields conditionally like existing method
        if(("P".equals(inspType) && ("W".equals(inspStatus) || "S".equals(inspStatus))) || "C".equals(inspType)) {
            sql.append(", GT_PREVENT_MAINTENANCE.PM_TYPE, ");
            sql.append("GT_PREVENT_MAINTENANCE.LAST_PM_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE.NEXT_PM_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE.PM_DUE_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE.PM_STATUS AS PM_PM_STATUS, ");
            sql.append("GT_PREVENT_MAINTENANCE.PM_COMPLETE, ");
            sql.append("GT_PREVENT_MAINTENANCE.INTERVAL_TYPE, ");
            sql.append("GT_PREVENT_MAINTENANCE.PM_INTERVAL_FREQUENCY, ");
            sql.append("GT_PREVENT_MAINTENANCE.MAINTAINED_INT_OR_EXT, ");
            sql.append("GT_PREVENT_MAINTENANCE.COMM_REF_NUM AS CR_COMM_REF_NUM, ");
            sql.append("GT_PREVENT_MAINTENANCE.GT_PM_SN ");
        } else if (inspType != null) {
            sql.append(", GT_PREVENT_MAINTENANCE_HIST.PM_TYPE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.NEXT_PM_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_DUE_DATE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_STATUS AS PM_PM_STATUS, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_COMPLETE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.INTERVAL_TYPE, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.PM_INTERVAL_FREQUENCY, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.MAINTAINED_INT_OR_EXT, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.COMM_REF_NUM AS CR_COMM_REF_NUM, ");
            sql.append("GT_PREVENT_MAINTENANCE_HIST.GT_PM_SN ");
        }
        
        // Add custom select fields
        for(SelectDTO s : selects) {
            sql.append(", ");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        
        sql.append(" FROM GT_MASTER ");
        
        // Copy all the JOIN logic from existing queryGtProcessList method
        sql.append("LEFT JOIN GT_CAL_RECORD ON (GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) ");
        sql.append("AND (GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) ");
        
        if("W".equals(inspStatus)) {
            sql.append("AND (GT_CAL_RECORD.GTSN = 0) ");
        }
        
        sql.append("LEFT JOIN GT_PREVENT_MAINTENANCE ON (GT_MASTER.TOOL_NUM = GT_PREVENT_MAINTENANCE.TOOL_NUM) ");
        sql.append("AND (GT_MASTER.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE.BUSINESS_UNIT) ");
        
        if("C".equals(inspType)) {
            sql.append("AND (1 = 2) ");
        } else if(!"W".equals(inspStatus)) {
            sql.append("AND (GT_CAL_RECORD.GTSN = GT_PREVENT_MAINTENANCE.GTSN) ");
        }
        
        sql.append("LEFT JOIN G_VENDOR ON (GT_CAL_RECORD.V_NUMBER = G_VENDOR.V_NUMBER) ");
        sql.append("AND (G_VENDOR.BUSINESS_UNIT IN ( :buList )) ");
        
        // Add joins from qOptions
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" ");
        }
        
        // Copy WHERE logic from existing method
        sql.append("WHERE GT_MASTER.BUSINESS_UNIT = :busUnit ");
        sql.append("AND GT_MASTER.R_STATUS = :rStatus ");
        
        // Add scheduled assets filter
        if (Boolean.TRUE.equals(scheduledAssetsOnly)) {
            if ("C".equals(inspType)) {
                if(!StringHelper.isNullorEmpty(inspStatus) && "W".equals(inspStatus)) {
                    sql.append("AND GT_MASTER.CAL_DUE_DATE IS NOT NULL ");
                } else {
                    sql.append("AND GT_CAL_RECORD.CAL_DUE_DATE IS NOT NULL ");
                }
            } else {
                sql.append("AND GT_PREVENT_MAINTENANCE.PM_DUE_DATE IS NOT NULL ");
            }
        }
        
        // Add status options
        if(StringUtils.isNotEmpty(statusOptions)) {
            sql.append(statusOptions);
        }
        
        // Add criteria from qOptions
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append(" ");
        }
        
        // Add filter string if present
        if (!StringHelper.isNullorEmpty(filterString)) {
            sql.append(" AND (").append(filterString).append(") ");
        }
        
        sql.append(") ");
        
        // Final SELECT with total count using window function
        sql.append("SELECT GT_PROCESS_PAGINATED.*, COUNT(*) OVER () AS TotalCount ");
        sql.append("FROM GT_PROCESS_PAGINATED ");
        
        // Add sorting following NC pattern
        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY TOOL_NUM ");
        } else {
            for (int i = 0; i < sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                
                // Handle dynamic mappings based on process choice context
                String actualSortSelector = sortSelector;
                if ("inspStatus".equalsIgnoreCase(sortSelector)) {
                    // inspStatus maps to calStatus (C=Calibration) or pmStatus (P=Preventive Maintenance)
                    actualSortSelector = "P".equals(inspType) ? "pmStatus" : "calStatus";
                } else if ("procedureCodeToDisplay".equalsIgnoreCase(sortSelector)) {
                    // procedureCodeToDisplay maps to crCommRefNum (P=PM) or commRefNum (C=Calibration)
                    actualSortSelector = "P".equals(inspType) ? "crCommRefNum" : "commRefNum";
                }
                
                Map<String, String> columnInfo = GtProcessColumns.getMappedColumn(actualSortSelector);
                
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(actualSortSelector);
                }
                
                String sortQueryString = paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "GT_PROCESS_PAGINATED", i == 0);
                
                sql.append(sortQueryString);
                sql.append(" ");
            }
        }
        
        // Add pagination if not exporting
        if (exportingData == null || !exportingData) {
            sql.append(" OFFSET :skipRows ROWS ");
            if (takeRows > 0) {
                sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
            }
        }
        
        logger.debug("getGtProcessListForPagination: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        // Set parameters
        query.setParameter("busUnit", buList.get(0));
        query.setParameter("rStatus", rStatus);
        query.setParameterList("buList", buList);
        
        // Set pagination parameters
        if (exportingData == null || !exportingData) {
            query.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }
        
        // Set other parameters from qOptions
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        // Bind filter parameters collected during parameter binding query building
        Map<String, Object> filterParams = paginationUtilDAO.getParameterBindingFilterParameters();
        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }
        
        List<Object[]> queryResponse = query.list();
        
        // Clear filter parameters after binding to prevent memory leaks
        paginationUtilDAO.clearParameterBindingFilterParameters();
        
        Long totalCount = 0L;
        
        // Process results using existing logic from queryGtProcessList
        for(Object[] item : queryResponse) {
            GtProcessItemDTO dto = new GtProcessItemDTO();
            int idx = gtMasterDAO.masterLoad(item, 0, dto);
            idx++;
            dto.setGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setStartDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setCompleteDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setCrCalDueDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setNextCalDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setEndLoginid((String)item[idx]);
            idx++;
            dto.setvNumber((String)item[idx]);
            idx++;
            dto.setCrSiteCode((String)item[idx]);
            idx++;
            dto.setCalComplete((String)item[idx]);
            idx++;
            dto.setCrPmComplete((String)item[idx]);
            idx++;
            dto.setCrCertificateNum((String)item[idx]);
            idx++;
            dto.setCrCalibrationCost(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCalAdjReq((String)item[idx]);
            idx++;
            dto.setNcsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setCalPassFail((String)item[idx]);
            idx++;
            dto.setCalRecordMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRemarkGrp(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setCalAuthor((String)item[idx]);
            idx++;
            dto.setCalWhoModified((String)item[idx]);
            idx++;
            dto.setCalDateModified(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setTemperature(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setHumidity(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCalCommRefNum((String)item[idx]);
            idx++;
            dto.setvName((String)item[idx]);
            idx++;
            // Set composite key from query result - handle different data types
            // GTSN and GT_PM_SN are BigDecimal, TOOL_NUM is String
            String compositeKeyValue = null;
            if (item[idx] != null) {
                if (item[idx] instanceof BigDecimal) {
                    compositeKeyValue = ((BigDecimal)item[idx]).toString();
                } else {
                    compositeKeyValue = (String)item[idx];
                }
            }
            dto.setCompositeKey(compositeKeyValue);
            idx++;
            
            // Handle PM fields like existing method
            if(item.length > 145) {
                dto.setPmType((String) item[idx]);
                idx++;
                dto.setLastPmDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setNextPmDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setPmDueDate(item[idx] != null ? (Date) item[idx] : null);
                idx++;
                dto.setPmStatus((String) item[idx]);
                idx++;
                dto.setPmComplete((String) item[idx]);
                idx++;
                dto.setIntervalType((String) item[idx]);
                idx++;
                dto.setPmIntervalFrequency(item[idx] != null ? (BigDecimal) item[idx] : null);
                idx++;
                dto.setMaintainedIntOrExt((String) item[idx]);
                idx++;
                dto.setCrCommRefNum((String) item[idx]);
                idx++;
                dto.setGtPmSn(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : null);

                // Handle additional fields
                List<CustomDataDTO> addFields = new ArrayList<>();
                if (selects != null && selects.size() > 0) {
                    for (SelectDTO s : selects) {
                        idx++;
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(item[idx]);
                        addFields.add(data);
                    }
                }
                dto.setAdditionalFields(addFields);
                
                // Get total count from last column (before the TotalCount column we added)
                int totalCountIdx = item.length - 1;
                if (totalCount == 0L && item[totalCountIdx] != null) {
                    Object countValue = item[totalCountIdx];
                    if (countValue instanceof BigDecimal) {
                        totalCount = ((BigDecimal)countValue).longValue();
                    } else if (countValue instanceof Integer) {
                        totalCount = ((Integer)countValue).longValue();
                    } else if (countValue instanceof Long) {
                        totalCount = (Long)countValue;
                    } else {
                        totalCount = Long.valueOf(countValue.toString());
                    }
                }
            } else {
                // Get total count for simpler case
                int totalCountIdx = item.length - 1;
                if (totalCount == 0L && item[totalCountIdx] != null) {
                    Object countValue = item[totalCountIdx];
                    if (countValue instanceof BigDecimal) {
                        totalCount = ((BigDecimal)countValue).longValue();
                    } else if (countValue instanceof Integer) {
                        totalCount = ((Integer)countValue).longValue();
                    } else if (countValue instanceof Long) {
                        totalCount = (Long)countValue;
                    } else {
                        totalCount = Long.valueOf(countValue.toString());
                    }
                }
            }
            
            records.add(dto);
        }
        
        resultMap.put(totalCount, records);
        return resultMap;
    }
    
    /**
     * Get filter clause modifier for GT Process special fields
     */
    private UnaryOperator<String> getGtProcessFilterClauseModifier(String inspType) {
        return filterClause -> {
            // Replace #inspStatus placeholder with appropriate business logic
            if (filterClause.contains("#inspStatus")) {
                // Note: This is a complex replacement that depends on the filter value
                // For now, we'll handle the most common case and log others
                if (filterClause.contains("LOWER(#inspStatus) LIKE LOWER(?)")) {
                    String replacement = getInspStatusReplacementClause(inspType);
                    filterClause = filterClause.replace("LOWER(#inspStatus) LIKE LOWER(?)", replacement + " LIKE LOWER(?)");
                } else {
                    logger.warn("Complex inspStatus filter pattern not handled: " + filterClause);
                    // For safety, replace with a condition that works but may not be optimal
                    filterClause = filterClause.replace("#inspStatus", "GT_CAL_RECORD.CAL_COMPLETE");
                }
            }
            
            // Replace #procedureCodeToDisplay placeholder  
            if (filterClause.contains("#procedureCodeToDisplay")) {
                String replacement = "P".equals(inspType) ? "GT_PREVENT_MAINTENANCE.COMM_REF_NUM" : "GT_MASTER.COMM_REF_NUM";
                filterClause = filterClause.replace("#procedureCodeToDisplay", replacement);
            }
            
            
            return filterClause;
        };
    }
    
    /**
     * Get the SQL expression for inspStatus based on inspection type
     */
    private String getInspStatusReplacementClause(String inspType) {
        return """
            CASE 
                WHEN GT_CAL_RECORD.GTSN = 0 OR GT_CAL_RECORD.GTSN IS NULL THEN 'W'
                WHEN GT_CAL_RECORD.GTSN > 0 AND (GT_CAL_RECORD.CAL_COMPLETE IS NULL OR GT_CAL_RECORD.CAL_COMPLETE != 'Y') THEN 'S'
                ELSE 'C'
            END""";
    }
    
    /**
     * CHANGE: 2025-01-08 11:25 - Remove problematic numeric column searches from filter JSON
     * Prevents SQL Server conversion errors by filtering out invalid searches on GTSN and NCSN
     */
    private String removeProblematicNumericFilters(String filterJson) {
        if (StringHelper.isNullorEmpty(filterJson)) {
            return filterJson;
        }
        
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(filterJson);
            JsonNode cleanedNode = cleanProblematicFilters(rootNode);
            return mapper.writeValueAsString(cleanedNode);
        } catch (Exception e) {
            logger.warn("Failed to clean filter JSON, using original: " + e.getMessage());
            return filterJson; // Return original if parsing fails
        }
    }

    /**
     * CHANGE: 2025-01-08 11:25 - Recursively clean problematic filters from JSON node
     */
    private JsonNode cleanProblematicFilters(JsonNode node) {
        if (node.isArray()) {
            ArrayNode arrayNode = JsonNodeFactory.instance.arrayNode();
            
            // Check if this is a simple filter: ["fieldName", "operator", "value"]
            if (node.size() == 3 && node.get(1).isTextual()) {
                String fieldName = node.get(0).asText();
                String operator = node.get(1).asText();
                String value = node.get(2).asText();
                
                // Check if this is a problematic numeric column search
                if (isProblematicNumericFilter(fieldName, operator, value)) {
                    logger.warn("Replacing problematic numeric filter: " + fieldName + " " + operator + " " + value + " -> " + fieldName + " = 0");
                    // Keep the same column but replace with safe numeric condition
                    arrayNode.add(fieldName);  // Keep the original column (gtsn or ncsn)
                    arrayNode.add("=");        // Change to equality operator
                    arrayNode.add("0");        // Use 0 as safe value (mimics Oracle behavior)
                    return arrayNode;
                }
            }
            
            // Process complex filters recursively
            for (JsonNode child : node) {
                arrayNode.add(cleanProblematicFilters(child));
            }
            return arrayNode;
        }
        
        return node; // Return as-is for non-array nodes
    }

    /**
     * CHANGE: 2025-01-08 11:25 - Check if this is a problematic numeric column filter
     */
    private boolean isProblematicNumericFilter(String fieldName, String operator, String value) {
        // Only target GTSN and NCSN columns
        if (!"gtsn".equalsIgnoreCase(fieldName) && !"ncsn".equalsIgnoreCase(fieldName)) {
            return false;
        }
        
        // LIKE operations are always problematic on numeric columns
        if ("contains".equals(operator) || "startswith".equals(operator) || 
            "endswith".equals(operator) || "notcontains".equals(operator)) {
            return true;
        }
        
        // Equality operations are problematic if value is not numeric
        if ("=".equals(operator) || "<>".equals(operator) || "!=".equals(operator) ||
            "<".equals(operator) || ">".equals(operator) || "<=".equals(operator) || ">=".equals(operator)) {
            return !isValidNumeric(value);
        }
        
        return false;
    }

    /**
     * CHANGE: 2025-01-08 11:25 - Check if a value is numeric
     */
    private boolean isValidNumeric(String value) {
        if (value == null || value.trim().isEmpty()) {
            return false;
        }
        try {
            Double.parseDouble(value.trim());
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    private String getCompositeKeyExpression(String inspType, String inspStatus) {
        List<String> pkList = new ArrayList<>();
        
        // Server-side implementation of client getDynamicKeyConfiguration method
        // inspType: "P" = PM (Preventive Maintenance), "C" = Calibration  
        // inspStatus represents the current status: "W" = Waiting, "S" = Started, "C" = Completed
        
        if ("W".equals(inspStatus)) { // Waiting status
            if ("P".equals(inspType)) { // PM process
                // PHASE 3.2: Using GT_PM_SN as unique key for waiting PM records
                // GT_PM_SN is auto-generated unique identifier for each PM record
                pkList.add("GT_PREVENT_MAINTENANCE.GT_PM_SN");
            } else { // Calibration process
                pkList.add("GT_MASTER.TOOL_NUM"); // Single key for Calibration
            }
        } else { // Started/Completed status
            pkList.add("GT_CAL_RECORD.GTSN"); // Single key for Started/Completed records
        }

        return getNestedConcatString(pkList, "'|'").toString();
    }
}
