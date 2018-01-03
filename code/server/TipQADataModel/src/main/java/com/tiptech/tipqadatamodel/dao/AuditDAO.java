/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import com.tiptech.tipqadatamodel.domain.AmAuditToCritHist;
import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaRowOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.PassFailCodesDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "AuditDAO")
@Transactional
public class AuditDAO {
    
    final static Logger logger = LogManager.getLogger(AuditDAO.class);
    @Autowired
    private SessionFactory sessionFactory;  
    
    
    public Object[] getAuditIdentification(long amSn, String businessUnit){

        String addOp = "+";  //TODO refactor these to consts or enum. 
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            addOp = "||";
        }
        
        String sql = 
            "SELECT AM_RECORD.*,\n" +
            " G_VENDOR.V_NAME,\n" +  
            " G_VENDOR.V_OVERALL,\n" +
            " G_VENDOR.V_OVERALL3,\n" +
            " G_VENDOR.V_OVERALL6,\n" +
            " G_VENDOR.V_OVERALL12,\n" +
            " G_VENDOR.V_QUALITY,\n" +
            " G_VENDOR.V_QUALITY3,\n" +
            " G_VENDOR.V_QUALITY6,\n" +
            " G_VENDOR.V_QUALITY12,\n" +
            " G_LOCATION_CODES.LOCATE_CODE_DESC,\n" +
            " G_FACTORY_CODE.FACTORY_DESC,\n" +
            " G_VENDOR_SITES.ADD1,\n" +
            " G_CONTRACT.CONTRACT,\n" +
            " G_CONTRACT.PRIORITY_RATING,\n "+
            " (SELECT FIRSTNAME "+addOp+" ' ' "+addOp+" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.ASSIGNED_TO) AS ASSIGNED_TO_NAME, \n"+
            " (SELECT FIRSTNAME "+addOp+" ' ' "+addOp+" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.INSP_BY) AS COMPLETED_BY_NAME, \n"+
            " (SELECT FIRSTNAME "+addOp+" ' ' "+addOp+" LASTNAME FROM AC_IDS WHERE LOGINID = AM_RECORD.AUDIT_PERFORMED_BY) AS AUDIT_PERFORMED_BY_NAME \n"+
            " FROM AM_RECORD\n" +
            " LEFT JOIN G_VENDOR ON\n" +
            "  (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT)\n" +
            " LEFT JOIN G_LOCATION_CODES ON\n" +
            "  (AM_RECORD.LOCATION = G_LOCATION_CODES.LOCATE_CODE)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_LOCATION_CODES.BUSINESS_UNIT)\n" +
            " LEFT JOIN G_FACTORY_CODE ON\n" +
            "  (AM_RECORD.FACTORY_CODE = G_FACTORY_CODE.FACTORY_CODE)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_FACTORY_CODE.BUSINESS_UNIT)\n" +
            " LEFT JOIN G_VENDOR_SITES ON\n" +
            "  (AM_RECORD.SUPPLIER = G_VENDOR_SITES.V_NUMBER)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT)\n" +
            "   AND (AM_RECORD.SITE_CODE = G_VENDOR_SITES.SITE_CODE)\n" +
            "  LEFT JOIN G_CONTRACT ON\n" +
            "   (AM_RECORD.PROJECT = G_CONTRACT.PROJECT)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_CONTRACT.BUSINESS_UNIT)\n" +
            "WHERE\n" +
            "   (AM_RECORD.AMSN = :amSn)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = :businessUnit)";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        Object[] response = (Object[]) query.uniqueResult();
        return response;
    }
    
    public AmType getAmType(String amType, long typeRev, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmType.class);
        cr.add(Restrictions.eq("auditTypeCode", amType));
        cr.add(Restrictions.eq("typeRev", typeRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AmType amTypeRecord = (AmType)cr.uniqueResult();
        return amTypeRecord; 
    }
    
    public List<AmType> getAmType(String supplierStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmType.class);
        cr.add(Restrictions.disjunction()
                .add(Restrictions.eq("VLowRating", supplierStatus))
                .add(Restrictions.eq("VHiRating", supplierStatus))); 
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<AmType> amTypeRecord = cr.list();
        return amTypeRecord; 
    }
    
    public List<AmType> getAmTypeForViewing(List<String> buList, List<String> auditTypesToView) throws Exception {
        List<AmType> amTypeRecord = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(AmType.class);
            cr.add(Restrictions.eq("RStatus", "A"));
            cr.add(Restrictions.in("businessUnit", buList));
            cr.add(Restrictions.in("auditTypeCode", auditTypesToView));

            amTypeRecord = cr.list();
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
        
    public List<AmType> getAmTypeForEditing(String businessUnit, List<String> auditTypesToEdit) throws Exception {
        List<AmType> amTypeRecord = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(AmType.class);
            cr.add(Restrictions.eq("RStatus", "A"));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.in("auditTypeCode", auditTypesToEdit));

            amTypeRecord = cr.list();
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
        sql.append("SELECT AMSN,\n"
                + "      PART_NUMBER,\n"
                + "       PART_REVISION,\n"
                + "       WHO_MODIFIED,\n"
                + "       DATE_MODIFIED,\n"
                + "       BUSINESS_UNIT,\n"
                + "       ORIG_BUSINESS_UNIT,\n"
                + "       (SELECT PART_DESC\n"
                + "          FROM G_ITEM_MASTER\n"
                + "         WHERE (PART_NUMBER = A.PART_NUMBER) AND (BUSINESS_UNIT IN (:businessUnit  )))\n"
                + "           AS PART_DESC\n"
                + "  FROM AM_AUDIT_TO_PN A\n"
                + " WHERE   (A.AMSN = :amSn) AND (A.BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<Object[]> getAmAuditToCommCodeTab(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_COMM.* , G_COMM_CODE.COMM_DESC \n"
                + "  FROM AM_AUDIT_TO_COMM LEFT JOIN G_COMM_CODE ON \n"
                + "AM_AUDIT_TO_COMM.COMM_REF_NUM = G_COMM_CODE.COMM_REF_NUM\n"
                + " WHERE AM_AUDIT_TO_COMM.AMSN = :amSn AND AM_AUDIT_TO_COMM.ORIG_BUSINESS_UNIT = :businessUnit AND G_COMM_CODE.BUSINESS_UNIT = :businessUnit   ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<Object[]> getAmAuditToPgrpTab(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_PGRP.*, G_PART_GROUP.PART_GROUP_DESC \n"
                + "  FROM AM_AUDIT_TO_PGRP LEFT JOIN G_PART_GROUP ON \n"
                + "AM_AUDIT_TO_PGRP.PART_GROUP = G_PART_GROUP.PART_GROUP\n"
                + " WHERE AM_AUDIT_TO_PGRP.AMSN = :amSn AND AM_AUDIT_TO_PGRP.ORIG_BUSINESS_UNIT = :businessUnit AND G_PART_GROUP.BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<Object[]> getAmAuditToProcTab(long amSn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_PROC.*, G_PROCESS_CODES.PROCESS_DESC \n"
                + "  FROM AM_AUDIT_TO_PROC LEFT JOIN G_PROCESS_CODES ON \n"
                + "AM_AUDIT_TO_PROC.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE\n"
                + " WHERE AM_AUDIT_TO_PROC.AMSN = :amSn\n"
                + " AND AM_AUDIT_TO_PROC.ORIG_BUSINESS_UNIT = :businessUnit AND G_PROCESS_CODES.BUSINESS_UNIT = :businessUnit  ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);           
        List<Object[]> queryResponse = query.list();
        List<String> response = new ArrayList<String>();
        for(Object listItem : queryResponse) {
                response.add((String) listItem);
        }
        return response;
    }
    
    public List<AuditListResultDTO> queryAuditList(String restrictSupplier, List<String> suppliers, String businessUnit, List<String> auditTypes, QueryOptionsDTO qOptions) {
        if ( restrictSupplier != null && (suppliers == null || suppliers.isEmpty()) ) {
            throw new NullPointerException("supplier with no suppliers list");
        }
        
        List<AuditListResultDTO> response = new ArrayList<AuditListResultDTO>();
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE, AM_RECORD.SCHEDULED_DATE, \n");
        sql.append("    AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, AM_RECORD.AUDIT_STATUS, \n");
        sql.append("    AM_RECORD.SUPPLIER, AM_RECORD.PROJECT, AM_RECORD.LOCATION, \n");
        sql.append("    AM_RECORD.FACTORY_CODE, AM_RECORD.PASS_FAIL, AM_RECORD.INSP_BY, \n");
        sql.append("    AM_RECORD.ASSIGNED_TO, AM_RECORD.TO_BE_AUDITED, AM_RECORD.BUSINESS_UNIT, \n");
        sql.append("    AM_RECORD.REVISION, AM_RECORD.AUDIT_PERFORMED_BY, AM_RECORD.PROGRAM_CODE, \n");
        sql.append("    AM_RECORD.CUSTOMER_NUMBER, AM_RECORD.SITE_CODE, AM_RECORD.SUMMARY, \n");
        sql.append("    AM_RECORD.SCHEDULE_COMMENTS, AM_RECORD.AUDIT_APPROVED, AM_RECORD.WHO_APPROVED, \n");
        sql.append("    AM_RECORD.DATE_APPROVED, AM_RECORD.AUDIT_TYPE_REV, \n");
        sql.append("    G_VENDOR.V_NAME,\n");
        sql.append("    G_CUSTOMER.CUSTOMER_NAME,\n");
        sql.append("    G_CONTRACT.CONTRACT,\n");
        sql.append("    G_CONTRACT.PRIORITY_RATING,\n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("  AC_IDS1.FIRSTNAME || ' ' || AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
            sql.append("         AC_IDS2.FIRSTNAME || ' ' || AC_IDS2.LASTNAME AS AUDIT_BY_FULLNAME,\n");
            sql.append("         AC_IDS3.FIRSTNAME || ' ' || AC_IDS3.LASTNAME AS TO_BE_AUDITED_FULLNAME,\n");
            sql.append("         AC_IDS4.FIRSTNAME || ' ' || AC_IDS4.LASTNAME AS COMPLETED_BY_FULLNAME\n");
        } else {
            sql.append("  AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
            sql.append("         AC_IDS2.FIRSTNAME + ' ' + AC_IDS2.LASTNAME AS AUDIT_BY_FULLNAME,\n");
            sql.append("         AC_IDS3.FIRSTNAME + ' ' + AC_IDS3.LASTNAME AS TO_BE_AUDITED_FULLNAME,\n");
            sql.append("         AC_IDS4.FIRSTNAME + ' ' + AC_IDS4.LASTNAME AS COMPLETED_BY_FULLNAME\n");
        }
        sql.append("FROM AM_RECORD\n");
        sql.append("LEFT JOIN G_VENDOR ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n");
        sql.append("                AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_CUSTOMER ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n");
        sql.append("                AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN G_CONTRACT ON (AM_RECORD.PROJECT = G_CONTRACT.PROJECT)\n");
        sql.append("                AND (G_CONTRACT.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS3 ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n");
        sql.append("LEFT JOIN AC_IDS AC_IDS4 ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n");
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
        }
        sql.append("WHERE AM_RECORD.AUDIT_STATUS IN ( 'W', 'S', 'C')\n");
        sql.append("AND AM_RECORD.BUSINESS_UNIT = :businessUnit \n");
        if ( restrictSupplier != null ) {
            sql.append("AND (AM_RECORD.SUPPLIER IN (:supplier)) \n");
        }
        sql.append("AND AM_RECORD.R_STATUS = 'A'\n");
        sql.append("AND (AUDIT_TYPE IN (:auditTypes))\n");
        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
        }
        sql.append("ORDER BY AM_RECORD.AUDIT_TYPE");
        Session session = sessionFactory.getCurrentSession();
        System.out.println(sql.toString());
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if ( restrictSupplier != null ) { 
            query.setParameterList("supplier", suppliers);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("auditTypes", auditTypes);
        Map<String, List> vars = qOptions.getVariables();
        for ( String key : vars.keySet() ) {
            query.setParameter(key, vars.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            AuditListResultDTO audit = new AuditListResultDTO();
            audit.setAmSn(((Number) item[0]).longValue());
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
            audit.setAssignedToName((String) item[30]);
            audit.setAuditperformedByName((String) item[31]);
            audit.setToBeAuditedName((String) item[32]);
            audit.setInspByName((String) item[33]);
            response.add(audit);
        }

        return response;
    }
    
    public List<AuditListResultDTO> getAuditList(List<String> suppliers, String businessUnit, List<String> auditTypes) {
        List<AuditListResultDTO> response = new ArrayList<AuditListResultDTO>();
        if (suppliers != null && !suppliers.isEmpty() && businessUnit != null && auditTypes != null) {
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT AM_RECORD.AMSN, AM_RECORD.AUDIT_TYPE, AM_RECORD.SCHEDULED_DATE, \n");
            sql.append("    AM_RECORD.DATE_STARTED, AM_RECORD.DATE_COMPLETED, AM_RECORD.AUDIT_STATUS, \n");
            sql.append("    AM_RECORD.SUPPLIER, AM_RECORD.PROJECT, AM_RECORD.LOCATION, \n");
            sql.append("    AM_RECORD.FACTORY_CODE, AM_RECORD.PASS_FAIL, AM_RECORD.INSP_BY, \n");
            sql.append("    AM_RECORD.ASSIGNED_TO, AM_RECORD.TO_BE_AUDITED, AM_RECORD.BUSINESS_UNIT, \n");
            sql.append("    AM_RECORD.REVISION, AM_RECORD.AUDIT_PERFORMED_BY, AM_RECORD.PROGRAM_CODE, \n");
            sql.append("    AM_RECORD.CUSTOMER_NUMBER, AM_RECORD.SITE_CODE, AM_RECORD.SUMMARY, \n");
            sql.append("    AM_RECORD.SCHEDULE_COMMENTS, AM_RECORD.AUDIT_APPROVED, AM_RECORD.WHO_APPROVED, \n");
            sql.append("    AM_RECORD.DATE_APPROVED, AM_RECORD.AUDIT_TYPE_REV, \n");
            sql.append("    G_VENDOR.V_NAME,\n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME,\n");
            sql.append("    G_CONTRACT.CONTRACT,\n");
            sql.append("    G_CONTRACT.PRIORITY_RATING,\n");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("  AC_IDS1.FIRSTNAME || ' ' || AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
                sql.append("         AC_IDS2.FIRSTNAME || ' ' || AC_IDS2.LASTNAME AS AUDIT_BY_FULLNAME,\n");
                sql.append("         AC_IDS3.FIRSTNAME || ' ' || AC_IDS3.LASTNAME AS TO_BE_AUDITED_FULLNAME,\n");
                sql.append("         AC_IDS4.FIRSTNAME || ' ' || AC_IDS4.LASTNAME AS COMPLETED_BY_FULLNAME\n");
            } else {
                sql.append("  AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS ASSIGN_TO_FULLNAME,\n");
                sql.append("         AC_IDS2.FIRSTNAME + ' ' + AC_IDS2.LASTNAME AS AUDIT_BY_FULLNAME,\n");
                sql.append("         AC_IDS3.FIRSTNAME + ' ' + AC_IDS3.LASTNAME AS TO_BE_AUDITED_FULLNAME,\n");
                sql.append("         AC_IDS4.FIRSTNAME + ' ' + AC_IDS4.LASTNAME AS COMPLETED_BY_FULLNAME\n");
            }
            sql.append("FROM AM_RECORD\n");
            sql.append("LEFT JOIN G_VENDOR ON (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n");
            sql.append("                AND (G_VENDOR.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
            sql.append("LEFT JOIN G_CUSTOMER ON (AM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER)\n");
            sql.append("                AND (G_CUSTOMER.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
            sql.append("LEFT JOIN G_CONTRACT ON (AM_RECORD.PROJECT = G_CONTRACT.PROJECT)\n");
            sql.append("                AND (G_CONTRACT.BUSINESS_UNIT IN (AM_RECORD.BUSINESS_UNIT, ''))\n");
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (AM_RECORD.ASSIGNED_TO = AC_IDS1.LOGINID)\n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (AM_RECORD.AUDIT_PERFORMED_BY = AC_IDS2.LOGINID)\n");
            sql.append("LEFT JOIN AC_IDS AC_IDS3 ON (AM_RECORD.TO_BE_AUDITED = AC_IDS3.LOGINID)\n");
            sql.append("LEFT JOIN AC_IDS AC_IDS4 ON (AM_RECORD.INSP_BY = AC_IDS4.LOGINID)\n");
            sql.append("WHERE AM_RECORD.AUDIT_STATUS IN ( 'W', 'S', 'C')\n");
            sql.append("AND AM_RECORD.BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND (AM_RECORD.SUPPLIER IN (:supplier)) \n");
            sql.append("AND AM_RECORD.R_STATUS = 'A'\n");
            sql.append("AND (AM_RECORD.AUDIT_TYPE IN (:auditTypes))\n");           
            sql.append("ORDER BY AM_RECORD.AUDIT_TYPE");
            Session session = sessionFactory.getCurrentSession();
            System.out.println(sql.toString());
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameterList("supplier", suppliers);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("auditTypes", auditTypes);
            List<Object[]> queryResponse = query.list();
            for (Object item[] : queryResponse) {
                AuditListResultDTO audit = new AuditListResultDTO();
                audit.setAmSn(((Number) item[0]).longValue());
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
                audit.setAssignedToName((String) item[30]);
                audit.setAuditperformedByName((String) item[31]);
                audit.setToBeAuditedName((String) item[32]);
                audit.setInspByName((String) item[33]);
                response.add(audit);
            }
        }
        return response;
    }
    
    public List<AmResult> getSavedCriteriaList(long amSn, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmResult.class);
        cr.add(Restrictions.eq("amsn", amSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<AmResult> amResultList = cr.list();
        return amResultList; 
        
    }
    
    public List<AmCommCrit> getAMCommonCriteria(List<String> buList) {   
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmCommCrit.class);
        cr.add(Restrictions.in("businessUnit", buList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<AmCommCrit> critList = cr.list();
        return critList;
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
//        SQLQuery query = session.createSQLQuery(sql.toString())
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
    
    public CommonCriteriaQueryResponseDTO getAmCriteriaDetails(long critSn, List<String> businessUnits, Long critRev, String critType) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CRIT_DESC, \n");
        sql.append(" R_STATUS, \n");
        sql.append(" INST_MTSN, \n");
        sql.append(" ATTACHMENT_GRP, \n");
        sql.append(" MIN_SCORE, \n");
        sql.append(" MAX_SCORE, \n");
        sql.append(" WEIGHT, \n");
        sql.append(" PASS_FAIL_REQUIRED \n");
        if(!critType.equals("Specific")){ 
            sql.append("FROM AM_COMM_CRIT \n");
        }  
        else{ 
            sql.append("FROM AM_CRITERIA \n");
        }
        sql.append(" WHERE     (CRIT_SN = :critSn) \n");
        sql.append(" AND (BUSINESS_UNIT IN (:businessUnits)) \n");
        sql.append(" AND (CRIT_REV = :critRev) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("critSn", critSn);
        query.setParameterList("businessUnits", businessUnits);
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
        }
        return response;
    }
    
    public AmResult getCriteriaByCritSn(long amSn, long critSn, String critType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmResult.class);
        cr.add(Restrictions.eq("amsn", amSn));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AmResult amResult = (AmResult) cr.uniqueResult();
        return amResult;
    }
    
    public Boolean updateAmResult(AmResult amResult) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            AmResultHist amResultHist = new AmResultHist();
            BeanUtils.copyProperties(amResultHist, amResult);
            session.saveOrUpdate(amResult); 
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
    
    public Boolean updateAmRecord(AmRecord amRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            AmRecordHist amRecordHist = new AmRecordHist();
            BeanUtils.copyProperties(amRecordHist, amRecord);
            session.saveOrUpdate(amRecord); 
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
    
    public List<PassFailCodesDTO> getPassFailCodes(List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT PF_CODE, PF_CODE_STATUS \n"
                + " FROM AM_PF_CODES \n"
                + " WHERE (R_STATUS = :rStatus) AND (BUSINESS_UNIT IN (:businessUnits)) \n"
                + " ORDER BY PF_CODE ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationStatus.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));  
        cr.add(Restrictions.eq("appliesToAm", "T"));
        cr.addOrder(Property.forName("statusCode").asc());
        List<GOperationStatus> gOperationStatusList = (List) cr.list();
        return gOperationStatusList;
    }
    
    public CriteriaRowOrderResponseDTO getProcessByCriteria(String critCode, long amsn, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT   \n" +
                "         AM_PROCESS_TO_CRIT.PROCESS_CODE,\n" +
                "         AM_PROCESS_TO_CRIT.CRIT_CODE_ORDER AS MyOrder\n" +
                "    FROM AM_PROCESS_TO_CRIT\n" +
                "         RIGHT JOIN AM_AUDIT_TO_PROC\n" +
                "             ON     (AM_PROCESS_TO_CRIT.PROCESS_CODE =\n" +
                "                         AM_AUDIT_TO_PROC.PROCESS_CODE)\n" +
                "                AND (AM_AUDIT_TO_PROC.BUSINESS_UNIT IN (:businessUnits))\n" +
                "         RIGHT JOIN AM_COMM_CRIT\n" +
                "             ON     (AM_PROCESS_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE)\n" +
                "                AND (AM_COMM_CRIT.BUSINESS_UNIT IN (:businessUnits))\n" +
                "   WHERE  (AM_COMM_CRIT.CRIT_CODE = :critCode)\n" +
                "         AND (AM_AUDIT_TO_PROC.AMSN = :amsn)\n" +
                "         AND (AM_COMM_CRIT.BUSINESS_UNIT IN (:businessUnits))\n" +
                "ORDER BY MyOrder");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("critCode", critCode);
        query.setParameter("amsn", amsn);
        query.setParameterList("businessUnits", businessUnits);
        CriteriaRowOrderResponseDTO response = new CriteriaRowOrderResponseDTO();
        Object[]  temp = (Object[]) query.uniqueResult();
        if(temp != null) {
            response.setProcessCode((String)temp[0]);
            response.setRowOrder((temp[1] != null)?((BigDecimal)temp[1]).longValueExact() : 0);
        }
        return response;
    }
    
    public AmRecord getAmRecord(long amSn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmRecord.class);
        cr.add(Restrictions.eq("amsn", amSn));
	cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AmRecord result = (AmRecord) cr.uniqueResult();
        return result;
    }
    
    public List<String> getPartsByAudit(long amSn, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT PART_NUMBER\n" +
                    "        FROM AM_AUDIT_TO_PN\n" +
                    " WHERE AMSN = :amsn AND BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSkillsToEmp.class);
	cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GSkillsToEmp> result= (List) cr.list();
        return result;
    }
    
    public String getLoginIdOrApprovalGroupForAuditReassign(String supplier, List<String> businessUnits, String siteCode, String activateSupplierbySiteCode){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT QE_LOGIN\n" +
                    "    FROM G_VENDOR_SITES\n" +
                    "   WHERE  (G_VENDOR_SITES.V_NUMBER = :supplier)\n" +
                    "         AND (G_VENDOR_SITES.R_STATUS = 'A')\n" +
                    "         AND (G_VENDOR_SITES.BUSINESS_UNIT IN (:businessUnits))\n");
        if(activateSupplierbySiteCode.equals("T")){
            sql.append(" AND G_VENDOR_SITES.SITE_CODE = :siteCode");
        }
                    
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameterList("businessUnits", businessUnits);
        if(activateSupplierbySiteCode.equals("T")){
            query.setParameter("siteCode", siteCode);
        }
        Object queryResponse = query.uniqueResult();
        String sqeLoginId = new String();
        sqeLoginId = (String)queryResponse;
        return sqeLoginId;
    }
    
    public long getAuditTypeCommonCriteriaMaxOrder( String auditTypeCode, String bu ) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(CRIT_CODE_ORDER) AS C\n");
        sql.append("FROM AM_AUDIT_TO_CRIT \n");
        sql.append("WHERE AUDIT_TYPE_CODE = :atc \n");
        sql.append("AND R_STATUS = 'A' \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        
                    
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString()).addScalar("C", StandardBasicTypes.LONG);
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
}
