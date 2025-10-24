// LINT_TAG 74C95492DEB6A49B8A46EAC79D2D0A16C3ABCBEBA473480C12BF07603FD32D96
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
//import com.fasterxml.jackson.databind.JsonArray;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import com.tiptech.tipqadatamodel.domain.AmAuditToCritHist;
import com.tiptech.tipqadatamodel.domain.AmAuditToPgrp;
import com.tiptech.tipqadatamodel.domain.AmAuditToPn;
import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.domain.AmCommToCrit;
import com.tiptech.tipqadatamodel.domain.AmCriteria;
import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.domain.AmPfCodes;
import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.domain.AmTypeToPfCodeRel;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AmEscalationDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelationDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionDetailGroupsDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AuditFindFormDTO;
import com.tiptech.tipqadatamodel.dto.AuditFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleCalendarReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaRowOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.PassFailCodesDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.enums.PartNumberFindFromColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "AuditDAO")
@Transactional
public class AuditDAO extends BaseDAO{
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from AmRecord.java domain entity
    private static enum AuditListCoulmns {
        supplier(Map.of("dbName", "AM_RECORD", "columnName1", "SUPPLIER", "dataType", "string")),
        siteCode(Map.of("dbName", "AM_RECORD", "columnName1", "SITE_CODE", "dataType", "string")),
        auditType(Map.of("dbName", "AM_RECORD", "columnName1", "AUDIT_TYPE", "dataType", "string")),
        amsn(Map.of("dbName", "AM_RECORD", "columnName1", "AMSN", "dataType", "number")),
        scheduledDate(Map.of("dbName", "AM_RECORD", "columnName1", "SCHEDULED_DATE", "dataType", "date", "skipDateConversion", "true")),
        dateStarted(Map.of("dbName", "AM_RECORD", "columnName1", "DATE_STARTED", "dataType", "date")),
        dateCompleted(Map.of("dbName", "AM_RECORD", "columnName1", "DATE_COMPLETED", "dataType", "date")),
        auditStatus(Map.of("dbName", "AM_RECORD", "columnName1", "AUDIT_STATUS", "dataType", "string")),
        supplierName(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string")),
        project(Map.of("dbName", "AM_RECORD", "columnName1", "PROJECT", "dataType", "string")),
        projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
        location(Map.of("dbName", "AM_RECORD", "columnName1", "LOCATION", "dataType", "string")),
        factoryCode(Map.of("dbName", "AM_RECORD", "columnName1", "FACTORY_CODE", "dataType", "string")),
        passFail(Map.of("dbName", "AM_RECORD", "columnName1", "PASS_FAIL", "dataType", "string")),
        inspBy(Map.of("dbName", "AM_RECORD", "columnName1", "INSP_BY", "dataType", "string")),
        inspByName(Map.of("dbName", "AC_IDS4", "columnName1", "FIRSTNAME","aliasName1" ,"F4", "columnName2", "LASTNAME", "aliasName2","L4", "dataType", "string")), // F4 & L4
        assignedTo(Map.of("dbName", "AM_RECORD", "columnName1" , "ASSIGNED_TO", "dataType", "string")),
        assignedToName(Map.of("dbName", "AC_IDS1", "columnName1", "FIRSTNAME", "aliasName1", "F1", "columnName2", "LASTNAME", "aliasName2", "L1", "dataType", "string")), // F1 & L1
        auditTypeRev(Map.of("dbName", "AM_RECORD", "columnName1", "AUDIT_TYPE_REV", "dataType", "number")),
        toBeAudited(Map.of("dbName", "AM_RECORD", "columnName1", "TO_BE_AUDITED", "dataType", "string")),
        toBeAuditedName(Map.of("dbName", "AC_IDS3", "columnName1", "FIRSTNAME" , "aliasName1", "F3", "columnName2", "LASTNAME", "aliasName2", "L3", "dataType", "string")), // F3 & L3
        customerNumber(Map.of("dbName", "AM_RECORD", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
        customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
        auditPerformedBy(Map.of("dbName", "AM_RECORD", "columnName1", "AUDIT_PERFORMED_BY", "dataType", "string")),
        auditperformedByName(Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1", "F2", "columnName2", "LASTNAME", "aliasName2", "L2", "dataType", "string")), //F2 &
        summary(Map.of("dbName", "AM_RECORD", "columnName1", "SUMMARY", "dataType", "string")),
        scheduleComments(Map.of("dbName", "AM_RECORD", "columnName1", "SCHEDULE_COMMENTS", "dataType", "string")),
        auditApproved(Map.of("dbName", "AM_RECORD", "columnName1", "AUDIT_APPROVED", "dataType", "string")),
        whoApproved(Map.of("dbName", "AM_RECORD", "columnName1", "WHO_APPROVED", "dataType", "string")),
        dateApproved(Map.of("dbName", "AM_RECORD", "columnName1", "DATE_APPROVED", "dataType", "date", "skipDateConversion", "true")),
        businessUnit(Map.of("dbName", "AM_RECORD", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
        revision(Map.of("dbName", "AM_RECORD", "columnName1", "REVISION", "dataType", "number")),
        programCode(Map.of("dbName", "AM_RECORD", "columnName1", "PROGRAM_CODE", "dataType", "string")),
        pcntPassed(Map.of("dbName", "AM_RECORD", "columnName1", "PCNT_PASSED", "dataType", "number")),
        totalPassed(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_PASSED", "dataType", "number")),
        totalFailed(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_FAILED", "dataType", "number")),
        pcntMaxWeighted(Map.of("dbName", "AM_RECORD", "columnName1", "PCNT_MAX_WEIGHTED", "dataType", "number")),
        totalScore(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_SCORE", "dataType", "number")),
        totalPossible(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_POSSIBLE", "dataType", "number")),
        totalWeighted(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_WEIGHTED", "dataType", "number")),
        totalPosWeighted(Map.of("dbName", "AM_RECORD", "columnName1", "TOTAL_POS_WEIGHTED", "dataType", "number")),
        whoModified(Map.of("dbName", "AM_RECORD", "columnName1", "WHO_MODIFIED", "dataType", "string")),
        dateModified(Map.of("dbName", "AM_RECORD", "columnName1", "DATE_MODIFIED", "dataType", "date"));

        private  Map<String, String> auditlistColumnIndicator;

        private AuditListCoulmns( Map<String, String> auditlistColumnIndicator) {
            this.auditlistColumnIndicator = auditlistColumnIndicator;
        }

        public  Map<String, String> getAuditlistColumnIndicator() {
            return auditlistColumnIndicator;
        }

        public static  Map<String, String> getMappedColumn(String key){
            for (AuditListCoulmns mapper : AuditListCoulmns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getAuditlistColumnIndicator();
                }
            }
            return null;
        }

        public static Map<String, Map<String, String>> toMap() {
            Map<String, Map<String, String>> columnMapping = new HashMap<>();
            for (AuditListCoulmns column : AuditListCoulmns.values()) {
                columnMapping.put(column.name(), column.getAuditlistColumnIndicator());
            }
            return columnMapping;
        }

    }
    
    final static Logger logger = LogManager.getLogger(AuditDAO.class);

    public Object[] getAuditIdentification(long amSn, String businessUnit, List<String> businessUnitList) {
        return  getAuditIdentification(amSn, businessUnit, false, null, null, 
                null, null, businessUnitList);
    }

    public Object[] getAuditIdentification(long amSn, String businessUnit, boolean checkForValidation, List<String> suppliers, 
                                           QueryOptionsDTO qOptions, String customer, List<String> auditTypes, List<String> businessUnitList) 
    {

        String addOp = "+";  //TODO refactor these to consts or enum. 
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            addOp = "||";
        }
        
        StringBuilder sql = new StringBuilder(4096);
        sql.append("SELECT AM_RECORD.AMSN, \n");
        sql.append(" AM_RECORD.AUDIT_TYPE, \n");
        sql.append(" AM_RECORD.SCHEDULED_DATE, \n");
        sql.append(" AM_RECORD.DATE_STARTED, \n");
        sql.append(" AM_RECORD.DATE_COMPLETED, \n");
        sql.append(" AM_RECORD.AUDIT_STATUS, \n");
        sql.append(" AM_RECORD.SUPPLIER, \n");
        sql.append(" AM_RECORD.PROJECT, \n");
        sql.append(" AM_RECORD.LOCATION, \n");
        sql.append(" AM_RECORD.FACTORY_CODE, \n");
        sql.append(" AM_RECORD.PROCESS, \n");
        sql.append(" AM_RECORD.R_STATUS, \n");
        sql.append(" AM_RECORD.PASS_FAIL, \n");
        sql.append(" AM_RECORD.INSP_BY, \n");
        sql.append(" AM_RECORD.INSP_MTSN, \n");
        sql.append(" AM_RECORD.AUDIT_TYPE_REV, \n");
        sql.append(" AM_RECORD.TOTAL_POSSIBLE, \n");
        sql.append(" AM_RECORD.TOTAL_SCORE, \n");
        sql.append(" AM_RECORD.TOTAL_WEIGHTED, \n");
        sql.append(" AM_RECORD.TOTAL_POS_WEIGHTED, \n");
        sql.append(" AM_RECORD.PCNT_MAX_WEIGHTED, \n");
        sql.append(" AM_RECORD.TOTAL_PASSED, \n");
        sql.append(" AM_RECORD.TOTAL_FAILED, \n");
        sql.append(" AM_RECORD.PCNT_PASSED, \n");
        sql.append(" AM_RECORD.ASSIGNED_TO, \n");
        sql.append(" AM_RECORD.ATTACHMENT_GRP, \n");
        sql.append(" AM_RECORD.TO_BE_AUDITED, \n");
        sql.append(" AM_RECORD.ASSIGNEE_NOTIFIED, \n");
        sql.append(" AM_RECORD.AUDITED_NOTIFIED, \n");
        sql.append(" AM_RECORD.NEXT_ESC_DATE, \n");
        sql.append(" AM_RECORD.LAST_ESC_LOGINID, \n");
        sql.append(" AM_RECORD.BUSINESS_UNIT, \n");
        sql.append(" AM_RECORD.STARTED_BY, \n");
        sql.append(" AM_RECORD.WHO_MODIFIED, \n");
        sql.append(" AM_RECORD.DATE_MODIFIED, \n");
        sql.append(" AM_RECORD.ATTACHMENT_GRP2, \n");
        sql.append(" AM_RECORD.REVISION, \n");
        sql.append(" AM_RECORD.IS_TEXT_REVISED, \n");
        sql.append(" AM_RECORD.AUDIT_PERFORMED_BY, \n");
        sql.append(" AM_RECORD.PROGRAM_CODE, \n");
        sql.append(" AM_RECORD.CUSTOMER_NUMBER, \n");
        sql.append(" AM_RECORD.SITE_CODE, \n");
        sql.append(" AM_RECORD.OBJ_COMMENT_MTSN, \n");
        sql.append(" AM_RECORD.FRACAS_IDENTIFIER, \n");
        sql.append(" AM_RECORD.ESCSN, \n");
        sql.append(" AM_RECORD.SUMMARY, \n");
        sql.append(" AM_RECORD.SCHEDULE_COMMENTS, \n");
        sql.append(" AM_RECORD.AUDIT_APPROVED, \n");
        sql.append(" AM_RECORD.WHO_APPROVED, \n");
        sql.append(" AM_RECORD.DATE_APPROVED, \n");
        sql.append(" AM_RECORD.AM_RECORD_PK, \n");
        sql.append(" G_VENDOR.V_NAME,\n");
        sql.append(" G_VENDOR.V_OVERALL,\n");
        sql.append(" G_VENDOR.V_OVERALL3,\n");
        sql.append(" G_VENDOR.V_OVERALL6,\n");
        sql.append(" G_VENDOR.V_OVERALL12,\n");
        sql.append(" G_VENDOR.V_QUALITY,\n");
        sql.append(" G_VENDOR.V_QUALITY3,\n");
        sql.append(" G_VENDOR.V_QUALITY6,\n");
        sql.append(" G_VENDOR.V_QUALITY12,\n");
        sql.append(" G_LOCATION_CODES.LOCATE_CODE_DESC,\n");
        sql.append(" G_FACTORY_CODE.FACTORY_DESC,\n");
        sql.append(" G_VENDOR_SITES.ADD1,\n");
        sql.append(" G_PROJECT.CONTRACT,\n");
        sql.append(" G_PROJECT.PRIORITY_RATING,\n ");
        sql.append(" (SELECT FIRSTNAME ");
        sql.append(addOp);
        sql.append(" ' ' ");
        sql.append(addOp);
        sql.append(" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.ASSIGNED_TO) AS ASSIGNED_TO_NAME, \n");
        sql.append(" (SELECT FIRSTNAME ");
        sql.append(addOp);
        sql.append(" ' ' ");
        sql.append(addOp);
        sql.append(" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.INSP_BY) AS COMPLETED_BY_NAME, \n");
        sql.append(" (SELECT FIRSTNAME ");
        sql.append(addOp);
        sql.append(" ' ' ");
        sql.append(addOp);
        sql.append(" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.AUDIT_PERFORMED_BY) AS AUDIT_PERFORMED_BY_NAME, \n");
        sql.append(" G_PROJECT.PROJECT_DESC \n");
        sql.append(" FROM AM_RECORD\n");
        sql.append(" LEFT JOIN G_VENDOR ON\n");
        sql.append("  (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n");
        sql.append("   AND (AM_RECORD.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT)\n");
        sql.append(" LEFT JOIN G_LOCATION_CODES ON\n");
        sql.append("  (AM_RECORD.LOCATION = G_LOCATION_CODES.LOCATE_CODE)\n");
        sql.append("   AND (AM_RECORD.BUSINESS_UNIT = G_LOCATION_CODES.BUSINESS_UNIT)\n");
        sql.append(" LEFT JOIN G_FACTORY_CODE ON\n");
        sql.append("  (AM_RECORD.FACTORY_CODE = G_FACTORY_CODE.FACTORY_CODE)\n");
        sql.append("   AND (AM_RECORD.BUSINESS_UNIT = G_FACTORY_CODE.BUSINESS_UNIT)\n");
        sql.append(" LEFT JOIN G_VENDOR_SITES ON\n");
        sql.append("  (AM_RECORD.SUPPLIER = G_VENDOR_SITES.V_NUMBER)\n");
        sql.append("   AND (AM_RECORD.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT)\n");
        sql.append("   AND (AM_RECORD.SITE_CODE = G_VENDOR_SITES.SITE_CODE)\n");
        sql.append("  LEFT JOIN G_PROJECT ON\n");
        sql.append("   (AM_RECORD.PROJECT = G_PROJECT.PROJECT)\n");
        sql.append("   AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("WHERE\n");
        sql.append("   (AM_RECORD.AMSN = :amSn)\n");
        sql.append("   AND (AM_RECORD.BUSINESS_UNIT = :businessUnit)");
        if(checkForValidation) {
            if ((suppliers != null) && !suppliers.isEmpty()) {
                sql.append(" AND AM_RECORD.SUPPLIER IN (:supplier) \n");
            }
            if (!isNull(customer) && !customer.isEmpty()) {
                sql.append(" AND AM_RECORD.CUSTOMER_NUMBER = :customer \n");
            }
            sql.append(" AND AUDIT_TYPE IN (:auditTypes)\n");

            sql.append(" AND AM_RECORD.AUDIT_STATUS IN ( 'W', 'S', 'C') ");

            for (String crit : qOptions.getCriteria()) {
                sql.append(crit);
                sql.append("\n");
            }
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        if(checkForValidation) {
            if ((suppliers != null) && !suppliers.isEmpty()){
                query.setParameterList("supplier", suppliers);
            }
            if (!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }
            if(auditTypes.isEmpty()){
                auditTypes.add("");
            }
            query.setParameterList("auditTypes", auditTypes);

            Map<String, List> vars = qOptions.getLists();
            for ( String key : vars.keySet() ) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for ( String key : dates.keySet() ) {
                query.setParameter(key, dates.get(key));
            }
        }
        List<Object[]> tempList = query.list();
        return (tempList == null || tempList.isEmpty()) ? null : (Object[]) (tempList.get(0));
    }
    
    public AmType getAmType(String amType, long typeRev, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"auditTypeCode", amType));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        //use history or get active record 
        if (typeRev > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ,"typeRev", typeRev));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        }
        AmType amTypeRecord = querySingle(AmType.class, conditions);
        return amTypeRecord; 
    }
        
    //return list of am type all hist
    public List<AmType> getAmTypeHist(String amType, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "auditTypeCode", amType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        List<AmType> amTypeList = queryList(AmType.class, conditions,orders);
        return amTypeList;
    }
    
    public List<AmRecord> getAmRecordList(String auditStatus, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"auditStatus", auditStatus));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));

        List<AmRecord> amRecordList =  queryList(AmRecord.class, conditions);
        return amRecordList; 
    }

    public List<AmRecord> getAmRecordList(List<Long> amsnList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"amsn", amsnList));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));

        List<AmRecord> amRecordList =  queryList(AmRecord.class, conditions);
        return amRecordList;
    }
    



    public AmTypeExt getAmTypeExt(long amTypePk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"amTypePk", amTypePk));

        
        AmTypeExt amTypeExt = querySingle(AmTypeExt.class, conditions);
        return amTypeExt; 
    }
    
    public AmRecord getAmRecordEscalation(String auditType, String auditStatus, String businessUnit, Long amsn){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"amsn", amsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"auditType", auditType));
        conditions.add(new QueryCondition(ConditionType.EQ,"auditStatus", auditStatus));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        AmRecord amRecord = querySingle(AmRecord.class, conditions);
       
        return amRecord; 
    }
    
    public List<AmType> getAmType(String supplierStatus, List<String> businessUnits){

        List<QueryCondition> conditions = new ArrayList<>();
        List<QueryCondition> conditionList = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionsList = new ArrayList<>();
        conditionList.add(new QueryCondition(ConditionType.EQ,"VLowRating", supplierStatus));
        conditionList.add(new QueryCondition(ConditionType.EQ,"VHiRating", supplierStatus));
        GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR,conditionList);
        groupQueryConditionsList.add(groupQueryCondition);
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));

        List<AmType> amTypeRecord =  queryList(AmType.class, conditions,orders, groupQueryConditionsList);
        return amTypeRecord; 
    }
    
    public List<AmType> getAmType(String auditTypeCode, String typeDesc, List<String> businessUnits, List<String> editAllowedAudit){
        List<QueryCondition> conditions = new ArrayList<>();


        if(!StringHelper.isNullorEmpty(auditTypeCode)){
            if(auditTypeCode.contains("%")){
                conditions.add(new QueryCondition(ConditionType.LIKE,"auditTypeCode", auditTypeCode));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ,"auditTypeCode", auditTypeCode));
            }
        }

        if(!StringHelper.isNullorEmpty(typeDesc)){
            if(typeDesc.contains("%")){
                conditions.add(new QueryCondition(ConditionType.LIKE,"typeDesc", typeDesc));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ,"typeDesc", typeDesc));

            }
        }

        if(!isNull(editAllowedAudit) && !editAllowedAudit.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", editAllowedAudit));

        }

        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "auditTypeCode"));
        List<AmType> amTypeRecord =  queryList(AmType.class, conditions, orderConditions);
        return amTypeRecord;

    }
    
    public List<AmType> getAmTypeForViewing(List<String> buList, List<String> auditTypesToView, String auditTypeCode, String typeDesc) throws Exception {
        List<AmType> amTypeRecord = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            List<OrderCondition> orderConditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", buList));
            conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", auditTypesToView));
            orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "auditTypeCode"));
            if(!StringHelper.isNullorEmpty(auditTypeCode)){
                if(auditTypeCode.contains("%") || auditTypeCode.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"auditTypeCode", auditTypeCode));
                } else {
                    conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", auditTypeCode));
                }
            }
            if(!StringHelper.isNullorEmpty(typeDesc)){
                if(typeDesc.contains("%") || typeDesc.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"typeDesc", typeDesc));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ,"typeDesc", typeDesc));
                }
