/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.NcApprovalResultDTO;
import com.tiptech.tipqadatamodel.dto.NcApprovalResultListDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialNcEntryDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.List;
import java.util.Date;
import static java.util.Objects.isNull;

import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "NonconformanceDAO")
@Transactional
public class NonconformanceDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NonconformanceDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private UserDAO userDAO;
    
    //lgh - 12/3/2015: This query is specific to the portal. Please implement a general nonconformance request as a separate method
    public List<Nonconform> getPortalNonconformances(PortalRequestDTO portalRequest, List<String> allowedTypes) throws Exception {
        //Base query:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT distinct n.* "
//                    + " n.NC_TYPE, "
//                    + " n.NC_PN, "
//                    + " n.NC_DATE_CREAT, "
//                    + " n.NC_DATE_CLS, "
//                    + " n.NC_STATUS, "
//                    + " n.NC_PROGRAMCODE, "
//                    + " n.NC_SUMMARY, "
//                    + " n.BUSINESS_UNIT, "
//                    + " n.NC_LOCATION, "
//                    + " n.SITE_CODE "
        );
        sql.append(" FROM NONCONFORM n ");
        sql.append(" LEFT JOIN NC_TYPE_HIST ON n.NC_TYPE = NC_TYPE_HIST.TYPE_CODE ");
        sql.append(" AND n.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV  ");
        sql.append(" AND n.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN NCLINE_C ON n.NCSN = NCLINE_C.NCSN ");
        sql.append(" AND n.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN NCLINE_D ON n.NCSN = NCLINE_D.NCSN ");
        sql.append(" AND n.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT ");
        sql.append(" WHERE (n.BUSINESS_UNIT = :BUSINESS_UNIT) ");

        //Now we append additional filters based on session information:
        if (portalRequest.getCustomer() != null) {
            sql.append(" AND (n.CUSTOMER_NUMBER = :CUST_NUM) ");
        }

        if (portalRequest.getSupplier() != null) {
            sql.append(" AND (n.NC_SUPPLIER = :SUPPLIER) ");


            if (portalRequest.getActivateSupplierBySiteCode() && portalRequest.getSiteCode() != null) {
                sql.append(" AND (n.SITE_CODE = :SITE_CODE) ");
            }

            sql.append(" AND (n.NC_WHO_RESP = :LOGIN_ID ");
            sql.append(" OR NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
            sql.append(" AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' ");
            sql.append(" AND NCLINE_C.CA_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
            sql.append(" AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' ");
            sql.append(" AND NCLINE_D.CAUSE_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' ");
            sql.append(" AND (NCLINE_D.CAUSE_CODE ");
            sql.append(" IN (Select CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NCLINE_C.CA_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')))) ");
        }

        if (allowedTypes != null && !allowedTypes.isEmpty()) {
            sql.append(" AND (n.NC_TYPE in (:NC_TYPES)) ");
        } else {
            sql.append(" AND (n.NC_TYPE = '999') ");
        }

        switch (portalRequest.getRecordStatus()) {
            case Open:
                sql.append(" AND (NOT(n.NC_STATUS IN ('CLS','VD'))) ");
                break;
            case ClosedInLast365:
                sql.append(" AND (n.NC_STATUS = 'CLS') AND (n.NC_DATE_CLS >= :DATE) ");
                break;
            case All:
                sql.append(" AND (NOT n.NC_STATUS = 'VD') ");
                break;
            default://Do nothing.
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.addEntity(Nonconform.class);

        //Set up the sql bindings:
        query.setParameter("BUSINESS_UNIT", portalRequest.getBusinessUnit());


        if (portalRequest.getCustomer() != null) {
            query.setParameter("CUST_NUM", portalRequest.getCustomer());
        }

        if (portalRequest.getSupplier() != null) {
            query.setParameter("SUPPLIER", portalRequest.getSupplier());
            query.setParameter("LOGIN_ID", portalRequest.getLoginId());

            if (portalRequest.getActivateSupplierBySiteCode() && portalRequest.getSiteCode() != null) {
                query.setParameter("SITE_CODE", portalRequest.getSiteCode());  
            }
        }

        if (allowedTypes != null && !allowedTypes.isEmpty()) {
            query.setParameterList("NC_TYPES", allowedTypes);
        }


        if (portalRequest.getRecordStatus() == RecordStatus.ClosedInLast365) {
            Calendar calendar = Calendar.getInstance(); // this would default to now
            calendar.add(Calendar.DAY_OF_YEAR, -365);
            query.setParameter("DATE", calendar.getTime());
        }

        List nonconform = query.list();
        return nonconform;
//        List<Nonconform> results = query.list();
//        List<PortalNonconformanceResponseDTO> nonconformances = new ArrayList(results.size());
//        for (Nonconform nonconformance: results){
//            PortalNonconformanceResponseDTO response = new PortalNonconformanceResponseDTO();
//            response.setSiteCode(nonconformance.getSiteCode());
//            response.setBusinessUnit(nonconformance.getBusinessUnit());
//            response.setNcNumber(nonconformance.getNcnumber());
//            response.setNcStatus(nonconformance.getNcStatus());
//            response.setNcPn(nonconformance.getNcPn());
//            response.setNcDateCreat(nonconformance.getNcDateCreat());
//            response.setNcDateCls(nonconformance.getNcDateCls());
//            response.setNcSummary(nonconformance.getNcSummary());
//            response.setNcLocation(nonconformance.getNcLocation());
//            response.setNcProgramCode(nonconformance.getNcProgramcode());
//
//            nonconformances.add(response);                
//        }
//
//        return nonconformances;
    }
    
    public Nonconform getNonconformance(String ncnumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Nonconform.class);
        cr.add(Restrictions.eq("ncnumber", ncnumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        Nonconform ncRecord = (Nonconform) cr.uniqueResult();
        return ncRecord;
    }
    
    public Nonconform getNonconformance(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Nonconform.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        Nonconform ncRecord = (Nonconform) cr.uniqueResult();
        return ncRecord;
    }
    
    public void saveNonconformance(Nonconform aNonconformance) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(aNonconformance, true);
    }
    
    public void updateNonconformance(Nonconform aNonconformance) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(aNonconformance, false);
    }
    
    private void writeNonconformance(Nonconform aNonconformance, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        ZNextId zNextIdNonconform = null;
        
        if (isNewRecord) {
            zNextIdNonconform = getNext("NONCONFORM", aNonconformance.getBusinessUnit(), "NCSN");
            aNonconformance.setNcsn(zNextIdNonconform.getNextId());
            
            String ncNumber = aNonconformance.getNcType() + getPaddedNcsn(aNonconformance.getNcsn());
            aNonconformance.setNcnumber(ncNumber);
        }
        
        NonconformHist ncHist = new NonconformHist();
        
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            if (isNewRecord) {
                session.save(aNonconformance);
            } else {
                session.update(aNonconformance);
            }
            
            BeanUtils.copyProperties(aNonconformance, ncHist); //lgh: copying after main table save
            session.save(ncHist);
          
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
        
    public List<Ncline> getNclines(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Ncline.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<Ncline> nclineRecords = cr.list();
        return nclineRecords;
    }
    
    public Ncline getNcline(long ncsn, String aLetter, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Ncline.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("ncLetter", aLetter));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        Ncline nclineRecord = (Ncline) cr.uniqueResult();
        return nclineRecord;
    }
    
    public void saveNcLine(Ncline anNcline, String lineText, String investigationText) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, lineText, investigationText, true);
    }
    
    public void updateNcLine(Ncline anNcline, String lineText, String investigationText) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, lineText, investigationText, false);
    }
 
    private void writeNcLine(Ncline anNcline, String lineText, String investigationText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        NclineHist nclineHist = new NclineHist();
        
        try {
            long tempMtsn;

            if (anNcline.getNclineMtsn() == null) {
                tempMtsn = 0;
            } else {
                tempMtsn = anNcline.getNclineMtsn();
            }
            //TODO lgh: check to see if memo text is already the same?
            long mtsn = memosDAO.updateMemo("NC", lineText, anNcline.getBusinessUnit(), tempMtsn);
            anNcline.setNclineMtsn(mtsn);
            nclineHist.setNclineMtsn(mtsn); //TODO lgh: check how history memos are handled.    
            
            if (isNewRecord) {
                session.save(anNcline);
            } else {
                session.update(anNcline);
            }
            
            BeanUtils.copyProperties(anNcline, nclineHist);
            session.save(nclineHist);
            
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    //JPC 4/5/16 ID#32239 Delete NC Letter and related serial create records. 
    public void deleteNcLetter(Ncline ncl) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        NclineHist nclineHist = new NclineHist();

        try {
            //Delete child ncSerialCreate records 
            Query query = session.createQuery("delete NcSerialCreate where ncsn = :ncsn and ncLetter = :ncLetter and businessUnit = :businessUnit");
            query.setParameter("ncsn", ncl.getNcsn());
            query.setParameter("ncLetter", ncl.getNcLetter());
            query.setParameter("businessUnit", ncl.getBusinessUnit());            
            query.executeUpdate();
            
            session.delete(ncl);
            //JPC 4/8/16 ID#32239 mark letter as deleted in audit trail.
            BeanUtils.copyProperties(ncl, nclineHist);
            nclineHist.setIsLetterDeleted("T");
            nclineHist.setRevision(ncl.getRevision() + 1);
            session.save(nclineHist);            

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }   
    }
    
    public List<NcSerialMaster> getNcSerialMasters(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialMaster> result = cr.list();
        return result;
    }

    public long getNcSerialMasterCount(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialMaster> record = cr.list();
        return record.size();
    }
    
    public NcSerialMaster getNcSerialMaster(long anNcTransactSn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncTransactSn", anNcTransactSn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        NcSerialMaster record = (NcSerialMaster) cr.uniqueResult();
        return record;
    }
    
    //mwi 6/7/2016 #31965
    public NcSerialMaster getNcSerialMaster(long ncsn, String serialNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("sn", serialNumber));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        NcSerialMaster record = (NcSerialMaster) cr.uniqueResult();
        return record;
    }
    
    public void saveNcSerialMaster(NcSerialMaster traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialMaster(traceableElement, true);
    }
    
    public void updateNcSerialMaster(NcSerialMaster traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialMaster(traceableElement, false);
    }
    
    private void writeNcSerialMaster(NcSerialMaster traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(10000);
            if (isNewRecord) {
                ZNextId transactNext = getNext("NC_SERIAL_MASTER", traceableElement.getBusinessUnit(), "NC_TRANSACT_SN");
                traceableElement.setNcTransactSn(transactNext.getNextId());
                
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<NcSerialCreate> getNcSerialCreates(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialCreate.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialCreate> records = cr.list();
        return records;        
    }
    
    public NcSerialCreate getNcSerialCreate(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialCreate.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("ncLetter", aLetter));
        cr.add(Restrictions.eq("ncTransactSn", anNcTransactSn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        NcSerialCreate record = (NcSerialCreate) cr.uniqueResult();
        return record;
    }
    //JPC 12/27/15 
    public long getNcSerialCreateCount(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialCreate.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialCreate> record = cr.list();
        return record.size();
    }
    
    public void deleteNcSerialCreate(NcSerialCreate traceableElement) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            session.delete(traceableElement);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }     
    }
    
    public void saveNcSerialCreate(NcSerialCreate traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCreate(traceableElement, true);
    }
    
    public void updateNcSerialCreate(NcSerialCreate traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCreate(traceableElement, false);
    }
    
    private void writeNcSerialCreate(NcSerialCreate traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            if (isNewRecord) {
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public NcSerialDisp getNcSerialDisp(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialDisp.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("ncLetter", aLetter));
        cr.add(Restrictions.eq("ncTransactSn", anNcTransactSn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        NcSerialDisp record = (NcSerialDisp) cr.uniqueResult();
        return record;
    }
    
    private long getNcSerialDispCount(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialDisp.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialDisp> records = cr.list();
        return records.size();    
    }
    
    public List<NcPwadmin> getNcPwadmins(String aLoginId, String aBusinessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select * from NC_PWADMIN where BUSINESS_UNIT = :BUSINESS_UNIT and SECURITY_GROUP in ");
        sql.append(" (select SECURITY_GROUP from AC_ID_SECGRP_REL where LOGINID = :LOGINID and BUSINESS_UNIT = :BUSINESS_UNIT)");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(NcPwadmin.class);
        
        query.setParameter("LOGINID", aLoginId);
        query.setParameter("BUSINESS_UNIT", aBusinessUnit);
        
        List<NcPwadmin> pwadmins = query.list();
        
        return pwadmins;
    }
    
    
    public void mrbUpload(Nonconform aNonconformance, String holdStatus, String masterBusinessUnit) throws Exception {
        if (isNull(aNonconformance.getWorkOrder()) || aNonconformance.getWorkOrder().isEmpty()) {
            return;
        }

        long transId = updateGHostTrans(aNonconformance, holdStatus);
        updateGHostTransDisp(aNonconformance, transId, masterBusinessUnit); 
    }
    
    public NcApprovalResultListDTO getNcApprovals(Long ncsn, String businessUnit, String ncTypeCode, Boolean enableApprovalRelation){
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = null;
        StringBuilder sql = null;
        
        if (enableApprovalRelation){
            sql = new StringBuilder(2048);
            sql.append("SELECT NA.*, GAP.FORCE_LOGINID_USE  \n");
            sql.append("FROM NC_APPROVALS NA, G_APPR_GROUPS GAP, NCLINE_D ND, NONCONFORM NON  \n");
            sql.append("WHERE (ND.NCSN = :ncsn)  \n");
            sql.append("AND (ND.BUSINESS_UNIT = :businessUnit)  \n");
            sql.append("AND (NON.NCSN = :ncsn)  \n");
            sql.append("AND (NON.BUSINESS_UNIT = :businessUnit)  \n");
            sql.append("AND ((NA.LOCATE_CODE IS NULL) OR (NA.LOCATE_CODE = '') OR (NA.LOCATE_CODE = NON.NC_LOCATION))  \n");
            sql.append("AND (NA.BUSINESS_UNIT = NON.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.DISPOSITION = ND.DISPOSITION)  \n");
            sql.append("AND (NA.BUSINESS_UNIT = ND.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.APPROVAL_GROUP = GAP.APPROVAL_GROUP)  \n");
            sql.append("AND (NA.BUSINESS_UNIT = GAP.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.APPLY_TO_WA = 'T')  \n");
            sql.append("AND (NA.NC_TYPE = :ncTypeCode)  \n");
            sql.append("ORDER BY NA.ASMNT_ORDER, NA.APPROVAL_GROUP  \n");
            
            query = session.createSQLQuery(sql.toString());
            query.setParameter("ncsn", ncsn);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("ncTypeCode", ncTypeCode);
            
            List<Object[]> queryResponse = query.list();
            if (!queryResponse.isEmpty()){
                List<NcApprovalResultDTO> ncApprovalResultList = new ArrayList();
                for (Object[] queryRow : queryResponse){
                    ncApprovalResultList.add(new NcApprovalResultDTO(queryRow));
                }
                boolean hasLocateCode = false;
                for (NcApprovalResultDTO ncApprovalResult : ncApprovalResultList){
                    if (!isNull(ncApprovalResult.getLocateCode()) || !"".equals(ncApprovalResult.getLocateCode())){
                        //If one element contains a non empty result code, we return the queryResults.
                        NcApprovalResultListDTO response = new NcApprovalResultListDTO();
                        response.setNcApprovalResultList(ncApprovalResultList);
                        return response;
                    }
                }  
            }
        }
        
        sql = new StringBuilder(2048);
        sql.append("SELECT NA.*, GAP.FORCE_LOGINID_USE  \n");
        sql.append("FROM NC_APPROVALS NA, G_APPR_GROUPS GAP, NCLINE_D ND  \n");
        sql.append("WHERE (ND.NCSN = :ncsn)  \n");
        sql.append("AND (ND.BUSINESS_UNIT = :businessUnit)  \n");
        sql.append("AND (NA.APPROVAL_GROUP = GAP.APPROVAL_GROUP)  \n");
        sql.append("AND (NA.BUSINESS_UNIT = GAP.BUSINESS_UNIT)  \n");
        sql.append("AND (NA.DISPOSITION = ND.DISPOSITION)  \n");
        sql.append("AND (NA.BUSINESS_UNIT = ND.BUSINESS_UNIT)  \n");
        sql.append("AND ((NA.LOCATE_CODE IS NULL) or (NA.LOCATE_CODE = ''))  \n");
        sql.append("AND (NA.APPLY_TO_WA = 'T')  \n");
        sql.append("AND (NA.NC_TYPE = :ncTypeCode)  \n");
        sql.append("ORDER BY NA.ASMNT_ORDER, NA.APPROVAL_GROUP \n");
            
        query = session.createSQLQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncTypeCode", ncTypeCode);

        List<Object[]> queryResponse = query.list();
        if (!queryResponse.isEmpty()){
            List<NcApprovalResultDTO> ncApprovalResultList = new ArrayList();
            for (Object[] queryRow : queryResponse){
                ncApprovalResultList.add(new NcApprovalResultDTO(queryRow));
            }
            NcApprovalResultListDTO response = new NcApprovalResultListDTO();
            response.setNcApprovalResultList(ncApprovalResultList);
            return response;
        }
        
        return new NcApprovalResultListDTO();
    }
    
    private long updateGHostTrans(Nonconform aNonconformance, String holdStatus) throws SQLException {
        String QtySubSelect = "(SELECT COALESCE(SUM(LINE_QTY), 0) as %s FROM NCLINE_D WHERE NCSN = :NCSN and BUSINESS_UNIT = :BUSINESS_UNIT " +
            " and exists (select 1 from G_DISP_CODES where NCLINE_D.DISPOSITION = G_DISP_CODES.DIS_CODE and G_DISP_CODES.MRP_DIS_CODE = '%s')), ";
        
        GWorkOrderOperationSteps steps = getUploadSteps(aNonconformance);
        
        String hostOrg = "";
        String opControlInspection = "F";
        String opControlManufacturing = "F";
        String opControlOsp = "F";
        
        if (!isNull(steps)) {
            if (!isNull(steps.getHostOrganization()) && !steps.getHostOrganization().isEmpty()) {
                hostOrg = steps.getHostOrganization();
            }            
            
            if (!isNull(steps.getOpControlInspection()) && !steps.getOpControlInspection().isEmpty()) {
                opControlInspection = steps.getOpControlInspection();
            }
            
            if (!isNull(steps.getOpControlManufacturing()) && !steps.getOpControlManufacturing().isEmpty()) {
                opControlManufacturing = steps.getOpControlManufacturing();
            }
            
            if (!isNull(steps.getOpControlOsp()) && !steps.getOpControlOsp().isEmpty()) {
                opControlOsp = steps.getOpControlOsp();
            }  
        }
        
        StringBuilder sql = new StringBuilder(2048);              
        sql.append("INSERT INTO G_HOST_TRANS (MODULE_CODE, ");
        sql.append(" QA_ORDER_NUMBER, NCSN, NC_SUMMARY, QTY_ACCEPTED, QTY_REJECTED, ");
        sql.append(" QTY_SCRAP, QTY_MRB, QTY_DESTROYED, ");
        if (aNonconformance.getNcDateCls() != null ){                
            sql.append(" DATE_COMPLETED, ");
        }
        sql.append(" LOCATION, TRANSTAT, TRANS_ID, INSP_BY, BUSINESS_UNIT, PART_NUMBER, PART_REVISION,");
        sql.append(" OPERATION_CODE, NCNUMBER, NC_REFERENCE_DOC, ");
        sql.append(" STEP_ORDER, STEP_ORDER_SUB, HOST_ORGANIZATION, ORIG_LOT_QTY, PERSONNEL_ID, ");
        sql.append(" OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP, ");
        sql.append(" HOLD_STATUS, DATE_MODIFIED)");
        sql.append(" VALUES (:MODULE_CODE, :QA_ORDER_NUMBER, :NCSN, :NC_SUMMARY, ");
        sql.append(String.format(QtySubSelect, "QTY_ACCEPTED", "A"));
        sql.append(String.format(QtySubSelect, "QTY_REJECTED", "R"));
        sql.append(String.format(QtySubSelect, "QTY_SCRAP", "S"));
        sql.append(String.format(QtySubSelect, "QTY_MRB", "M"));
        sql.append(String.format(QtySubSelect, "QTY_DESTROYED", "D"));
        if (aNonconformance.getNcDateCls() != null ){        
            sql.append(" :DATE_COMPLETED, ");
        }
        sql.append(" :LOCATION, :TRANSTAT, :TRANS_ID, :INSP_BY, :BUSINESS_UNIT, ");
        sql.append(" :PART_NUMBER, :PART_REVISION, :OPERATION_CODE, :NCNUMBER, :NC_REFERENCE_DOC,");
        sql.append(" :STEP_ORDER, :STEP_ORDER_SUB, :HOST_ORGANIZATION, :ORIG_LOT_QTY, :PERSONNEL_ID, ");
        sql.append(" :OP_CONTROL_INSPECTION, :OP_CONTROL_MANUFACTURING, :OP_CONTROL_OSP, ");
        sql.append(" :HOLD_STATUS, :DATE_MODIFIED)");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GHostTrans.class);
        
        query.setParameter("MODULE_CODE", "NC");
        query.setParameter("QA_ORDER_NUMBER", aNonconformance.getWorkOrder());
        query.setParameter("NCSN", aNonconformance.getNcsn());
        query.setParameter("NC_SUMMARY", aNonconformance.getNcSummary());
        if (aNonconformance.getNcDateCls() != null ){
            query.setParameter("DATE_COMPLETED", aNonconformance.getNcDateCls());
        }
        query.setParameter("LOCATION", aNonconformance.getNcLocation() == null ? "" : aNonconformance.getNcLocation());
        query.setParameter("TRANSTAT", "R");
        
        ZNextId nextId = getNext("G_HOST_TRANS", aNonconformance.getBusinessUnit(), "TRANS_ID");
        long aTransId = nextId.getNextId();
        query.setParameter("TRANS_ID", aTransId);
        
        query.setParameter("INSP_BY", aNonconformance.getNcInspector());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        query.setParameter("PART_NUMBER", aNonconformance.getNcPn() == null ? "" : aNonconformance.getNcPn());
        query.setParameter("PART_REVISION", aNonconformance.getNcPnRev() == null ? "" : aNonconformance.getNcPnRev());
        query.setParameter("NCNUMBER", aNonconformance.getNcnumber());
        query.setParameter("NC_REFERENCE_DOC", aNonconformance.getNcReferenceDoc() == null ? "" : aNonconformance.getNcReferenceDoc());
        
        //JPC 12/27/15 Populate the rotuing data fields based on the NC Status    
        if(aNonconformance.getNcStatus().equals("WD")){
            query.setParameter("OPERATION_CODE", aNonconformance.getHoldOperationCode() == null ? "" : aNonconformance.getHoldOperationCode());

            Long stepOrder = aNonconformance.getHoldStepOrder() == null ? 0 : aNonconformance.getHoldStepOrder();
            Long subStepOrder = aNonconformance.getHoldStepOrderSub() == null ? 1 : aNonconformance.getHoldStepOrderSub();

            query.setParameter("STEP_ORDER", stepOrder);
            query.setParameter("STEP_ORDER_SUB", subStepOrder);            
        } else {
            if(aNonconformance.getNcStatus().equals("CLS")){
                String operationCode = "";
                long stepOrder = 0;
                long subStepOrder = 0;
                if(aNonconformance.getReworkOperationCode() != null){
                    operationCode = aNonconformance.getReworkOperationCode() == null ? "" : aNonconformance.getReworkOperationCode();
                    stepOrder = aNonconformance.getReworkStepOrder() == null ? 0 : aNonconformance.getReworkStepOrder();
                    subStepOrder = aNonconformance.getReworkStepOrderSub() == null ? 1 : aNonconformance.getReworkStepOrderSub();                    
                } else {
                    if(aNonconformance.getHoldOperationCode() != null){
                        operationCode = aNonconformance.getHoldOperationCode() == null ? "" : aNonconformance.getHoldOperationCode();
                        stepOrder = aNonconformance.getHoldStepOrder() == null ? 0 : aNonconformance.getHoldStepOrder();
                        subStepOrder = aNonconformance.getHoldStepOrderSub() == null ? 1 : aNonconformance.getHoldStepOrderSub();                        
                    } else {
                        operationCode = aNonconformance.getOperationCode() == null ? "" : aNonconformance.getOperationCode();
                        stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
                        subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 : aNonconformance.getStepOrderSub();
                    }                        
                }
                query.setParameter("OPERATION_CODE", operationCode);
                query.setParameter("STEP_ORDER", stepOrder);
                query.setParameter("STEP_ORDER_SUB", subStepOrder);
            } else {  //NEW
                query.setParameter("OPERATION_CODE", aNonconformance.getOperationCode() == null ? "" : aNonconformance.getOperationCode());

                Long stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
                Long subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 : aNonconformance.getStepOrderSub();

                query.setParameter("STEP_ORDER", stepOrder);
                query.setParameter("STEP_ORDER_SUB", subStepOrder);
            }
        }
        query.setParameter("HOST_ORGANIZATION", hostOrg);
        query.setParameter("ORIG_LOT_QTY", aNonconformance.getNcLotQty());
        query.setParameter("PERSONNEL_ID", userDAO.getPersonnelId(aNonconformance.getWhoModified()));
        query.setParameter("OP_CONTROL_INSPECTION", opControlInspection);
        query.setParameter("OP_CONTROL_MANUFACTURING", opControlManufacturing);
        query.setParameter("OP_CONTROL_OSP", opControlOsp);
        query.setParameter("HOLD_STATUS", holdStatus);  //JPC 12/27/15
        Date currentDate = dateUtils.getCurrentDBDate();
        query.setParameter("DATE_MODIFIED", currentDate);  //JPC 12/27/15
       
        query.executeUpdate();    
        
        return aTransId;  //JPC 12/27/15  used to find the PK in updateGHostTransDisp
    }
    
    private void updateGHostTransDisp(Nonconform aNonconformance, long transId, String masterBusinessUnit) throws SQLException {
                
        Session session = sessionFactory.getCurrentSession();
        
        long recordCount;
        String TraceableSubSelect;
        String fromTable; 
        
        //JPC Get the current status of the NC and use that to determine what table to query for serials
        if(aNonconformance.getNcStatus().equalsIgnoreCase("NEW")) {
            recordCount = getNcSerialMasterCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            TraceableSubSelect = "(select %s from NC_SERIAL_MASTER NSM where NSM.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN " +
              " and NSM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT), ";
            fromTable = "NC_SERIAL_MASTER";
        } else {
            if((!aNonconformance.getNcStatus().equalsIgnoreCase("CLS")) && (!aNonconformance.getNcStatus().equalsIgnoreCase("WCL"))) {
                recordCount = getNcSerialCreateCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
                TraceableSubSelect = "(select %s from NC_SERIAL_MASTER where NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_CREATE.NC_TRANSACT_SN " +
                    " and NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_CREATE.BUSINESS_UNIT), ";
                fromTable = "NC_SERIAL_CREATE";
            } else {
                recordCount = getNcSerialDispCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());        
                TraceableSubSelect = "(select %s from NC_SERIAL_MASTER where NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_DISP.NC_TRANSACT_SN " +
                    " and NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT), ";
                fromTable = "NC_SERIAL_DISP";
            }
        }
                
        if (recordCount <= 0) {
            return;
        }
        
        //Get gHostTransPK, from transId and businessUnit
        //TODO: refactor this to utility or MRB/ghosttrans DAO. 
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("transId", transId));
        cr.add(Restrictions.eq("businessUnit", aNonconformance.getBusinessUnit()));
        GHostTrans gHostTrans = (GHostTrans) cr.uniqueResult();
        long gHostTransPk = gHostTrans.getGHostTransPk();
        
        StringBuilder sql = new StringBuilder(2048);
        
        ZNextId nextId = getNext("G_HOST_TRANS_DISP", aNonconformance.getBusinessUnit(), "TRANS_ID", recordCount);
        Long firstId = nextId.getNextId() - recordCount;
        
        sql.append("insert into G_HOST_TRANS_DISP (TRANS_ID, BUSINESS_UNIT, MODULE_CODE, ");
        sql.append(" QA_ORDER_NUMBER, TRANSTAT, SERIAL_NUM, LOT_CODE, DATE_CODE, DISPOSITION, QUANTITY, ");
        sql.append(" HOST_INSP_ID, HOST_SERIAL_LOT_SUB_KEY, HOST_TRANS_QTY, NCNUMBER, ARD_NUMBER, SYSTEM_LOT, HOST_ORDER_NUMBER, ");
        sql.append(" NCSN, DATE_MODIFIED, G_HOST_TRANS_PK) ");
        sql.append(" select (").append(firstId.toString()).append(" + ROW_NUMBER() OVER (ORDER BY NC_TRANSACT_SN)) as TRANSACT_SN, BUSINESS_UNIT, 'NC', :QA_ORDER_NUMBER, 'R', ");
        sql.append(String.format(TraceableSubSelect, "SN"));
        sql.append(String.format(TraceableSubSelect, "LOT_CODE"));
        sql.append(String.format(TraceableSubSelect, "DATE_CODE"));
        if(fromTable.equalsIgnoreCase("NC_SERIAL_DISP")){
            sql.append(" (select MRP_DIS_CODE from G_DISP_CODES where DIS_CODE = ");
            sql.append("  (select DISPOSITION from NCLINE_D where NCLINE_D.NCSN = NC_SERIAL_DISP.NCSN ");
            sql.append("  and NCLINE_D.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT ");
            sql.append("  and NCLINE_D.NC_LETTER = NC_SERIAL_DISP.NC_LETTER ");
            sql.append("  and NCLINE_D.LINE_NUMBER = NC_SERIAL_DISP.LINE_NUMBER) ");
            sql.append("  and G_DISP_CODES.BUSINESS_UNIT in (NC_SERIAL_DISP.BUSINESS_UNIT, :MBU)), ");
        } else {
            sql.append(" '',");
        }
        sql.append("  QUANTITY, NULL, NULL, NULL, :NCNUMBER, NULL , NULL, NULL, :NCSN, :DATE_MODIFIED, :G_HOST_TRANS_PK ");
        sql.append("  from ").append(fromTable).append(" where NCSN = :NCSN and BUSINESS_UNIT = :BUSINESS_UNIT");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GHostTransDisp.class);
        
        query.setParameter("NCSN", aNonconformance.getNcsn());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        if(fromTable.equalsIgnoreCase("NC_SERIAL_DISP")){
            query.setParameter("MBU", masterBusinessUnit);  
        }
        query.setParameter("QA_ORDER_NUMBER", aNonconformance.getWorkOrder());
        query.setParameter("NCNUMBER", aNonconformance.getNcnumber());
        query.setParameter("DATE_MODIFIED", dateUtils.getCurrentSQLDate());  //JPC 12/27/15
        query.setParameter("G_HOST_TRANS_PK", gHostTransPk);  //JPC 12/27/15
        
        query.executeUpdate();
    }
    
    private GWorkOrderOperationSteps getUploadSteps(Nonconform aNonconformance) {
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select * ");  //HOST_ORGANIZATION, OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP
        sql.append(" from G_WORK_ORDER_OPERATION_STEPS ");
        sql.append(" where WORK_ORDER = :WORK_ORDER ");
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" and OPERATION_CODE = :OPERATION_CODE ");
        sql.append(" and STEP_ORDER = :STEP_ORDER ");
        sql.append(" and STEP_ORDER_SUB = :STEP_ORDER_SUB ");
        sql.append(" and ROUTE_REV = (select ROUTE_REV from G_WORK_ORDERS where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        Long stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
        Long subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 :aNonconformance.getStepOrderSub();
        
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", aNonconformance.getWorkOrder());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        query.setParameter("OPERATION_CODE", aNonconformance.getOperationCode());
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", subStepOrder);
        return (GWorkOrderOperationSteps) query.uniqueResult();
    }
    
    private String getPaddedNcsn(long aNcsn) {
        String ncsn = String.valueOf(aNcsn);

        String paddedNcsn = "00000000".substring(ncsn.length()) + ncsn;
        
        return paddedNcsn;
    }
    //mwi 6/6/2016 #31965 - returns the highest Line Letter for a nonconformance
    public String getCurrentLineLetter(Long ncsn, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select MAX(NC_LETTER) ");
        sql.append(" from NCLINE ");
        sql.append(" where NCSN = :NCSN ");
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT ");
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        return (String)query.uniqueResult();    
    }
    
    public List<SerialNcEntryDTO> getSerialNcEntries(String busUnit, String workOrder, String opCode, Long stepOrder, Long stepOrderSub) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNcEntries(session, busUnit, workOrder, opCode, stepOrder, stepOrderSub);
    }
    
    public List<SerialNcEntryDTO> getSerialNcEntries(Session session, String busUnit, String workOrder, String opCode, Long stepOrder, Long stepOrderSub) {
        List<String> buList = new ArrayList<>();
        buList.add(busUnit);
        GBusinessUnit gBu =  businessUnitDAO.getGBusinessUnit(busUnit);
        if ( StringUtils.isNotEmpty(gBu.getParentBu()) ) {
            buList.add(gBu.getParentBu());
        }

        StringBuilder sql = new StringBuilder(2560);
        
        sql.append("select sm.sn, n.ncsn, n.nc_status, n.date_modified, d.nc_letter, d.line_number, c.mrp_dis_code \n");
        sql.append("from nonconform n \n");
        sql.append("inner join nc_serial_master sm on sm.ncsn = n.ncsn  and sm.business_unit = n.business_unit \n");
        sql.append("left join nc_serial_disp sd on sd.ncsn = sm.ncsn and sd.business_unit = sm.business_unit \n");
        sql.append("            and sd.nc_transact_sn = sm.nc_transact_sn \n");
        sql.append("left join ncline_d d on d.ncsn = sd.ncsn and d.business_unit = sd.business_unit and d.nc_letter = sd.nc_letter and d.line_number = sd.line_number \n");
        sql.append("left join g_disp_codes c on c.dis_code = d.disposition and c.business_unit in ( :buList ) \n");
        sql.append("where n.business_unit = :busUnit \n");
        sql.append("and n.work_order = :wo \n");
        sql.append("and n.operation_code = :opCode \n");
        sql.append("and n.step_order = :so \n");
        sql.append("and n.step_order_sub = :sos \n");
        sql.append("and nc_status <> 'VD' \n");
        sql.append(" \n");
        sql.append("UNION \n");
        sql.append(" \n");
        sql.append("select it.serial_num sn, it.child_ncsn ncsn, n.nc_status, n.date_modified, d.nc_letter, d.line_number, c.mrp_dis_code \n");
        sql.append("from ip_transact it \n");
        sql.append("inner join ip_record ip on ip.ipsn = it.ipsn and ip.business_unit = it.business_unit \n");
        sql.append("left join nonconform n on n.ncsn = it.child_ncsn and n.business_unit = it.business_unit \n");
        sql.append("left join nc_serial_master sm on sm.ncsn = n.ncsn  and sm.business_unit = n.business_unit and sm.sn = it.serial_num \n");
        sql.append("left join nc_serial_disp sd on sd.ncsn = sm.ncsn and sd.business_unit = sm.business_unit \n");
        sql.append("            and sd.nc_transact_sn = sm.nc_transact_sn \n");
        sql.append("left join ncline_d d on d.ncsn = sd.ncsn and d.business_unit = sd.business_unit and d.nc_letter = sd.nc_letter and d.line_number = sd.line_number \n");
        sql.append("left join g_disp_codes c on c.dis_code = d.disposition and c.business_unit in ( :buList ) \n");
        sql.append("where it.business_unit = :busUnit \n");
        sql.append("and ip.work_order = :wo \n");
        sql.append("and ip.operation_code = :opCode \n");
        sql.append("and ip.step_order = :so \n");
        sql.append("and ip.step_order_sub = :sos \n");
        sql.append("and (n.nc_status is null OR n.nc_status <> 'VD') \n");
        sql.append(" \n");
        sql.append("UNION \n");
        sql.append(" \n");
        sql.append("select sm.sn, n.ncsn, n.nc_status, n.date_modified, d.nc_letter, d.line_number, c.mrp_dis_code \n");
        sql.append("from nonconform n \n");
        sql.append("inner join nc_serial_master sm on sm.ncsn = n.ncsn  and sm.business_unit = n.business_unit \n");
        sql.append("left join nc_serial_disp sd on sd.ncsn = sm.ncsn and sd.business_unit = sm.business_unit \n");
        sql.append("            and sd.nc_transact_sn = sm.nc_transact_sn \n");
        sql.append("left join ncline_d d on d.ncsn = sd.ncsn and d.business_unit = sd.business_unit and d.nc_letter = sd.nc_letter and d.line_number = sd.line_number \n");
        sql.append("left join g_disp_codes c on c.dis_code = d.disposition and c.business_unit in ( :buList ) \n");
        sql.append("inner join ip_record ip on ip.ipsn = n.mod_link_sn and ip.business_unit = n.business_unit \n");
        sql.append("where n.business_unit = :busUnit \n");
        sql.append("and n.mod_link_from = 'IP'  \n");
        sql.append("and ip.work_order = :wo \n");
        sql.append("and ip.operation_code = :opCode \n");
        sql.append("and ip.step_order = :so \n");
        sql.append("and ip.step_order_sub = :sos \n");
        sql.append("and n.nc_status <> 'VD' \n");
        sql.append(" \n");
        sql.append("UNION \n");
        sql.append(" \n");
        sql.append("select sm.sn, n.ncsn, n.nc_status, n.date_modified, d.nc_letter, d.line_number, c.mrp_dis_code \n");
        sql.append("from nonconform n \n");
        sql.append("inner join nc_serial_master sm on sm.ncsn = n.ncsn  and sm.business_unit = n.business_unit \n");
        sql.append("left join nc_serial_disp sd on sd.ncsn = sm.ncsn and sd.business_unit = sm.business_unit \n");
        sql.append("            and sd.nc_transact_sn = sm.nc_transact_sn \n");
        sql.append("left join ncline_d d on d.ncsn = sd.ncsn and d.business_unit = sd.business_unit and d.nc_letter = sd.nc_letter and d.line_number = sd.line_number \n");
        sql.append("left join g_disp_codes c on c.dis_code = d.disposition and c.business_unit in ( :buList ) \n");
        sql.append("inner join sn_trans_hist tc on tc.snsn = n.mod_link_sn and tc.business_unit = n.business_unit \n");
        sql.append("where n.business_unit = :busUnit \n");
        sql.append("and n.mod_link_from = 'SN'  \n");
        sql.append("and tc.work_order = :wo \n");
        sql.append("and tc.operation = :opCode \n");
        sql.append("and tc.step_order = :so \n");
        sql.append("and tc.step_order_sub = :sos \n");
        sql.append("and n.nc_status <> 'VD' \n");
        sql.append(" \n");
        sql.append("UNION \n");
        sql.append(" \n");
        sql.append("select hist.serialnum sn, n.ncsn, n.nc_status, n.date_modified, d.nc_letter, d.line_number, c.mrp_dis_code \n");
        sql.append("from sn_trans_hist hist \n");
        sql.append("left join nonconform n on n.business_unit = hist.business_unit and n.ncsn = hist.ncsn \n");
        sql.append("left join nc_serial_master sm on sm.ncsn = n.ncsn  and sm.business_unit = n.business_unit and sm.sn = hist.serialnum \n");
        sql.append("left join nc_serial_disp sd on sd.ncsn = sm.ncsn and sd.business_unit = sm.business_unit \n");
        sql.append("            and sd.nc_transact_sn = sm.nc_transact_sn \n");
        sql.append("left join ncline_d d on d.ncsn = sd.ncsn and d.business_unit = sd.business_unit and d.nc_letter = sd.nc_letter  \n");
        sql.append("            and d.line_number = sd.line_number \n");
        sql.append("left join g_disp_codes c on c.dis_code = d.disposition and c.business_unit in ( :buList ) \n");
        sql.append("where hist.business_unit = :busUnit \n");
        sql.append("and hist.work_order = :wo \n");
        sql.append("and hist.operation = :opCode \n");
        sql.append("and hist.step_order = :so \n");
        sql.append("and hist.step_order_sub = :sos \n");
        sql.append("and ( n.nc_status is null OR n.nc_status <> 'VD') \n");
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", busUnit);
        query.setParameter("wo", workOrder);
        query.setParameter("opCode", opCode);
        query.setParameter("so", stepOrder != null ? stepOrder : BigDecimal.ZERO);
        query.setParameter("sos", stepOrderSub!= null ? stepOrderSub : BigDecimal.ZERO);
        query.setParameterList("buList", buList);
        
        List<Object[]> olist = query.list();
        List<SerialNcEntryDTO> res = new ArrayList<>();
        
        for (Object[] item : olist) {
            SerialNcEntryDTO dto = new SerialNcEntryDTO();
            int idx = 0;
            dto.setSerialNumber((String) item[idx++]);
            if (item[idx] != null) {
                dto.setNcsn(((BigDecimal)item[idx]).longValue());
            }
            idx++;
            dto.setNcStatus((String) item[idx++]);
            if (item[idx] != null) {
                dto.setDateModified((Date) item[idx]);
            }
            idx++;
            dto.setNcLetter((String) item[idx++]);
            if (item[idx] != null) {
                dto.setLineNumber(((BigDecimal) item[idx]).longValue());
            }
            idx++;
            dto.setDisposition((String) item[idx++]);
            
            res.add(dto);
        }
        
        Collections.sort(res);
        
        return res;
    }
}

    

