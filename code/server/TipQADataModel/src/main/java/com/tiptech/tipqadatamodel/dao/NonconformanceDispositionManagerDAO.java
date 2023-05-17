// LINT_TAG D5D4315DE22D200CB32E838D8D0676438A3D2F14D78F87D6AC7FCC2D69EA2377
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcDispManager;
import com.tiptech.tipqadatamodel.domain.NcDispManagerHist;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.dto.DispositionManagerRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mwi
 */

@Repository(value = "NonconformanceDispositionManagerDAO")
@Transactional
public class NonconformanceDispositionManagerDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<NcDispManager> getDispositionManager(Long ncsn, String businessUnit) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        return queryList(NcDispManager.class, conditions, session);
    }
    
    public List<NcDispManagerHist> getDispositionManagerAudit(Long ncsn, String businessUnit) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        return queryList(NcDispManagerHist.class, conditions, session);
    }
    
    public List<NcDispManager> insertDispositionManager(Long ncsn, String ncLetter, String ncLine, String businessUnit, String actionComplete, String inspectionComplete, Long revision, Long attachmentGrpActionNeeded, Long attachmentGrpActionTaken, String whoModified, String disposition, String taskCode, Long lineNumber) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NC_DISP_MANAGER ");
        sql.append("(NCSN, NC_LETTER, NC_LINE, BUSINESS_UNIT, ACTION_COMPLETE, INSPECTION_COMPLETE, REVISION, ATTACHMENT_GRP_ACTION_NEEDED, ");
        sql.append("ATTACHMENT_GRP_ACTION_TAKEN, WHO_MODIFIED, DATE_MODIFIED");
        if (disposition != null){
            sql.append(", LINE_NUMBER, DISPOSITION, TASK_CODE) ");
        } else {
            sql.append(") ");
        } 
        sql.append("SELECT :NCSN, :NC_LETTER, :NC_LINE, :BUSINESS_UNIT, :ACTION_COMPLETE, :INSPECTION_COMPLETE, :REVISION, ");
        sql.append(":ATTACHMENT_GRP_ACTION_NEEDED, :ATTACHMENT_GRP_ACTION_TAKEN, :WHO_MODIFIED, :DATE_MODIFIED ");
        if (disposition != null){
                sql.append(", :LINE_NUMBER, :DISPOSITION, :TASK_CODE ");
            }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            
                sql.append(" FROM DUAL ");
            }
        
        if (ncLine.length() == 1) {
            sql.append(" WHERE NOT EXISTS (SELECT 1 FROM NC_DISP_MANAGER WHERE NCSN = :NCSN AND NC_LETTER = :NC_LINE AND BUSINESS_UNIT = :BUSINESS_UNIT)");
        }
        System.out.println("ncDManager query: "+sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("NC_LINE", ncLine);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ACTION_COMPLETE", actionComplete);
        query.setParameter("INSPECTION_COMPLETE", inspectionComplete);
        query.setParameter("REVISION", revision);
        query.setParameter("ATTACHMENT_GRP_ACTION_NEEDED", attachmentGrpActionNeeded);
        query.setParameter("ATTACHMENT_GRP_ACTION_TAKEN", attachmentGrpActionTaken);
        query.setParameter("WHO_MODIFIED", whoModified); 
        Date date = dateUtils.getCurrentUTCDate();
        query.setParameter("DATE_MODIFIED", date);
        if (disposition != null){
            query.setParameter("LINE_NUMBER", lineNumber); 
            query.setParameter("DISPOSITION", disposition);
            query.setParameter("TASK_CODE", taskCode);    
        }
        
        int recordsUpdated = query.executeUpdate();  
        
        if (recordsUpdated > 0) {
            saveNcDispositionManagerHist(ncsn, ncLine, businessUnit, revision);
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        
        return queryList(NcDispManager.class, conditions, session);
    }
    
    public List<NcDispManager> saveDispositionManager(DispositionManagerRequestDTO aRequest) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("UPDATE NC_DISP_MANAGER ");
        sql.append("SET DISPOSITION = :DISPOSITION, ACTION_COMPLETE = :ACTION_COMPLETE, INSPECTION_COMPLETE = :INSPECTION_COMPLETE, ");
        sql.append("REVISION = :REVISION, WHO_MODIFIED = :WHO_MODIFIED, DATE_MODIFIED = :DATE_MODIFIED, ");
        sql.append("ATTACHMENT_GRP_ACTION_NEEDED = :ATTACHMENT_GRP_ACTION_NEEDED, ATTACHMENT_GRP_ACTION_TAKEN = :ATTACHMENT_GRP_ACTION_TAKEN, ");
        sql.append("ACTION_NEEDED_MTSN = :ACTION_NEEDED_MTSN, ACTION_TAKEN_MTSN = :ACTION_TAKEN_MTSN, ");
        if (aRequest.getUpdateDateActionCompleted() || aRequest.getDateActionCompleted() != null){
            sql.append("DATE_ACTION_COMPLETED = :DATE_ACTION_COMPLETED, ");
        } else {
            sql.append("DATE_ACTION_COMPLETED = null, ");
        }
        if (aRequest.getUpdateDateInspected() || aRequest.getDateInspected() != null){
            sql.append("DATE_INSPECTED = :DATE_INSPECTED, ");
        } else {
            sql.append("DATE_INSPECTED = null, ");
        }
        sql.append("ACTION_COMPLETED_BY = :ACTION_COMPLETED_BY, INSPECTED_BY = :INSPECTED_BY ");
        sql.append("WHERE NCSN = :NCSN AND  NC_LINE = :NC_LINE AND BUSINESS_UNIT = :BUSINESS_UNIT");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("DISPOSITION", aRequest.getDisposition());
        query.setParameter("ACTION_COMPLETE", aRequest.getActionComplete());
        query.setParameter("ACTION_COMPLETED_BY", aRequest.getActionCompletedBy());
        query.setParameter("INSPECTION_COMPLETE", aRequest.getInspectionComplete());
        query.setParameter("INSPECTED_BY", aRequest.getInspectedBy());
        query.setParameter("REVISION", aRequest.getRevision());
        query.setParameter("WHO_MODIFIED", aRequest.getWhoModified()); 
        Date date = dateUtils.getCurrentUTCDate();
        query.setParameter("DATE_MODIFIED", date);
        query.setParameter("ATTACHMENT_GRP_ACTION_NEEDED", aRequest.getAttachmentGrpActionNeeded());
        query.setParameter("ATTACHMENT_GRP_ACTION_TAKEN", aRequest.getAttachmentGrpActionTaken());
        query.setParameter("ACTION_NEEDED_MTSN", aRequest.getActionNeededMtsn());
        query.setParameter("ACTION_TAKEN_MTSN", aRequest.getActionTakenMtsn());
        query.setParameter("NCSN", aRequest.getNcsn());
        query.setParameter("NC_LINE", aRequest.getNcLine());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        
        if (aRequest.getUpdateDateActionCompleted()){
            query.setParameter("DATE_ACTION_COMPLETED", date);    
        } else {
            if (aRequest.getDateActionCompleted() != null){
                query.setParameter("DATE_ACTION_COMPLETED", aRequest.getDateActionCompleted());
            }
        } 
        
        if (aRequest.getUpdateDateInspected()){
            query.setParameter("DATE_INSPECTED", date);    
        } else {
            if (aRequest.getDateInspected() != null){
                query.setParameter("DATE_INSPECTED", aRequest.getDateInspected());
            }
        }        
               
        int recordsUpdated = query.executeUpdate();  
        
        if (recordsUpdated > 0) {
            saveNcDispositionManagerHist(aRequest.getNcsn(), aRequest.getNcLine(), aRequest.getBusinessUnit(), aRequest.getRevision());
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aRequest.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", aRequest.getNcsn()));
        
        return queryList(NcDispManager.class, conditions, session);
    }
    
    private void saveNcDispositionManagerHist(Long ncsn, String ncLine, String businessUnit, Long revision) {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NC_DISP_MANAGER_HIST ");
        sql.append("(NCSN, NC_LETTER, NC_LINE, BUSINESS_UNIT, DISPOSITION, TASK_CODE, ACTION_COMPLETE, ACTION_COMPLETED_BY, ");
        sql.append("DATE_ACTION_COMPLETED, INSPECTION_COMPLETE, INSPECTED_BY, DATE_INSPECTED, REVISION, ACTION_NEEDED_MTSN, ATTACHMENT_GRP_ACTION_NEEDED, ");
        sql.append("ACTION_TAKEN_MTSN, ATTACHMENT_GRP_ACTION_TAKEN, WHO_MODIFIED, DATE_MODIFIED) ");
        sql.append("SELECT NCSN, NC_LETTER, NC_LINE, BUSINESS_UNIT, DISPOSITION, TASK_CODE, ACTION_COMPLETE, ACTION_COMPLETED_BY, ");
        sql.append("DATE_ACTION_COMPLETED, INSPECTION_COMPLETE, INSPECTED_BY, DATE_INSPECTED, REVISION, ACTION_NEEDED_MTSN, ATTACHMENT_GRP_ACTION_NEEDED, ");
        sql.append("ACTION_TAKEN_MTSN, ATTACHMENT_GRP_ACTION_TAKEN, WHO_MODIFIED, DATE_MODIFIED ");
        sql.append("FROM NC_DISP_MANAGER ");
        sql.append("WHERE NCSN = :NCSN AND NC_LINE = :NC_LINE AND REVISION = :REVISION AND BUSINESS_UNIT = :BUSINESS_UNIT");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LINE", ncLine);
        query.setParameter("REVISION", revision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        query.executeUpdate();
    } 
    
    public List<NcDispManager> updateDispositionLine(Long ncsn, String ncLetter, String ncLine, String businessUnit, String actionComplete, String inspectionComplete, Long revision, Long attachmentGrpActionNeeded, Long attachmentGrpActionTaken, String whoModified, Long lineNumber, String taskCode, String disposition) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("UPDATE NC_DISP_MANAGER ");
        sql.append("SET LINE_NUMBER = :LINE_NUMBER, NC_LINE = :NC_LINE, DISPOSITION = :DISPOSITION, TASK_CODE = :TASK_CODE, ");
        sql.append("WHO_MODIFIED = :WHO_MODIFIED, DATE_MODIFIED = :DATE_MODIFIED, REVISION = :REVISION ");
        sql.append("WHERE NCSN = :NCSN AND  NC_LETTER = :NC_LETTER AND BUSINESS_UNIT = :BUSINESS_UNIT");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("NC_LINE", ncLine);
        query.setParameter("DISPOSITION", disposition);
        query.setParameter("TASK_CODE", taskCode);
        query.setParameter("WHO_MODIFIED", whoModified); 
        Date date = dateUtils.getCurrentUTCDate();
        query.setParameter("DATE_MODIFIED", date);
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", revision);
        
        int recordsUpdated = query.executeUpdate();  
        
        if (recordsUpdated > 0) {
            saveNcDispositionManagerHist(ncsn, ncLine, businessUnit, revision);
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        
        return queryList(NcDispManager.class, conditions, session);
    }
    
    public void insertDisposition(Long ncsn, String ncLetter, Long lineNumber, String businessUnit, String disposition, Long ncTransactSn, String whoModified, Long ncLetterOrd) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NCLINE_D ");
        sql.append("(NCSN, NC_LETTER, LINE_NUMBER, DISPOSITION, LOGINID, LINE_QTY, NDATE, NC_LETTER_ORD, POPUP_COMPLETE, ATTACHMENT_GRP, ");
        sql.append("BUSINESS_UNIT, REVISION, IS_TEXT_REVISED, IS_POPUP_REVISED, IS_ATTACHMENT_REVISED, DETAIL_TASK_PLAN_REQ, IS_LETTER_DELETED, ");
        sql.append("ATTACHMENT_GRP_INVESTIGATION, IS_INVEST_TEXT_REVISED, IS_INVEST_ATTACHMENT_REVISED) ");
        sql.append("VALUES (:NCSN, :NC_LETTER, :LINE_NUMBER, :DISPOSITION, :WHO_MODIFIED, :LINE_QTY, :DATE_MODIFIED, :NC_LETTER_ORD, :POPUP_COMPLETE, :ATTACHMENT_GRP, ");
        sql.append(":BUSINESS_UNIT, :REVISION, :IS_TEXT_REVISED, :IS_POPUP_REVISED, :IS_ATTACHMENT_REVISED, :DETAIL_TASK_PLAN_REQ, :IS_LETTER_DELETED, ");
        sql.append(":ATTACHMENT_GRP_INVESTIGATION, :IS_INVEST_TEXT_REVISED, :IS_INVEST_ATTACHMENT_REVISED) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("DISPOSITION", disposition);
        query.setParameter("WHO_MODIFIED", whoModified);
        if (lineNumber == 1) {
            query.setParameter("LINE_QTY", 1);        
        } else {
            query.setParameter("LINE_QTY", 0);
        }
        Date date = dateUtils.getCurrentUTCDate();
        query.setParameter("DATE_MODIFIED", date); 
        query.setParameter("NC_LETTER_ORD", ncLetterOrd);
        query.setParameter("POPUP_COMPLETE", "F");
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", 1);
        query.setParameter("IS_TEXT_REVISED", "F");
        query.setParameter("IS_POPUP_REVISED", "F");
        query.setParameter("IS_ATTACHMENT_REVISED", "F");
        query.setParameter("DETAIL_TASK_PLAN_REQ", "F");
        query.setParameter("IS_LETTER_DELETED", "F");
        query.setParameter("ATTACHMENT_GRP_INVESTIGATION", 0);
        query.setParameter("IS_INVEST_TEXT_REVISED", "F");
        query.setParameter("IS_INVEST_ATTACHMENT_REVISED", "F");
        
        int recordsUpdated = query.executeUpdate();  
        
        if (recordsUpdated > 0) {
            insertDispositionHist(ncsn, ncLetter, lineNumber, businessUnit, disposition, whoModified, date, ncLetterOrd);
            if (lineNumber == 1) {
                insertDispositionSerial(ncsn, ncLetter, lineNumber, businessUnit, ncTransactSn);
            }
        }
    }
    
    public void insertDispositionHist(Long ncsn, String ncLetter, Long lineNumber, String businessUnit, String disposition, String whoModified, Date date, Long ncLetterOrd) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NCLINE_D_HIST ");
        sql.append("(NCSN, NC_LETTER, LINE_NUMBER, DISPOSITION, LOGINID, LINE_QTY, NDATE, NC_LETTER_ORD, POPUP_COMPLETE, ATTACHMENT_GRP, ");
        sql.append("BUSINESS_UNIT, REVISION, IS_TEXT_REVISED, IS_POPUP_REVISED, IS_ATTACHMENT_REVISED, DETAIL_TASK_PLAN_REQ, IS_LETTER_DELETED, ");
        sql.append("ATTACHMENT_GRP_INVESTIGATION, IS_INVEST_TEXT_REVISED, IS_INVEST_ATTACHMENT_REVISED) ");
        sql.append("VALUES (:NCSN, :NC_LETTER, :LINE_NUMBER, :DISPOSITION, :WHO_MODIFIED, :LINE_QTY, :DATE_MODIFIED, :NC_LETTER_ORD, :POPUP_COMPLETE, :ATTACHMENT_GRP, ");
        sql.append(":BUSINESS_UNIT, :REVISION, :IS_TEXT_REVISED, :IS_POPUP_REVISED, :IS_ATTACHMENT_REVISED, :DETAIL_TASK_PLAN_REQ, :IS_LETTER_DELETED, ");
        sql.append(":ATTACHMENT_GRP_INVESTIGATION, :IS_INVEST_TEXT_REVISED, :IS_INVEST_ATTACHMENT_REVISED) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("DISPOSITION", disposition);
        query.setParameter("WHO_MODIFIED", whoModified);
        if (lineNumber == 1) {
            query.setParameter("LINE_QTY", 1);        
        } else {
            query.setParameter("LINE_QTY", 0);
        }
        query.setParameter("DATE_MODIFIED", date); 
        query.setParameter("NC_LETTER_ORD", ncLetterOrd);
        query.setParameter("POPUP_COMPLETE", "F");
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", 1);
        query.setParameter("IS_TEXT_REVISED", "F");
        query.setParameter("IS_POPUP_REVISED", "F");
        query.setParameter("IS_ATTACHMENT_REVISED", "F");
        query.setParameter("DETAIL_TASK_PLAN_REQ", "F");
        query.setParameter("IS_LETTER_DELETED", "F");
        query.setParameter("ATTACHMENT_GRP_INVESTIGATION", 0);
        query.setParameter("IS_INVEST_TEXT_REVISED", "F");
        query.setParameter("IS_INVEST_ATTACHMENT_REVISED", "F");
        
        query.executeUpdate();    
    }
    
    public void insertDispositionSerial(Long ncsn, String ncLetter, Long lineNumber, String businessUnit, Long ncTransactSn) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NC_SERIAL_DISP ");
        sql.append("(NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT, NC_TRANSACT_SN, QUANTITY) ");
        sql.append("VALUES (:NCSN, :NC_LETTER, :LINE_NUMBER, :BUSINESS_UNIT, :NC_TRANSACT_SN, :QUANTITY) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("NC_TRANSACT_SN", ncTransactSn);
        query.setParameter("QUANTITY", 1);
                
        query.executeUpdate();    
    }
    
    public void insertNcLineCls(Long ncsn, String ncLetter, Long lineNumber, String businessUnit, String whoModified, Long ncLetterOrd) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NCLINE_CLS ");
        sql.append("(NCSN, NC_LETTER, LINE_NUMBER, PHYSICAL_QTY, CLOSE_MTSN, LOGINID, NDATE, POPUP_LN_COMPLETE, NC_LETTER_ORD, POPUP_COMPLETE, ATTACHMENT_GRP, ");
        sql.append("BUSINESS_UNIT, REVISION, IS_TEXT_REVISED, IS_POPUP_REVISED, IS_ATTACHMENT_REVISED, IS_LETTER_DELETED) ");
        sql.append("SELECT :NCSN, :NC_LETTER, :LINE_NUMBER, :PHYSICAL_QTY, :CLOSE_MTSN, :WHO_MODIFIED, :DATE_MODIFIED, :POPUP_LN_COMPLETE, :NC_LETTER_ORD, :POPUP_COMPLETE, :ATTACHMENT_GRP, ");
        sql.append(":BUSINESS_UNIT, :REVISION, :IS_TEXT_REVISED, :IS_POPUP_REVISED, :IS_ATTACHMENT_REVISED, :IS_LETTER_DELETED ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("FROM DUAL ");
        }
        sql.append("WHERE NOT EXISTS (SELECT 1 FROM NCLINE_CLS WHERE NCSN = :NCSN AND NC_LETTER = :NC_LETTER AND LINE_NUMBER = :LINE_NUMBER AND BUSINESS_UNIT = :BUSINESS_UNIT)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("PHYSICAL_QTY", 0);
        query.setParameter("CLOSE_MTSN", 0);
        query.setParameter("WHO_MODIFIED", whoModified);
        Date date = dateUtils.getCurrentUTCDate();
        query.setParameter("DATE_MODIFIED", date); 
        query.setParameter("POPUP_LN_COMPLETE", "F");
        query.setParameter("NC_LETTER_ORD", ncLetterOrd);
        query.setParameter("POPUP_COMPLETE", "F");
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", 1);
        query.setParameter("IS_TEXT_REVISED", "F");
        query.setParameter("IS_POPUP_REVISED", "F");
        query.setParameter("IS_ATTACHMENT_REVISED", "F");
        query.setParameter("IS_LETTER_DELETED", "F");
        
        int recordsUpdated = query.executeUpdate();  
        
        if (recordsUpdated > 0) {
            insertNcLineClsHist(ncsn, ncLetter, lineNumber, businessUnit, whoModified, date, ncLetterOrd);
        }
    }
    
    public void insertNcLineClsHist(Long ncsn, String ncLetter, Long lineNumber, String businessUnit, String whoModified, Date date, Long ncLetterOrd) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("INSERT INTO NCLINE_CLS_HIST ");
        sql.append("(NCSN, NC_LETTER, LINE_NUMBER, PHYSICAL_QTY, CLOSE_MTSN, LOGINID, NDATE, POPUP_LN_COMPLETE, NC_LETTER_ORD, POPUP_COMPLETE, ATTACHMENT_GRP, ");
        sql.append("BUSINESS_UNIT, REVISION, IS_TEXT_REVISED, IS_POPUP_REVISED, IS_ATTACHMENT_REVISED, IS_LETTER_DELETED) ");
        sql.append("VALUES (:NCSN, :NC_LETTER, :LINE_NUMBER, :PHYSICAL_QTY, :CLOSE_MTSN, :WHO_MODIFIED, :DATE_MODIFIED, :POPUP_LN_COMPLETE, :NC_LETTER_ORD, :POPUP_COMPLETE, :ATTACHMENT_GRP, ");
        sql.append(":BUSINESS_UNIT, :REVISION, :IS_TEXT_REVISED, :IS_POPUP_REVISED, :IS_ATTACHMENT_REVISED, :IS_LETTER_DELETED) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("PHYSICAL_QTY", 0);
        query.setParameter("CLOSE_MTSN", 0);
        query.setParameter("WHO_MODIFIED", whoModified);
        query.setParameter("DATE_MODIFIED", date); 
        query.setParameter("POPUP_LN_COMPLETE", "F");
        query.setParameter("NC_LETTER_ORD", ncLetterOrd);
        query.setParameter("POPUP_COMPLETE", "F");
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", 1);
        query.setParameter("IS_TEXT_REVISED", "F");
        query.setParameter("IS_POPUP_REVISED", "F");
        query.setParameter("IS_ATTACHMENT_REVISED", "F");
        query.setParameter("IS_LETTER_DELETED", "F");
        
        query.executeUpdate();  
    }
    
    public long getNcLetterOrd(long ncsn, String ncLetter, long lineNumber, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession(); 
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("SELECT NC_LETTER_ORD ");
        sql.append("FROM NCLINE_D ");
        sql.append("WHERE NCSN = :NCSN AND NC_LETTER = :NC_LETTER ");
        sql.append("AND LINE_NUMBER = :LINE_NUMBER AND BUSINESS_UNIT = :BUSINESS_UNIT");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("NC_LETTER", ncLetter);
        query.setParameter("LINE_NUMBER", lineNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        Number result = (Number) query.uniqueResult();
        
        return result.longValue();
    }

    public NclineD getLastNclineD(Session session, List<String> buList, String partNumber, String serialNum, boolean allPartFilter) {
        StringBuilder sb = new StringBuilder(1024);

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("SELECT \n");
        }else{
            sb.append("SELECT TOP 1 \n");
        }
        sb.append(" NCLINE_D.* \n");
        sb.append("FROM NONCONFORM \n");
        sb.append("INNER JOIN NC_SERIAL_MASTER ON NC_SERIAL_MASTER.NCSN = NONCONFORM.NCSN AND NC_SERIAL_MASTER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        sb.append("INNER JOIN NC_SERIAL_DISP ON NC_SERIAL_DISP.NCSN = NC_SERIAL_MASTER.NCSN \n");
        sb.append("        AND NC_SERIAL_DISP.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN \n");
        sb.append("        AND NC_SERIAL_DISP.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT \n");
        sb.append("INNER JOIN NCLINE_D ON NCLINE_D.NCSN = NC_SERIAL_DISP.NCSN \n");
        sb.append("        AND NCLINE_D.NC_LETTER = NC_SERIAL_DISP.NC_LETTER \n");
        sb.append("        AND NCLINE_D.LINE_NUMBER = NC_SERIAL_DISP.LINE_NUMBER \n");
        sb.append("        AND NCLINE_D.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT \n");
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("NONCONFORM.NC_PN"));
        }
//        sb.append("WHERE NONCONFORM.NC_PN IN ( :partList ) \n");

        sb.append(" WHERE NONCONFORM.BUSINESS_UNIT IN ( :buList ) \n");
        sb.append("AND NONCONFORM.NC_STATUS <> 'VD' \n");
        sb.append("AND NC_SERIAL_MASTER.SN = :serialNum \n");
         if(!allPartFilter) {
            sb.append(" AND NONCONFORM.NC_PN = :partNumber \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" AND ROWNUM = 1 \n");
        }
        sb.append("ORDER BY NCLINE_D.NDATE DESC \n");

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity(NclineD.class);

        query.setParameterList( "buList", buList );
//        query.setParameterList( "partList", partList );
        query.setParameter( "serialNum", serialNum );
        if(!allPartFilter){
            query.setParameter("partNumber", partNumber);
        }

        List<NclineD> qlist = query.list();
        NclineD response = null;
        if ( qlist != null && qlist.size() > 0 ) {
            // most recent record
            response = qlist.get( 0 );
        }
        return response;
    }

    public NcDispManager getDispositionManagerRecord(DispositionManagerRequestDTO aRequest) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aRequest.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", aRequest.getNcsn()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aRequest.getNcLetter()));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", aRequest.getLineNumber()));

        NcDispManager dispManager = querySingle(session, NcDispManager.class, conditions);

        return dispManager;
    }
}