//                cr.add(Restrictions.in("typeDesc", typeDesc));
            }

            amTypeRecord =  queryList(AmType.class, conditions, orderConditions);
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract AM types for viewing.")
                    .append("\n The input parameters are : ")
                    .append("\nAudit Type Codes :")
                    .append(auditTypesToView.toString())
                    .append("\nBusiness Units :")
                    .append(buList.toString());
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw new Exception("There are no AM types configured for viewing. Please verify user setup.");
        }
        return amTypeRecord;
    }
        
    public List<AmType> getAmTypeForEditing(List<String> businessUnitList, List<String> auditTypesToEdit) throws Exception {
        List<AmType> amTypeRecord = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
            conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", auditTypesToEdit));
            amTypeRecord =  queryList(AmType.class, conditions);
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract AM types for editing.")
                    .append("\n The input parameters are : ")
                    .append("Audit Type Codes :")
                    .append(auditTypesToEdit.toString())
                    .append(" and Business Unit :")
                    .append(businessUnitList);
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw new Exception("There are no AM types configured for editing. Please verify user setup.");//BADRI : TODO from Lang
        }
        return amTypeRecord;
    }
    
    public List<AmType> getAmTypeForEditing(List<String> businessUnit, String auditType, String description, List<String> auditTypesToEdit) throws Exception {
        List<AmType> amTypeRecord = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            if(!StringHelper.isNullorEmpty(auditType)){
                if(auditType.contains("%")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"auditTypeCode", auditType));
                }
                else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"auditTypeCode", auditType));
                }
            }
            if(!StringHelper.isNullorEmpty(description)){
                if(description.contains("%")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"typeDesc", description));
                }
                else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"typeDesc", description));
                }
            }
            if(!isNull(auditTypesToEdit)){
                conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", auditTypesToEdit));
            }
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));

            amTypeRecord =  queryList(AmType.class, conditions);
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract AM types for editing.")
                    .append("\n The input parameters are : ")
                    .append("Audit Type Codes :")
                    .append(auditTypesToEdit.toString())
                    .append(" and Business Unit :")
                    .append(businessUnit);
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw new Exception("There are no AM types configured for editing. Please verify user setup.");//BADRI : TODO from Lang
        }
        return amTypeRecord;
    }
    
    public List<Object[]> getAmAuditToPartNumTab(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("select AMSN,\n"
                + "       PART_NUMBER,\n"
                + "       PART_REVISION,\n"
                + "       WHO_MODIFIED,\n"
                + "       DATE_MODIFIED,\n"
                + "       BUSINESS_UNIT,\n"
                + "       AM_AUDIT_TO_PN_PK,\n"
                + "       ORIG_BUSINESS_UNIT,\n"
                + "       (select PART_DESC\n"
                + "         from G_ITEM_MASTER\n"
                + "         where (PART_NUMBER = A.PART_NUMBER) and (BUSINESS_UNIT = A.ORIG_BUSINESS_UNIT))\n"
                + "       as PART_DESC\n"
                + " from AM_AUDIT_TO_PN A\n"
                + " where (A.AMSN = :amSn) and (A.BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public void saveAuditToPartNumberData(AmAuditToPn amAuditToPn){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.save(amAuditToPn);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void deleteAuditToPnData(AmAuditToPn amAuditToPn){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.delete(amAuditToPn);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void saveAuditToPartGroupData(AmAuditToPgrp amAuditToPgrp){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.save(amAuditToPgrp);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void deleteAuditTopartGroupData(AmAuditToPgrp amAuditToPgrp){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.delete(amAuditToPgrp);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void saveAuditToProcessCodeData(AmAuditToProc amAuditToProc){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.save(amAuditToProc);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void deleteAuditToProcessCodeData(AmAuditToProc amAuditToProc){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.delete(amAuditToProc);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<Object[]> getAmAuditToCommCodeTab(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_COMM.AMSN, \n");
        sql.append("AM_AUDIT_TO_COMM.COMM_REF_NUM, \n");
        sql.append("AM_AUDIT_TO_COMM.BUSINESS_UNIT, \n");
        sql.append("AM_AUDIT_TO_COMM.WHO_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_COMM.DATE_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_COMM.AM_AUDIT_TO_COMM_PK, \n");
        sql.append("AM_AUDIT_TO_COMM.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_COMM_CODE.COMM_DESC \n");
        sql.append("FROM AM_AUDIT_TO_COMM \n");
        sql.append("LEFT JOIN G_COMM_CODE ON AM_AUDIT_TO_COMM.COMM_REF_NUM = G_COMM_CODE.COMM_REF_NUM \n");
        sql.append("WHERE AM_AUDIT_TO_COMM.AMSN = :amSn \n");
        sql.append("AND AM_AUDIT_TO_COMM.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND G_COMM_CODE.BUSINESS_UNIT = AM_AUDIT_TO_COMM.ORIG_BUSINESS_UNIT ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<AmAuditToCrit> getAmAuditToCritTab(String businessUnit, String auditTypeCode){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"auditTypeCode", auditTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"rStatus", "A"));
        List<AmAuditToCrit> response =  queryList(AmAuditToCrit.class, conditions);
        return response;
    }
    
    public void saveAuditToCommodityData(AmAuditToComm amAuditToComm){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.save(amAuditToComm);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void deleteAuditToCommodityData(AmAuditToComm amAuditToComm){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.delete(amAuditToComm);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<Object[]> getAmAuditToPgrpTab(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_PGRP.AMSN, \n");
        sql.append("AM_AUDIT_TO_PGRP.PART_GROUP, \n");
        sql.append("AM_AUDIT_TO_PGRP.BUSINESS_UNIT, \n");
        sql.append("AM_AUDIT_TO_PGRP.WHO_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_PGRP.DATE_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_PGRP.AM_AUDIT_TO_PGRP_PK, \n");
        sql.append("AM_AUDIT_TO_PGRP.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_PART_GROUP.PART_GROUP_DESC \n");
        sql.append("FROM AM_AUDIT_TO_PGRP \n");
        sql.append("LEFT JOIN G_PART_GROUP ON AM_AUDIT_TO_PGRP.PART_GROUP = G_PART_GROUP.PART_GROUP \n");
        sql.append("      AND G_PART_GROUP.BUSINESS_UNIT = AM_AUDIT_TO_PGRP.ORIG_BUSINESS_UNIT ");
        sql.append("WHERE AM_AUDIT_TO_PGRP.AMSN = :amSn \n");
        sql.append("AND AM_AUDIT_TO_PGRP.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<Object[]> getAmAuditToProcTab(long amSn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_PROC.AMSN, \n");
        sql.append("AM_AUDIT_TO_PROC.PROCESS_CODE, \n");
        sql.append("AM_AUDIT_TO_PROC.BUSINESS_UNIT, \n");
        sql.append("AM_AUDIT_TO_PROC.WHO_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_PROC.DATE_MODIFIED, \n");
        sql.append("AM_AUDIT_TO_PROC.AM_AUDIT_TO_PROC_PK, \n");
        sql.append("AM_AUDIT_TO_PROC.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_PROCESS_CODES.PROCESS_DESC \n");
        sql.append("FROM AM_AUDIT_TO_PROC \n");
        sql.append("LEFT JOIN G_PROCESS_CODES ON AM_AUDIT_TO_PROC.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE \n");
        sql.append("            AND G_PROCESS_CODES.BUSINESS_UNIT = AM_AUDIT_TO_PROC.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE AM_AUDIT_TO_PROC.AMSN = :amSn \n");
        sql.append("AND AM_AUDIT_TO_PROC.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<String> getAvailableAuditTypes(String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AUDIT_TYPE_CODE FROM AM_TYPE  \n"
                + "WHERE \n"
                // APPLIES_TO_PORTAL = 'T' This column doesn’t exist 
                + "BUSINESS_UNIT = :businessUnit \n"
                + "AND R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);           
        List<Object[]> queryResponse = query.list();
        List<String> response = new ArrayList<String>();
        for(Object listItem : queryResponse) {
                response.add((String) listItem);
        }
        return response;
    }
    
    public List<AuditListResultDTO> getAuditList(List<String> suppliers, String businessUnit, List<String> auditTypes,
                                                 QueryOptionsDTO qOptions, String rStatus, String customer, int limit,
                                                 Map<String, Set<String>> supplierSiteCodeMap, List<String> businessUnitList, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {
        
        List<AuditListResultDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE, AM_RECORD.SCHEDULED_DATE, \n");  // 0-2
        sql.append("    AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, AM_RECORD.AUDIT_STATUS, \n"); // 3-5
        sql.append("    AM_RECORD.SUPPLIER, AM_RECORD.PROJECT, AM_RECORD.LOCATION, \n"); // 6-8
        sql.append("    AM_RECORD.FACTORY_CODE, AM_RECORD.PASS_FAIL, AM_RECORD.INSP_BY, \n"); // 9-11
        sql.append("    AM_RECORD.ASSIGNED_TO, AM_RECORD.TO_BE_AUDITED, AM_RECORD.BUSINESS_UNIT, \n"); // 12-14
        sql.append("    AM_RECORD.REVISION, AM_RECORD.AUDIT_PERFORMED_BY, AM_RECORD.PROGRAM_CODE, \n"); // 15-17
        sql.append("    AM_RECORD.CUSTOMER_NUMBER, AM_RECORD.SITE_CODE, AM_RECORD.SUMMARY, \n"); // 18-20
        sql.append("    AM_RECORD.SCHEDULE_COMMENTS, AM_RECORD.AUDIT_APPROVED, AM_RECORD.WHO_APPROVED, \n"); // 21-23
        sql.append("    AM_RECORD.DATE_APPROVED, AM_RECORD.AUDIT_TYPE_REV, \n"); // 24, 25
        sql.append("    G_VENDOR.V_NAME,\n"); // 26
        sql.append("    G_CUSTOMER.CUSTOMER_NAME,\n"); // 27
        sql.append("    G_PROJECT.CONTRACT,\n"); // 28
        sql.append("    G_PROJECT.PRIORITY_RATING,\n"); // 29
        sql.append("    AC_IDS1.FIRSTNAME F1, AC_IDS1.LASTNAME L1, \n"); // 30, 31
        sql.append("    AC_IDS2.FIRSTNAME F2, AC_IDS2.LASTNAME L2, \n"); // 32, 33
        sql.append("    AC_IDS3.FIRSTNAME F3, AC_IDS3.LASTNAME L3, \n"); // 34, 35
        sql.append("    AC_IDS4.FIRSTNAME F4, AC_IDS4.LASTNAME L4, \n");  // 36, 37
        sql.append("    AM_RECORD.DATE_MODIFIED, AM_RECORD.WHO_MODIFIED, \n"); //38, 39
        sql.append("    AM_RECORD.PCNT_PASSED, AM_RECORD.TOTAL_PASSED, \n"); //40,41
        sql.append("    AM_RECORD.TOTAL_FAILED, AM_RECORD.PCNT_MAX_WEIGHTED, \n"); //42,43
        sql.append("    AM_RECORD.TOTAL_SCORE, AM_RECORD.TOTAL_POSSIBLE, \n"); //44,45
        sql.append("    AM_RECORD.TOTAL_WEIGHTED, TOTAL_POS_WEIGHTED, \n"); //46,47
        sql.append("    G_PROJECT.PROJECT_DESC\n"); //48
        sql.append("    ");

        
        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
            
        sql.append("FROM AM_RECORD\n");
        sql.append("LEFT JOIN G_VENDOR ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n");
        sql.append("                AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_CUSTOMER ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n");
        sql.append("                AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_PROJECT ON (AM_RECORD.PROJECT = G_PROJECT.PROJECT)\n");
        sql.append("                AND (G_PROJECT.BUSINESS_UNIT IN (:buList))\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS3 ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS4 ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n");
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("WHERE AM_RECORD.AUDIT_STATUS IN ( 'W', 'S', 'C')\n");
        sql.append("AND AM_RECORD.BUSINESS_UNIT = :businessUnit  \n");
        if ((suppliers != null) && !suppliers.isEmpty()){
            sql.append("AND AM_RECORD.SUPPLIER IN (:supplier) \n");
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND AM_RECORD.CUSTOMER_NUMBER = :customer \n");
        }
        sql.append("AND AUDIT_TYPE IN (:auditTypes)\n");
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            sql.append("AND AM_RECORD.R_STATUS = :rStatus \n");
        }else{
            sql.append("AND AM_RECORD.R_STATUS = 'A'\n");
        }

        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("AM_RECORD", "ASSIGNED_TO",  siteCodeActivated, loginid, businessUnit));
            sql.append(" )\n");
        }

        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }
        sql.append("ORDER BY AM_RECORD.AUDIT_TYPE");
        
        logger.debug(sql.toString());
        
        Session session = sessionFactory.getCurrentSession();
        
        NativeQuery query = session.createNativeQuery(sql.toString());
//        if(limit > 0L) {
//            query.setMaxResults(limit);
//        }
        
        if ((suppliers != null) && !suppliers.isEmpty()){
          query.setParameterList("supplier", suppliers);
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        if(auditTypes.isEmpty()){
            auditTypes.add("");
        }
        query.setParameterList("auditTypes", auditTypes);
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();

        for (Object item[] : queryResponse) {
            AuditListResultDTO audit = new AuditListResultDTO();
            audit.setAmsn(((Number) item[0]).longValue());
            audit.setAuditType((String) item[1]);
            audit.setScheduledDate((Date) item[2]);
            audit.setDateStarted((Date) item[3]);
            audit.setDateCompleted((Date) item[4]);
            audit.setAuditStatus((String) item[5]);
            audit.setSupplier((String) item[6]);
            audit.setProject((String) item[7]);
            audit.setLocation((String) item[8]);
            audit.setFactoryCode((String) item[9]);
            audit.setPassFail((String) item[10]);
            audit.setInspBy((String) item[11]);
            audit.setAssignedTo((String) item[12]);
            audit.setToBeAudited((String) item[13]);
            audit.setBusinessUnit((String) item[14]);
            audit.setRevision(((Number) item[15]).longValue());
            audit.setAuditPerformedBy((String) item[16]);
            audit.setProgramCode((String) item[17]);
            audit.setCustomerNumber((String) item[18]);
            audit.setSiteCode((String) item[19]);
            audit.setSummary((String) item[20]);
            audit.setScheduleComments((String) item[21]);
            audit.setAuditApproved((String) item[22]);
            audit.setWhoApproved((String) item[23]);
            audit.setDateApproved((Date) item[24]);
            audit.setAuditTypeRev(((Number) item[25]).longValue());
            audit.setSupplierName((String) item[26]);
            audit.setCustomerName((String) item[27]);
            audit.setContract((String) item[28]);
            audit.setPriorityRating((String) item[29]);
            
            audit.setAssignedToName(StringHelper.getConcatenatedString((String)item[30], (String)item[31]));
            audit.setAuditperformedByName(StringHelper.getConcatenatedString((String)item[32], (String)item[33]));
            audit.setToBeAuditedName(StringHelper.getConcatenatedString((String)item[34], (String)item[35]));
            audit.setInspByName(StringHelper.getConcatenatedString((String)item[36], (String)item[37]));

            audit.setDateModified((Date)item[38]);
            audit.setWhoModified((String)item[39]);
            audit.setPcntPassed((BigDecimal) item[40]);
            audit.setTotalPassed(item[41]==null ? null : ((Number)item[41]).longValue());
            audit.setTotalFailed(item[42]==null ? null : ((Number)item[42]).longValue());
            audit.setPcntMaxWeighted((BigDecimal) item[43]);
            audit.setTotalScore((BigDecimal) item[44]);
            audit.setTotalPossible((BigDecimal) item[45]);
            audit.setTotalWeighted((BigDecimal) item[46]);
            audit.setTotalPosWeighted((BigDecimal) item[47]);
            audit.setProjectDesc((String) item[48]);
            
            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if ( selects.size() > 0 ) {
                int i = 48;
                for ( SelectDTO s : selects ) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[i]);
                    addFields.add(data);
                }
            }
            audit.setAdditionalFields(addFields);
            
            response.add(audit);
        }

        return response;
    }

    public Long getAuditListTotalCount(List<String> suppliers, String businessUnit, List<String> auditTypes,
                                                 QueryOptionsDTO qOptions, String rStatus, String customer, int limit,
                                                 Map<String, Set<String>> supplierSiteCodeMap, List<String> businessUnitList, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {

        List<AuditListResultDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE, AM_RECORD.SCHEDULED_DATE, \n");  // 0-2
        sql.append("    AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, AM_RECORD.AUDIT_STATUS, \n"); // 3-5
        sql.append("    AM_RECORD.SUPPLIER, AM_RECORD.PROJECT, AM_RECORD.LOCATION, \n"); // 6-8
        sql.append("    AM_RECORD.FACTORY_CODE, AM_RECORD.PASS_FAIL, AM_RECORD.INSP_BY, \n"); // 9-11
        sql.append("    AM_RECORD.ASSIGNED_TO, AM_RECORD.TO_BE_AUDITED, AM_RECORD.BUSINESS_UNIT, \n"); // 12-14
        sql.append("    AM_RECORD.REVISION, AM_RECORD.AUDIT_PERFORMED_BY, AM_RECORD.PROGRAM_CODE, \n"); // 15-17
        sql.append("    AM_RECORD.CUSTOMER_NUMBER, AM_RECORD.SITE_CODE, AM_RECORD.SUMMARY, \n"); // 18-20
        sql.append("    AM_RECORD.SCHEDULE_COMMENTS, AM_RECORD.AUDIT_APPROVED, AM_RECORD.WHO_APPROVED, \n"); // 21-23
        sql.append("    AM_RECORD.DATE_APPROVED, AM_RECORD.AUDIT_TYPE_REV, \n"); // 24, 25
        sql.append("    G_VENDOR.V_NAME,\n"); // 26
        sql.append("    G_CUSTOMER.CUSTOMER_NAME,\n"); // 27
        sql.append("    G_PROJECT.CONTRACT,\n"); // 28
        sql.append("    G_PROJECT.PRIORITY_RATING,\n"); // 29
        sql.append("    AC_IDS1.FIRSTNAME F1, AC_IDS1.LASTNAME L1, \n"); // 30, 31
        sql.append("    AC_IDS2.FIRSTNAME F2, AC_IDS2.LASTNAME L2, \n"); // 32, 33
        sql.append("    AC_IDS3.FIRSTNAME F3, AC_IDS3.LASTNAME L3, \n"); // 34, 35
        sql.append("    AC_IDS4.FIRSTNAME F4, AC_IDS4.LASTNAME L4, \n");  // 36, 37
        sql.append("    AM_RECORD.DATE_MODIFIED, AM_RECORD.WHO_MODIFIED, \n"); //38, 39
        sql.append("    AM_RECORD.PCNT_PASSED, AM_RECORD.TOTAL_PASSED, \n"); //40,41
        sql.append("    AM_RECORD.TOTAL_FAILED, AM_RECORD.PCNT_MAX_WEIGHTED, \n"); //42,43
        sql.append("    AM_RECORD.TOTAL_SCORE, AM_RECORD.TOTAL_POSSIBLE, \n"); //44,45
        sql.append("    AM_RECORD.TOTAL_WEIGHTED, TOTAL_POS_WEIGHTED, \n"); //46,47
        sql.append("    G_PROJECT.PROJECT_DESC\n"); //48
        sql.append("    ");


        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM AM_RECORD\n");
        sql.append("LEFT JOIN G_VENDOR ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n");
        sql.append("                AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_CUSTOMER ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n");
        sql.append("                AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_PROJECT ON (AM_RECORD.PROJECT = G_PROJECT.PROJECT)\n");
        sql.append("                AND (G_PROJECT.BUSINESS_UNIT IN (:buList))\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS3 ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS4 ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n");
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("WHERE AM_RECORD.AUDIT_STATUS IN ( 'W', 'S', 'C')\n");
        sql.append("AND AM_RECORD.BUSINESS_UNIT = :businessUnit  \n");
        if ((suppliers != null) && !suppliers.isEmpty()){
            sql.append("AND AM_RECORD.SUPPLIER IN (:supplier) \n");
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND AM_RECORD.CUSTOMER_NUMBER = :customer \n");
        }
        sql.append("AND AUDIT_TYPE IN (:auditTypes)\n");

        if(!StringHelper.isNullorEmpty(rStatus)){
            sql.append("AND AM_RECORD.R_STATUS = :rStatus \n");
        }else{
            sql.append("AND AM_RECORD.R_STATUS = 'A'\n");
        }

        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("AM_RECORD", "ASSIGNED_TO",  siteCodeActivated, loginid, businessUnit));
            sql.append(" )\n");
        }

        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }
      //  sql.append("ORDER BY AM_RECORD.AUDIT_TYPE");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
