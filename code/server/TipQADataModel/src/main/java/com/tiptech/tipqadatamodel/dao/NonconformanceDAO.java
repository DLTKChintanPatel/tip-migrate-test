/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.lang.reflect.InvocationTargetException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository
@Transactional
public class NonconformanceDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private MemosDAO memosDAO;
    
    //lgh - 12/3/2015: This query is specific to the portal. Please implement a general nonconformance request as a separate method
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO portalRequest, List<String> allowedTypes) throws Exception {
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

        List<Nonconform> results = query.list();
        List<PortalNonconformanceResponseDTO> nonconformances = new ArrayList(results.size());
        for (Nonconform nonconformance: results){
            PortalNonconformanceResponseDTO response = new PortalNonconformanceResponseDTO();
            response.setSiteCode(nonconformance.getSiteCode());
            response.setBusinessUnit(nonconformance.getBusinessUnit());
            response.setNcNumber(nonconformance.getNcnumber());
            response.setNcStatus(nonconformance.getNcStatus());
            response.setNcPn(nonconformance.getNcPn());
            response.setNcDateCreat(nonconformance.getNcDateCreat());
            response.setNcDateCls(nonconformance.getNcDateCls());
            response.setNcSummary(nonconformance.getNcSummary());
            response.setNcLocation(nonconformance.getNcLocation());
            response.setNcProgramCode(nonconformance.getNcProgramcode());

            nonconformances.add(response);                
        }

        return nonconformances;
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
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        ZNextId zNextIdNonconform = null;
        
        if (isNewRecord) {
            zNextIdNonconform = getNext("NONCONFORM", aNonconformance.getBusinessUnit(), "NCSN", session);
            aNonconformance.setNcsn(zNextIdNonconform.getNextId());
            
            String ncNumber = aNonconformance.getNcType() + getPaddedNcsn(aNonconformance.getNcsn());
            aNonconformance.setNcnumber(ncNumber);
        }
        
        NonconformHist ncHist = new NonconformHist();
        
        try {
            if (isNewRecord) {
                session.save(aNonconformance);
            } else {
                session.update(aNonconformance);
            }
            
            BeanUtils.copyProperties(aNonconformance, ncHist); //lgh: copying after main table save
            session.save(ncHist);
          
            if (isNewRecord && !isNull(zNextIdNonconform)) {
                saveNext(zNextIdNonconform, session);
            }
            
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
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
    
    public NcSerialMaster getNcSerialMaster(long anNcTransactSn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncTransactSn", anNcTransactSn));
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
        tx.setTimeout(10000);
        
        try {
            if (isNewRecord) {
                ZNextId transactNext = getNext("NC_SERIAL_MASTER", traceableElement.getBusinessUnit(), "NC_TRANSACT_SN", session);
                traceableElement.setNcTransactSn(transactNext.getNextId());
                saveNext(transactNext, session);
                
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
    
    private String getPaddedNcsn(long aNcsn) {
        String ncsn = String.valueOf(aNcsn);

        String paddedNcsn = "00000000".substring(ncsn.length()) + ncsn;
        
        return paddedNcsn;
    }
}

    

