/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO;
import java.math.BigDecimal;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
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
    
    @Autowired
    private SessionFactory sessionFactory;  
    
    
    public Object[] getAuditIdentification(long amSn, String businessUnit){

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_RECORD.*,\n" +
            " G_VENDOR.V_NAME,\n" +
            " G_CONTRACT.CONTRACT,\n" +
            " G_CONTRACT.PRIORITY_RATING\n" +
            " FROM AM_RECORD, G_VENDOR, G_CONTRACT\n" +
            " WHERE (AM_RECORD.SUPPLIER = G_VENDOR.V_NUMBER(+))\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT(+))\n" +
            "   AND (AM_RECORD.PROJECT = G_CONTRACT.PROJECT(+))\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = G_CONTRACT.BUSINESS_UNIT(+))\n" +
            "   AND (AM_RECORD.AMSN = :amSn)\n" +
            "   AND (AM_RECORD.BUSINESS_UNIT = :businessUnit)");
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
                + " WHERE AM_AUDIT_TO_PROC.AMSN = :amSn AND AM_AUDIT_TO_PROC.BUSINESS_UNIT = :businessUnit AND G_COMM_CODE.ORIG_BUSINESS_UNIT = :businessUnit   ");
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
                + " WHERE AM_AUDIT_TO_PGRP.AMSN = :amSn AND AM_AUDIT_TO_PGRP.BUSINESS_UNIT = :businessUnit AND G_PART_GROUP.BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("amSn", amSn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public List<Object[]> getAmAuditToProcTab(long amSn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AM_AUDIT_TO_PROC.*, G_PROCESS_CODE.PROCESS_DESC \n"
                + "  FROM AM_AUDIT_TO_PROC LEFT JOIN G_PROCESS_CODE ON \n"
                + "AM_AUDIT_TO_PROC.PROCESS_CODE = G_PROCESS_CODE.PROCESS_CODE\n"
                + " WHERE AM_AUDIT_TO_PROC.AMSN = :amSn\n"
                + " AND AM_AUDIT_TO_PROC.BUSINESS_UNIT = :businessUnit AND G_PROCESS_CODE.ORIG_BUSINESS_UNIT = :businessUnit  ");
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
                + "AND BUSINESS_UNIT = :businessUnit \n"
                + "AND R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<String> response = query.list();
        return response;
    }
    
    public List<AuditListResultDTO> getAuditList(String supplier, String businessUnit, List<String> auditTypes) {
        
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT AUDIT_TYPE_CODE FROM AM_TYPE  \n"
                + "WHERE \n"
                // APPLIES_TO_PORTAL = 'T' This column doesn’t exist 
                + "AND BUSINESS_UNIT = :businessUnit \n"
                + "AND R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<AuditListResultDTO> response = query.list();
        return response;
    }
    
    public List<AmResult> getSavedCriteriaList(String amSn, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmResult.class);
        cr.add(Restrictions.eq("amsn", amSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<AmResult> amResultList = cr.list();
        return amResultList; 
        
    }
    
    public CommonCriteriaQueryResponseDTO getCommonCriteriaList(String criticCode, List<String> businessUnits, String critType) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CRIT_DESC, \n"
                + " R_STATUS, \n"
                + " INST_MTSN, \n"
                + " ATTACHMENT_GRP, \n"
                + " MIN_SCORE, \n"
                + " MAX_SCORE, \n"
                + " WEIGHT, \n"
                + " PASS_FAIL_REQUIRED \n");
                if("Specific".equals(critType)){ 
                    sql.append("FROM AM_COMM_CRIT \n");
                }  
                else{ 
                    sql.append("FROM AM_CRITERIA \n");
                }
                sql.append(" WHERE     (CRITIC_CODE = :criticCode) \n"
                + " AND (BUSINESS_UNIT IN (:businessUnits)) \n"
                + " AND (R_STATUS = 'A') ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("criticCode", criticCode);
        query.setParameter("businessUnit", businessUnits);
        CommonCriteriaQueryResponseDTO  response =  new CommonCriteriaQueryResponseDTO();
        Object[]  temp = (Object[]) query.uniqueResult();
        response.setCriticDesc((String)temp[0]);
        response.setrStatus((String)temp[1]);
        response.setInstMtsn((long)temp[2]);
        response.setAttachmentGrp((long)temp[3]);
        response.setMinScore((BigDecimal)temp[4]);
        response.setMaxScore((BigDecimal)temp[5]);
        response.setWeight((BigDecimal)temp[6]);
        response.setPassFailRequired((String)temp[7]);
        return response;
    }
    
    public AmResult getCriteriaByCritSn(long amSn, long critSn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmResult.class);
        cr.add(Restrictions.eq("amsn", amSn));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AmResult amResult = (AmResult) cr.uniqueResult();
        return amResult;
    }
    
    public Boolean updateAmResult(AmResult amResult){
        Session session = sessionFactory.getCurrentSession();
        Transaction tx = null;
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(amResult); 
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
    
    public List<String[]> getPassFailCodes(List<String> businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT PF_CODE, PF_CODE_STATUS \n"
                + " FROM AM_PF_CODES \n"
                + " WHERE (R_STATUS = 'A') AND (BUSINESS_UNIT IN (:businessUnits)) \n"
                + " ORDER BY PF_CODE ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<String[]> response = query.list();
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
    
}