//        if(limit > 0L) {
//            query.setMaxResults(limit);
//        }

        if ((suppliers != null) && !suppliers.isEmpty()){
            query.setParameterList("supplier", suppliers);
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        if(auditTypes.isEmpty()){
            auditTypes.add("");
        }
        query.setParameterList("auditTypes", auditTypes);

        if(!StringHelper.isNullorEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }

        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }

        Long queryResponse = query.getResultCount();

        return queryResponse;
    }

    // BACKUP: Original implementation before refactoring with PaginationUtilDAO 
    /*
    public Map<Long, List<AuditListResultDTO>> getAuditListPagination_BACKUP(List<String> suppliers, String businessUnit, List<String> auditTypes,
                                                 QueryOptionsDTO qOptions, String rStatus, String customer,
                                                 Map<String, Set<String>> supplierSiteCodeMap, List<String> businessUnitList, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated, Map<String, String> loadOptions, Boolean exportingData) {

        Map<Long, List<AuditListResultDTO>> resultMap = new HashMap<>();
        List<AuditListResultDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();
        ObjectMapper objectMapper = new ObjectMapper();
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";
        if(selects != null && selects.size() > 0){
            updateEnumWithCustomFields(selects);
        }

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        }else{
            currentDate = "SYSDATE";
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }


        if(loadOptions != null && loadOptions.containsKey("filter")){
            try{
                JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
                filterString = parseFilterOptionsToSqlString(rootNode);
            } catch (IOException e) {
                e.printStackTrace();
            }
        }

        StringBuilder sql = new StringBuilder(2048);
        //-- Retrieve audit records and apply export control and proprietary rules
        //-- It uses Common Table Expressions (CTEs) to organize complex logic and improve query readability

        //-- Get country codes associated with the logged-in user
        sql.append("WITH LoginCountryCodes AS (\n" +
                "    SELECT COUNTRY_CODE \n" +
                "    FROM AC_ID_COUNTRY_CODE_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId -- Replace with parameter :loginId CP8\n" +
                "),");

        //-- Define the relevant business units
        sql.append("BusinessUnits AS (\n" +
                "    SELECT DISTINCT BUSINESS_UNIT \n" +
                "    FROM G_BUSINESS_UNIT "+lockString+"\n" +
                "    WHERE BUSINESS_UNIT IN (:buList) -- Replace with parameter :sessionBusinessUnits \n" +
                "),");

        //-- Retrieve item master information and categorize items based on country code and proprietary status
        sql.append("ItemMasterInfo AS (\n" +
                "    SELECT \n" +
                "        PART_NUMBER,\n" +
                "        COUNTRY_CODE,\n" +
                "        PROPRIETARY,\n" +
                "        CASE \n" +
                "            WHEN COUNTRY_CODE IS NULL OR COUNTRY_CODE = '' THEN 0\n" +
                "            ELSE 1\n" +
                "        END AS HAS_COUNTRY_CODE\n" +
                "    FROM G_ITEM_MASTER "+lockString+"\n" +
                "    WHERE PART_NUMBER IN (SELECT PART_NUMBER FROM AM_AUDIT_TO_PN "+lockString+" WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+"))\n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        //-- Retrieve relevant export license information
        sql.append("ExportLicenses AS (\n" +
                "    SELECT DISTINCT\n" +
                "        EL.EXPORT_LICENSE,\n" +
                "        ELD.PART_NUMBER,\n" +
                "        ELD.COUNTRY_CODE,\n" +
                "        EL.EXPORT_DATE_VALID,\n" +
                "        ELD.PERMISSION,\n" +
                "        ELD.RECORD_TYPE,\n" +
                "        ELD.LOGINID,\n" +
                "        CASE \n" +
                "            WHEN ELD.PART_NUMBER IS NULL OR ELD.PART_NUMBER = '' THEN 1 -- Global license\n" +
                "            ELSE 0 -- Specific license\n" +
                "        END AS IS_GLOBAL_LICENSE\n" +
                "    FROM AC_EXPORT_LICENSE EL "+lockString+"\n" +
                "    LEFT JOIN AC_EXPORT_LICENSE_DETAIL ELD "+lockString+" ON (ELD.BUSINESS_UNIT = EL.BUSINESS_UNIT AND ELD.ELSN = EL.ELSN)\n" +
                "    WHERE EL.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "    AND EL.R_STATUS = 'A'\n" +
                "    AND EL.IS_LICENSE_DELETED = 'F'\n" +
                "    AND EL.EXPORT_DATE_VALID >= "+currentDate+"\n" +
                "),");

        //-- Check if export control is active
        //--This needs to be coming from User Session
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append("ExportControlActive AS (\n" +
                    "    SELECT TOP 1 CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP "+lockString+"\n" +
                    "    ORDER BY GSETUP_SN DESC\n" +
                    "\n" +
                    "),");
        }else{
            sql.append("ExportControlActive AS (\n" +
                    "    SELECT CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP "+lockString+"\n" +
                    "    WHERE ROWNUM = 1\n"+
                    "    ORDER BY GSETUP_SN DESC\n" +
                    "\n" +
                    "),");
        }


        //-- Retrieve security group information for the logged-in user
        sql.append("SecurityGroupInfo AS (\n" +
                "    SELECT \n" +
                "        CASE WHEN ALLOW_PROPRIETARY_ATTACHMENTS = 'T' THEN 1 ELSE 0 END AS ALLOW_PROPRIETARY_ATTACHMENTS\n" +
                "    FROM AC_SECURITY_GROUP "+lockString+"\n" +
                "    WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL "+lockString+" WHERE LOGINID = :loginId) -- Replace with parameter :userSecurityGroups\n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        //-- Common Table Expression to check if any part number associated with an AMSN is proprietary ('T')
        sql.append("ProprietaryPartCheck AS (\n" +
                "    SELECT DISTINCT AMSN\n" +
                "    FROM AM_AUDIT_TO_PN AATP "+lockString+"\n" +
                "    INNER JOIN ItemMasterInfo IMI "+lockString+" ON AATP.PART_NUMBER = IMI.PART_NUMBER\n" +
                "    WHERE IMI.PROPRIETARY = 'T'\n" +
                "),");

        //-- Determine if access is managed by site code
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append("ManageBySiteCode AS (\n" +
                    "    SELECT TOP 1 ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT "+lockString+" \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    "),");
        }else{
            sql.append("ManageBySiteCode AS (\n" +
                    "    SELECT ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT "+lockString+" \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                    "    AND ROWNUM = 1\n"+
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    "),");
        }


        //-- Check if the supplier is restricted
        sql.append("RestrictSupplier AS (\n" +
                "    SELECT RESTRICT_SUPPLIER AS restrictSupplier\n" +
                "    FROM AC_IDS_BUM "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        //-- Retrieve supplier site codes for the logged-in user
        sql.append("SupplierSiteCodes AS (\n" +
                "    SELECT SUPPLIER_NUMBER, SITE_CODE\n" +
                "    FROM AC_ID_SUPPLIER_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        sql.append("FinalResults AS (\n" +
                "-- Main query to retrieve audit records\n" +
                "SELECT DISTINCT \n" +
                "    AM_RECORD.AMSN, \n" +
                "    AM_RECORD.AUDIT_TYPE, \n" +
                "    AM_RECORD.SCHEDULED_DATE,\n" +
                "    AM_RECORD.DATE_STARTED, \n" +
                "    AM_RECORD.DATE_COMPLETED, \n" +
                "    AM_RECORD.AUDIT_STATUS,\n" +
                "    AM_RECORD.SUPPLIER, \n" +
                "    AM_RECORD.PROJECT, \n" +
                "    AM_RECORD.LOCATION,\n" +
                "    AM_RECORD.FACTORY_CODE, \n" +
                "    AM_RECORD.PASS_FAIL, \n" +
                "    AM_RECORD.INSP_BY,\n" +
                "    AM_RECORD.ASSIGNED_TO, \n" +
                "    AM_RECORD.TO_BE_AUDITED, \n" +
                "    AM_RECORD.BUSINESS_UNIT,\n" +
                "    AM_RECORD.REVISION, \n" +
                "    AM_RECORD.AUDIT_PERFORMED_BY, \n" +
                "    AM_RECORD.PROGRAM_CODE,\n" +
                "    AM_RECORD.CUSTOMER_NUMBER, \n" +
                "    AM_RECORD.SITE_CODE, \n" +
                "    AM_RECORD.SUMMARY,\n" +
                "    AM_RECORD.SCHEDULE_COMMENTS, \n" +
                "    AM_RECORD.AUDIT_APPROVED, \n" +
                "    AM_RECORD.WHO_APPROVED,\n" +
                "    AM_RECORD.DATE_APPROVED, \n" +
                "    AM_RECORD.AUDIT_TYPE_REV,\n" +
                "    G_VENDOR.V_NAME,\n" +
                "    G_CUSTOMER.CUSTOMER_NAME,\n" +
                "    G_PROJECT.CONTRACT,\n" +
                "    G_PROJECT.PRIORITY_RATING,\n" +
                "    AC_IDS1.FIRSTNAME AS F1, \n" +
                "    AC_IDS1.LASTNAME AS L1,\n" +
                "    AC_IDS2.FIRSTNAME AS F2, \n" +
                "    AC_IDS2.LASTNAME AS L2,\n" +
                "    AC_IDS3.FIRSTNAME AS F3, \n" +
                "    AC_IDS3.LASTNAME AS L3,\n" +
                "    AC_IDS4.FIRSTNAME AS F4, \n" +
                "    AC_IDS4.LASTNAME AS L4,\n" +
                "    AM_RECORD.DATE_MODIFIED, \n" +
                "    AM_RECORD.WHO_MODIFIED,\n" +
                "    AM_RECORD.PCNT_PASSED, \n" +
                "    AM_RECORD.TOTAL_PASSED,\n" +
                "    AM_RECORD.TOTAL_FAILED, \n" +
                "    AM_RECORD.PCNT_MAX_WEIGHTED,\n" +
                "    AM_RECORD.TOTAL_SCORE, \n" +
                "    AM_RECORD.TOTAL_POSSIBLE,\n" +
                "    AM_RECORD.TOTAL_WEIGHTED, \n" +
                "    AM_RECORD.TOTAL_POS_WEIGHTED,\n" +
                "    G_PROJECT.PROJECT_DESC, \n" +
                "    AM_RECORD.R_STATUS");

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM \n" +
                "    AM_RECORD "+lockString+"\n" +
                "LEFT JOIN G_VENDOR "+lockString+" ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n" +
                "    AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n" +
                "LEFT JOIN G_CUSTOMER "+lockString+" ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n" +
                "    AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n" +
                "LEFT JOIN G_PROJECT "+lockString+" ON (AM_RECORD.PROJECT = G_PROJECT.PROJECT)\n" +
                "    AND (G_PROJECT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits))\n" +
                "LEFT JOIN AC_IDS AC_IDS1 "+lockString+" ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS2 "+lockString+" ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS3 "+lockString+" ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS4 "+lockString+" ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n" +
                "LEFT JOIN AM_AUDIT_TO_PN AM_AUDIT_TO_PN1 "+lockString+" ON (AM_RECORD.AMSN = AM_AUDIT_TO_PN1.AMSN)\n" +
                "    AND (AM_AUDIT_TO_PN1.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT)\n" +
                "LEFT JOIN ItemMasterInfo IMI "+lockString+" ON (AM_AUDIT_TO_PN1.PART_NUMBER = IMI.PART_NUMBER)");
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("CROSS APPLY ExportControlActive ECA "+lockString+"");
        sql.append("WHERE (\n" +
                "    -- Case 1: If manageBySiteCode is false and restrictSupplier is NULL, allow access\n" +
                "    NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM ManageBySiteCode "+lockString+"\n" +
                "        WHERE manageBySiteCode = 'T'\n" +
                "    )\n" +
                "    OR NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM RestrictSupplier "+lockString+"\n" +
                "        WHERE (restrictSupplier IS NOT NULL AND restrictSupplier <> '')\n" +
                "    )\n" +
                "\n" +
                "    -- Case 2: If manageBySiteCode is true and supplier/sitecode is null, restrict access\n" +
                "    OR NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM ManageBySiteCode "+lockString+"\n" +
                "        WHERE manageBySiteCode = 'T'\n" +
                "        AND (AM_RECORD.SUPPLIER IS NULL OR AM_RECORD.SUPPLIER = '' OR AM_RECORD.SITE_CODE IS NULL OR AM_RECORD.SITE_CODE = '')\n" +
                "    )\n" +
                "\n" +
                "    -- Case 3: If manageBySiteCode is true, check user supplier/sitecode list\n" +
                "    OR EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM SupplierSiteCodes "+lockString+"\n" +
                "        WHERE SUPPLIER_NUMBER = AM_RECORD.SUPPLIER\n" +
                "        AND SITE_CODE = AM_RECORD.SITE_CODE\n" +
                "    )\n" +
                ")\n" +
                "    AND AM_RECORD.AUDIT_STATUS IN ('W', 'S', 'C')\n" +
                "    AND AM_RECORD.BUSINESS_UNIT = :businessUnit\n" +
                "    AND AM_RECORD.R_STATUS = :rStatus\n");
        if ((suppliers != null) && !suppliers.isEmpty()){
            sql.append("AND AM_RECORD.SUPPLIER IN (:supplier) \n");
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND AM_RECORD.CUSTOMER_NUMBER = :customer \n");
        }
        sql.append("AND AUDIT_TYPE IN (:auditTypes)\n");
        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("AM_RECORD", "ASSIGNED_TO",  siteCodeActivated, loginid, businessUnit));
            sql.append(" )\n");
        }
        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }
        if(!filterString.isEmpty()){
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append("    -- Apply export control and proprietary logic\n" +
                "AND (\n" +
                "    -- If export control is inactive or null, check proprietary status\n" +
                "    CASE \n" +
                "        WHEN NOT EXISTS (SELECT 1 FROM ExportControlActive) THEN \n" +
                "            CASE \n" +
                "                -- Check proprietary status\n" +
                "                WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                    -- Check if user is allowed to view proprietary attachments\n" +
                "                    CASE \n" +
                "                        WHEN EXISTS (\n" +
                "                            SELECT 1 \n" +
                "                            FROM SecurityGroupInfo "+lockString+" \n" +
                "                            WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 'T'\n" +
                "                        ) THEN 0 -- Not restricted if allowed\n" +
                "                        ELSE 1 -- Restricted if not allowed\n" +
                "                    END\n" +
                "                ELSE 0 -- Not restricted if not proprietary\n" +
                "            END\n" +
                "        ELSE 0 -- If export control is active, no restriction applied in this part\n" +
                "    END = 0 -- Only allow if part is not restricted\n" +
                ")\n" +
                "    AND (\n" +
                "        CASE\n" +
                "            -- Check if export control is active\n" +
                "            WHEN ECA.ACTIVATE_EXPORT_CONTROL = 1 THEN\n" +
                "                CASE\n" +
                "                    -- Item Master has Country Code\n" +
                "                    WHEN IMI.HAS_COUNTRY_CODE = 1 THEN\n" +
                "                        CASE\n" +
                "\t                        \n" +
                "                            -- Login ID / Country Match\n" +
                "\t                               WHEN IMI.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+") THEN\n" +
                "\t\t                                CASE\n" +
                "\t\t\t                                \n" +
                "\t\t\t                             --Item Master is Proprietary    \n" +
                "\t\t                                 WHEN IMI.PROPRIETARY ='T' THEN\n" +
                "                        \t\t\t\t\tCASE\n" +
                "\t\t                                    -- Export License Relation exists\n" +
                "\t\t\t\t                                    WHEN EXISTS (\n" +
                "\t\t\t\t                                        SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                                    ELSE 0 -- Do Not Show Part\n" +
                "\t\t\t\t                                \tEND\n" +
                "\t\t\t\t                             ELSE 1 -- Show Part\n" +
                "\t\t\t\t                             END\n" +
                "\t\t                            -- Login ID / Country Do Not Match, Do Not Show Part\n" +
                "\t\t                             ELSE \n" +
                "\t\t                             \tCASE \n" +
                "\t\t                             \t\t WHEN EXISTS (\n" +
                "\t\t\t\t                                         SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                              ELSE 0 -- Do Not Show Part\n" +
                "\t\t                             \tEND\t\n" +
                "\t\t                          END\n" +
                "                    -- Item Master does not have Country Code\n" +
                "                    ELSE\n" +
                "                        CASE\n" +
                "                            -- Item Master Proprietary / Restricted = On\n" +
                "                            WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                                CASE\n" +
                "                                    -- Security Group Proprietary On\n" +
                "                                    WHEN EXISTS (  SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )) THEN 1 -- Show Part\n" +
                "                                    ELSE 0 -- Do Not Show Part\n" +
                "                                END\n" +
                "                            ELSE 1 -- Show Part\n" +
                "                        END\n" +
                "                END\n" +
                "            -- Export control is not active\n" +
                "            ELSE\n" +
                "                CASE\n" +
                "                    -- Item Master Proprietary / Restricted = On\n" +
                "                    WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                        CASE\n" +
                "                            -- Security Group Proprietary On\n" +
                "                            WHEN EXISTS (SELECT 1 FROM SecurityGroupInfo "+lockString+" WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1) THEN 1 -- Show Part\n" +
                "                            ELSE 0 -- Do Not Show Part\n" +
                "                        END\n" +
                "                    ELSE 1 -- Show Part\n" +
                "                END\n" +
                "        END\n" +
                "    ) = 1 -- Only show rows where the part is not restricted\n" +
                "),");

        //-- CountCTE: This CTE calculates the total number of rows in FinalResults
        //-- It's used to get the total count of records that match the criteria
        sql.append("CountCTE AS (\n" +
                "    SELECT COUNT(*) AS TotalCount\n" +
                "    FROM FinalResults "+lockString+"\n" +
                "),\n");

        //-- PaginatedResults: This CTE selects all columns from FinalResults
        //-- It's used as the base for our paginated output
        sql.append("PaginatedResults AS (\n" +
                "    SELECT *\n" +
                "    FROM FinalResults "+lockString+"\n" +
                ")");

        //-- Main SELECT statement: This combines the paginated results with the total count
        sql.append("SELECT \n" +
                "    PR.*,  -- Select all columns from PaginatedResults\n" +
                "    CC.TotalCount  -- Add the TotalCount column to each row\n" +
                "FROM \n" +
                "    PaginatedResults PR "+lockString+"\n" +
                "CROSS JOIN \n" +
                "    CountCTE CC "+lockString+"\n" +
                "    -- CROSS JOIN adds TotalCount to each row of PaginatedResults\n");

        if(isListNullOrEmpty(sortOptions)){
            sql.append("ORDER BY PR.AMSN DESC");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = AuditListCoulmns.getMappedColumn(sortSelector);
                sql.append(i == 0 ? "ORDER BY " : ", ");
                if(columnInfo == null){
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                if(columnInfo.containsKey("columnName1") && !columnInfo.containsKey("columnName2") && !columnInfo.containsKey("aliasName1"))
                {
                    sql.append("PR."+columnInfo.get("columnName1")+" "+sortOrder);
                } else if(columnInfo.containsKey("columnName1") && !columnInfo.containsKey("columnName2") && columnInfo.containsKey("aliasName1")){
                    sql.append("PR."+columnInfo.get("aliasName1")+" "+sortOrder);
                } else if ((columnInfo.containsKey("columnName1") && columnInfo.containsKey("columnName2")) ||
                        (columnInfo.containsKey("aliasName1") && columnInfo.containsKey("aliasName2"))){
                    if(columnInfo.containsKey("dbName") && columnInfo.get("dbName").startsWith("AC_IDS"))
                    {
                        sql.append("CONCAT(CONCAT(COALESCE(PR."+columnInfo.get("aliasName1")+", ''), ' '),COALESCE(PR."+columnInfo.get("aliasName2")+", '')) "+sortOrder);
                    }else{
                        sql.append("CONCAT(CONCAT(COALESCE(PR."+columnInfo.get("columnName1")+", ''), ' '),COALESCE(PR."+columnInfo.get("columnName2")+", '')) "+sortOrder);
                    }
                }
            }
            sql.append("\n");
        }

        if(exportingData != null && !exportingData) {
            if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
                skipRows = Long.parseLong(loadOptions.get("skip"));
            }
            sql.append(" OFFSET :skipRows ROWS ");
            if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
                takeRows = Long.parseLong(loadOptions.get("take"));
                sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
            }
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        if ((suppliers != null) && !suppliers.isEmpty()){
            query.setParameterList("supplier", suppliers);
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        query.setParameter("loginId", loginid);
        if(auditTypes.isEmpty()){
            auditTypes.add("");
        }
        query.setParameterList("auditTypes", auditTypes);

        if(!StringHelper.isNullorEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }else{
            query.setParameter("rStatus", "A");
        }

        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }

        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            AuditListResultDTO audit = new AuditListResultDTO();
            audit.setAmsn(((Number) item[0]).longValue());
            audit.setAuditType((String) item[1]);
            audit.setScheduledDate((Date) item[2]);
            audit.setDateStarted((Date) item[3]);
            audit.setDateCompleted((Date) item[4]);
            audit.setAuditStatus((String) item[5]);
            audit.setSupplier((String) item[6]);
            audit.setProject((String) item[7]);
            audit.setLocation((String) item[8]);
            audit.setFactoryCode((String) item[9]);
            audit.setPassFail((String) item[10]);
            audit.setInspBy((String) item[11]);
            audit.setAssignedTo((String) item[12]);
            audit.setToBeAudited((String) item[13]);
            audit.setBusinessUnit((String) item[14]);
            audit.setRevision(((Number) item[15]).longValue());
            audit.setAuditPerformedBy((String) item[16]);
            audit.setProgramCode((String) item[17]);
            audit.setCustomerNumber((String) item[18]);
            audit.setSiteCode((String) item[19]);
            audit.setSummary((String) item[20]);
            audit.setScheduleComments((String) item[21]);
            audit.setAuditApproved((String) item[22]);
            audit.setWhoApproved((String) item[23]);
            audit.setDateApproved((Date) item[24]);
            audit.setAuditTypeRev(((Number) item[25]).longValue());
            audit.setSupplierName((String) item[26]);
            audit.setCustomerName((String) item[27]);
            audit.setContract((String) item[28]);
            audit.setPriorityRating((String) item[29]);

            audit.setAssignedToName(StringHelper.getConcatenatedString((String)item[30], (String)item[31]));
            audit.setAuditperformedByName(StringHelper.getConcatenatedString((String)item[32], (String)item[33]));
            audit.setToBeAuditedName(StringHelper.getConcatenatedString((String)item[34], (String)item[35]));
            audit.setInspByName(StringHelper.getConcatenatedString((String)item[36], (String)item[37]));

            audit.setDateModified((Date)item[38]);
            audit.setWhoModified((String)item[39]);
            audit.setPcntPassed((BigDecimal) item[40]);
            audit.setTotalPassed(item[41]==null ? null : ((Number)item[41]).longValue());
            audit.setTotalFailed(item[42]==null ? null : ((Number)item[42]).longValue());
            audit.setPcntMaxWeighted((BigDecimal) item[43]);
            audit.setTotalScore((BigDecimal) item[44]);
            audit.setTotalPossible((BigDecimal) item[45]);
            audit.setTotalWeighted((BigDecimal) item[46]);
            audit.setTotalPosWeighted((BigDecimal) item[47]);
            audit.setProjectDesc((String) item[48]);
            audit.setRStatus((String) item[49]);
            int i = 49;
            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (!selects.isEmpty()) {
                for ( SelectDTO s : selects ) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], businessUnitList.get(0)));
                    addFields.add(data);
                }
            }
            audit.setAdditionalFields(addFields);

            totalCount = ((Number) item[++i]).longValue();
            response.add(audit);
        }

        resultMap.put(totalCount, response);

        return resultMap;
    }
    */

    // REFACTORED: New implementation using PaginationUtilDAO methods
    //TODO: Assess what needs to be changed to accommodate PaginationUtilDAO's refactored code (For TFS 2377988)
    public Map<Long, List<AuditListResultDTO>> getAuditListPagination(List<String> suppliers, String businessUnit, List<String> auditTypes,
                                                 QueryOptionsDTO qOptions, String rStatus, String customer,
                                                 Map<String, Set<String>> supplierSiteCodeMap, List<String> businessUnitList, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated, Map<String, String> loadOptions, Boolean exportingData) {

        Map<Long, List<AuditListResultDTO>> resultMap = new HashMap<>();
        List<AuditListResultDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";
        
        // Initialize custom fields and database-specific settings
        if (selects != null && selects.size() > 0) {
            paginationUtilDAO.updateEnumWithCustomFields(selects);
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        // Get sort options using PaginationUtilDAO
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        // Get filter string using PaginationUtilDAO with column mapping
        Map<String, Object> filterParams = new HashMap<>();
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            Map<String, Map<String, String>> columnMapping = AuditListCoulmns.toMap();
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(loadOptions.get("filter"), columnMapping);
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
        }

        // Extract pagination parameters from loadOptions
        Long skipRows = 0L;
        Long takeRows = 0L;
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }

        // Generate CTEs using PaginationUtilDAO utility methods
        CteQueryResponseDTO countryCodesCte = PaginationUtilDAO.getCountryCodeByLoginIdCTE("LoginCountryCodes", lockString);
        CteQueryResponseDTO businessUnitsCte = PaginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "AM_AUDIT_TO_PN", "PART_NUMBER", true, businessUnitsCte.getCteName());
        CteQueryResponseDTO exportLicenseCte = PaginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCte.getCteName());
        CteQueryResponseDTO exportControlActiveCte = PaginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);
        CteQueryResponseDTO securityGroupCte = PaginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString);
        CteQueryResponseDTO manageBySiteCodeCte = PaginationUtilDAO.getManageBySiteCodeCTE("ManageBySiteCode", lockString, businessUnitsCte.getCteName());
        CteQueryResponseDTO restrictSupplierCte = PaginationUtilDAO.getRestrictSupplierCTE("RestrictSupplier", lockString, businessUnitsCte.getCteName());
        CteQueryResponseDTO supplierSiteCodesCte = PaginationUtilDAO.getSupplierSiteCodesCTE("SupplierSiteCodes", lockString, businessUnitsCte.getCteName());

        // Build the main query with CTEs
        StringBuilder sql = new StringBuilder(2048);
        sql.append("WITH ").append(countryCodesCte.getQueryString()).append(",\n");
        sql.append(businessUnitsCte.getQueryString()).append(",\n");
        sql.append(itemMasterCte.getQueryString()).append(",\n");
        sql.append(exportLicenseCte.getQueryString()).append(",\n");
        sql.append(exportControlActiveCte.getQueryString()).append(",\n");
        sql.append(securityGroupCte.getQueryString()).append(",\n");
        sql.append(manageBySiteCodeCte.getQueryString()).append(",\n");
        sql.append(restrictSupplierCte.getQueryString()).append(",\n");
        sql.append(supplierSiteCodesCte.getQueryString()).append(",\n");

        // Add ProprietaryPartCheck CTE (audit-specific)
        sql.append("ProprietaryPartCheck AS (\n" +
                "    SELECT DISTINCT AMSN\n" +
                "    FROM AM_AUDIT_TO_PN AATP ").append(lockString).append("\n" +
                "    INNER JOIN ItemMasterInfo IMI ").append(lockString).append(" ON AATP.PART_NUMBER = IMI.PART_NUMBER\n" +
                "    WHERE IMI.PROPRIETARY = 'T'\n" +
                "),\n");

        // Add FinalResults CTE with audit-specific logic
        sql.append("FinalResults AS (\n" +
                "-- Main query to retrieve audit records\n" +
                "SELECT DISTINCT \n" +
                "    AM_RECORD.AMSN, \n" +
                "    AM_RECORD.AUDIT_TYPE, \n" +
                "    AM_RECORD.SCHEDULED_DATE,\n" +
                "    AM_RECORD.DATE_STARTED, \n" +
                "    AM_RECORD.DATE_COMPLETED, \n" +
                "    AM_RECORD.AUDIT_STATUS,\n" +
                "    AM_RECORD.SUPPLIER, \n" +
                "    AM_RECORD.PROJECT, \n" +
                "    AM_RECORD.LOCATION,\n" +
                "    AM_RECORD.FACTORY_CODE, \n" +
                "    AM_RECORD.PASS_FAIL, \n" +
                "    AM_RECORD.INSP_BY,\n" +
                "    AM_RECORD.ASSIGNED_TO, \n" +
                "    AM_RECORD.TO_BE_AUDITED, \n" +
                "    AM_RECORD.BUSINESS_UNIT,\n" +
                "    AM_RECORD.REVISION, \n" +
                "    AM_RECORD.AUDIT_PERFORMED_BY, \n" +
                "    AM_RECORD.PROGRAM_CODE,\n" +
                "    AM_RECORD.CUSTOMER_NUMBER, \n" +
                "    AM_RECORD.SITE_CODE, \n" +
                "    AM_RECORD.SUMMARY,\n" +
                "    AM_RECORD.SCHEDULE_COMMENTS, \n" +
                "    AM_RECORD.AUDIT_APPROVED, \n" +
                "    AM_RECORD.WHO_APPROVED,\n" +
                "    AM_RECORD.DATE_APPROVED, \n" +
                "    AM_RECORD.AUDIT_TYPE_REV,\n" +
                "    G_VENDOR.V_NAME,\n" +
                "    G_CUSTOMER.CUSTOMER_NAME,\n" +
                "    G_PROJECT.CONTRACT,\n" +
                "    G_PROJECT.PRIORITY_RATING,\n" +
                "    AC_IDS1.FIRSTNAME AS F1, \n" +
                "    AC_IDS1.LASTNAME AS L1,\n" +
                "    AC_IDS2.FIRSTNAME AS F2, \n" +
                "    AC_IDS2.LASTNAME AS L2,\n" +
                "    AC_IDS3.FIRSTNAME AS F3, \n" +
                "    AC_IDS3.LASTNAME AS L3,\n" +
                "    AC_IDS4.FIRSTNAME AS F4, \n" +
                "    AC_IDS4.LASTNAME AS L4,\n" +
                "    AM_RECORD.DATE_MODIFIED, \n" +
                "    AM_RECORD.WHO_MODIFIED,\n" +
                "    AM_RECORD.PCNT_PASSED, \n" +
                "    AM_RECORD.TOTAL_PASSED,\n" +
                "    AM_RECORD.TOTAL_FAILED, \n" +
                "    AM_RECORD.PCNT_MAX_WEIGHTED,\n" +
                "    AM_RECORD.TOTAL_SCORE, \n" +
                "    AM_RECORD.TOTAL_POSSIBLE,\n" +
                "    AM_RECORD.TOTAL_WEIGHTED, \n" +
                "    AM_RECORD.TOTAL_POS_WEIGHTED,\n" +
                "    G_PROJECT.PROJECT_DESC, \n" +
                "    AM_RECORD.R_STATUS");

        // Handle custom field selections
        for (SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        // Add FROM clause with joins
        sql.append("FROM \n" +
                "    AM_RECORD ").append(lockString).append("\n" +
                "LEFT JOIN G_VENDOR ").append(lockString).append(" ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n" +
                "    AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n" +
                "LEFT JOIN G_CUSTOMER ").append(lockString).append(" ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n" +
                "    AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n" +
                "LEFT JOIN G_PROJECT ").append(lockString).append(" ON (AM_RECORD.PROJECT = G_PROJECT.PROJECT)\n" +
                "    AND (G_PROJECT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits))\n" +
                "LEFT JOIN AC_IDS AC_IDS1 ").append(lockString).append(" ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS2 ").append(lockString).append(" ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS3 ").append(lockString).append(" ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n" +
                "LEFT JOIN AC_IDS AC_IDS4 ").append(lockString).append(" ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n" +
                "LEFT JOIN AM_AUDIT_TO_PN AM_AUDIT_TO_PN1 ").append(lockString).append(" ON (AM_RECORD.AMSN = AM_AUDIT_TO_PN1.AMSN)\n" +
                "    AND (AM_AUDIT_TO_PN1.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT)\n" +
                "LEFT JOIN ItemMasterInfo IMI ").append(lockString).append(" ON (AM_AUDIT_TO_PN1.PART_NUMBER = IMI.PART_NUMBER)");
        
        // Add custom joins from query options
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        // Add ExportControlActive join - use appropriate syntax for database
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("\nCROSS APPLY ExportControlActive ECA ").append(lockString).append("\n");
        } else {
            sql.append("\nCROSS JOIN ExportControlActive ECA\n");
        }
        
        // Add WHERE clause with security logic
        sql.append("WHERE (\n" +
                "    -- Case 1: If manageBySiteCode is false and restrictSupplier is NULL, allow access\n" +
                "    NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM ManageBySiteCode ").append(lockString).append("\n" +
                "        WHERE manageBySiteCode = 'T'\n" +
                "    )\n" +
                "    OR NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM RestrictSupplier ").append(lockString).append("\n" +
                "        WHERE (restrictSupplier IS NOT NULL AND restrictSupplier <> '')\n" +
                "    )\n" +
                "\n" +
                "    -- Case 2: If manageBySiteCode is true and supplier/sitecode is null, restrict access\n" +
                "    OR NOT EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM ManageBySiteCode ").append(lockString).append("\n" +
                "        WHERE manageBySiteCode = 'T'\n" +
                "        AND (AM_RECORD.SUPPLIER IS NULL OR AM_RECORD.SUPPLIER = '' OR AM_RECORD.SITE_CODE IS NULL OR AM_RECORD.SITE_CODE = '')\n" +
                "    )\n" +
                "\n" +
                "    -- Case 3: If manageBySiteCode is true, check user supplier/sitecode list\n" +
                "    OR EXISTS (\n" +
                "        SELECT 1\n" +
                "        FROM SupplierSiteCodes ").append(lockString).append("\n" +
                "        WHERE SUPPLIER_NUMBER = AM_RECORD.SUPPLIER\n" +
                "        AND SITE_CODE = AM_RECORD.SITE_CODE\n" +
                "    )\n" +
                ")\n" +
                "    AND AM_RECORD.AUDIT_STATUS IN ('W', 'S', 'C')\n" +
                "    AND AM_RECORD.BUSINESS_UNIT = :businessUnit\n" +
                "    AND AM_RECORD.R_STATUS = :rStatus\n");
        
        // Add conditional WHERE clauses
        if ((suppliers != null) && !suppliers.isEmpty()) {
            sql.append("AND AM_RECORD.SUPPLIER IN (:supplier) \n");
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND AM_RECORD.CUSTOMER_NUMBER = :customer \n");
        }
        sql.append("AND AUDIT_TYPE IN (:auditTypes)\n");
        
        if (isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("AM_RECORD", "ASSIGNED_TO", siteCodeActivated, loginid, businessUnit));
            sql.append(" )\n");
        }
        
        // Add criteria from query options
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        // Add filter conditions
        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        
        // Add export control and proprietary logic (keeping existing complex logic)
        sql.append("    -- Apply export control and proprietary logic\n" +
                "AND (\n" +
                "    -- If export control is inactive or null, check proprietary status\n" +
                "    CASE \n" +
                "        WHEN NOT EXISTS (SELECT 1 FROM ExportControlActive) THEN \n" +
                "            CASE \n" +
                "                -- Check proprietary status\n" +
                "                WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                    -- Check if user is allowed to view proprietary attachments\n" +
                "                    CASE \n" +
                "                        WHEN EXISTS (\n" +
                "                            SELECT 1 \n" +
                "                            FROM SecurityGroupInfo ").append(lockString).append(" \n" +
                "                            WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 'T'\n" +
                "                        ) THEN 0 -- Not restricted if allowed\n" +
                "                        ELSE 1 -- Restricted if not allowed\n" +
                "                    END\n" +
                "                ELSE 0 -- Not restricted if not proprietary\n" +
                "            END\n" +
                "        ELSE 0 -- If export control is active, no restriction applied in this part\n" +
                "    END = 0 -- Only allow if part is not restricted\n" +
                ")\n" +
                "    AND (\n" +
                "        CASE\n" +
                "            -- Check if export control is active\n" +
                "            WHEN ECA.ACTIVATE_EXPORT_CONTROL = 1 THEN\n" +
                "                CASE\n" +
                "                    -- Item Master has Country Code\n" +
                "                    WHEN IMI.HAS_COUNTRY_CODE = 1 THEN\n" +
                "                        CASE\n" +
                "\t                        \n" +
                "                            -- Login ID / Country Match\n" +
                "\t                               WHEN IMI.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes ").append(lockString).append(") THEN\n" +
                "\t\t                                CASE\n" +
                "\t\t\t                                \n" +
                "\t\t\t                             --Item Master is Proprietary    \n" +
                "\t\t                                 WHEN IMI.PROPRIETARY ='T' THEN\n" +
                "                        \t\t\t\t\tCASE\n" +
                "\t\t                                    -- Export License Relation exists\n" +
                "\t\t\t\t                                    WHEN EXISTS (\n" +
                "\t\t\t\t                                        SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL ").append(lockString).append("\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes ").append(lockString).append("))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                                    ELSE 0 -- Do Not Show Part\n" +
                "\t\t\t\t                                \tEND\n" +
                "\t\t\t\t                             ELSE 1 -- Show Part\n" +
                "\t\t\t\t                             END\n" +
                "\t\t                            -- Login ID / Country Do Not Match, Do Not Show Part\n" +
                "\t\t                             ELSE \n" +
                "\t\t                             \tCASE \n" +
                "\t\t                             \t\t WHEN EXISTS (\n" +
                "\t\t\t\t                                         SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL ").append(lockString).append("\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes ").append(lockString).append("))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                              ELSE 0 -- Do Not Show Part\n" +
                "\t\t                             \tEND\t\n" +
                "\t\t                          END\n" +
                "                    -- Item Master does not have Country Code\n" +
                "                    ELSE\n" +
                "                        CASE\n" +
                "                            -- Item Master Proprietary / Restricted = On\n" +
                "                            WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                                CASE\n" +
                "                                    -- Security Group Proprietary On\n" +
                "                                    WHEN EXISTS (  SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL ").append(lockString).append("\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes ").append(lockString).append("))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )) THEN 1 -- Show Part\n" +
                "                                    ELSE 0 -- Do Not Show Part\n" +
                "                                END\n" +
                "                            ELSE 1 -- Show Part\n" +
                "                        END\n" +
                "                END\n" +
                "            -- Export control is not active\n" +
                "            ELSE\n" +
                "                CASE\n" +
                "                    -- Item Master Proprietary / Restricted = On\n" +
                "                    WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                        CASE\n" +
                "                            -- Security Group Proprietary On\n" +
                "                            WHEN EXISTS (SELECT 1 FROM SecurityGroupInfo ").append(lockString).append(" WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1) THEN 1 -- Show Part\n" +
                "                            ELSE 0 -- Do Not Show Part\n" +
                "                        END\n" +
                "                    ELSE 1 -- Show Part\n" +
                "                END\n" +
                "        END\n" +
                "    ) = 1 -- Only show rows where the part is not restricted\n" +
                "\n");

        sql.append(")\n"); // Close FinalResults CTE

        // Use PaginationUtilDAO to generate the final paginated query
        final String queryAlias = "PR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString("FinalResults", queryAlias));

        // Apply sorting using PaginationUtilDAO
        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY ").append(queryAlias).append(".AMSN DESC");
        } else {
            for (int i = 0; i < sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = AuditListCoulmns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0));
                sql.append("\n");
            }
        }

        // Apply pagination using PaginationUtilDAO
        if (exportingData == null || !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        // Execute the query
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        // Set parameters
        if ((suppliers != null) && !suppliers.isEmpty()) {
            query.setParameterList("supplier", suppliers);
        }
        if (!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        query.setParameter("loginId", loginid);
        if (auditTypes.isEmpty()) {
            auditTypes.add("");
        }
        query.setParameterList("auditTypes", auditTypes);

        if (!StringHelper.isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        } else {
            query.setParameter("rStatus", "A");
        }

        // Set list parameters from query options
        Map<String, List> vars = qOptions.getLists();
        for (String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        
        // Set date parameters from query options
        Map<String, Date> dates = qOptions.getDates();
        for (String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        // Set pagination parameters (skipRows and takeRows) when not exporting data
        if (exportingData == null || !exportingData) {
            query.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        // Execute query and process results
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            AuditListResultDTO audit = new AuditListResultDTO();
            audit.setAmsn(((Number) item[0]).longValue());
            audit.setAuditType((String) item[1]);
            audit.setScheduledDate((Date) item[2]);
            audit.setDateStarted((Date) item[3]);
            audit.setDateCompleted((Date) item[4]);
            audit.setAuditStatus((String) item[5]);
            audit.setSupplier((String) item[6]);
            audit.setProject((String) item[7]);
            audit.setLocation((String) item[8]);
            audit.setFactoryCode((String) item[9]);
            audit.setPassFail((String) item[10]);
            audit.setInspBy((String) item[11]);
            audit.setAssignedTo((String) item[12]);
            audit.setToBeAudited((String) item[13]);
            audit.setBusinessUnit((String) item[14]);
            audit.setRevision(((Number) item[15]).longValue());
            audit.setAuditPerformedBy((String) item[16]);
            audit.setProgramCode((String) item[17]);
            audit.setCustomerNumber((String) item[18]);
            audit.setSiteCode((String) item[19]);
            audit.setSummary((String) item[20]);
            audit.setScheduleComments((String) item[21]);
            audit.setAuditApproved((String) item[22]);
            audit.setWhoApproved((String) item[23]);
            audit.setDateApproved((Date) item[24]);
            audit.setAuditTypeRev(((Number) item[25]).longValue());
            audit.setSupplierName((String) item[26]);
            audit.setCustomerName((String) item[27]);
            audit.setContract((String) item[28]);
            audit.setPriorityRating((String) item[29]);

            audit.setAssignedToName(StringHelper.getConcatenatedString((String) item[30], (String) item[31]));
            audit.setAuditperformedByName(StringHelper.getConcatenatedString((String) item[32], (String) item[33]));
            audit.setToBeAuditedName(StringHelper.getConcatenatedString((String) item[34], (String) item[35]));
            audit.setInspByName(StringHelper.getConcatenatedString((String) item[36], (String) item[37]));

            audit.setDateModified((Date) item[38]);
            audit.setWhoModified((String) item[39]);
            audit.setPcntPassed((BigDecimal) item[40]);
            audit.setTotalPassed(item[41] == null ? null : ((Number) item[41]).longValue());
            audit.setTotalFailed(item[42] == null ? null : ((Number) item[42]).longValue());
            audit.setPcntMaxWeighted((BigDecimal) item[43]);
            audit.setTotalScore((BigDecimal) item[44]);
            audit.setTotalPossible((BigDecimal) item[45]);
            audit.setTotalWeighted((BigDecimal) item[46]);
            audit.setTotalPosWeighted((BigDecimal) item[47]);
            audit.setProjectDesc((String) item[48]);
            audit.setRStatus((String) item[49]);
            
            int i = 49;
            // Handle additional custom fields
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (!selects.isEmpty()) {
                for (SelectDTO s : selects) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], businessUnitList.get(0)));
                    addFields.add(data);
                }
            }
            audit.setAdditionalFields(addFields);

            totalCount = ((Number) item[++i]).longValue();
            response.add(audit);
        }

        resultMap.put(totalCount, response);
        return resultMap;
    }


    public String parseFilterOptionsToSqlString (JsonNode filterOptions){

        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&  paginationUtilDAO.isComparisonOperator(filterOptions.get(1).asText())) {
            String dbColumnInfo = "";
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";
            String[] splitValue = null;

            Map<String, String> mappedColumn = AuditListCoulmns.getMappedColumn(column);
            if(mappedColumn == null){
                mappedColumn = DynamicColumnManager.getDynamicColumnProperties(column);
            }

            if(mappedColumn.containsKey("dbName") && mappedColumn.get("dbName").startsWith("AC_IDS")){

                dbColumnInfo = "CONCAT(" +
                        "CONCAT(COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName1")+", ''), ' ')," +
                        "COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName2")+", ''))";
            }else if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                dbColumnInfo = mappedColumn.get("dbName") + "." + mappedColumn.get("columnName1");
            }

            // Handle numbers and strings
            if (filterOptions.get(2).isNumber()) {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = filterOptions.get(2).asText();
                }
            } else if (dateUtils.isValidDate(filterOptions.get(2).asText())) {
                // Handle date values
                boolean skipConvert = Set.of("scheduledDate", "dateApproved").contains(column);
                String filterValue = paginationUtilDAO.normalizeDateString(filterOptions.get(2).asText(), skipConvert);
                value = isMSSQLDatabase() ? "'" + filterValue + "'" :
                        "TO_DATE('" +  filterValue + "', 'YYYY-MM-DD HH24:MI:SS')";
            }  else {
                    if ("contains".equals(operator) || "notcontains".equals(operator)) {
                        value = "'%" + filterOptions.get(2).asText() + "%'";
                    } else if ("startswith".equals(operator)) {
                        value = "'" + filterOptions.get(2).asText() + "%'";
                    } else if ("endswith".equals(operator)) {
                        value = "'%" + filterOptions.get(2).asText() + "'";
                    } else {
                        value = "'" + filterOptions.get(2).asText() + "'";
                    }
                    if(!isMSSQLDatabase()) {
                        dbColumnInfo = "UPPER(" + dbColumnInfo + ")";
                        value = "UPPER(" + value + ")";
                    }
            }

            if ("contains".equals(operator) || operator.equals("startswith") || operator.equals("endswith")) {
                baseResultInfo.append(dbColumnInfo).append("  LIKE ").append(value);
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" NOT LIKE ").append(value);
            } else {
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + value);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();
        filterOptions = paginationUtilDAO.removeNullFromFilterOption(filterOptions);
        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && paginationUtilDAO.isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element)).append(")");
            }
        }

        return filterString.toString();
    }


//    private static boolean isComparisonOperator(String operator) {
//        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=") || operator.equals(">=") || operator.equals("<>") || operator.equals("contains");
//    }
//
//    private static boolean isLogicalOperator(String operator) {
//        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
//    }
    
    public List<AmResult> getSavedCriteriaList(long amSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "amsn", amSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(AmResult.class, conditions);
    }
    
    public AmResult getAmResult(Session session, long amResultPk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmResult> criteria = builder.createQuery(AmResult.class);
        Root<AmResult> root = criteria.from(AmResult.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("amResultPk"), amResultPk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<AmResult> resList = session.createQuery(criteria).getResultList();
        
        if(resList.isEmpty()) {
            return null;
        }
        return resList.get(0);
    }
    
    public List<AmResult> getAmResultForCa(long amSn, String businessUnits, String caNumber){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"amsn", amSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caNumber", caNumber));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnits));
        List<AmResult> amResults =  queryList(AmResult.class, conditions);
        return amResults; 
        
    }
    
    public List<AmCommCrit> getAMCommonCriteria(List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        List<AmCommCrit> critList =  queryList(AmCommCrit.class, conditions);
        return critList;
    }
    
    public AmCommCrit getAmCommonCriteria(String critCode, List<String> businessUnitList) {   
        StringBuilder sql = new StringBuilder(512);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("SELECT \n");
        }else{
            sql.append("SELECT TOP 1 \n");
        }

        sql.append("CRIT_SN, \n");
        sql.append("CRIT_CODE, \n");
        sql.append("CRIT_DESC, \n");
        sql.append("CRIT_REV, \n");
        sql.append("CRIT_DATE, \n");
        sql.append("CRIT_CODE_ORDER, \n");
        sql.append("WHO_MODIFIED, \n");
        sql.append("SKILL_LEVEL, \n");
        sql.append("INST_MTSN, \n");
        sql.append("MIN_SCORE, \n");
        sql.append("MAX_SCORE, \n");
        sql.append("WEIGHT, \n");
        sql.append("PASS_FAIL_REQUIRED, \n");
        sql.append("R_STATUS, \n");
        sql.append("ATTACHMENT_GRP, \n");
        sql.append("BUSINESS_UNIT, \n");
        sql.append("ATTACHMENT_GRP_TEMPLATE, \n");
        sql.append("AM_COMM_CRIT_PK \n");
        sql.append(" FROM AM_COMM_CRIT \n");
        sql.append(" WHERE AM_COMM_CRIT.BUSINESS_UNIT IN :businessUnitList \n");
                
        if(!StringHelper.isNullorEmpty(critCode)){
            sql.append("and AM_COMM_CRIT.CRIT_CODE = :critCode \n");
        }
 
        sql.append(" ORDER BY AM_COMM_CRIT.CRIT_REV desc \n");

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("FETCH FIRST 1 ROW ONLY\n");
        }
        
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!StringHelper.isNullorEmpty(critCode)){
           query.setParameter("critCode", critCode);
        }

        query.setParameterList("businessUnitList", businessUnitList);        
        
        List<Object[]> queryResponse = query.list();
        AmCommCrit response = new AmCommCrit();
        for (Object item[] : queryResponse) {
            response.setCritSn(((Number) item[0]).longValue());
            response.setCritCode((String)item[1]);
            response.setCritDesc((String)item[2]);
            response.setCritRev(((Number) item[3]).longValue());
            response.setCritDate((Date)item[4]);
            if(item[5] != null){
                response.setCritCodeOrder(((Number) item[5]).longValue());
            }
            response.setWhoModified((String)item[6]);
            response.setSkillLevel((String)item[7]);
            if(item[8] != null){
                response.setInstMtsn(((Number) item[8]).longValue());
            }
            response.setMinScore(((BigDecimal) item[9]));
            response.setMaxScore(((BigDecimal) item[10]));
            response.setWeight(((BigDecimal) item[11]));
            response.setPassFailRequired((String)item[12]);
            response.setRStatus((String)item[13]);
            response.setAttachmentGrp(((Number) item[14]).longValue());
            response.setBusinessUnit((String)item[15]);
            response.setAttachmentGrpTemplate(((Number) item[16]).longValue());
            response.setAmCommCritPk(((Number) item[17]).longValue());
        }
        return response;
    }
    
//    public List<AuditTypeCommonCritDTO> getAuditTypeCommonCriteria(String auditType, String bu, String status) throws Exception {
//        StringBuilder sql = new StringBuilder(1024);
//        sql.append("select ama.AM_AUDIT_TO_CRIT_PK, \n");
//        sql.append("       ama.AUDIT_TYPE_CODE, \n");
//        sql.append("       ama.CRIT_CODE, \n");
//        sql.append("       acc.CRIT_DESC, \n");
//        sql.append("       ama.CRIT_CODE_ORDER, \n");
//        sql.append("       ama.BUSINESS_UNIT, \n");
//        sql.append("       ama.ORIG_BUSINESS_UNIT, \n");
//        sql.append("       ama.R_STATUS, \n");
//        sql.append("       ama.DATE_MODIFIED, \n");
//        sql.append("       ama.WHO_MODIFIED \n");
//        sql.append("from AM_AUDIT_TO_CRIT ama \n");
//        sql.append("inner join  AM_COMM_CRIT acc on acc.crit_code = ama.crit_code and acc.business_unit = ama.orig_business_unit and acc.r_status = 'A' \n");
//        sql.append("where ama.AUDIT_TYPE_CODE = :atc \n");
//        sql.append("and ama.R_STATUS = :rstat \n");
//        sql.append("and ama.BUSINESS_UNIT = :busu \n");
//        sql.append("order by ama.crit_code_order ");
//        
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString())
//                .addScalar("AM_AUDIT_TO_CRIT_PK", StandardBasicTypes.LONG)
//                .addScalar("AUDIT_TYPE_CODE", StandardBasicTypes.STRING)
//                .addScalar("CRIT_CODE", StandardBasicTypes.STRING)
//                .addScalar("CRIT_DESC", StandardBasicTypes.STRING)
//                .addScalar("CRIT_CODE_ORDER", StandardBasicTypes.LONG)
//                .addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING)
//                .addScalar("ORIG_BUSINESS_UNIT", StandardBasicTypes.STRING)
//                .addScalar("R_STATUS", StandardBasicTypes.STRING)
//                .addScalar("DATE_MODIFIED", StandardBasicTypes.DATE)
//                .addScalar("WHO_MODIFIED", StandardBasicTypes.STRING);
//        query.setParameter("atc", auditType);
//        query.setParameter("busu", bu);
//        query.setParameter("rstat", status);
//        
//        @SuppressWarnings("unchecked")
//        List<Object[]> items = query.list();
//        List<AuditTypeCommonCritDTO> response = new ArrayList<>();
//        for ( Object[] item : items ) {
//            AuditTypeCommonCritDTO rec = new AuditTypeCommonCritDTO();
//            rec.setAmAuditToCritPk((long)item[0]);
//            rec.setAuditTypeCode((String)item[1]);
//            rec.setCritCode((String)item[2]);
//            rec.setCritDesc((String)item[3]);
//            rec.setCritCodeOrder((long)item[4]);
//            rec.setBusinessUnit((String)item[5]);
//            rec.setOrigBusinessUnit((String)item[6]);
//            rec.setRStatus((String)item[7]);
//            rec.setDateModified((Date)item[8]);
//            rec.setWhoModified((String)item[9]);
//            
//            response.add(rec);
//        }
//        
//        return response;
//    }
    public CommonCriteriaQueryResponseDTO getAmCriteriaDetails(long critSn, String businessUnit, Long critRev, String critType) {
        Session session = sessionFactory.getCurrentSession();
        return getAmCriteriaDetails(session, critSn, businessUnit, critRev, critType);
    }
    
    public CommonCriteriaQueryResponseDTO getAmCriteriaDetails(Session session, long critSn, String businessUnit, Long critRev, String critType) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CRIT_DESC, \n");
        sql.append(" R_STATUS, \n");
        sql.append(" INST_MTSN, \n");
        sql.append(" ATTACHMENT_GRP, \n");
        sql.append(" MIN_SCORE, \n");
        sql.append(" MAX_SCORE, \n");
        sql.append(" WEIGHT, \n");
        sql.append(" PASS_FAIL_REQUIRED, \n");
        sql.append(" ATTACHMENT_GRP_TEMPLATE \n");
        if(!("S".equals(critType) || "Specific".equals(critType))){
            sql.append("FROM AM_COMM_CRIT \n");
        }  
        else{ 
            sql.append("FROM AM_CRITERIA \n");
        }
        sql.append(" WHERE (CRIT_SN = :critSn) \n");
        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (CRIT_REV = :critRev) ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("critSn", critSn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("critRev", critRev);
        CommonCriteriaQueryResponseDTO  response =  new CommonCriteriaQueryResponseDTO();
        Object[]  temp = (Object[]) query.uniqueResult();
        if(temp != null) {
            response.setCritDesc((String)temp[0]);
            response.setrStatus((String)temp[1]);
            response.setInstMtsn((temp[2] != null)?((BigDecimal)temp[2]).longValueExact() : 0);
            response.setAttachmentGrp((temp[3] != null)?((BigDecimal)temp[3]).longValueExact() : 0);
            response.setMinScore((BigDecimal)temp[4]);
            response.setMaxScore((BigDecimal)temp[5]);
            response.setWeight((BigDecimal)temp[6]);
            response.setPassFailRequired((String)temp[7]);
            response.setAttachmentGrpTemplate(temp[8] != null ? ((Number)temp[8]).longValue() : 0);
        }
        return response;
    }
    
    public AmResult getCriteriaByCritSn(long amSn, long critSn, String critCode, String critType, String businessUnit, String blankCritDesc, long critCodeOrder){
        List<QueryCondition> conditions = new ArrayList<>();
        List<AmResult> amResultList = new ArrayList<>();
        AmResult amResult = null;
        conditions.add(new QueryCondition(ConditionType.EQ,"amsn", amSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"critType", critType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        if("X".equals(critType)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"blankCritDesc", blankCritDesc));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCodeOrder", critCodeOrder));
        }
        amResultList = queryList(AmResult.class, conditions);
        if (amResultList.size() > 0) {
            amResult = amResultList.get(0);
        }
        return amResult;
    }
    
    public Boolean updateAmResult(AmResult amResult, boolean isRecordNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            AmResultHist amResultHist = new AmResultHist();
            BeanUtils.copyProperties(amResultHist, amResult);
            if(isRecordNew){
                session.save(amResult);
            }
            else{
                session.update(amResult);
            }
            session.save(amResultHist);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public void updateAmResult(Session session, AmResult amResult, boolean isNew) throws Exception {
        if (isNew) {
            session.save(amResult);
        } else {
            session.update(amResult);
        }
        AmResultHist amResultHist = new AmResultHist();
        PropertyHelper.copyProperties(amResult, amResultHist);
        
        session.save(amResultHist);
    }
    
    public Boolean updateAmRecord(AmRecord amRecord, boolean isRecordNew) throws Exception{
        Transaction tx = null;
        ZNextId zNextIdNonconform = null;
        if(amRecord.getAmsn()== 0 && isRecordNew){
            zNextIdNonconform = getNext("AM_RECORD", amRecord.getBusinessUnit(), "AMSN");
            amRecord.setAmsn(zNextIdNonconform.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            AmRecordHist amRecordHist = new AmRecordHist();
            BeanUtils.copyProperties(amRecordHist, amRecord);
            if(isRecordNew){
                session.save(amRecord); 
            }
            else{
                session.update(amRecord); 
            }

            session.save(amRecordHist);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public boolean updateAmRecord(Session session, AmRecord amRecord, boolean isRecordNew) throws Exception{
        ZNextId zNextIdNonconform = null;
        if(amRecord.getAmsn()== 0 && isRecordNew){
            zNextIdNonconform = getNext("AM_RECORD", amRecord.getBusinessUnit(), "AMSN");
            amRecord.setAmsn(zNextIdNonconform.getNextId());
        }
        
        AmRecordHist amRecordHist = new AmRecordHist();
        BeanUtils.copyProperties(amRecordHist, amRecord);
        if(isRecordNew){
            session.save(amRecord); 
        }
        else{
            session.update(amRecord); 
        }

        session.save(amRecordHist);
        
        return true;
    }
     
    public List<PassFailCodesDTO> getPassFailCodes(List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT PF_CODE, PF_CODE_STATUS \n"
                + " FROM AM_PF_CODES \n"
                + " WHERE (R_STATUS = :rStatus) AND (BUSINESS_UNIT IN (:businessUnits)) \n"
                + " ORDER BY PF_CODE ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rStatus", "A");
        query.setParameterList("businessUnits", businessUnits);
        List<Object[]> queryResult = query.list();
        List<PassFailCodesDTO> response = new ArrayList<>();
        for(Object listItem[]: queryResult){
            PassFailCodesDTO pfCode = new PassFailCodesDTO();
            pfCode.setPfCode((String)listItem[0]);
            pfCode.setPfCodeStaus((String)listItem[1]); 
            response.add(pfCode);
        }
        return response;
    }
    
    public List<GOperationStatus> getGOperationStatus(List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"appliesToAm", "T"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "statusCode"));
        List<GOperationStatus> gOperationStatusList = queryList(GOperationStatus.class, conditions,orderConditions );
        return gOperationStatusList;
    }
    
    public List<CriteriaRowOrderResponseDTO> getProcessByCriteria(String critCode, long amsn, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT   \n" +
                "         AM_PROCESS_TO_CRIT.PROCESS_CODE,\n" +
                "         AM_PROCESS_TO_CRIT.CRIT_CODE_ORDER AS MyOrder\n" +
                "    FROM AM_PROCESS_TO_CRIT\n" +
                "         RIGHT JOIN AM_AUDIT_TO_PROC\n" +
                "             ON     (AM_PROCESS_TO_CRIT.PROCESS_CODE =\n" +
                "                         AM_AUDIT_TO_PROC.PROCESS_CODE)\n" +
                "                AND (AM_AUDIT_TO_PROC.BUSINESS_UNIT IN (:businessUnits))\n" +
                "                AND AM_PROCESS_TO_CRIT.BUSINESS_UNIT = AM_AUDIT_TO_PROC.BUSINESS_UNIT\n" +
                "         RIGHT JOIN AM_COMM_CRIT\n" +
                "             ON     (AM_PROCESS_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE)\n" +
                "                AND (AM_COMM_CRIT.BUSINESS_UNIT IN (:businessUnits))\n" +
                "   WHERE  (AM_COMM_CRIT.CRIT_CODE = :critCode)\n" +
                "         AND (AM_AUDIT_TO_PROC.AMSN = :amsn)\n" +
                "         AND (AM_COMM_CRIT.BUSINESS_UNIT IN (:businessUnits))\n" +
                "ORDER BY MyOrder");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("critCode", critCode);
        query.setParameter("amsn", amsn);
        query.setParameterList("businessUnits", businessUnits);
        List<CriteriaRowOrderResponseDTO> response = new ArrayList<>();
        List<Object[]>  temp = (List<Object[]>) query.list();
        if(temp != null && temp.size() > 0) {
            for(Object[] queryResult:temp) {
                CriteriaRowOrderResponseDTO criteriaRowOrderResponseDTO = new CriteriaRowOrderResponseDTO();
                criteriaRowOrderResponseDTO.setProcessCode((String) queryResult[0]);
                criteriaRowOrderResponseDTO.setRowOrder((queryResult[1] != null) ? ((BigDecimal) queryResult[1]).longValueExact() : 0);
                response.add(criteriaRowOrderResponseDTO);
            }
        }
        return response;
    }
    
    public AmRecord getAmRecord(long amSn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return this.getAmRecord(session, amSn, businessUnit);
    }
    
    public AmRecord getAmRecord(Session session, long amSn, String businessUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmRecord> criteria = builder.createQuery(AmRecord.class);
        Root<AmRecord> root = criteria.from(AmRecord.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("amsn"), amSn));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<AmRecord> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    public AmRecord getAmRecord(long amRecordPk) {
        Session session = sessionFactory.getCurrentSession();
        return this.getAmRecord(session, amRecordPk);
    }
    
    public AmRecord getAmRecord(Session session, long amRecordPk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmRecord> criteria = builder.createQuery(AmRecord.class);
        Root<AmRecord> root = criteria.from(AmRecord.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("amRecordPk"), amRecordPk));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<AmRecord> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
        
    public List<String> getPartsByAudit(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT PART_NUMBER\n" +
                    "        FROM AM_AUDIT_TO_PN\n" +
                    " WHERE AMSN = :amsn AND BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amsn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();
        List<String> response = new ArrayList<>();
        if(queryResponse != null)  {
            for(Object listItem : queryResponse) {
                response.add((String) listItem);
            }
        }
        return response;
    }
    
    public List<GSkillsToEmp> getGSkillToEmp(String loginId, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        List<GSkillsToEmp> result=  queryList(GSkillsToEmp.class, conditions);
        return result;
    }
        
    public long getAuditTypeCommonCriteriaMaxOrder( String auditTypeCode, String bu ) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(CRIT_CODE_ORDER) AS C\n");
        sql.append("FROM AM_AUDIT_TO_CRIT \n");
        sql.append("WHERE AUDIT_TYPE_CODE = :atc \n");
        sql.append("AND R_STATUS = 'A' \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        
                    
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString()).addScalar("C", StandardBasicTypes.LONG);
        query.setParameter("atc", auditTypeCode);
        query.setParameter("businessUnit", bu);
        long result = (Long) query.uniqueResult();
        return result;
    }
    
    public Boolean createAuditToCritHist(AmAuditToCrit source) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            AmAuditToCritHist newHist = new AmAuditToCritHist();
            BeanUtils.copyProperties(newHist, source);
            session.save(newHist);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
//    public boolean setAuditTypeCommCritRStatus(String login, long pk, Date date, String newStatus, Long order) {
//        boolean response = false;
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//        try { 
//            tx = session.beginTransaction(); 
//            tx.setTimeout(1000); 
//            AmAuditToCrit rec = (AmAuditToCrit) session.get(AmAuditToCrit.class, pk);
//            rec.setrStatus(newStatus);
//            rec.setDateModified(date);
//            rec.setWhoModified(login);
//            if ( order != null && order > 0 ) {
//                rec.setCritCodeOrder(order);
//            }
//            session.save(rec);
//            tx.commit(); 
//            session.close(); 
//            response = createAuditToCritHist(rec);
//        } catch (Exception e) { 
//            if (tx != null) { 
//                tx.rollback(); 
//            } 
//            session.close(); 
//            logger.debug(e.getMessage());
//            response = false;
//        } 
//        return response;
//    }
    
    public List<AmRecord> getAuditSchedulingList(AuditSchedulingQueryRequestDTO request, List<String> businessUnitList) {
        List<AmRecord> response = new ArrayList<>();
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT AM_RECORD.AMSN, \n");
            sql.append(" AM_RECORD.AUDIT_TYPE, \n");
            sql.append(" AM_RECORD.SCHEDULED_DATE, \n");
            sql.append(" AM_RECORD.DATE_STARTED, \n");
            sql.append(" AM_RECORD.DATE_COMPLETED, \n");
            sql.append(" AM_RECORD.AUDIT_STATUS, \n");
            sql.append(" AM_RECORD.SUPPLIER, \n");
            sql.append(" AM_RECORD.PROJECT, \n");
            sql.append(" AM_RECORD.LOCATION, \n");
            sql.append(" AM_RECORD.FACTORY_CODE, \n");
            sql.append(" AM_RECORD.PROCESS, \n");
            sql.append(" AM_RECORD.R_STATUS, \n");
            sql.append(" AM_RECORD.PASS_FAIL, \n");
            sql.append(" AM_RECORD.INSP_BY, \n");
            sql.append(" AM_RECORD.INSP_MTSN, \n");
            sql.append(" AM_RECORD.AUDIT_TYPE_REV, \n");
            sql.append(" AM_RECORD.TOTAL_POSSIBLE, \n");
            sql.append(" AM_RECORD.TOTAL_SCORE, \n");
            sql.append(" AM_RECORD.TOTAL_WEIGHTED, \n");
            sql.append(" AM_RECORD.TOTAL_POS_WEIGHTED, \n");
            sql.append(" AM_RECORD.PCNT_MAX_WEIGHTED, \n");
            sql.append(" AM_RECORD.TOTAL_PASSED, \n");
            sql.append(" AM_RECORD.TOTAL_FAILED, \n");
            sql.append(" AM_RECORD.PCNT_PASSED, \n");
            sql.append(" AM_RECORD.ASSIGNED_TO, \n");
            sql.append(" AM_RECORD.ATTACHMENT_GRP, \n");
            sql.append(" AM_RECORD.TO_BE_AUDITED, \n");
            sql.append(" AM_RECORD.ASSIGNEE_NOTIFIED, \n");
            sql.append(" AM_RECORD.AUDITED_NOTIFIED, \n");
            sql.append(" AM_RECORD.NEXT_ESC_DATE, \n");
            sql.append(" AM_RECORD.LAST_ESC_LOGINID, \n");
            sql.append(" AM_RECORD.BUSINESS_UNIT, \n");
            sql.append(" AM_RECORD.STARTED_BY, \n");
            sql.append(" AM_RECORD.WHO_MODIFIED, \n");
            sql.append(" AM_RECORD.DATE_MODIFIED, \n");
            sql.append(" AM_RECORD.ATTACHMENT_GRP2, \n");
            sql.append(" AM_RECORD.REVISION, \n");
            sql.append(" AM_RECORD.IS_TEXT_REVISED, \n");
            sql.append(" AM_RECORD.AUDIT_PERFORMED_BY, \n");
            sql.append(" AM_RECORD.PROGRAM_CODE, \n");
            sql.append(" AM_RECORD.CUSTOMER_NUMBER, \n");
            sql.append(" AM_RECORD.SITE_CODE, \n");
            sql.append(" AM_RECORD.OBJ_COMMENT_MTSN, \n");
            sql.append(" AM_RECORD.FRACAS_IDENTIFIER, \n");
            sql.append(" AM_RECORD.ESCSN, \n");
            sql.append(" AM_RECORD.SUMMARY, \n");
            sql.append(" AM_RECORD.SCHEDULE_COMMENTS, \n");
            sql.append(" AM_RECORD.AUDIT_APPROVED, \n");
            sql.append(" AM_RECORD.WHO_APPROVED, \n");
            sql.append(" AM_RECORD.DATE_APPROVED, \n");
            sql.append(" AM_RECORD.AM_RECORD_PK, \n");
            sql.append(" G_VENDOR.V_NAME, \n");
            sql.append(" G_CUSTOMER.CUSTOMER_NAME, \n");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("  AC_IDS1.FIRSTNAME || '  ' || AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
                sql.append("  AC_IDS2.FIRSTNAME || '  ' || AC_IDS2.LASTNAME AS TO_BE_AUDITED_FULLNAME \n");
            } else {
                sql.append("  AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
                sql.append("  AC_IDS2.FIRSTNAME + ' ' + AC_IDS2.LASTNAME AS TO_BE_AUDITED_FULLNAME \n");
            }
            sql.append("FROM AM_RECORD AM_RECORD \n");
            sql.append("LEFT JOIN G_VENDOR G_VENDOR ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER G_CUSTOMER ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (AM_RECORD.TO_BE_AUDITED = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN AM_AUDIT_TO_PN AM_AUDIT_TO_PN ON (AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN) \n");
            sql.append("                AND (AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT) \n");
            sql.append("LEFT JOIN AM_AUDIT_TO_PROC AM_AUDIT_TO_PROC ON (AM_RECORD.AMSN = AM_AUDIT_TO_PROC.AMSN) \n");
            sql.append("                AND (AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PROC.BUSINESS_UNIT) \n");
            sql.append("LEFT JOIN AM_AUDIT_TO_PGRP AM_AUDIT_TO_PGRP ON (AM_RECORD.AMSN = AM_AUDIT_TO_PGRP.AMSN) \n");
            sql.append("                AND (AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PGRP.BUSINESS_UNIT) \n");
            sql.append("LEFT JOIN AM_AUDIT_TO_COMM AM_AUDIT_TO_COMM ON (AM_RECORD.AMSN = AM_AUDIT_TO_COMM.AMSN) \n");
            sql.append("               AND (AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_COMM.BUSINESS_UNIT) \n");
            sql.append("WHERE     1 = 1 \n");
            if(!isNull(request.getAmSn()) && request.getAmSn() != 0){
                sql.append("  AND (AM_RECORD.AMSN = :amSn)\n");
            }
            if(!StringHelper.isNullorEmpty(request.getSupplierNumber())){
                if(request.getSupplierNumber().contains("%")){
                    sql.append("  AND (AM_RECORD.SUPPLIER LIKE :supplierNumber) \n");
                }
                else{
                    sql.append("  AND (AM_RECORD.SUPPLIER = :supplierNumber) \n");
                }
            }

            if(!StringHelper.isNullorEmpty(request.getAuditStatus())){
                sql.append("  AND (AM_RECORD.AUDIT_STATUS = :auditStatus) \n");

            }
            if(!StringHelper.isNullorEmpty(request.getSiteCode())){
                if(request.getSiteCode().contains("%")){
                    sql.append(" AND (AM_RECORD.SITE_CODE LIKE :siteCode) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.SITE_CODE = :siteCode) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getLocationCode())){
                if(request.getLocationCode().contains("%")){
                    sql.append("  AND (AM_RECORD.LOCATION LIKE :locationCode) \n");
                }
                else{
                    sql.append("  AND (AM_RECORD.LOCATION = :locationCode) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getFactoryCode())){
                if(request.getLocationCode().contains("%")){
                    sql.append("  AND (AM_RECORD.FACTORY_CODE LIKE :factoryCode) \n");
                }
                else{
                    sql.append("  AND (AM_RECORD.FACTORY_CODE = :factoryCode) \n");
                }
            }
//                !StringHelper.isNullorEmpty(request.getFactoryCode())
//                "         AND (    (AM_RECORD.SCHEDULED_DATE >= )\n" +
//                "              AND (AM_RECORD.SCHEDULED_DATE < ))\n" +
            if(!isNull(request.getDateStartedFrom())){
                sql.append(" AND (    (AM_RECORD.DATE_STARTED >= :dateStartedFrom) \n ");
            }
            if(!isNull(request.getDateStartedTo())){
                sql.append(" AND (AM_RECORD.DATE_STARTED <= :dateStartedTo)) \n");
            }
            if(!isNull(request.getDateApprovedFrom())){
                sql.append(" AND (    (AM_RECORD.DATE_COMPLETED >= :dateCompletedFrom) \n ");
            }
            if(!isNull(request.getDateApprovedTo())){
                sql.append(" AND (AM_RECORD.DATE_COMPLETED <= :dateCompletedTo)) \n");
            }
            if(!StringHelper.isNullorEmpty(request.getFracasIdentifier())){
                if(request.getFracasIdentifier().contains("%")){
                    sql.append(" AND (AM_RECORD.FRACAS_IDENTIFIER LIKE :fracasIdentifier) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.FRACAS_IDENTIFIER = :fracasIdentifier) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getApprovedBy())){
                if(request.getApprovedBy().contains("%")){
                    sql.append(" AND (AM_RECORD.WHO_APPROVED LIKE :approvedBy) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.WHO_APPROVED = :approvedBy) \n");
                }

            }
            if(!isNull(request.getDateApprovedFrom())){
                sql.append(" AND ( (AM_RECORD.DATE_APPROVED  >= :dateApprovedFrom) \n");
            }
            if(!isNull(request.getDateApprovedTo())){
                sql.append(" AND (AM_RECORD.DATE_APPROVED <= :dateApprovedTo)) \n");
            }
            if(!StringHelper.isNullorEmpty(request.getAuditApproved())){
                if(request.getAuditApproved().contains("%")){
                    sql.append(" AND (AM_RECORD.AUDIT_APPROVED LIKE :auditApproved)\n");
                }
                else{
                    sql.append(" AND (AM_RECORD.AUDIT_APPROVED = :auditApproved)\n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getSummary())){
                if(request.getSummary().contains("%")){
                    sql.append(" AND (AM_RECORD.SUMMARY LIKE :summary)\n");
                }
                else{
                    sql.append(" AND (AM_RECORD.SUMMARY = :summary)\n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getScheduleComments())){
                if(request.getScheduleComments().contains("%")){
                    sql.append(" AND (AM_RECORD.SCHEDULE_COMMENTS LIKE :scheduleComments)\n");
                }
                else{
                    sql.append(" AND (AM_RECORD.SCHEDULE_COMMENTS = :scheduleComments)\n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getAssignedTo())){
                if(request.getAssignedTo().contains("%")){
                    sql.append(" AND (AM_RECORD.ASSIGNED_TO LIKE :assignedTo)\n");
                }
                else{
                    sql.append(" AND (AM_RECORD.ASSIGNED_TO = :assignedTo)\n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getToBeAudited())){
                if(request.getToBeAudited().contains("%")){
                    sql.append(" AND (AM_RECORD.TO_BE_AUDITED LIKE :toBeAudited )\n");
                }
                else{
                    sql.append(" AND (AM_RECORD.TO_BE_AUDITED = :toBeAudited )\n");
                }
            }
            if(!isNull(request.getAuditTypeList()) &&  !(request.getAuditTypeList()).isEmpty()){
                sql.append(" AND (AM_RECORD.AUDIT_TYPE IN (:auditTypeList))\n");
            }
            if(!StringHelper.isNullorEmpty(request.getPartNumber())){
                if(request.getPartNumber().contains("%")){
                    sql.append(" AND (AM_AUDIT_TO_PN.PART_NUMBER LIKE :partNumber) \n ");
                }
                else{
                    sql.append(" AND (AM_AUDIT_TO_PN.PART_NUMBER = :partNumber) \n ");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getProcessCode())){
                if(request.getProcessCode().contains("%")){
                    sql.append(" AND (AM_AUDIT_TO_PROC.PROCESS_CODE LIKE :processCode) \n ");
                }
                else{
                    sql.append(" AND (AM_AUDIT_TO_PROC.PROCESS_CODE = :processCode) \n ");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getCommodityCode())){
                if(request.getCommodityCode().contains("%")){
                    sql.append(" AND (AM_AUDIT_TO_COMM.COMM_REF_NUM LIKE :commodityCode) \n ");
                }
                else{
                    sql.append(" AND (AM_AUDIT_TO_COMM.COMM_REF_NUM = :commodityCode) \n ");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getPartGroup())){
                if(request.getPartGroup().contains("%")){
                    sql.append(" AND (AM_AUDIT_TO_PGRP.PART_GROUP = :partGroup) \n");
                }
                else{
                    sql.append(" AND (AM_AUDIT_TO_PGRP.PART_GROUP = :partGroup) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getProgramCode())){
                if(request.getProgramCode().contains("%")){
                    sql.append(" AND (AM_RECORD.PROGRAM_CODE LIKE :programCode) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.PROGRAM_CODE = :programCode) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getCustomer())){
                if(request.getCustomer().contains("%")){
                    sql.append(" AND (AM_RECORD.CUSTOMER_NUMBER LIKE :customer) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.CUSTOMER_NUMBER = :customer) \n");
                }
            }
            if(!StringHelper.isNullorEmpty(request.getProject())){
                if(request.getProject().contains("%")){
                    sql.append(" AND (AM_RECORD.PROJECT LIKE :project) \n");
                }
                else{
                    sql.append(" AND (AM_RECORD.PROJECT = :project) \n");
                }
            }

            sql.append(" AND (   AM_RECORD.PROJECT NOT IN\n" );
            sql.append("  (SELECT PROJECT \n" );
            sql.append("   FROM G_PROJECT_ID_REL \n"); 
            sql.append("   WHERE (LOGINID = :loginId) AND (BUSINESS_UNIT = :businessUnit)) \n");
            sql.append("   OR (AM_RECORD.PROJECT IS NULL)) \n" );

            sql.append(" AND (AM_RECORD.BUSINESS_UNIT = :businessUnit) \n");

            if(!StringHelper.isNullorEmpty(request.getrStatus())){
                sql.append(" AND AM_RECORD.R_STATUS = :rStatus \n");
            }
            sql.append(" ORDER BY AM_RECORD.AMSN\n");
           
            Session session = sessionFactory.getCurrentSession();

            NativeQuery query = session.createNativeQuery(sql.toString());
            if(!isNull(request.getAmSn()) && request.getAmSn() != 0){
                query.setParameter("amSn", request.getAmSn());
            }
            query.setParameter("businessUnit", request.getBusinessUnit());
            query.setParameter("loginId", request.getLoginId());
            if(!StringHelper.isNullorEmpty(request.getSupplierNumber())){
                query.setParameter("supplierNumber", request.getSupplierNumber());
            }
            if(!StringHelper.isNullorEmpty(request.getAuditStatus())){
                query.setParameter("auditStatus", request.getAuditStatus());
            }
            if(!StringHelper.isNullorEmpty(request.getSiteCode())){
                query.setParameter("siteCode",request.getSiteCode());
            }
            if(!StringHelper.isNullorEmpty(request.getLocationCode())){
                query.setParameter("locationCode", request.getLocationCode());
            }
            if(!StringHelper.isNullorEmpty(request.getFactoryCode())){
                query.setParameter("factoryCode", request.getFactoryCode());
            }
            if(!isNull(request.getDateStartedFrom())){
                query.setParameter("dateStartedFrom", request.getDateStartedFrom());
            }
            if(!isNull(request.getDateStartedTo())){
                query.setParameter("dateStartedTo", request.getDateStartedTo());
            }
            if(!isNull(request.getDateCompletedFrom())){
                query.setParameter("dateCompletedFrom", request.getDateCompletedFrom());
            }
            if(!isNull(request.getDateCompletedFrom())){
                query.setParameter("dateCompletedTo", request.getDateCompletedTo());
            }
            if(!StringHelper.isNullorEmpty(request.getFracasIdentifier())){
                query.setParameter("farcasIdentifier", request.getFracasIdentifier());
            }
            if(!StringHelper.isNullorEmpty(request.getApprovedBy())){
                query.setParameter("approvedBy", request.getApprovedBy());
            }
            if(!isNull(request.getDateApprovedFrom())){
                query.setParameter("dateApprovedFrom", request.getDateApprovedFrom());
            }
            if(!isNull(request.getDateApprovedTo())){
                query.setParameter("dateApprovedTo", request.getDateApprovedTo());
            }
            if(!StringHelper.isNullorEmpty(request.getAuditApproved())){
                query.setParameter("auditApproved", request.getAuditApproved());
            }
            if(!StringHelper.isNullorEmpty(request.getSummary())){
                query.setParameter("summary", request.getSummary());
            }
            if(!StringHelper.isNullorEmpty(request.getScheduleComments())){
                query.setParameter("scheduleComments", request.getScheduleComments());
            }
            if(!StringHelper.isNullorEmpty(request.getAssignedTo())){
                query.setParameter("assignedTo", request.getAssignedTo());
            }
            if(!StringHelper.isNullorEmpty(request.getToBeAudited())){
                query.setParameter("toBeAudited", request.getToBeAudited());
            }
            if(!StringHelper.isNullorEmpty(request.getPartNumber())){
                query.setParameter("partNumber", request.getPartNumber());
            }
            if(!StringHelper.isNullorEmpty(request.getProcessCode())){
                query.setParameter("processCode", request.getProcessCode());
            }
            if(!StringHelper.isNullorEmpty(request.getCommodityCode())){
                query.setParameter("commodityCode", request.getCommodityCode());
            }
            if(!StringHelper.isNullorEmpty(request.getPartGroup())){
                query.setParameter("partGroup", request.getPartGroup());
            }       
            if(!StringHelper.isNullorEmpty(request.getProject())){
                query.setParameter("project", request.getProject());
            }  
            if(!StringHelper.isNullorEmpty(request.getProgramCode())){
                query.setParameter("programCode", request.getProgramCode());
            }             
            if(!StringHelper.isNullorEmpty(request.getCustomer())){
                query.setParameter("customer", request.getCustomer());
            }
            if(!StringHelper.isNullorEmpty(request.getrStatus())){
                query.setParameter("rStatus", request.getrStatus());
            }
            if(!isNull(request.getAuditTypeList()) && !(request.getAuditTypeList()).isEmpty()){
                query.setParameterList("auditTypeList", request.getAuditTypeList());
            }
            
            List<Object[]> queryResponse = query.list();
            for (Object item[] : queryResponse) {
                AmRecord amRecord = new AmRecord();
                amRecord.setAmsn(((Number) item[0]).longValue());
                amRecord.setAuditType((String) item[1]);
                amRecord.setScheduledDate((Date) item[2]);
                amRecord.setDateStarted((Date) item[3]);
                amRecord.setDateCompleted((Date) item[4]);
                amRecord.setAuditStatus((String) item[5]);
                amRecord.setSupplier((String) item[6]);
                amRecord.setProject((String) item[7]);
                amRecord.setLocation((String) item[8]);
                amRecord.setFactoryCode((String) item[9]);
                amRecord.setProcess((String) item[10]);
                amRecord.setRStatus((String) item[11]);
                amRecord.setPassFail((String) item[12]);
                amRecord.setInspBy((String) item[13]);
                amRecord.setInspMtsn((item[14] != null)?((Number) item[14]).longValue() : 0);
                amRecord.setAuditTypeRev((item[15] != null)?((Number) item[15]).longValue() : 0);
                amRecord.setTotalPossible((item[16] != null) ? new BigDecimal(((Number)item[16]).toString()) : BigDecimal.ZERO);
                amRecord.setTotalScore((item[17] != null)? new BigDecimal(((Number)item[17]).toString()) : BigDecimal.ZERO);
                amRecord.setTotalWeighted((item[18] != null)? new BigDecimal(((Number)item[18]).toString()) : BigDecimal.ZERO);
                amRecord.setTotalPosWeighted((item[19] != null)? new BigDecimal(((Number)item[19]).toString()) : BigDecimal.ZERO);
                amRecord.setPcntMaxWeighted((item[20] != null)?  new BigDecimal(((Number)item[20]).toString()) : BigDecimal.ZERO);
                amRecord.setTotalPassed((item[21] != null)?((BigDecimal)item[21]).longValueExact() : 0);
                amRecord.setTotalFailed((item[22] != null)?((BigDecimal)item[22]).longValueExact() : 0);
                amRecord.setPcntPassed((item[23] != null)? new BigDecimal(((Number)item[23]).toString()) : BigDecimal.ZERO);
                amRecord.setAssignedTo((String) item[24]);
                amRecord.setAttachmentGrp((item[25] != null)?((BigDecimal)item[25]).longValueExact() : 0); 
                amRecord.setToBeAudited((String) item[26]);
                amRecord.setAssigneeNotified((String) item[27]);
                amRecord.setAuditedNotified((String) item[28]);
                amRecord.setNextEscDate((Date) item[29]);
                amRecord.setLastEscLoginid((String) item[30]);
                amRecord.setBusinessUnit((String) item[31]);
                amRecord.setStartedBy((String) item[32]);
                amRecord.setWhoModified((String) item[33]);
                amRecord.setDateModified((Date) item[34]);
                amRecord.setAttachmentGrp2((item[35] != null)?((BigDecimal)item[35]).longValueExact() : 0);
                amRecord.setRevision((item[36] != null) ? ((BigDecimal) item[36]).longValueExact() : 0);
                amRecord.setIsTextRevised((String) item[37]);
                amRecord.setAuditPerformedBy((String) item[38]);
                amRecord.setProgramCode((String) item[39]);
                amRecord.setCustomerNumber((String) item[40]);
                amRecord.setSiteCode((String) item[41]);
                amRecord.setObjCommentMtsn((item[42] != null)?((BigDecimal)item[42]).longValueExact() : 0);
                amRecord.setFracasIdentifier((String) item[43]);
                amRecord.setEscsn((item[44] != null)? ((BigDecimal)item[44]).longValueExact() : 0);
                amRecord.setSummary((String) item[45]);
                amRecord.setScheduleComments((String) item[46]);
                amRecord.setAuditApproved((String) item[47]);
                amRecord.setWhoApproved((String) item[48]);
                amRecord.setDateApproved((Date) item[49]);
                amRecord.setAmRecordPk(((Number) item[50]).longValue());
                amRecord.setSupplierName((String) item[51]);
                amRecord.setCustomerName((String) item[52]);
                amRecord.setAssignToFullName((String) item[53]);
                amRecord.setToBeAuditedFullName((String) item[54]);
                response.add(amRecord);
            }
        
        return response;
    }
    
    public List<AmType> getAmTypeForScheduling(List<String> businessUnit, List<String> auditTypesToEdit) throws Exception {
        List<AmType> amTypeList = null;
        try {

            List<QueryCondition> conditions = new ArrayList<>();
            List<OrderCondition> orderConditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.IN,"auditTypeCode", auditTypesToEdit));
            orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeOrder"));
            orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "auditTypeCode"));

            amTypeList =  queryList(AmType.class, conditions);
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract AM types for editing.")
                    .append("\n The input parameters are : ")
                    .append("Audit Type Codes :")
                    .append(auditTypesToEdit.toString())
                    .append(" and Business Unit :")
                    .append(businessUnit);
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw new Exception("There are no AM types configured for editing. Please verify user setup.");
        }
        return amTypeList;
    }
    
    public AmPfCodes getAmPfCode(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmPfCodes> criteria = builder.createQuery(AmPfCodes.class);
        Root<AmPfCodes> root = criteria.from(AmPfCodes.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("amPfCodesPk"), pk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<AmPfCodes> response = session.createQuery(criteria).getResultList();
        if(response != null && !response.isEmpty()) {
            return response.get(0);
        }
        return null;
    }
    
    public List<AmPfCodes> getAmPfCodes(String pfCode, String pfCodeDesc, String pfCodeStatus, String rStatus, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getAmPfCodes(session, pfCode, pfCodeDesc, pfCodeStatus, rStatus, buList);
    }
    
    public List<AmPfCodes> getAmPfCodes(Session session, String pfCode, String pfCodeDesc, String pfCodeStatus, String rStatus, List<String> buList) {
        List<AmPfCodes> response = new ArrayList<>();
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AM_PF_CODES.AM_PF_CODES_PK, \n");
        sql.append("AM_PF_CODES.BUSINESS_UNIT, \n");
        sql.append("AM_PF_CODES.PF_CODE, \n");
        sql.append("AM_PF_CODES.PF_CODE_DESC, \n");
        sql.append("AM_PF_CODES.PF_CODE_STATUS, \n");
        sql.append("AM_PF_CODES.R_STATUS, \n");
        sql.append("AM_PF_CODES.DATE_REVISED, \n");
        sql.append("AM_PF_CODES.REVISED_BY \n");
        sql.append("FROM AM_PF_CODES \n");
        sql.append("WHERE AM_PF_CODES.BUSINESS_UNIT IN ( :buList ) \n");
        if(StringUtils.isNotEmpty(rStatus)) {
            sql.append("AND AM_PF_CODES.R_STATUS = :rstat \n");
        }
        if(StringUtils.isNotEmpty(pfCode)) {
            if(pfCode.contains("_") || pfCode.contains("%")) {
                sql.append("AND (AM_PF_CODES.PF_CODE LIKE :pfCode)\n");
            } else {
                sql.append("AND (AM_PF_CODES.PF_CODE = :pfCode)\n");
            }
        }
        if(StringUtils.isNotEmpty(pfCodeDesc)) {
            if(pfCodeDesc.contains("_") || pfCodeDesc.contains("%")) {
                sql.append("AND (AM_PF_CODES.PF_CODE_DESC LIKE :pfCodeDesc)\n");
            } else {
                sql.append("AND (AM_PF_CODES.PF_CODE_DESC = :pfCodeDesc)\n");
            }
        }
        if(StringUtils.isNotEmpty(pfCodeStatus)) {
            sql.append("AND (AM_PF_CODES.PF_CODE_STATUS LIKE :pfCodeStatus)\n");
        } 
        
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        
        if(StringUtils.isNotEmpty(rStatus)) {
            query.setParameter("rstat", rStatus);
        }
        if(StringUtils.isNotEmpty(pfCode)) {
            query.setParameter("pfCode", pfCode);
        }
        if(StringUtils.isNotEmpty(pfCodeDesc)) {
            query.setParameter("pfCodeDesc", pfCodeDesc);
        }
        if(StringUtils.isNotEmpty(pfCodeStatus)) {
            query.setParameter("pfCodeStatus", pfCodeStatus);
        }

        List<Object[]> queryResponse = query.list();
        for(Object item[] : queryResponse) {
            AmPfCodes temp = new AmPfCodes();
            temp.setAmPfCodesPk(((Number)item[0]).longValue());
            temp.setBusinessUnit((String)item[1]);
            temp.setPfCode((String)item[2]);
            temp.setPfCodeDesc((String)item[3]);
            temp.setPfCodeStatus((String)item[4]);
            temp.setRStatus((String)item[5]);
            temp.setDateRevised((Date)item[6]);
            temp.setRevisedBy((String)item[7]);
            response.add(temp);
        }

        return response;
    }
    
    public List<AmObjComments> getObjectiveComments(String description, List<String> buList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        return getObjectiveComments(session, description, buList, rStatus);
    }
    
    public List<AmObjComments> getObjectiveComments(Session session, String description, List<String> buList, String rStatus) {
        List<AmObjComments> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AM_OBJ_COMMENTS.UNIQUESN, \n");
        sql.append("AM_OBJ_COMMENTS.SHORT_DESC, \n");
        sql.append("AM_OBJ_COMMENTS.OBJ_COMMENT_MTSN, \n");
        sql.append("AM_OBJ_COMMENTS.WHO_MODIFIED, \n");
        sql.append("AM_OBJ_COMMENTS.DATE_MODIFIED, \n");
        sql.append("AM_OBJ_COMMENTS.BUSINESS_UNIT, \n");
        sql.append("AM_OBJ_COMMENTS.R_STATUS, \n");
        sql.append("AM_OBJ_COMMENTS.AM_OBJ_COMMENTS_PK \n");
        sql.append("FROM AM_OBJ_COMMENTS\n");
        sql.append("WHERE AM_OBJ_COMMENTS.BUSINESS_UNIT IN ( :buList ) \n");
        if(StringUtils.isNotEmpty(rStatus)) {
            sql.append("AND AM_OBJ_COMMENTS.R_STATUS = :rstat \n");
        }
        if(StringUtils.isNotEmpty(description)) {
            if(description.contains("_") || description.contains("%")) {
                sql.append("AND (AM_OBJ_COMMENTS.SHORT_DESC LIKE :description)\n");
            } else {
                sql.append("AND (AM_OBJ_COMMENTS.SHORT_DESC = :description)\n");
            }
        }
        sql.append("ORDER BY AM_OBJ_COMMENTS.SHORT_DESC ASC \n");
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if(StringUtils.isNotEmpty(rStatus)) {
            query.setParameter("rstat", rStatus);
        }
        if(StringUtils.isNotEmpty(description)) {
            query.setParameter("description", description);
        }

        List<Object[]> queryResponse = query.list();
        for(Object item[] : queryResponse) {
            AmObjComments temp = new AmObjComments();
            temp.setUniquesn(((Number)item[0]).longValue());
            temp.setShortDesc((String)item[1]);
            temp.setObjCommentMtsn(item[2] != null ? ((Number)item[2]).longValue() : 0L);
            temp.setWhoModified((String)item[3]);
            temp.setDateModified((Date)item[4]);
            temp.setBusinessUnit((String)item[5]);
            temp.setRStatus((String)item[6]);
            temp.setAmObjCommentsPk(((Number)item[7]).longValue());
            response.add(temp);
        }

        return response;
    }
    
    public AmObjComments getObjectiveComment(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getObjectiveComment(session, pk);
    }
    
    public AmObjComments getObjectiveComment(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmObjComments> criteria = builder.createQuery(AmObjComments.class);
        Root<AmObjComments> root = criteria.from(AmObjComments.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("amObjCommentsPk"), pk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<AmObjComments> response = session.createQuery(criteria).getResultList();
        if(response != null && !response.isEmpty()) {
            return response.get(0);
        }
        return null;
    }
    
    public boolean saveAmPfCode(Session session, AmPfCodes rec, boolean isNew) {
        if(isNew){
            session.save(rec); 
        }
        else {
            session.update(rec); 
        }
        
        return true;
    }
    
    public boolean saveObjectiveComment(Session session, AmObjComments rec, boolean isNew) {
        ZNextId zNextId = null;
        if(rec.getUniquesn() == 0) {
            zNextId = getNext("AM_OBJ_COMMENTS", rec.getBusinessUnit(), "UNIQUESN");
            rec.setUniquesn(zNextId.getNextId());
        }
        
        if(isNew){
            session.save(rec); 
        }
        else {
            session.update(rec); 
        }
        
        return true;
    }
    
    public void deleteScheduledAudit(long amsn, String businessUnit){
         StringBuilder sql = new StringBuilder(512);
         sql.append("UPDATE AM_RECORD\n");
         sql.append("SET R_STATUS = 'I' \n");
         sql.append("WHERE AMSN = :amsn \n");
         sql.append("AND BUSINESS_UNIT = :businessUnit \n");
         
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
            
         query.setParameter("amsn", amsn);
         query.setParameter("businessUnit", businessUnit);
         query.executeUpdate();
         
    }
    
    public void reactivateScheduledAudit(long amsn, String businessUnit){
         StringBuilder sql = new StringBuilder(512);
         sql.append("UPDATE AM_RECORD\n");
         sql.append("SET R_STATUS = 'A' \n");
         sql.append("WHERE AMSN = :amsn \n");
         sql.append("AND BUSINESS_UNIT = :businessUnit \n");
         
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
            
         query.setParameter("amsn", amsn);
         query.setParameter("businessUnit", businessUnit);
         query.executeUpdate();
         
    }
    
    public long maxEscsn(long amsn,String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        return maxEscsn(session, amsn, businessUnit);
    }
    
    public long maxEscsn(Session session, long amsn,String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX (ESCSN) AS NextESCSN \n");
        sql.append("FROM AM_RECORD_HIST \n");
        sql.append("WHERE AMSN = :amsn \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amsn", amsn);
        query.setParameter("businessUnit", businessUnit);
        //(BigDecimal)temp[3]).longValueExact() : 0
        BigDecimal temp = (BigDecimal) query.uniqueResult();
        long result = 0L;
        if(temp != null) {
            result = temp.longValue();
        }
        
        return result;
    }
    
    public void deleteAmResultHistory(long amsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        deleteAmResultHistory(session, amsn, businessUnit);
    }
    
    public void deleteAmResultHistory(Session session, long amsn, String businessUnit){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM AM_RESULT_HIST \n");
        sql.append("WHERE AMSN = :amsn \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amsn", amsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    }
    
    public void deleteAmRecordHistory(long amsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        deleteAmRecordHistory(session, amsn, businessUnit);
    }
    
    public void deleteAmRecordHistory(Session session, long amsn, String businessUnit){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM AM_RECORD_HIST \n");
        sql.append("WHERE AMSN = :amsn \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amsn", amsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    } 
    
    public void deleteAmResult(long amsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        deleteAmResult(session, amsn, businessUnit);         
    }
    
    public void deleteAmResult(Session session, long amsn, String businessUnit){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM AM_RESULT \n");
        sql.append("WHERE AMSN = :amsn \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amsn", amsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    } 
    
    public List<AmAuditToCrit> getAmTypeToCommCritList(String auditTypeCode, List<String> businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"auditTypeCode", auditTypeCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        List<AmAuditToCrit> result =  queryList(AmAuditToCrit.class, conditions);
        return result;
    }
    
    public List<AmToCaRelationDTO> AmTypesForCaRelation(AmToCaRelReportDTO req, List<String> businessUnitList, boolean activeBySiteCode){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select DISTINCT am.amsn, am.AUDIT_TYPE, am.SUPPLIER \n");
        sql.append(" from AM_RECORD am \n");
        sql.append(" LEFT JOIN CORRECT ca on am.amsn = ca.MOD_LINK_SN and am.BUSINESS_UNIT = ca.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN AM_AUDIT_TO_PROC ON (am.AMSN = AM_AUDIT_TO_PROC.AMSN AND am.BUSINESS_UNIT = AM_AUDIT_TO_PROC.BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON (am.AMSN = AM_AUDIT_TO_PN.AMSN AND am.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT) \n");
        sql.append(" Where am.BUSINESS_UNIT in :businessUnitList \n");
        sql.append(" and ca.MOD_LINK_FROM = 'AM' \n");
        sql.append(" and am.AUDIT_TYPE in :auditType \n");
        
        if(req.getStatusSelection().equals("A")){
          sql.append(" and ca.CA_STATUS <> 'VD' \n");  
        }
        
        if(req.getStatusSelection().equals("C")){
          sql.append(" and ca.CA_STATUS = 'CLS' \n");  
        }
        
        if(req.getStatusSelection().equals("O")){
          sql.append(" and ca.CA_STATUS <> 'CLS' and ca.CA_STATUS <> 'VD' \n");  
        }
        
        if(!req.isShowInactive()){
            sql.append(" and am.R_STATUS = 'A' \n");
        }
        
        if(req.getAmSn() != null){
            sql.append("and am.AMSN = :amsn\n");
        }
        
        
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
           if(req.getSupplier().contains("_") || req.getSupplier().contains("%"))
           {
               sql.append("and am.SUPPLIER LIKE :supplier\n");
           }
           else{
               sql.append("and am.SUPPLIER = :supplier\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getLocation())){
           if(req.getLocation().contains("_") || req.getLocation().contains("%"))
           {
               sql.append("and am.LOCATION LIKE :location\n");
           }
           else{
               sql.append("and am.LOCATION = :location\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
           if(req.getFactoryCode().contains("_") || req.getFactoryCode().contains("%"))
           {
               sql.append("and am.FACTORY_CODE LIKE :factoryCode\n");
           }
           else{
               sql.append("and am.FACTORY_CODE = :factoryCode\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())){
           if(req.getAssignedTo().contains("_") || req.getAssignedTo().contains("%"))
           {
               sql.append("and am.ASSIGNED_TO LIKE :assignedTo\n");
           }
           else{
               sql.append("and am.ASSIGNED_TO = :assignedTo\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getToBeAudited())){
           if(req.getToBeAudited().contains("_") || req.getToBeAudited().contains("%"))
           {
               sql.append("and am.TO_BE_AUDITED LIKE :toBeAudited\n");
           }
           else{
               sql.append("and am.TO_BE_AUDITED = :toBeAudited\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
           if(req.getToBeAudited().contains("_") || req.getToBeAudited().contains("%"))
           {
               sql.append("and AM_AUDIT_TO_PROC.PROCESS_CODE LIKE :processCode\n");
           }
           else{
               sql.append("and AM_AUDIT_TO_PROC.PROCESS_CODE = :processCode\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
           if(req.getProgramCode().contains("_") || req.getProgramCode().contains("%"))
           {
               sql.append("and am.PROGRAM_CODE LIKE :programCode\n");
           }
           else{
               sql.append("and am.PROGRAM_CODE = :programCode\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
           if(req.getSiteCode().contains("_") || req.getSiteCode().contains("%"))
           {
               sql.append("and am.SITE_CODE LIKE :siteCode\n");
           }
           else{
               sql.append("and am.SITE_CODE = :siteCode\n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
           if(req.getPartNumber().contains("_") || req.getPartNumber().contains("%"))
           {
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER LIKE :partNumber\n");
           }
           else{
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER = :partNumber\n");
           }
        }

        if(!StringHelper.isNullorEmpty(req.getProject())){
            if(req.getProject().contains("_") || req.getProject().contains("%"))
            {
                sql.append("and am.PROJECT LIKE :project\n");
            }
            else{
                sql.append("and am.PROJECT = :project\n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDateTo())){
            sql.append(" and am.DATE_STARTED < :dateTo \n");
        }
        if(!StringHelper.isNullorEmpty(req.getDateFrom())){
            sql.append(" and am.DATE_STARTED > :dateFrom \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "am", "SUPPLIER", "SITE_CODE", activeBySiteCode));

         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
         
                  
        if(req.getAmSn()!= null){
            query.setParameter("amsn", req.getAmSn());
        }
                 
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
           query.setParameter("supplier", req.getSupplier());
        }
        
        if(!StringHelper.isNullorEmpty(req.getLocation())){
            query.setParameter("location", req.getLocation());
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
            query.setParameter("factoryCode", req.getFactoryCode());
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())){
            query.setParameter("assignedTo", req.getAssignedTo());
        }
        
        if(!StringHelper.isNullorEmpty(req.getToBeAudited())){
            query.setParameter("toBeAudited", req.getToBeAudited());
        }
        
        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
            query.setParameter("processCode", req.getProcessCode());
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
            query.setParameter("programCode", req.getProgramCode());
        }
        
        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
            query.setParameter("siteCode", req.getSiteCode());
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            query.setParameter("partNumber", req.getPartNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getProject())){
            query.setParameter("project", req.getProject());
        }
        
         query.setParameterList("businessUnitList", businessUnitList);
         query.setParameterList("auditType", req.getAuditType());
         
        if(req.getToDate() != null){
            query.setParameter("dateTo", req.getToDate());
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", req.getFromDate());
        } 

        List<Object[]> queryResponse = query.list();
        List<AmToCaRelationDTO> response = new ArrayList();
        for (Object item[] : queryResponse) {
            AmToCaRelationDTO temp = new AmToCaRelationDTO();
            temp.setAmsn(((Number) item[0]).longValue());
            temp.setAuditType((String)item[1]);
            temp.setSupplier((String)item[2]);
            response.add(temp);
        }
        return response;
    } 
    
    public List<Correct> getCaForAmRelation(Long amsn, List<String> businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"modLinkSn", amsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"modLinkFrom", "AM"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        List<Correct> result = queryList(Correct.class, conditions);
        return result;
    }
    
    public List<AmCompletionReportDTO> auditCompletionReport(AuditCompletionReportDTO req, String group, List<String> businessUnitList, String loginId, long amsn){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT AM_RECORD.AUDIT_TYPE as groupBy, AM_RECORD.AMSN, \n" +
                " AM_RECORD.PROJECT, AM_RECORD.FACTORY_CODE, AM_RECORD.PROCESS, \n" +
                " AM_RECORD.BUSINESS_UNIT, AM_RECORD.SUPPLIER, \n" +
                " AM_RECORD.SITE_CODE, AM_RECORD.ASSIGNED_TO, \n" +
                " AM_RECORD.SCHEDULED_DATE, AM_RECORD.LOCATION, \n" +
                " AM_RECORD.AUDIT_TYPE,AM_RECORD.INSP_BY, \n" +
                " AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, \n" +
                " AM_PF_CODES.PF_CODE, AM_PF_CODES.PF_CODE_STATUS, \n" +
                " AM_RECORD.R_STATUS,AM_RECORD.TOTAL_POS_WEIGHTED, \n" +
                " AM_RECORD.TOTAL_WEIGHTED, AM_RECORD.PCNT_MAX_WEIGHTED, \n" +
                " AM_RESULT.CRIT_CODE_ORDER, AM_RESULT.CRIT_SN, \n" +
                " AM_RESULT.CRIT_GROUP_ORDER, AM_RESULT.CA_NUMBER \n" +
                " FROM  AM_RECORD \n" +
                " LEFT JOIN AM_RESULT ON  (AM_RECORD.AMSN=AM_RESULT.AMSN)  AND  (AM_RECORD.BUSINESS_UNIT=AM_RESULT.BUSINESS_UNIT) \n" +
                " LEFT JOIN AM_PF_CODES ON  (AM_RESULT.PF_CODE=AM_PF_CODES.PF_CODE)  AND  (AM_RESULT.BUSINESS_UNIT=AM_PF_CODES.BUSINESS_UNIT) \n" );

        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN AND AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT \n");
        }

        sql.append(" WHERE 1=1 \n" +
                " AND AM_RECORD.BUSINESS_UNIT in :businessUnitList \n" +
                " AND AM_RECORD.AUDIT_TYPE in :auditType \n" );
        
        if(amsn != 0){
           sql.append(" AND AM_RECORD.AMSN = :amsn \n");
        }
        
        //add in query parameters     
        sql.append(setAmCompletionQuery(req));
            
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ( SUBSTR(am_record.Project,1,25)  not in (select  SUBSTR(PROJECT,1,25) \n"); 
        } else {
            sql.append(" AND ( SUBSTRING(am_record.Project,1,25)  not in (select  SUBSTRING(PROJECT,1,25) \n");
        } 
        sql.append(" from G_PROJECT_ID_REL WHERE  ( LOGINID = :loginId ) \n" +
                " AND (BUSINESS_UNIT in :businessUnitList))) \n" +
                " AND (AM_RECORD.DATE_COMPLETED is not null) \n" +
                " AND (AM_PF_CODES.PF_CODE_STATUS = 'P'  or \n" +
                " AM_PF_CODES.PF_CODE_STATUS = 'F' ) \n" +
                " AND (AM_RECORD.AUDIT_STATUS = 'C') \n" +
                " AND (AM_RECORD.R_STATUS = 'A') \n");
        
        if(req.getGroupBy().equals("A")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.AUDIT_TYPE = :group \n"); 
            } else {
                sql.append(" AND AM_RECORD.AUDIT_TYPE IS NULL \n"); 
            }
        }
        
        if(req.getGroupBy().equals("L")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append("AND AM_RECORD.LOCATION = :group \n");
            } else {
                sql.append("AND AM_RECORD.LOCATION IS NULL \n");
            } 
        }
        
        if(req.getGroupBy().equals("T")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.ASSIGNED_TO = :group \n");
            } else {
                sql.append(" AND AM_RECORD.ASSIGNED_TO IS NULL \n");
            }  
        }
        
        if(req.getGroupBy().equals("B")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.INSP_BY = :group \n"); 
            } else {
                sql.append(" AND AM_RECORD.INSP_BY IS NULL \n"); 
            }
        }
           
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("auditType", req.getAuditType());
        query.setParameter("loginId", loginId);
        
        if(!StringHelper.isNullorEmpty(group)){
            query.setParameter("group", group);   
        } 
        if(amsn != 0){
            query.setParameter("amsn", amsn);
        }  
        if(req.getToDate() != null){
            query.setParameter("dateTo", req.getToDate());
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", req.getFromDate());
        }
        List<Object[]> queryResponse = query.list();
        List<AmCompletionReportDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            AmCompletionReportDTO temp = new AmCompletionReportDTO();
            temp.setGroupBy((String)item[0]);
            temp.setAmSn(((Number) item[1]).longValue());
            temp.setProject((String)item[2]);
            temp.setFactoryCode((String)item[3]);
            temp.setProcess((String)item[4]);
            temp.setBusinessUnit((String)item[5]);
            temp.setSupplier((String)item[6]);
            temp.setSiteCode((String)item[7]);
            temp.setAssignedTo((String)item[8]);
            temp.setScheduledDate((Date) item[9]);
            temp.setLocation((String)item[10]);
            temp.setAuditType((String)item[11]);
            temp.setInspBy((String)item[12]);
            temp.setDateStarted((Date) item[13]);
            temp.setDateCompleted((Date) item[14]);
            temp.setPfCode((String)item[15]);
            temp.setPfCodeStatus((String)item[16]);
            temp.setrStatus((String)item[17]);
            temp.setTotalPosWeighted(item[18] != null ? ((Number) item[18]).longValue() : 0L);
            temp.setTotalWeighted(item[19] != null ? ((Number) item[19]).longValue() : 0L);
            temp.setPcntMaxWeighted((BigDecimal) item[20]);
            temp.setCritCodeOrder(item[21] != null ? ((Number) item[21]).longValue() : 0L);
            temp.setCritSn(item[22] != null ? ((Number) item[22]).longValue() : 0L);
            temp.setCritGroupOrder(item[23] != null ? ((Number) item[23]).longValue() : 0L);  
            temp.setCaNumber((String)item[24]);
            response.add(temp);
        }
        
        return response;
      }
    
    public List<Long> auditCompletionAmsnGroupReport(AuditCompletionReportDTO req, String group, List<String> businessUnitList, String loginId){
        
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE \n" +
                " FROM  AM_RECORD \n" +
                " LEFT JOIN AM_RESULT ON  (AM_RECORD.AMSN=AM_RESULT.AMSN)  AND  (AM_RECORD.BUSINESS_UNIT=AM_RESULT.BUSINESS_UNIT) \n" +
                " LEFT JOIN AM_PF_CODES ON  (AM_RESULT.PF_CODE=AM_PF_CODES.PF_CODE)  AND  (AM_RESULT.BUSINESS_UNIT=AM_PF_CODES.BUSINESS_UNIT) \n");

        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN AND AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT \n");
        }

        sql.append(" WHERE 1=1 \n" +
                " AND AM_RECORD.BUSINESS_UNIT in :businessUnitList \n" +
                " AND AM_RECORD.AUDIT_TYPE in :auditType \n");
        //add in query parameters     
        sql.append(setAmCompletionQuery(req));
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ( SUBSTR(am_record.Project,1,25)  not in (select  SUBSTR(PROJECT,1,25) \n"); 
        } else {
            sql.append(" AND ( SUBSTRING(am_record.Project,1,25)  not in (select  SUBSTRING(PROJECT,1,25) \n");
        }        
        sql.append(" from G_PROJECT_ID_REL WHERE  ( LOGINID = :loginId ) \n" +
                " AND (BUSINESS_UNIT in :businessUnitList))) \n" +
                " AND (AM_RECORD.DATE_COMPLETED is not null) \n" +
                " AND (AM_PF_CODES.PF_CODE_STATUS = 'P'  or \n" +
                " AM_PF_CODES.PF_CODE_STATUS = 'F' ) \n" +
                " AND (AM_RECORD.AUDIT_STATUS = 'C') \n" +
                " AND (AM_RECORD.R_STATUS = 'A') \n");
        
        if(req.getGroupBy().equals("A")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.AUDIT_TYPE = :group \n"); 
            } else {
                sql.append(" AND AM_RECORD.AUDIT_TYPE IS NULL \n"); 
            }
        }
        
        if(req.getGroupBy().equals("L")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append("AND AM_RECORD.LOCATION = :group \n");
            } else {
                sql.append("AND AM_RECORD.LOCATION IS NULL \n");
            } 
        }
        
        if(req.getGroupBy().equals("T")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.ASSIGNED_TO = :group \n");
            } else {
                sql.append(" AND AM_RECORD.ASSIGNED_TO IS NULL \n");
            }  
        }
        
        if(req.getGroupBy().equals("B")){
            if(!StringHelper.isNullorEmpty(group)){
                sql.append(" AND AM_RECORD.INSP_BY = :group \n"); 
            } else {
                sql.append(" AND AM_RECORD.INSP_BY IS NULL \n"); 
            }
        }
              
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("auditType", req.getAuditType());
        query.setParameter("loginId", loginId);
        if(!StringHelper.isNullorEmpty(group)){
            query.setParameter("group", group);   
        } 
        if(req.getToDate() != null){
            query.setParameter("dateTo", req.getToDate());
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", req.getFromDate());
        }  
        List<Object[]> queryResponse = query.list();
        List<Long> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            response.add(((BigDecimal) item[0]).longValue());
        }
        return response;
    }
    
    public List<AuditCompletionDetailGroupsDTO> auditCompletionAuditsReport(AuditCompletionReportDTO req, String businessUnit,
                                                List<String> businessUnitList, String loginId, boolean activeBySiteCode){
        
        StringBuilder sql = new StringBuilder(512);
        if(req.getGroupBy().equals("A")){
          sql.append(" SELECT AM_RECORD.AUDIT_TYPE, count(DISTINCT AM_RECORD.AMSN) \n");  
        }
        
        if(req.getGroupBy().equals("L")){
          sql.append(" SELECT AM_RECORD.LOCATION, count(DISTINCT AM_RECORD.AMSN) \n");    
        }
        
        if(req.getGroupBy().equals("T")){
          sql.append(" SELECT AM_RECORD.ASSIGNED_TO, count(DISTINCT AM_RECORD.AMSN) \n");   
        }
        
        if(req.getGroupBy().equals("B")){
          sql.append(" SELECT AM_RECORD.INSP_BY, count(DISTINCT AM_RECORD.AMSN) \n");   
        }
        
        sql.append(" FROM  AM_RECORD \n" +
                " LEFT JOIN AM_RESULT ON  (AM_RECORD.AMSN=AM_RESULT.AMSN)  AND  (AM_RECORD.BUSINESS_UNIT=AM_RESULT.BUSINESS_UNIT) \n");
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN AND AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT \n");
        }
        
        sql.append(" WHERE 1=1 \n" +
                " AND AM_RECORD.BUSINESS_UNIT = :businessUnit \n" +
                " AND AM_RECORD.AUDIT_TYPE in :auditType \n");
                
        //add in query parameters     
        sql.append(setAmCompletionQuery(req));
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ( SUBSTR(am_record.Project,1,25)  not in (select  SUBSTR(PROJECT,1,25) \n");
        } else {
            sql.append(" AND ( SUBSTRING(am_record.Project,1,25)  not in (select  SUBSTRING(PROJECT,1,25) \n");
        }
        sql.append(" from G_PROJECT_ID_REL WHERE  ( LOGINID = :loginId ) \n" +
                " AND (BUSINESS_UNIT = :businessUnit))) \n" +
                " AND (AM_RECORD.DATE_COMPLETED is not null) \n" +
                " AND AM_RESULT.PF_CODE IN (SELECT PF_CODE FROM AM_PF_CODES WHERE (PF_CODE_STATUS = 'P'  or PF_CODE_STATUS = 'F') AND BUSINESS_UNIT IN (:businessUnitList)) \n" +
                " AND (AM_RECORD.AUDIT_STATUS = 'C') \n" +
                " AND (AM_RECORD.R_STATUS = 'A') \n");

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "AM_RECORD", "SUPPLIER", "SITE_CODE", activeBySiteCode));


        if(req.getGroupBy().equals("A")){
          sql.append(" GROUP BY  AM_RECORD.AUDIT_TYPE \n");  
        }
        
        if(req.getGroupBy().equals("L")){
          sql.append(" GROUP BY  AM_RECORD.LOCATION \n");  
        }
        
        if(req.getGroupBy().equals("T")){
          sql.append(" GROUP BY  AM_RECORD.ASSIGNED_TO \n");  
        }
        
        if(req.getGroupBy().equals("B")){
          sql.append(" GROUP BY  AM_RECORD.INSP_BY \n");  
        }
           
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("auditType", req.getAuditType());
        query.setParameter("loginId", loginId);
        if(req.getToDate() != null){
            query.setParameter("dateTo", DateUtils.truncate(dateUtils.addDay(req.getToDate(), 1)));
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", DateUtils.truncate(req.getFromDate()));
        }
        List<Object[]> queryResponse = query.list();
        List<AuditCompletionDetailGroupsDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            AuditCompletionDetailGroupsDTO temp = new AuditCompletionDetailGroupsDTO();
            temp.setGroupBy((String)item[0]);
            temp.setCount(((Number) item[1]).longValue());
            response.add(temp);
        }
        
        return response;
      }
    
    private String setAmCompletionQuery(AuditCompletionReportDTO req){
        
        StringBuilder sql = new StringBuilder(512);
        
        if(req.getAmSn() != null){
            sql.append("and AM_RECORD.AMSN = " + req.getAmSn() + " \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
           if(req.getSupplier().contains("_") || req.getSupplier().contains("%"))
           {
               sql.append("and AM_RECORD.SUPPLIER LIKE '" + req.getSupplier() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SUPPLIER = '" + req.getSupplier() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getLocation())){
           if(req.getLocation().contains("_") || req.getLocation().contains("%"))
           {
               sql.append("and AM_RECORD.LOCATION LIKE '" + req.getLocation() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.LOCATION = '" + req.getLocation() + "' \n");
           }
        }

        if(!StringHelper.isNullorEmpty(req.getProject())){
           if(req.getProject().contains("_") || req.getProject().contains("%"))
           {
               sql.append("and AM_RECORD.PROJECT LIKE '" + req.getProject() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.PROJECT = '" + req.getProject() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
           if(req.getFactoryCode().contains("_") || req.getFactoryCode().contains("%"))
           {
               sql.append("and AM_RECORD.FACTORY_CODE LIKE '" + req.getFactoryCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.FACTORY_CODE = '" + req.getFactoryCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())){
           if(req.getAssignedTo().contains("_") || req.getAssignedTo().contains("%"))
           {
               sql.append("and AM_RECORD.ASSIGNED_TO LIKE '" + req.getAssignedTo() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.ASSIGNED_TO = '" + req.getAssignedTo() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getToBeAudited())){
           if(req.getToBeAudited().contains("_") || req.getToBeAudited().contains("%"))
           {
               sql.append("and AM_RECORD.TO_BE_AUDITED LIKE '" + req.getToBeAudited() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.TO_BE_AUDITED = '" + req.getToBeAudited() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
           if(req.getProcessCode().contains("_") || req.getProcessCode().contains("%"))
           {
               sql.append("AND (SELECT COUNT(*) FROM AM_AUDIT_TO_PROC WHERE AM_AUDIT_TO_PROC.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PROC.PROCESS_CODE LIKE '" + req.getProcessCode() + "') > 0 \n");
           }
           else{
               sql.append("AND (SELECT COUNT(*) FROM AM_AUDIT_TO_PROC WHERE AM_AUDIT_TO_PROC.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PROC.PROCESS_CODE = '" + req.getProcessCode() + "') > 0 \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
           if(req.getProgramCode().contains("_") || req.getProgramCode().contains("%"))
           {
               sql.append("and AM_RECORD.PROGRAM_CODE LIKE '" + req.getProgramCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.PROGRAM_CODE = '" + req.getProgramCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
           if(req.getSiteCode().contains("_") || req.getSiteCode().contains("%"))
           {
               sql.append("and AM_RECORD.SITE_CODE LIKE '" + req.getSiteCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SITE_CODE = '" + req.getSiteCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
           if(req.getPartNumber().contains("_") || req.getPartNumber().contains("%"))
           {
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER LIKE '" + req.getPartNumber() + "' \n");
           }
           else{
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER = '" + req.getPartNumber() + "' \n");
           }
        }

        if(req.getToDate() != null){
            sql.append(" and AM_RECORD.DATE_COMPLETED < :dateTo \n");
        }
        if(req.getFromDate() != null){
            sql.append(" and AM_RECORD.DATE_COMPLETED > :dateFrom \n");
        }
        
        return sql.toString();
    }
    
    public List<auditScheduleDataDTO> auditScheduleReport(AuditScheduleReportRequestDTO req, List<String> businessUnitList,
                                                          String loginId, GBusinessUnit buInfo, boolean activeBySiteCode) {
        
        StringBuilder sql = new StringBuilder(512);

        sql.append(" SELECT  AM_RECORD.SUPPLIER, \n" +
                " AM_RECORD.SITE_CODE,  AM_RECORD.PROJECT, AM_RECORD.LOCATION, \n" +
                " AM_RECORD.FACTORY_CODE, AM_RECORD.BUSINESS_UNIT, AM_RECORD.PROCESS, \n" +
                " AM_RECORD.ASSIGNED_TO, AM_RECORD.R_STATUS, \n" +
                " AM_RECORD.AMSN,AM_RECORD.AUDIT_TYPE,AM_RECORD.SCHEDULED_DATE, \n" +
                " G_VENDOR.V_NAME,  AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, \n" +
                " AM_RECORD.AUDIT_STATUS FROM  AM_RECORD LEFT JOIN \n" +
                " G_VENDOR ON  (AM_RECORD.SUPPLIER=G_VENDOR.V_NUMBER)  AND \n" +
                " (G_VENDOR.BUSINESS_UNIT IN :businessUnitList)");
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN AND AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT \n");
        }

        if (!StringHelper.isNullorEmpty(req.getExcludeSupplier())) {
            getExcludedSupplierSql(sql, buInfo);
        }
        
        sql.append(" WHERE 1=1 \n" +
                " and AM_RECORD.AUDIT_STATUS IN :auditStatus \n" +
                " and ( (AM_RECORD.R_STATUS = 'A')) \n" +
                " AND (AM_RECORD.BUSINESS_UNIT IN :businessUnitList) \n" +
                " AND  AM_RECORD.AUDIT_TYPE IN :auditType \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ( SUBSTR(am_record.Project,1,25)  not in (select  SUBSTR(PROJECT,1,25) from \n");
        } else {
            sql.append(" AND ( SUBSTRING(am_record.Project,1,25)  not in (select  SUBSTRING(PROJECT,1,25) from \n");
        }
        sql.append(" G_PROJECT_ID_REL WHERE  (LOGINID = :loginId) \n" +
            " AND (BUSINESS_UNIT IN :businessUnitList)) ) \n");
        
        if(req.getAmSn() != null){
            sql.append("and AM_RECORD.AMSN = " + req.getAmSn() + " \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
           if(req.getSupplier().contains("_") || req.getSupplier().contains("%"))
           {
               sql.append("and AM_RECORD.SUPPLIER LIKE '" + req.getSupplier() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SUPPLIER = '" + req.getSupplier() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getLocation())){
           if(req.getLocation().contains("_") || req.getLocation().contains("%"))
           {
               sql.append("and AM_RECORD.LOCATION LIKE '" + req.getLocation() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.LOCATION = '" + req.getLocation() + "' \n");
           }
        }

        if(!StringHelper.isNullorEmpty(req.getProject())){
           if(req.getProject().contains("_") || req.getProject().contains("%"))
           {
               sql.append("and AM_RECORD.PROJECT LIKE '" + req.getProject() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.PROJECT = '" + req.getProject() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
           if(req.getFactoryCode().contains("_") || req.getFactoryCode().contains("%"))
           {
               sql.append("and AM_RECORD.FACTORY_CODE LIKE '" + req.getFactoryCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.FACTORY_CODE = '" + req.getFactoryCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())){
           if(req.getAssignedTo().contains("_") || req.getAssignedTo().contains("%"))
           {
               sql.append("and AM_RECORD.ASSIGNED_TO LIKE '" + req.getAssignedTo() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.ASSIGNED_TO = '" + req.getAssignedTo() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getToBeAudited())){
           if(req.getToBeAudited().contains("_") || req.getToBeAudited().contains("%"))
           {
               sql.append("and AM_RECORD.TO_BE_AUDITED LIKE '" + req.getToBeAudited() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.TO_BE_AUDITED = '" + req.getToBeAudited() + "' \n");
           }
        }

        if (!StringHelper.isNullorEmpty(req.getProcessCode())) {
            sql.append("AND (SELECT COUNT(*) FROM AM_AUDIT_TO_PROC WHERE AM_AUDIT_TO_PROC.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PROC.PROCESS_CODE LIKE '" + req.getProcessCode() + "') > 0 \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
           if(req.getProgramCode().contains("_") || req.getProgramCode().contains("%"))
           {
               sql.append("and AM_RECORD.PROGRAM_CODE LIKE '" + req.getProgramCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.PROGRAM_CODE = '" + req.getProgramCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
           if(req.getSiteCode().contains("_") || req.getSiteCode().contains("%"))
           {
               sql.append("and AM_RECORD.SITE_CODE LIKE '" + req.getSiteCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SITE_CODE = '" + req.getSiteCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
           if(req.getPartNumber().contains("_") || req.getPartNumber().contains("%"))
           {
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER LIKE '" + req.getPartNumber() + "' \n");
           }
           else{
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER = '" + req.getPartNumber() + "' \n");
           }
        }
        
        if(req.getToDate() != null){
            sql.append(" and AM_RECORD.SCHEDULED_DATE < :dateTo \n");
        }
        
        if(req.getFromDate() != null){
            sql.append(" and AM_RECORD.SCHEDULED_DATE > :dateFrom \n");
        }

        if (!StringHelper.isNullorEmpty(req.getExcludeSupplier())) {
            sql.append(" and SR_STAT.NEW_STATUS <> :excludeStatus \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "AM_RECORD", "SUPPLIER", "SITE_CODE", activeBySiteCode));

        if(req.getGroupBy().equals("A")){
            sql.append(" ORDER BY AM_RECORD.AUDIT_TYPE , AM_RECORD.AMSN \n");
        }
        if(req.getGroupBy().equals("D")){
            sql.append(" ORDER BY AM_RECORD.SCHEDULED_DATE , AM_RECORD.AMSN \n");
        }
        if(req.getGroupBy().equals("T")){
            sql.append(" ORDER BY AM_RECORD.ASSIGNED_TO , AM_RECORD.AMSN \n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("auditType", req.getAuditType());
        query.setParameter("loginId", loginId);
        query.setParameterList("auditStatus", req.getAuditStatus());
        if(req.getToDate() != null){
            query.setParameter("dateTo", req.getToDate());
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", req.getFromDate());
        }
        if (!StringHelper.isNullorEmpty(req.getExcludeSupplier())) {
            query.setParameter("excludeStatus", req.getExcludeSupplier());
            if (!"T".equals(buInfo.getActivateSupplierBySiteCode())) {
                String defaultSiteCode = null;
                if (StringHelper.isNullorEmpty(buInfo.getDefaultSiteCode())) {
                    defaultSiteCode = "N/A";
                } else {
                    defaultSiteCode = buInfo.getDefaultSiteCode();
                }
                query.setParameter("defaultSiteCode", defaultSiteCode);
            }
        }

        List<Object[]> queryResponse = query.list();
        List<auditScheduleDataDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            auditScheduleDataDTO temp = new auditScheduleDataDTO();
            temp.setSupplier((String)item[0]);
            temp.setSiteCode((String)item[1]);
            temp.setProject((String)item[2]);
            temp.setLocation((String)item[3]);
            temp.setFactoryCode((String)item[4]);
            temp.setBusinessUnit((String)item[5]);
            temp.setProcess((String)item[6]);
            temp.setAssignedTo((String)item[7]);
            temp.setrStatus((String)item[8]);
            temp.setAmSn(((Number) item[9]).longValue());
            temp.setAuditType((String)item[10]);
            temp.setScheduleDate((Date) item[11]);
            temp.setvName((String)item[12]);
            temp.setDateStarted((Date) item[13]);
            temp.setDateCompleted((Date) item[14]);
            //temp.setAmSn1(((Number) item[15]).longValue());
            temp.setAuditStatus((String)item[15]);
            response.add(temp);
        }
        
        return response;
    }
    
    public List<auditScheduleCalendarDataDTO> auditScheduleCalendarReport(AuditScheduleCalendarReportRequestDTO req,
                                              List<String> businessUnitList, String loginId, boolean activeBySiteCode){
        
        StringBuilder sql = new StringBuilder(512);
        
        sql.append(" SELECT  AM_RECORD.BUSINESS_UNIT, AM_RECORD.AMSN,AM_RECORD.AUDIT_TYPE,AM_RECORD.SCHEDULED_DATE,   \n" +
                " AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED,AM_RECORD.AUDIT_STATUS, CORRECT.CANUMBER, CORRECT.CA_STATUS FROM  AM_RECORD \n");
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN ON AM_RECORD.AMSN = AM_AUDIT_TO_PN.AMSN AND AM_RECORD.BUSINESS_UNIT = AM_AUDIT_TO_PN.BUSINESS_UNIT \n");
        }
        
        sql.append(" LEFT JOIN CORRECT ON CORRECT.MOD_LINK_SN = AM_RECORD.AMSN AND CORRECT.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT AND CORRECT.MOD_LINK_FROM = 'AM' \n");
        
        sql.append(" WHERE 1=1 \n" +
                " and AM_RECORD.AUDIT_STATUS IN :auditStatus \n" +
                " and ( (AM_RECORD.R_STATUS = 'A')) \n" +
                " AND (AM_RECORD.BUSINESS_UNIT IN :businessUnitList) \n" +
                " AND  AM_RECORD.AUDIT_TYPE IN :auditType \n" );
                
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ( SUBSTR(AM_RECORD.PROJECT,1,25)  not in (select  SUBSTR(PROJECT,1,25) from \n"); 
        } else {
            sql.append(" AND ( SUBSTRING(AM_RECORD.PROJECT,1,25)  not in (select  SUBSTRING(PROJECT,1,25) from \n");
        }
        
        sql.append(" G_PROJECT_ID_REL WHERE  (LOGINID = :loginId) \n" +
                " AND (BUSINESS_UNIT IN :businessUnitList)) ) \n");
        if(req.getAmSn() != null){
            sql.append("and AM_RECORD.AMSN = " + req.getAmSn() + " \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
           if(req.getSupplier().contains("_") || req.getSupplier().contains("%"))
           {
               sql.append("and AM_RECORD.SUPPLIER LIKE '" + req.getSupplier() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SUPPLIER = '" + req.getSupplier() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getLocation())){
           if(req.getLocation().contains("_") || req.getLocation().contains("%"))
           {
               sql.append("and AM_RECORD.LOCATION LIKE '" + req.getLocation() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.LOCATION = '" + req.getLocation() + "' \n");
           }
        }

        if(!StringHelper.isNullorEmpty(req.getProject())){
            if(req.getProject().contains("_") || req.getProject().contains("%"))
            {
                sql.append("and AM_RECORD.PROJECT LIKE '" + req.getProject() + "' \n");
            }
            else{
                sql.append("and AM_RECORD.PROJECT = '" + req.getProject() + "' \n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
           if(req.getFactoryCode().contains("_") || req.getFactoryCode().contains("%"))
           {
               sql.append("and AM_RECORD.FACTORY_CODE LIKE '" + req.getFactoryCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.FACTORY_CODE = '" + req.getFactoryCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())){
           if(req.getAssignedTo().contains("_") || req.getAssignedTo().contains("%"))
           {
               sql.append("and AM_RECORD.ASSIGNED_TO LIKE '" + req.getAssignedTo() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.ASSIGNED_TO = '" + req.getAssignedTo() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getToBeAudited())){
           if(req.getToBeAudited().contains("_") || req.getToBeAudited().contains("%"))
           {
               sql.append("and AM_RECORD.TO_BE_AUDITED LIKE '" + req.getToBeAudited() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.TO_BE_AUDITED = '" + req.getToBeAudited() + "' \n");
           }
        }
        
        if (!StringHelper.isNullorEmpty(req.getProcessCode())) {
            sql.append("AND (SELECT COUNT(*) FROM AM_AUDIT_TO_PROC WHERE AM_AUDIT_TO_PROC.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PROC.PROCESS_CODE LIKE '" + req.getProcessCode() + "') > 0 \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
           if(req.getProgramCode().contains("_") || req.getProgramCode().contains("%"))
           {
               sql.append("and AM_RECORD.PROGRAM_CODE LIKE '" + req.getProgramCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.PROGRAM_CODE = '" + req.getProgramCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
           if(req.getSiteCode().contains("_") || req.getSiteCode().contains("%"))
           {
               sql.append("and AM_RECORD.SITE_CODE LIKE '" + req.getSiteCode() + "' \n");
           }
           else{
               sql.append("and AM_RECORD.SITE_CODE = '" + req.getSiteCode() + "' \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
           if(req.getPartNumber().contains("_") || req.getPartNumber().contains("%"))
           {
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER LIKE '" + req.getPartNumber() + "' \n");
           }
           else{
               sql.append("and AM_AUDIT_TO_PN.PART_NUMBER = '" + req.getPartNumber() + "' \n");
           }
        }
        if(req.getToDate() != null){
            sql.append(" and AM_RECORD.SCHEDULED_DATE < :dateTo \n");
        }
        if(req.getFromDate() != null){
            sql.append(" and AM_RECORD.SCHEDULED_DATE > :dateFrom \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "AM_RECORD", "SUPPLIER", "SITE_CODE", activeBySiteCode));

        if(req.getGroupBy().equals("A")){
            sql.append(" ORDER BY AM_RECORD.AUDIT_TYPE , AM_RECORD.AMSN \n");
        }
        if(req.getGroupBy().equals("D")){
            sql.append(" ORDER BY AM_RECORD.SCHEDULED_DATE , AM_RECORD.AMSN \n");
        }
        if(req.getGroupBy().equals("T")){
            sql.append(" ORDER BY AM_RECORD.ASSIGNED_TO , AM_RECORD.AMSN \n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("auditType", req.getAuditType());
        query.setParameter("loginId", loginId);
        query.setParameterList("auditStatus", req.getAuditStatus());
        if(req.getToDate() != null){
            query.setParameter("dateTo", req.getToDate());
        }
        if(req.getFromDate() != null){
            query.setParameter("dateFrom", req.getFromDate());
        }          
        List<Object[]> queryResponse = query.list();
        List<auditScheduleCalendarDataDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            auditScheduleCalendarDataDTO temp = new auditScheduleCalendarDataDTO();
            temp.setBusinessUnit((String)item[0]);
            temp.setAmSn(((Number) item[1]).longValue());
            temp.setAuditType((String)item[2]);
            temp.setScheduleDate((Date) item[3]);
            temp.setDateStarted((Date) item[4]);
            temp.setDateCompleted((Date) item[5]);
            temp.setAuditStatus((String)item[6]);
            temp.setCaNumber((String)item[7]);
            temp.setCaStatus((String)item[8]);
            response.add(temp);
        }
        
        return response;
    }
    
    public void updateCommonCriteria(AmCommCrit commonCrit, boolean isRecordNew, boolean isDeleting, AmCommCrit currentCrit) throws Exception{
        Transaction tx = null;
        ZNextId zNextId = null;
        if(commonCrit.getAmCommCritPk() == 0 && isRecordNew){
            zNextId = getNext("AM_COMM_CRIT", commonCrit.getBusinessUnit(), "CRIT_SN");
            commonCrit.setCritSn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isRecordNew){
                session.save(commonCrit); 
            }
            else if(isDeleting){
                session.update(commonCrit); 
            }
            else{
                commonCrit.setAmCommCritPk(0);
                currentCrit.setRStatus("I");
                session.update(currentCrit); 
                session.save(commonCrit); 
            }

            tx.commit(); 
            session.close(); 
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            throw e; 
        } 
    }
    
    public List<AmCommCrit> getAmCommonCriteriaHist(Long critSn, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ,"critSn", critSn));
        List<AmCommCrit> critList = queryList(AmCommCrit.class, conditions);
        return critList;
    }
    
    public List<AmCriteria> getAmSpecificCriteriaHist(Long critSn, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ,"critSn", critSn));
        List<AmCriteria> critList = queryList(AmCriteria.class, conditions);
        return critList;
    }
    
    public List<AmCriteria> getAmSpecificCriteriaList(String critCode, String partNumber, String supplier, String siteCode, String location, String auditType, String orderBy, String rStatus, List<String> businessUnitList, String processCode) {
        
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT ct.AUDIT_TYPE, ");
        sql.append("ct.SUPPLIER, ");
        sql.append("ct.PROCESS_CODE, ");
        sql.append("ct.LOCATION, ");
        sql.append("ct.PART_NUMBER, ");
        sql.append("ct.CRIT_SN, ");
        sql.append("ct.CRIT_CODE, ");
        sql.append("ct.CRIT_DESC, ");
        sql.append("ct.CRIT_REV, ");
        sql.append("ct.CRIT_DATE, ");
        sql.append("ct.CRIT_CODE_ORDER, ");
        sql.append("ct.WHO_MODIFIED, ");
        sql.append("ct.SKILL_LEVEL, ");
        sql.append("ct.INST_MTSN, ");
        sql.append("ct.MIN_SCORE, ");
        sql.append("ct.MAX_SCORE, ");
        sql.append("ct.WEIGHT, ");
        sql.append("ct.PASS_FAIL_REQUIRED, ");
        sql.append("ct.R_STATUS, ");
        sql.append("ct.ATTACHMENT_GRP, ");
        sql.append("ct.BUSINESS_UNIT, ");
        sql.append("ct.ATTACHMENT_GRP_TEMPLATE, ");
        sql.append("ct.SITE_CODE, ");
        sql.append("ct.AM_CRITERIA_PK ");
        sql.append(" FROM AM_CRITERIA ct \n");
        sql.append(" INNER JOIN \n");
        sql.append("       (SELECT CRIT_SN, MAX(CRIT_REV) as maxRev, BUSINESS_UNIT \n");
        sql.append("       FROM AM_CRITERIA \n");
        sql.append("       GROUP BY CRIT_SN, BUSINESS_UNIT) mx \n");
        sql.append(" ON ct.CRIT_SN = mx.CRIT_SN AND ct.BUSINESS_UNIT = mx.BUSINESS_UNIT AND ct.CRIT_REV = mx.maxRev \n");
        sql.append(" WHERE 1=1 \n");
        sql.append(" AND ct.BUSINESS_UNIT IN :businessUnitList \n");
        
        if(!StringHelper.isNullorEmpty(critCode)){
           if(critCode.contains("_") || critCode.contains("%"))
           {
               sql.append("and ct.CRIT_CODE LIKE :critCode \n");
           }
           else{
               sql.append("and ct.CRIT_CODE = :critCode \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(partNumber)){
           if(partNumber.contains("_") || partNumber.contains("%"))
           {
               sql.append("and ct.PART_NUMBER LIKE :partNumber \n");
           }
           else{
               sql.append("and ct.PART_NUMBER = :partNumber \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(supplier)){
           if(supplier.contains("_") || supplier.contains("%"))
           {
               sql.append("and ct.SUPPLIER LIKE :supplier \n");
           }
           else{
               sql.append("and ct.SUPPLIER = :supplier \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(siteCode)){
           if(siteCode.contains("_") || siteCode.contains("%"))
           {
               sql.append("and ct.SITE_CODE LIKE :siteCode \n");
           }
           else{
               sql.append("and ct.SITE_CODE = :siteCode \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(location)){
           if(location.contains("_") || location.contains("%"))
           {
               sql.append("and ct.LOCATION LIKE :location \n");
           }
           else{
               sql.append("and ct.LOCATION = :location \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(auditType)){
           if(auditType.contains("_") || auditType.contains("%"))
           {
               sql.append("and ct.AUDIT_TYPE LIKE :auditType \n");
           }
           else{
               sql.append("and ct.AUDIT_TYPE = :auditType \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(rStatus)){
           sql.append("and ct.R_STATUS = :rStatus \n");
        }
        
        if("A".equals(orderBy)){
            sql.append("ORDER BY ct.AUDIT_TYPE \n");
        }
        if("S".equals(orderBy)){
            sql.append("ORDER BY ct.SUPPLIER \n");
        }
        if("M".equals(orderBy)){
            sql.append("ORDER BY ct.SITE_CODE \n");
        }

        if(!StringHelper.isNullorEmpty(processCode)){
            if(processCode.contains("_") || processCode.contains("%"))
            {
                sql.append("and ct.PROCESS_CODE LIKE :processCode \n");
            }
            else{
                sql.append("and ct.PROCESS_CODE = :processCode \n");
            }
        }
        
 
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!StringHelper.isNullorEmpty(critCode)){
           query.setParameter("critCode", critCode);
        }
        
        if(!StringHelper.isNullorEmpty(partNumber)){
           query.setParameter("partNumber", partNumber);
        }
        
        if(!StringHelper.isNullorEmpty(supplier)){
           query.setParameter("supplier", supplier);
        }
        
        if(!StringHelper.isNullorEmpty(siteCode)){
           query.setParameter("siteCode", siteCode);
        }
        
        if(!StringHelper.isNullorEmpty(location)){
           query.setParameter("location", location);
        }
        
        if(!StringHelper.isNullorEmpty(auditType)){
           query.setParameter("auditType", auditType);
        }
        
        if(!StringHelper.isNullorEmpty(rStatus)){
           query.setParameter("rStatus", rStatus);
        }

        query.setParameterList("businessUnitList", businessUnitList);

        if(!StringHelper.isNullorEmpty(processCode)){
            query.setParameter("processCode", processCode);
        }
        
        List<Object[]> queryResponse = query.list();
        List<AmCriteria> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            AmCriteria temp = new AmCriteria();
            temp.setAuditType((String)item[0]);
            temp.setSupplier((String)item[1]);
            temp.setProcessCode((String)item[2]);
            temp.setLocation((String)item[3]);
            temp.setPartNumber((String)item[4]);
            temp.setCritSn(((Number) item[5]).longValue());
            temp.setCritCode((String)item[6]);
            temp.setCritDesc((String)item[7]);
            temp.setCritRev(((Number) item[8]).longValue());
            temp.setCritDate((Date)item[9]);
            if(item[10] != null){
                temp.setCritCodeOrder(((Number) item[10]).longValue());
            }
            temp.setWhoModified((String)item[11]);
            temp.setSkillLevel((String)item[12]);
            if(item[13] != null){
                temp.setInstMtsn(((Number) item[13]).longValue());
            }
            temp.setMinScore(((BigDecimal) item[14]));
            temp.setMaxScore(((BigDecimal) item[15]));
            temp.setWeight(((BigDecimal) item[16]));
            temp.setPassFailRequired((String)item[17]);
            temp.setRStatus((String)item[18]);
            temp.setAttachmentGrp(((Number) item[19]).longValue());
            temp.setBusinessUnit((String)item[20]);
            temp.setAttachmentGrpTemplate(((Number) item[21]).longValue());
            temp.setSiteCode((String)item[22]);
            temp.setAmCriteriaPk(((Number) item[23]).longValue());
            response.add(temp);
        }
        return response;
    }
    
    public AmCriteria getAmSpecificCriteria(String critCode, String partNumber, String supplier, String siteCode, String location, String auditType, List<String> businessUnitList, String processCode) {
        
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT ct.AUDIT_TYPE, ");
        sql.append("ct.SUPPLIER, ");
        sql.append("ct.PROCESS_CODE, ");
        sql.append("ct.LOCATION, ");
        sql.append("ct.PART_NUMBER, ");
        sql.append("ct.CRIT_SN, ");
        sql.append("ct.CRIT_CODE, ");
        sql.append("ct.CRIT_DESC, ");
        sql.append("ct.CRIT_REV, ");
        sql.append("ct.CRIT_DATE, ");
        sql.append("ct.CRIT_CODE_ORDER, ");
        sql.append("ct.WHO_MODIFIED, ");
        sql.append("ct.SKILL_LEVEL, ");
        sql.append("ct.INST_MTSN, ");
        sql.append("ct.MIN_SCORE, ");
        sql.append("ct.MAX_SCORE, ");
        sql.append("ct.WEIGHT, ");
        sql.append("ct.PASS_FAIL_REQUIRED, ");
        sql.append("ct.R_STATUS, ");
        sql.append("ct.ATTACHMENT_GRP, ");
        sql.append("ct.BUSINESS_UNIT, ");
        sql.append("ct.ATTACHMENT_GRP_TEMPLATE, ");
        sql.append("ct.SITE_CODE, ");
        sql.append("ct.AM_CRITERIA_PK ");
        sql.append(" FROM AM_CRITERIA ct \n");
        sql.append(" INNER JOIN \n");
        sql.append("       (SELECT CRIT_SN, MAX(CRIT_REV) as maxRev, BUSINESS_UNIT \n");
        sql.append("       FROM AM_CRITERIA \n");
        sql.append("       GROUP BY CRIT_SN, BUSINESS_UNIT) mx \n");
        sql.append(" ON ct.CRIT_SN = mx.CRIT_SN AND ct.BUSINESS_UNIT = mx.BUSINESS_UNIT AND ct.CRIT_REV = mx.maxRev \n");
        sql.append(" WHERE 1=1 \n");
        sql.append(" AND ct.BUSINESS_UNIT IN :businessUnitList \n");
        
        if(!StringHelper.isNullorEmpty(critCode)){
           if(critCode.contains("_") || critCode.contains("%"))
           {
               sql.append("and ct.CRIT_CODE LIKE :critCode \n");
           }
           else{
               sql.append("and ct.CRIT_CODE = :critCode \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(partNumber)){
           if(partNumber.contains("_") || partNumber.contains("%"))
           {
               sql.append("and ct.PART_NUMBER LIKE :partNumber \n");
           }
           else{
               sql.append("and ct.PART_NUMBER = :partNumber \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(supplier)){
           if(supplier.contains("_") || supplier.contains("%"))
           {
               sql.append("and ct.SUPPLIER LIKE :supplier \n");
           }
           else{
               sql.append("and ct.SUPPLIER = :supplier \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(siteCode)){
           if(siteCode.contains("_") || siteCode.contains("%"))
           {
               sql.append("and ct.SITE_CODE LIKE :siteCode \n");
           }
           else{
               sql.append("and ct.SITE_CODE = :siteCode \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(location)){
           if(location.contains("_") || location.contains("%"))
           {
               sql.append("and ct.LOCATION LIKE :location \n");
           }
           else{
               sql.append("and ct.LOCATION = :location \n");
           }
        }
        
        if(!StringHelper.isNullorEmpty(auditType)){
           if(auditType.contains("_") || auditType.contains("%"))
           {
               sql.append("and ct.AUDIT_TYPE LIKE :auditType \n");
           }
           else{
               sql.append("and ct.AUDIT_TYPE = :auditType \n");
           }
        }

        if(!StringHelper.isNullorEmpty(processCode)){
            if(processCode.contains("_") || processCode.contains("%"))
            {
                sql.append("and ct.PROCESS_CODE LIKE :processCode \n");
            }
            else{
                sql.append("and ct.PROCESS_CODE = :processCode \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!StringHelper.isNullorEmpty(critCode)){
           query.setParameter("critCode", critCode);
        }
        
        if(!StringHelper.isNullorEmpty(partNumber)){
           query.setParameter("partNumber", partNumber);
        }
        
        if(!StringHelper.isNullorEmpty(supplier)){
           query.setParameter("supplier", supplier);
        }
        
        if(!StringHelper.isNullorEmpty(siteCode)){
           query.setParameter("siteCode", siteCode);
        }
        
        if(!StringHelper.isNullorEmpty(location)){
           query.setParameter("location", location);
        }
        
        if(!StringHelper.isNullorEmpty(auditType)){
           query.setParameter("auditType", auditType);
        }

        if(!StringHelper.isNullorEmpty(processCode)){
            query.setParameter("processCode", processCode);
        }
        
        query.setParameterList("businessUnitList", businessUnitList);        
        
        List<Object[]> queryResponse = query.list();
        AmCriteria response = new AmCriteria();
        for (Object item[] : queryResponse) {
            response.setAuditType((String)item[0]);
            response.setSupplier((String)item[1]);
            response.setProcessCode((String)item[2]);
            response.setLocation((String)item[3]);
            response.setPartNumber((String)item[4]);
            response.setCritSn(((Number) item[5]).longValue());
            response.setCritCode((String)item[6]);
            response.setCritDesc((String)item[7]);
            response.setCritRev(((Number) item[8]).longValue());
            response.setCritDate((Date)item[9]);
            if(item[10] != null){
                response.setCritCodeOrder(((Number) item[10]).longValue());
            }
            response.setWhoModified((String)item[11]);
            response.setSkillLevel((String)item[12]);
            if(item[13] != null){
                response.setInstMtsn(((Number) item[13]).longValue());
            }
            response.setMinScore(((BigDecimal) item[14]));
            response.setMaxScore(((BigDecimal) item[15]));
            response.setWeight(((BigDecimal) item[16]));
            response.setPassFailRequired((String)item[17]);
            response.setRStatus((String)item[18]);
            response.setAttachmentGrp(((Number) item[19]).longValue());
            response.setBusinessUnit((String)item[20]);
            response.setAttachmentGrpTemplate(((Number) item[21]).longValue());
            response.setSiteCode((String)item[22]);
            response.setAmCriteriaPk(((Number) item[23]).longValue());   
        }
        return response;
    }
    
    public void updateSpecificCriteria(AmCriteria specificCrit, boolean isRecordNew, boolean isDeleting, AmCriteria currentCrit) throws Exception{
        Transaction tx = null;
        ZNextId zNextId = null;
        if(specificCrit.getAmCriteriaPk() == 0 && isRecordNew){
            zNextId = getNext("AM_CRITERIA", specificCrit.getBusinessUnit(), "CRIT_SN");
            specificCrit.setCritSn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isRecordNew){
                session.save(specificCrit); 
            }
            else if(isDeleting){
                session.update(specificCrit); 
            }
            else{
                specificCrit.setAmCriteriaPk(0);
                currentCrit.setRStatus("I");
                session.update(currentCrit); 
                session.save(specificCrit); 
            }

            tx.commit(); 
            session.close(); 
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            throw e; 
        } 
    }
    
    public void updateAmType(AmType amType, boolean isRecordNew, boolean isDeleting, AmType currentType) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isRecordNew){
                session.save(amType); 
            }
            else if(isDeleting){
                session.update(amType); 
            }
            else{
                amType.setAmTypePk(0);
                amType.getAmTypeExt().setAmTypePk(0);
                currentType.setRStatus("I");
                session.update(currentType); 
                session.save(amType); 
            }

            tx.commit(); 
            session.close(); 
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            throw e; 
        } 
    }
    
    public List<AmTypeCaTypeRel> getAmTypeToCaTypeList(String amType, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"amType", amType));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<AmTypeCaTypeRel> rel =  queryList(AmTypeCaTypeRel.class, conditions);
        return rel; 
    }

    public AmTypeCaTypeRel getAmTypeCaType(String amType, String caType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "amType", amType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(AmTypeCaTypeRel.class, conditions);
    }
    
    public List<AuditFindFormDTO> getAuditListForFindForm(AuditFindFormRequestDTO request, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append("SELECT AM_RECORD.AM_RECORD_PK, AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE, AM_RECORD.SUPPLIER, AM_RECORD.FACTORY_CODE,\n");
        sql.append(" AM_RECORD.LOCATION, AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, AM_RECORD.DATE_MODIFIED, AM_RECORD.CUSTOMER_NUMBER,\n");
        sql.append(" AM_RECORD.PROGRAM_CODE, AM_RECORD.PROJECT, AM_RECORD.SITE_CODE FROM AM_RECORD AM_RECORD\n");
        
        if(!StringHelper.isNullorEmpty(request.getPartNumber())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PN AM_AUDIT_TO_PN ON (AM_RECORD.AMSN=AM_AUDIT_TO_PN.AMSN)\n");
            sql.append(" AND (AM_RECORD.BUSINESS_UNIT= AM_AUDIT_TO_PN.BUSINESS_UNIT)\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getCommRefNumb())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_COMM AM_AUDIT_TO_COMM ON (AM_RECORD.AMSN=AM_AUDIT_TO_COMM.AMSN)\n");
            sql.append(" AND (AM_RECORD.BUSINESS_UNIT=AM_AUDIT_TO_COMM.BUSINESS_UNIT)\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getPartGroup())){
            sql.append(" LEFT JOIN AM_AUDIT_TO_PGRP AM_AUDIT_TO_PGRP ON (AM_RECORD.AMSN=AM_AUDIT_TO_PGRP.AMSN)\n");
            sql.append(" AND (AM_RECORD.BUSINESS_UNIT=AM_AUDIT_TO_PGRP.BUSINESS_UNIT)\n");
        }
        
        sql.append(" WHERE\n");
        sql.append(" AM_RECORD.R_STATUS = 'A'\n");
        sql.append(" AND AM_RECORD.BUSINESS_UNIT IN ( :businessUnitList )\n");
        
        if(request.getAmsn() != 0){
            sql.append(" AND AM_RECORD.AMSN = :amsn\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getSupplier())){
            sql.append(" AND AM_RECORD.SUPPLIER = :supplier\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getFactoryCode())){
            sql.append(" AND AM_RECORD.FACTORY_CODE = :factoryCode\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getLocation())){
            sql.append(" AND AM_RECORD.LOCATION = :location\n");
        }
        
        if(request.getDateStartedFrom() != null){
            sql.append(" AND AM_RECORD.DATE_STARTED >= :dateStartedFrom\n");
        }
        
        if(request.getDateStartedTo() != null){
            sql.append(" AND AM_RECORD.DATE_STARTED < :dateStartedTo\n");
        }
        
        if(request.getDateCompletedFrom() != null){
            sql.append(" AND AM_RECORD.DATE_COMPLETED >= :dateCompletedFrom\n");
        }
        
        if(request.getDateCompletedTo() != null){
            sql.append(" AND AM_RECORD.DATE_COMPLETED < :dateCompletedTo\n");
        }
        
        if(request.getDateModifiedFrom() != null){
            sql.append(" AND AM_RECORD.DATE_MODIFIED >= :dateModifiedFrom\n");
        }
        
        if(request.getDateModifiedTo() != null){
            sql.append(" AND AM_RECORD.DATE_MODIFIED < :dateModifiedTo\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())){
            sql.append(" AND AM_RECORD.CUSTOMER_NUMBER = :customerNumber\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getProgramCode())){
            sql.append(" AND AM_RECORD.PROGRAM_CODE = :programCode\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getProject())){
            sql.append(" AND AM_RECORD.PROJECT = :project\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getPartNumber())){
            sql.append(" AND AM_AUDIT_TO_PN.PART_NUMBER = :partNumber\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getCommRefNumb())){
            sql.append(" AND AM_AUDIT_TO_COMM.COMM_REF_NUM = :commRefNumb\n");
        }
        
        if(!StringHelper.isNullorEmpty(request.getPartGroup())){
            sql.append(" AND AM_AUDIT_TO_PGRP.PART_GROUP = :partGroup\n");
        }
        sql.append(" ORDER BY AM_RECORD.AMSN ASC \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnitList", businessUnitList);
        
        if(request.getAmsn() != 0){            
            query.setParameter("amsn", request.getAmsn());
        }
        
        if(!StringHelper.isNullorEmpty(request.getSupplier())){
            query.setParameter("supplier", request.getSupplier());
        }
        
        if(!StringHelper.isNullorEmpty(request.getFactoryCode())){
            query.setParameter("factoryCode", request.getFactoryCode());
        }
        
        if(!StringHelper.isNullorEmpty(request.getLocation())){
            query.setParameter("location", request.getLocation());
        }
        
        if(request.getDateStartedFrom() != null){
            query.setParameter("dateStartedFrom", request.getDateStartedFrom());
        }
        
        if(request.getDateStartedTo() != null){
            query.setParameter("dateStartedTo", request.getDateStartedTo());
        }
        
        if(request.getDateCompletedFrom() != null){
            query.setParameter("dateCompletedFrom", request.getDateCompletedFrom());
        }
        
        if(request.getDateCompletedTo() != null){
            query.setParameter("dateCompletedTo", request.getDateCompletedTo());
        }
        
        if(request.getDateModifiedFrom() != null){
            query.setParameter("dateModifiedFrom", request.getDateModifiedFrom());
        }
        
        if(request.getDateModifiedTo() != null){
            query.setParameter("dateModifiedTo", request.getDateModifiedTo());
        }
        
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())){
            query.setParameter("customerNumber", request.getCustomerNumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getProgramCode())){
            query.setParameter("programCode", request.getProgramCode());
        }
        
        if(!StringHelper.isNullorEmpty(request.getProject())){
            query.setParameter("project", request.getProject());
        }
        
        if(!StringHelper.isNullorEmpty(request.getPartNumber())){
            query.setParameter("partNumber", request.getPartNumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getCommRefNumb())){
            query.setParameter("commRefNumb", request.getCommRefNumb());
        }
        
        if(!StringHelper.isNullorEmpty(request.getPartGroup())){
            query.setParameter("partGroup", request.getPartGroup());
        }
        
        List<Object[]> queryResult = query.list();
        List<AuditFindFormDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            AuditFindFormDTO record = new AuditFindFormDTO(element);
            response.add(record);
        }
        
        return response;
    }
    
    public List<AmEscalationDTO> getEscalationList(String bu, String auditType, Long amsn, Date fromDate, Date toDate,
                                                   Map<String, Set<String>> supplierSiteCodeMap, List<String> editAllowedType, boolean activeBySiteCode) {
        Date fd = null;
        Date td = null;
        if(fromDate != null) {
            fd = DateUtils.truncate(fromDate);
        }
        if(toDate != null) {
            td = DateUtils.endDate(toDate);
        }
        
        StringBuilder sql = new StringBuilder(4096);
        
        sql.append("SELECT AM_RECORD.AM_RECORD_PK, \n");
        sql.append("AM_RECORD.AMSN, \n");
        sql.append("AM_RECORD.BUSINESS_UNIT, \n");
        sql.append("AM_RECORD.AUDIT_STATUS, \n");
        sql.append("AM_RECORD.AUDIT_TYPE, \n");
        sql.append("AM_RECORD.NEXT_ESC_DATE, \n");
        sql.append("AM_RECORD.LAST_ESC_LOGINID \n");
        
        sql.append("FROM AM_RECORD \n");
        sql.append("WHERE AM_RECORD.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND AM_RECORD.R_STATUS = 'A' \n");
        if(amsn != null) {
            sql.append("AND AM_RECORD.AMSN = ").append(amsn.toString()).append(" \n");
        }
        if(StringUtils.isNotEmpty(auditType)) {
            if(auditType.contains("%") || auditType.contains("_")) {
                sql.append("AND AM_RECORD.AUDIT_TYPE LIKE ").append(StringHelper.stringToSQLString(auditType)).append(" \n");
            } else {
                sql.append("AND AM_RECORD.AUDIT_TYPE = ").append(StringHelper.stringToSQLString(auditType)).append(" \n");
            }
        }
        if(!isNull(editAllowedType)) {
            sql.append(" AND AM_RECORD.AUDIT_TYPE IN (:editAllowedType) ");
        }
        
        if(fd != null) {
            sql.append("AND AM_RECORD.NEXT_ESC_DATE >= :fd \n");
        }
        if(td != null) {
            sql.append("AND AM_RECORD.NEXT_ESC_DATE < :td \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "AM_RECORD", "SUPPLIER", "SITE_CODE", activeBySiteCode));

        sql.append("ORDER BY AM_RECORD.AMSN ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", bu);
        if(fd != null) {
            query.setParameter("fd", fd);
        }
        if(td != null) {
            query.setParameter("td", td);
        }

        if(!isNull(editAllowedType)) {
            query.setParameterList("editAllowedType", editAllowedType);
        }
        
        List<Object[]> queryResult = query.list();
        List<AmEscalationDTO> response = new ArrayList();
        for(Object[] item : queryResult) {
            AmEscalationDTO dto = new AmEscalationDTO();
            dto.setAmRecordPk(((BigDecimal)item[0]).longValue());
            dto.setAmsn(((BigDecimal)item[1]).longValue());
            dto.setBusinessUnit((String)item[2]);
            dto.setAuditStatus((String)item[3]);
            dto.setAuditType((String)item[4]);
            if(item[5] != null) {
                dto.setNextEscDate((Date)item[5]);
            }
            dto.setLastEscLoginid((String)item[6]);
            
            response.add(dto);
        }
        
        return response;
    }

    private void getExcludedSupplierSql(StringBuilder sql, GBusinessUnit buInfo) {
        sql.append(" LEFT JOIN SR_STAT_CHANGE SR_STAT ON SR_STAT.SR_STAT_CHANGE_PK in ( \n");
        sql.append(" SELECT max(ss1.SR_STAT_CHANGE_PK) FROM SR_STAT_CHANGE ss1 WHERE ss1.V_NUMBER = AM_RECORD.SUPPLIER AND ss1.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT \n");
        if ("T".equals(buInfo.getActivateSupplierBySiteCode())) {
            sql.append(" AND ss1.SITE_CODE = AM_RECORD.SITE_CODE \n");
        } else {
            sql.append(" AND ss1.SITE_CODE = :defaultSiteCode \n");
        }
        sql.append(" AND ss1.C_DATETIME = (SELECT MAX(ss2.C_DATETIME) FROM SR_STAT_CHANGE ss2 WHERE ss2.V_NUMBER = AM_RECORD.SUPPLIER AND ss2.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT \n");
        if ("T".equals(buInfo.getActivateSupplierBySiteCode())) {
            sql.append(" AND ss2.SITE_CODE = AM_RECORD.SITE_CODE )) \n");
        } else {
            sql.append(" AND ss2.SITE_CODE = :defaultSiteCode )) \n");
        }
    }

    public List<AmType> getAmTypeList(List<String> auditTypeCodes, List<String> businessUnits, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "auditTypeCode", auditTypeCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        List<AmType> amTypeList = queryList(AmType.class, conditions);
        for (AmType amType : amTypeList) {
            if (amType.getAmTypeExt() == null) {
                AmTypeExt ext = new AmTypeExt();
                PropertyHelper.copyProperties(amType, ext);
                amType.setAmTypeExt(ext);
            }
        }
        return amTypeList;
    }

    public List<AmTypeCaTypeRel> getAmTypeToCaTypeList(List<String> auditTypeCodes, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "amType", auditTypeCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(AmTypeCaTypeRel.class, conditions);
    }

    public Map<String, RecordIdentityInfo> getAmTypeHistIdentityInfo(List<String> amTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, AUDIT_TYPE_CODE, BUSINESS_UNIT, MAX(AM_TYPE_KEY) AS TYPEKEY FROM AM_TYPE WHERE AUDIT_TYPE_CODE IN :amTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY AUDIT_TYPE_CODE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("AUDIT_TYPE_CODE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("TYPEKEY", StandardBasicTypes.LONG);
        query.setParameterList("amTypes", amTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for(Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setTypeKey(element[3] == null ? 0L : (Long)element[3]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public void deleteAmTypeCaTypeRels(String amType, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	AM_TYPE_CA_TYPE_REL \n");
        sql.append(" WHERE \n");
        sql.append(" 	AM_TYPE = :amType \n");
        sql.append(" 	AND BUSINESS_UNIT IN :businessUnitList \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("amType", amType);
        query.setParameterList("businessUnitList", businessUnitList);
        query.executeUpdate();
    }
    public List<AmProcessToCrit> getProcessCodeList(List<String> critCodeList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"critCode", critCodeList));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        List<AmProcessToCrit> processCodeList =  queryList(AmProcessToCrit.class, conditions);
        return processCodeList;

    }
    public  List<AmCommToCrit> getCommodityCodeList(List<String> critCodeList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"critCode", critCodeList));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        List<AmCommToCrit> commodityCodeList = queryList(AmCommToCrit.class, conditions);
        return commodityCodeList;
    }

    public List<AmPgrpToCrit> getPartGroupList(List<String> critCodeList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"critCode", critCodeList));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        List<AmPgrpToCrit> partGroupList = queryList(AmPgrpToCrit.class, conditions);
       return partGroupList;
    }

    public List<AmAuditToCrit> getAuditTypeList(List<String> critCodeList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"critCode", critCodeList));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        List<AmAuditToCrit> auditTypeList = queryList(AmAuditToCrit.class, conditions);
        return auditTypeList;
    }

    public AmPfCodes getAmPfCode(String pfCode, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"pfCode", pfCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        AmPfCodes response = querySingle(AmPfCodes.class, conditions);
        return response;
    }
    public List<AmTypeToPfCodeRel> getAmTypeToPfCodeRelList(String amType, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"amType", amType));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<AmTypeToPfCodeRel> rel =  queryList(AmTypeToPfCodeRel.class, conditions);
        return rel;
    }

    public AmTypeToPfCodeRel getAmTypeToPfCodeRel(String amType, String pfCode, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "amType", amType));
        conditions.add(new QueryCondition(ConditionType.EQ, "pfCode", pfCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(AmTypeToPfCodeRel.class, conditions);
    }

    public void updateEnumWithCustomFields(List<SelectDTO> customFieldsAM){
        for(SelectDTO entry: customFieldsAM){
            System.out.println("entry getDbField"+entry.getDbField());
            String[] dbProperties = entry.getDbField().split("\\.");
            System.out.println("entry dbProperties"+dbProperties[0]);
            System.out.println("entry dbProperties"+dbProperties[1]);
            if(dbProperties.length == 2) {
                String dbField = dbProperties[0];
                String dbColumn = dbProperties[1];
                DynamicColumnManager.addDynamicColumn(entry.getDisplayKey(), Map.of("dbName", dbField, "columnName1", dbColumn, "aliasName1", entry.getSelectAs()));
            }
        }

    }


}
