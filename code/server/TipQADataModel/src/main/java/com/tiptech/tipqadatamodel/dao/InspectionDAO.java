package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpRecordToProc;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Disjunction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "InspectionDAO")
@Transactional
public class InspectionDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(InspectionDAO.class);
    
    public void saveIpRecord(IpRecord ipRecord) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdIpRecord = null;

        if (ipRecord.getIpsn() == 0) {
            zNextIdIpRecord = getNext("IP_RECORD", ipRecord.getBusinessUnit(), "IPSN");
            ipRecord.setIpsn(zNextIdIpRecord.getNextId());
        } 

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ipRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        IpRecordAudit ipRecordAudit = new IpRecordAudit();        
        BeanUtils.copyProperties(ipRecordAudit, ipRecord);
        IpRecordAudit auditCheck = getIpRecordAudit(ipRecord.getBusinessUnit(), ipRecord.getIpsn(), ipRecord.getRevision());        
        boolean saveAuditTrail = auditCheck == null;
        if (!saveAuditTrail) {
            logger.error("IP Audit Trail revision " + ipRecord.getRevision() + " for ipsn " + ipRecord.getIpsn() + " BU: " + ipRecord.getBusinessUnit() + " already exists in the database.");
        } else {
            session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.save(ipRecordAudit);

                tx.commit();
                session.close();
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
                logger.error("Error saving IP Record Audit trail.", e);
            }        
        }

    }
    
    public void saveRiRecord(RiRecord riRecord) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdIpRecord = null;

        if (riRecord.getRisn() == 0) {
            zNextIdIpRecord = getNext("RI_RECORD", riRecord.getBusinessUnit(), "RISN");
            riRecord.setRisn(zNextIdIpRecord.getNextId());
        } 

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        RiRecordAudit riRecordAudit = new RiRecordAudit();        
        BeanUtils.copyProperties(riRecordAudit, riRecord);
        RiRecordAudit auditCheck = getRiRecordAudit(riRecord.getBusinessUnit(), riRecord.getRisn(), riRecord.getRevision());        
        boolean saveAuditTrail = auditCheck == null;
        if (!saveAuditTrail) {
            logger.error("RI Audit Trail revision " + riRecord.getRevision() + " for risn " + riRecord.getRisn() + " BU: " + riRecord.getBusinessUnit() + " already exists in the database.");
        } else {
            session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.save(riRecordAudit);

                tx.commit();
                session.close();
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
                logger.error("Error saving RI Record Audit trail.", e);
            }        
        }

    }

    public void saveIpRecordToProc(IpRecord ipRecord, List<String> processCodeList) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {  //This list should never be so big we need to commit in batches. 
            Date currentDate = dateUtils.getCurrentDBDate();
            for (String processCode : processCodeList) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                IpRecordToProc ipRecordToProc = new IpRecordToProc();
                ipRecordToProc.setIpsn(ipRecord.getIpsn());
                ipRecordToProc.setProcessCode(processCode);
                ipRecordToProc.setBusinessUnit(ipRecord.getBusinessUnit());
                ipRecordToProc.setWhoModified(ipRecord.getWhoModified());
                ipRecordToProc.setDateModified(currentDate);
                session.save(ipRecordToProc);
                tx.commit();
                session.flush();  //Hibernate doesn't connect to the pk generator so a flush after each save is needed.
                session.clear();
            }
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void saveIpResult(IpResult ipResult) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            IpResultAudit ipResultAudit = new IpResultAudit();
            BeanUtils.copyProperties(ipResultAudit, ipResult);
            session.saveOrUpdate(ipResult);
            session.save(ipResultAudit);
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
    
    public void saveRiResult(RiSrcResult riResult) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            RiSrcResultAudit riResultAudit = new RiSrcResultAudit();
            BeanUtils.copyProperties(riResultAudit, riResult);
            session.saveOrUpdate(riResult);
            session.save(riResultAudit);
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

    public void deleteIpResult(IpResult ipResult, List<IpResultAudit> ipResultAudit) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if (ipResult != null) {
                session.delete(ipResult);
            }

            if (ipResultAudit != null) {
                ipResultAudit.forEach((ipra) -> {
                    session.delete(ipra);
                });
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

    public IpResult getIpResult(String businessUnit, long ipsn, String critCode, long critSn) {
        return getIpResult(businessUnit, ipsn, critCode, critSn, null);
    }
    
    public IpResult getIpResult(String businessUnit, long ipsn, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResult.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));
        
        IpResult ipResult = (IpResult) cr.uniqueResult();
        return ipResult;
    }
    
    public RiSrcResult getRiResult(String businessUnit, long risn, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSrcResult.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srcsn", risn));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));
        
        RiSrcResult riResult = (RiSrcResult) cr.uniqueResult();
        return riResult;
    }

    public List<IpResultAudit> getIpResultAudit(String businessUnit, long ipsn, String critCode, long critRev, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResultAudit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));

        List<IpResultAudit> ipResultAuditList = cr.list();
        return ipResultAuditList;
    }

    public void saveIpCriteria(IpCriteria ipCriteria) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ipCriteria);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
     public void saveSiCriteria(RiCriteria riCriteria) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(riCriteria);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void saveIpCriteriaHist(IpCriteriaHist ipCriteriaHist) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ipCriteriaHist);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }

    public long saveIpNumResult(IpNumResult ipNumResult) throws Exception {
        Transaction tx = null;
        ZNextId ipNumResultNext = null;
        boolean newIpNumResult = ipNumResult.getNumResultSn() == 0;
        if (ipNumResult.getNumResultSn() == 0) {
            ipNumResultNext = getNext("IP_NUM_RESULT", ipNumResult.getBusinessUnit(), "NUM_RESULT_SN");
            ipNumResult.setNumResultSn(ipNumResultNext.getNextId());
            logger.info("NEXT ID=" + ipNumResultNext.getNextId() + " PEICE="+ipNumResult.getPiece());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newIpNumResult) {
                session.save(ipNumResult);                
            } else {
                session.update(ipNumResult);                
            }
            tx.commit();
            session.close();
        } catch (Exception iae) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(iae);
            throw exception;

        }
        return ipNumResult.getNumResultSn();
    }
    
        public long saveRiNumResult(RiNumResult riNumResult) throws Exception {
        Transaction tx = null;
        ZNextId ipNumResultNext = null;
        boolean newIpNumResult = riNumResult.getNumResultSn() == 0;
        if (riNumResult.getNumResultSn() == 0) {
            ipNumResultNext = getNext("RI_NUM_RESULT", riNumResult.getBusinessUnit(), "NUM_RESULT_SN");
            riNumResult.setNumResultSn(ipNumResultNext.getNextId());
            logger.info("NEXT ID=" + ipNumResultNext.getNextId() + " PEICE="+riNumResult.getPiece());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newIpNumResult) {
                session.save(riNumResult);                
            } else {
                session.update(riNumResult);                
            }
            tx.commit();
            session.close();
        } catch (Exception iae) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(iae);
            throw exception;

        }
        return riNumResult.getNumResultSn();
    }

    public void deleteIpNumResult(IpNumResult ipNumResult) throws Exception {
        if (ipNumResult != null) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.delete(ipNumResult);
                tx.commit();
                session.close();
            } catch (IllegalArgumentException iae) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(iae);
                throw exception;
            }
        }
    }

    public long saveGHostTrans(GHostTrans gHostTrans) throws Exception {
        Transaction tx = null;
        ZNextId gHostTransNext = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (gHostTrans.getTransId() == 0) {
                gHostTransNext = getNext("G_HOST_TRANS", gHostTrans.getBusinessUnit(), "TRANS_ID");
                gHostTrans.setTransId(gHostTransNext.getNextId());
            }

            session.saveOrUpdate(gHostTrans);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
        //Get gHostTransPK, from transId and businessUnit.  Used for populating child traceable records in GHostTransDisp. 
        session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("transId", gHostTrans.getTransId()));
        cr.add(Restrictions.eq("businessUnit", gHostTrans.getBusinessUnit()));
        gHostTrans = (GHostTrans) cr.uniqueResult();        
        return gHostTrans.getGHostTransPk();
    }

    public void saveGHostTransDisp(GHostTransDisp gHostTransDisp) throws Exception {
        Transaction tx = null;
        ZNextId gHostTransDispNext = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (gHostTransDisp.getTransId() == 0) {
                gHostTransDispNext = getNext("G_HOST_TRANS_DISP", gHostTransDisp.getBusinessUnit(), "TRANS_ID");
                gHostTransDisp.setTransId(gHostTransDispNext.getNextId());
            }
            session.saveOrUpdate(gHostTransDisp);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }

    }

    public GHostTrans getGHostTrans(String businessUnit, long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("inspId", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GHostTrans gHostTrans = (GHostTrans) cr.uniqueResult();
        return gHostTrans;
    }

    public GHostTransDisp getGHostTransDisp(String businessUnit, long transId, String serialNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDisp.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("transId", transId));
        //cr.add(Restrictions.eq("serialNum", serialNum));  //Not needed. 
        GHostTransDisp gHostTransDisp = (GHostTransDisp) cr.uniqueResult();
        return gHostTransDisp;
    }

    public IpRecord getIpRecord(String businessUnit, long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecord.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        IpRecord ipRecord = (IpRecord) cr.uniqueResult();
        return ipRecord;
    }

    public IpRecordAudit getIpRecordAudit(String businessUnit, long ipsn, long revision) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecordAudit.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("revision", revision));
        IpRecordAudit ipRecordAudit = (IpRecordAudit) cr.uniqueResult();
        return ipRecordAudit;
    }
    
    public RiRecordAudit getRiRecordAudit(String businessUnit, long risn, long revision) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecordAudit.class);
        cr.add(Restrictions.eq("risn", risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("revision", revision));
        RiRecordAudit riRecordAudit = (RiRecordAudit) cr.uniqueResult();
        return riRecordAudit;
    }

    public List<IpResult> getIpResultList(String businessUnit, long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResult.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<IpResult> ipResultList = cr.list();
        return ipResultList;

    }

    public List<GDefectCodes> getDefectCodeList(
            String businessUnit, 
            String masterBusinessUnit, 
            String useProcessToDefect, 
            String useDefectLocRel, 
            List<String> processCodeList) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT * ");
        sb.append(" FROM G_DEFECT_CODES  ");
        sb.append(" WHERE BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)  ");
        sb.append(" AND APPLIES_TO_IP = 'T'  ");
        sb.append(" AND R_STATUS = 'A'  ");

        //mob 10/4/2016 #33271: Fixed the processCodeList error by passing as an argument from the caller
        if ("T".equals(useProcessToDefect)) {
            if (processCodeList != null && !processCodeList.isEmpty()) {
                sb.append(" AND DEFECT_CODE IN (  ");
                sb.append("     SELECT DEFECT_CODE   ");
                sb.append("     FROM G_PROCESS_TO_DEFECT_REL   ");
                sb.append("     WHERE (PROCESS_CODE IN (:PROCESS_CODE_LIST)");
                sb.append("       AND (BUSINESS_UNIT = :BUSINESS_UNIT)))  ");
            }
        } 
//            else if ("T".equals(useDefectLocRel)) {
//            sb.append(" AND DEFECT_CODE in ( ");
//            sb.append("     SELECT DEFECT_CODE  ");
//            sb.append("     FROM G_DEFECT_LOC_REL  ");
//            sb.append("     WHERE  (DEFECT_LOCATION = :DEFECT_LOCATION)  ");
//            sb.append("       AND (BUSINESS_UNIT = :BUSINESS_UNIT))) ");
//        }

        sb.append(" ORDER BY DEFECT_CODE ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GDefectCodes.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);
        if ("T".equals(useProcessToDefect)) {
            if (processCodeList != null && !processCodeList.isEmpty()) {
                query.setParameterList("PROCESS_CODE_LIST", processCodeList);   //mob 10/4/2016 #33271
            }
        }
        
        List<GDefectCodes> defectCodeList = query.list();

        return defectCodeList;
    }
    
    public List<GDefectCodes> getSiDefectCodeList(
        String businessUnit, 
        String masterBusinessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT * ");
        sb.append(" FROM G_DEFECT_CODES  ");
        sb.append(" WHERE BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)  ");
        sb.append(" AND APPLIES_TO_IP = 'T'  ");
        sb.append(" AND R_STATUS = 'A'  ");
        sb.append(" ORDER BY DEFECT_CODE ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GDefectCodes.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);
        List<GDefectCodes> defectCodeList = query.list();

        return defectCodeList;
    }

    public List<RiRecord> getReceivingInspections(String supplier, String businessUnit, Boolean activateSupplierBySiteCode, String siteCode, RecordStatus recordStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);

        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("inspOrigin", "S"));

        switch (recordStatus) {
            case Open:
                String inspStatuses[] = {"W", "S"};
                cr.add(Restrictions.in("inspStatus", inspStatuses));
                break;
            case ClosedInLast365:
                LocalDate date = LocalDate.now();
                date = date.minusDays(365);
                Date saveDate = new Date(date.toEpochDay());
                cr.add(Restrictions.eq("inspStatus", "C"));
                cr.add(Restrictions.ge("dateCompleted", saveDate));
                break;
            default:
            // Do nothing
                break;
        }

        if (activateSupplierBySiteCode) {
            if (siteCode == null) {
                Disjunction disjunction = Restrictions.disjunction();
                disjunction.add(Restrictions.isNull("siteCode"));
                cr.add(disjunction);
            } else {
                cr.add(Restrictions.eq("siteCode", siteCode));
            }
            cr.add(Restrictions.eq("businessUnit", businessUnit));
        }

        List riRecords = cr.list();
        return riRecords;
    }

    public List getIPInspectionListingRecords(String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String serials) {
        try {
            boolean isSeralized = !StringHelper.isNullorEmpty(serials);
            StringBuilder sql = new StringBuilder(2048);
            if (isSeralized) {
                sql.append("SELECT T.SERIAL_NUM, IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, (SELECT G_ITEM_MASTER.PART_DESC FROM G_ITEM_MASTER WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) AS PART_DESC ");
                sql.append("FROM IP_RECORD IP, IP_TRANSACT T ");
                sql.append("WHERE IP.IPSN = T.IPSN AND IP.BUSINESS_UNIT = T.BUSINESS_UNIT AND IP.IS_SERIALIZED = 'T' ");
            } else {
                sql.append("SELECT '' as SERIAL_NUM, IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, (SELECT G_ITEM_MASTER.PART_DESC FROM G_ITEM_MASTER WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) AS PART_DESC ");
                sql.append("FROM IP_RECORD IP ");
                sql.append("WHERE IP.IS_SERIALIZED = 'F' ");  
            }
            sql.append("AND IP.WORK_ORDER = :OrderNum ");
            if (operation != null) {
                sql.append("AND IP.OPERATION_CODE = :Operation ");
            }
            if (stepOrder != null) {
                sql.append("AND IP.STEP_ORDER = :StepOrder ");
            }
            if (subStepOrder != null) {
                sql.append("AND IP.STEP_ORDER_SUB = :SubStepOrder ");
            }
            if(ipType != null){
                sql.append("AND IP.TYPE_CODE = :IpType");
            }
//            sql.append("AND IP.TYPE_CODE = :IpType ");
            //Serials is a list of multiple values, and so can't be added as a parameter.
            if (isSeralized) {
                sql.append("AND T.SERIAL_NUM IN (");
                sql.append(serials);
                sql.append(") ");
            }
            sql.append("AND IP.BUSINESS_UNIT = :BUSINESS_UNIT ");  //JPC 12/15/15
            sql.append("AND IP.R_STATUS = 'A'");  
            sql.append("ORDER BY IP.IPSN");
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("MBU", masterBusinessUnit);
            query.setParameter("OrderNum", OrderNum);
            if (operation != null) {
                query.setParameter("Operation", operation);
            }
            if (stepOrder != null) {
                query.setParameter("StepOrder", stepOrder);
            }
            if (subStepOrder != null) {
                query.setParameter("SubStepOrder", subStepOrder);
            }
            if (ipType != null) {
                query.setParameter("IpType", ipType);
            }
            //Get the query:
            List inspectionListings = query.list();
            return inspectionListings;
        } catch (Exception e) {
            throw e;
        }
    }
    
    public List<Long> getIpSnList(String businessUnit, String workOrder, String operation, Long stepOrder, Long subStepOrder) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecord.class);

        cr.setProjection(Projections.property("ipsn"));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("operationCode", operation));
        cr.add(Restrictions.eq("stepOrder", stepOrder));
        cr.add(Restrictions.eq("stepOrderSub", subStepOrder));
        cr.add(Restrictions.ne("inspStatus", "C"));
        cr.add(Restrictions.eq("RStatus", "A"));

        List<Long> inspections = cr.list();  
        
        return inspections;
    }
    
    public List<IpResult> getIpTransactCriteria(String businessUnit, Long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResult.class);

        //cr.setProjection(Projections.property("critCode"));

        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
    
        List<IpResult> criteria = cr.list();  
        
        return criteria;       
    }

    public BigDecimal getNonConformCount(String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT count(*) ");
        sql.append("from NONCONFORM  ");
        sql.append("where ((WORK_ORDER = :WORK_ORDER) or exists (Select WORK_ORDER  ");
        sql.append("						from NC_MULTIPLE_WORK_ORDERS  ");
        sql.append("						where NCSN = NONCONFORM.NCSN  ");
        sql.append("    					and BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT  ");
        sql.append("						and WORK_ORDER = :WORK_ORDER))  ");
        sql.append("						and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sql.append("						and (NC_STATUS <> 'VD')  ");
        sql.append("						and (NC_STATUS <> 'CLS') ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
//        BigDecimal count = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        return count;
    }

    public int getOpenInspectionCount(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecord.class
        );

        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        String inspStatuses[] = {"W", "S"};

        cr.add(Restrictions.in("inspStatus", inspStatuses));

        cr.add(Restrictions.eq("RStatus", "A"));

        int openInspectionCount = cr.list().size();

        return openInspectionCount;
    }

    public IpRecord getOneIpRecord(String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecord.class
        );

        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("stepOrder", stepOrder));
        cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));

        IpRecord ipRecord = (IpRecord) cr.uniqueResult();

        return ipRecord;
    }

    public IpSetup getIpSetup(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT * ");
        sb.append(" FROM IP_SETUP A");
        sb.append(" WHERE A.IPSETUP_SN = ");
        sb.append(" (SELECT MAX(B.IPSETUP_SN) ");
        sb.append("  FROM IP_SETUP B");
        sb.append("  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) ");
        sb.append(" and a.business_unit = :BUSINESS_UNIT ");
        
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(IpSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        IpSetup ipSetup = (IpSetup) query.uniqueResult();
        return ipSetup;
    }

    public List<GOperationStatus> getGOperationStatus(String businessUnit, String masterBusinessUnit, String allowIpUseCriteriaStatus) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Criteria cr = session.createCriteria(GOperationStatus.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("appliesToIp", "T"));
        

        if ("T".equals(allowIpUseCriteriaStatus)) {
            cr.add(Restrictions.eq("excludeCriteriaReportsIp", "F"));
            cr.add(Restrictions.eq("suppressCriteriaMeasureIp", "F"));
        }
        cr.addOrder(Property.forName("statusCode").asc());

        List<GOperationStatus> gOperationStatusList = (List) cr.list();
        return gOperationStatusList;
    }
    
    public List<GOperationStatus> getGOperationStatusForRI(String businessUnit, String masterBusinessUnit, String allowIpUseCriteriaStatus) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Criteria cr = session.createCriteria(GOperationStatus.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("appliesToRi", "T"));
        

        if ("T".equals(allowIpUseCriteriaStatus)) {
            cr.add(Restrictions.eq("excludeCriteriaReportsRi", "F"));
            cr.add(Restrictions.eq("suppressCriteriaMeasureRi", "F"));
        }
        cr.addOrder(Property.forName("statusCode").asc());

        List<GOperationStatus> gOperationStatusList = (List) cr.list();
        return gOperationStatusList;
    }

    public IpType getIpType(String typeCode, long typeRev, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpType.class);
        cr.add(Restrictions.eq("typeCode", typeCode));
        cr.add(Restrictions.eq("typeRev", typeRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        IpType ipType = (IpType) cr.uniqueResult();
        return ipType;
    }

    public IpType retrieveLatestIpTypeRevision(String typeCode, String businessUnit) throws Exception {
        StringBuilder sql = new StringBuilder(256);
        sql.append(" select * ");
        sql.append(" from IP_TYPE A");
        sql.append(" where TYPE_REV = (select max(TYPE_REV) ");
        sql.append("                     from IP_TYPE B");
        sql.append("                    where (B.TYPE_CODE = :TYPE_CODE) ");
        sql.append("                      and (B.R_STATUS='A') ");
        sql.append("                      and (B.BUSINESS_UNIT = :BUSINESS_UNIT)) ");
        sql.append(" and a.business_unit = :BUSINESS_UNIT ");
        sql.append(" and a.type_code = :TYPE_CODE ");

        Session session = sessionFactory.getCurrentSession();
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(IpType.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("TYPE_CODE", typeCode);
        
        IpType ipType = (IpType) query.uniqueResult();
        return ipType;
    }

    public List<CriteriaIntfc> getSpecificCriteria(
            String[] processCodes,
            Integer lotQty, 
            String businessUnit, 
            String partNumber,
            String operation, 
            String customerNumber, 
            Long stepOrder,
            Long subStepOrder, 
            String partRevision, 
            String hostOrganization,
            String masterBusinessUnit, 
            String loginId, 
            String reqCritApproval,
            String dfltKeyValue,
            String inspectionType) throws Exception {
        
        List<CriteriaIntfc> specificCriteriaDTOList = new ArrayList();
        String tableName = new String();
        if ("T".equals(reqCritApproval)) {
            tableName = " IP_CRITERIA_HIST ";
        } else {
            tableName = " IP_CRITERIA ";
        }

        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1000);
        sql.append(" select * from ");
        sql.append(tableName);
        sql.append(
                buildQueryCriteriaForSpecificCriteria(
                        processCodes, 
                        reqCritApproval, 
                        stepOrder,
                        subStepOrder,
                        inspectionType));

        SQLQuery query = session.createSQLQuery(sql.toString());

        if ("T".equals(reqCritApproval)) {
            query.addEntity(IpCriteriaHist.class);
        } else {
            query.addEntity(IpCriteria.class);
        }

        query = bindParametersForSpecificCriteria(query, processCodes, businessUnit, partNumber,
                operation, customerNumber, stepOrder,
                subStepOrder, partRevision, hostOrganization,
                masterBusinessUnit, dfltKeyValue);
        
        logger.debug("Specific Criteria Query is : "+ query.getQueryString());
        
        specificCriteriaDTOList = query.list();
        return specificCriteriaDTOList;
    }

    private String buildQueryCriteriaForSpecificCriteria(String[] processCodes, String reqCritApproval, Long stepOrder,
            Long stepOrderSub, String inspectionType) {

        StringBuilder sb = new StringBuilder(1024);

        sb.append(" where ((PART_NUMBER = :PART_NUMBER) or (PART_NUMBER = :SUB)) ");

        sb.append(" and ((OPERATION_CODE = :OPERATION_CODE) or (OPERATION_CODE = :SUB))  ");
        if (processCodes == null || processCodes.length == 0) {
            sb.append(" and (PROCESS_CODE = :SUB) ");
        } else {
                sb.append(" and ((PROCESS_CODE in (:PROCESS_CODE)) or (PROCESS_CODE = :SUB)) ");
        }
        sb.append(" and ((CUSTOMER_NUMBER = :CUSTOMER_NUMBER) or (CUSTOMER_NUMBER =:SUB))  ");
        
        if (stepOrder == null) {
            sb.append(" and (STEP_ORDER IS NULL) ");
        } else {
            sb.append(" and ((STEP_ORDER IS NULL) or (STEP_ORDER = :STEP_ORDER)) ");
        }
        if (stepOrderSub == null) {
            sb.append(" and (STEP_ORDER_SUB IS NULL) ");
        } else {
            sb.append(" and ((STEP_ORDER_SUB IS NULL) or (STEP_ORDER_SUB = :STEP_ORDER_SUB)) ");
        }
        sb.append(" and ((PART_REVISION = '') or (PART_REVISION IS NULL) or (PART_REVISION = :PART_REVISION))  ");
        sb.append(" and ((HOST_ORGANIZATION = '') or (HOST_ORGANIZATION IS NULL) or (HOST_ORGANIZATION = :HOST_ORGANIZATION)) ");

        if ("T".equals(reqCritApproval)) {
            sb.append(" AND CRIT_REV = ");
            sb.append("     (SELECT MAX(CRIT_REV) ");
            sb.append("        FROM IP_CRITERIA_HIST B ");
            sb.append("        WHERE B.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN ");
            sb.append("          AND B.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT ");
            sb.append("          AND B.CRIT_STATUS = 'A') ");
            sb.append(" AND EXISTS ");
            sb.append("    (SELECT CRIT_SN ");
            sb.append("       FROM IP_CRITERIA C ");
            sb.append("      WHERE C.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN ");
            sb.append("        AND C.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT ) ");
        }

        sb.append(" AND BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU) ");
        switch (inspectionType) {  //JPC 6/16/16  ID#32853
            case "L": 
                sb.append(" AND LOT_BY_LOT = 'T' ");
                break;
            case "E": 
                sb.append(" AND ENGINEERING = 'T' ");
                break;
            case "R": 
                sb.append(" AND REWORK = 'T' ");
                break;
            default: 
                sb.append(" AND LOT_BY_LOT = 'T' ");
                logger.error("InspectionType is not L, E, or R in get Specific Criteria.");
                break;
        }
        
        sb.append(" order by DISPLAY_ORDER ");

        return sb.toString();
    }

    private SQLQuery bindParametersForSpecificCriteria(
            SQLQuery query, 
            String[] processCodes,
            String businessUnit, 
            String partNumber, 
            String operation, 
            String customerNumber,
            Long stepOrder, 
            Long stepOrderSub, 
            String partRevision, 
            String hostOrganization,
            String masterBusinessUnit, 
            String dfltKeyValue) {

        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("SUB", dfltKeyValue);
        query.setParameter("OPERATION_CODE", operation);
        
        if (processCodes != null && processCodes.length > 0) {
            query.setParameterList("PROCESS_CODE", processCodes);
        }
        query.setParameter("CUSTOMER_NUMBER", customerNumber);
        if (stepOrder != null) {
            query.setParameter("STEP_ORDER", stepOrder);
        }
        if (stepOrderSub != null) {
            query.setParameter("STEP_ORDER_SUB", stepOrderSub);
        }
        query.setParameter("PART_REVISION", partRevision);
        query.setParameter("HOST_ORGANIZATION", hostOrganization);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);

        return query;
    }

    public List<IpCommCritIntfc> getCommonCriteria(
            String[] processCodes, 
            String businessUnit, 
            String operation,
            String masterBusinessUnit, 
            String reqCritApproval, 
            String criteriaType,
            String commRefNum, 
            String partGroup,
            String inspectionType) {

        return getCommonCriteria(
                processCodes, 
                businessUnit, 
                operation,
                masterBusinessUnit, 
                reqCritApproval, 
                criteriaType,
                commRefNum, 
                partGroup, 
                false, 
                inspectionType);

    }

    public List<IpCommCritIntfc> getCommonCriteria(
            String[] processCodes, 
            String businessUnit, 
            String operation,
            String masterBusinessUnit, 
            String reqCritApproval, 
            String criteriaType,
            String commRefNum, 
            String partGroup, 
            boolean processUsesOperationCode,
            String inspectionType) {

        List<IpCommCritIntfc> commonCriteriaList = new ArrayList();
        String tableName = new String();
        if ("T".equals(reqCritApproval)) {
            tableName = " IP_COMM_CRIT_HIST ";
        } else {
            tableName = " IP_COMM_CRIT ";
        }

        Session session = sessionFactory.getCurrentSession();
        String sql = buildQueryCriteriaForCommonCriteria(
                tableName, 
                criteriaType, 
                processUsesOperationCode, 
                reqCritApproval, 
                inspectionType);
        
        SQLQuery query = session.createSQLQuery(sql);

        if ("T".equals(reqCritApproval)) {
            query.addEntity(IpCommCritHist.class);
        } else {
            query.addEntity(IpCommCrit.class);
        }

        query = bindParametersForCommonCriteria(
                query, 
                processCodes, 
                businessUnit,
                operation, 
                masterBusinessUnit, 
                criteriaType, 
                commRefNum, 
                partGroup, 
                processUsesOperationCode);

        commonCriteriaList = query.list();
        return commonCriteriaList;
    }

    private String buildQueryCriteriaForCommonCriteria(
            String tableName, 
            String criteriaType, 
            boolean processUsesOperationCode, 
            String reqCritApproval,
            String inspectionType) {
        
        StringBuilder sb = new StringBuilder(1024);

        sb.append(" SELECT * FROM ");
        sb.append(tableName + " c ");
        switch (criteriaType) {
            case "C":
                sb.append(" , ip_comm_to_crit x ");
                break;
            case "P":
                sb.append(" , ip_pgrp_to_crit x ");
                break;
            case "R":
                sb.append(" , ip_process_to_crit x ");
                break;
            case "O":
                sb.append(" , ip_operation_to_crit x  ");
                break;
            default :
                break;
        }

        sb.append(" WHERE (c.crit_code = x.crit_code) ");

        switch (criteriaType) {
            case "C":
                sb.append(" AND (x.comm_ref_num = :COMM_REF_NUM)  ");
                if (processUsesOperationCode) {
                    sb.append(" AND (x.operation_code = :OPERATION_CODE) ");
                } else {
                    sb.append(" AND ((x.operation_code IS NULL) or (x.operation_code = '')) ");

                }
                break;
            case "P":
                sb.append(" AND (x.part_group = :PART_GROUP)  ");
                if (processUsesOperationCode) {
                    sb.append(" AND (x.operation_code = :OPERATION_CODE) ");
                } else {
                    sb.append(" AND (x.operation_code IS NULL or x.operation_code = '' ) ");
                }
                break;
            case "R":
                sb.append(" AND (x.process_code in (:PROCESS_CODE)) ");
                break;
            case "O":
                sb.append(" AND (x.operation_code = :OPERATION_CODE) ");
                break;
            default:
                break;
        }
        sb.append(" AND x.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU) ");
        sb.append(" AND c.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU) ");

        if("T".equals(reqCritApproval)){
            sb.append("  AND CRIT_REV = (SELECT MAX(CRIT_REV) ");
            sb.append("                    FROM IP_COMM_CRIT_HIST B  ");
            sb.append("                   WHERE B.CRIT_CODE = C.CRIT_CODE  ");
            sb.append("                     AND B.BUSINESS_UNIT = C.BUSINESS_UNIT  ");
            sb.append("                     AND CRIT_STATUS = 'A')  ");
            sb.append("                     AND EXISTS (SELECT CRIT_CODE FROM IP_COMM_CRIT E  ");
            sb.append("                                  WHERE E.CRIT_CODE = c.CRIT_CODE  ");
            sb.append("                                    AND E.BUSINESS_UNIT = c.BUSINESS_UNIT )   ");
        }

        switch (inspectionType) {  //JPC 6/16/16  ID#32853
            case "L": 
                sb.append(" AND c.LOT_BY_LOT = 'T' ");
                break;
            case "E": 
                sb.append(" AND c.ENGINEERING = 'T' ");
                break;
            case "R": 
                sb.append(" AND c.REWORK = 'T' ");
                break;
            default: 
                sb.append(" AND c.LOT_BY_LOT = 'T' ");
                logger.error("InspectionType is not L, E, or R in get Common Criteria.");
                break;
        }

        return sb.toString();
    }

    private SQLQuery bindParametersForCommonCriteria(
            SQLQuery query, 
            String[] processCodes, 
            String businessUnit,
            String operation, 
            String masterBusinessUnit, 
            String criteriaType, 
            String commRefNum, 
            String partGroup, 
            boolean processUsesOperationCode) {

        switch (criteriaType) {
            case "C":
                query.setParameter("COMM_REF_NUM", commRefNum);
                if (processUsesOperationCode) {
                    query.setParameter("OPERATION_CODE", operation);
                }
                break;
            case "P":
                query.setParameter("PART_GROUP", partGroup);
                if (processUsesOperationCode) {
                    query.setParameter("OPERATION_CODE", operation);
                }
                break;
            case "R":
                if (processCodes != null) {
                    if (processCodes.length > 0){                
                        query.setParameter("PROCESS_CODE", processCodes);                        
                    } else {
                        query.setParameter("PROCESS_CODE", "");                                                
                    }                                            
                } else {
                    query.setParameter("PROCESS_CODE", "");                                                                    
                }
                break;
            case "O":
                query.setParameter("OPERATION_CODE", operation);
                break;
            default:
                break;
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);

        return query;
    }

    public List<CriteriaIntfc> getDefaultCriteria(String businessUnit, String inspectionType) {
        List<CriteriaIntfc> criteriaList = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpCriteria.class);
        
        cr.add(Restrictions.eq("critCode", "DFLT"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        
        switch (inspectionType) {  //JPC 6/16/16  ID#32853
            case "L": 
                cr.add(Restrictions.eq("lotByLot", "T"));
                break;
            case "E": 
                cr.add(Restrictions.eq("engineering", "T"));
                break;
            case "R": 
                cr.add(Restrictions.eq("rework", "T"));
                break;
            default: 
                cr.add(Restrictions.eq("lotByLot", "T"));
                logger.error("InspectionType is not L, E, or R in get Default Criteria.");
                break;
        }        
        
        criteriaList = cr.list();
        return criteriaList;
    }

    public IpCommCritIntfc getCriteria(String critCode, Long critRev, String businessUnit) {
        return getCriteria(critCode, critRev, businessUnit, false);
    }
    
    public IpCommCritIntfc getCriteria(String critCode, Long critRev, String businessUnit, boolean useHistory) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = null;

        if (useHistory) {
            cr = session.createCriteria(IpCommCritHist.class);
        } else {
            cr = session.createCriteria(IpCommCrit.class);
        }
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        IpCommCritIntfc ipCommCrit = null;
        if (useHistory) {
            ipCommCrit = (IpCommCritHist) cr.uniqueResult();            
        } else {
            ipCommCrit = (IpCommCrit) cr.uniqueResult();            
        }
        return ipCommCrit;
    }
    
    public RiCommCritIntfc getSiCommCriteria(String critCode, Long critRev, String businessUnit) {
        return getSiCommCriteria(critCode, critRev, businessUnit, false);
    }
    
    public RiCommCritIntfc getSiCommCriteria(String critCode, Long critRev, String businessUnit, boolean useHistory) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = null;

        if (useHistory) {
            cr = session.createCriteria(RiCommCritHist.class);
        } else {
            cr = session.createCriteria(RiCommCrit.class);
        }
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        RiCommCritIntfc riCommCrit = null;
        if (useHistory) {
            riCommCrit = (RiCommCritIntfc) (RiCommCritHist) cr.uniqueResult();            
        } else {
            riCommCrit = (RiCommCrit) cr.uniqueResult();            
        }
        return riCommCrit;
    }

    public CriteriaIntfc getCriteria(long critSn, Long critRev, String businessUnit) {
        return getCriteria(critSn, critRev, businessUnit, false);
    }

    public CriteriaIntfc getCriteria(long critSn, Long critRev, String businessUnit, boolean useHistory) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = null;

        if (useHistory) {
            cr = session.createCriteria(IpCriteriaHist.class);
        } else {
            cr = session.createCriteria(IpCriteria.class);
        }
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        CriteriaIntfc ipCriteria = null;
        if (useHistory) {
            ipCriteria = (IpCriteriaHist) cr.uniqueResult();
        } else {
            ipCriteria = (IpCriteria) cr.uniqueResult();
        }
        return ipCriteria;
    }
    
    public RiCriteria getSiCriteria(long critSn, Long critRev, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = null;

        cr = session.createCriteria(RiCriteria.class);
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        RiCriteria riCriteria = null;
        
        riCriteria = (RiCriteria) cr.uniqueResult();
        
        return riCriteria;
    }

    public List<IpNumResult> getIpNumResultByIPSN(long ipsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpNumResult.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        return cr.list();
    }
    
    public List<RiNumResult> getRiNumResultByRISN(long risn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiNumResult.class);
        cr.add(Restrictions.eq("risn", risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        return cr.list();
    }

    public List<IpNumResult> getIpNumResultByCrit(long ipsn, String businessUnit, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpNumResult.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));
        return cr.list();
    }
    
    public List<RiNumResult> getRiNumResultByCrit(long risn, String businessUnit, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiNumResult.class);
        cr.add(Restrictions.eq("risn", risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("critSn", critSn));
        cr.add(Restrictions.eq("critType", critType));
        return cr.list();
    }
    
    public IpNumResult getIpNumResult(long numResultSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpNumResult.class);
        cr.add(Restrictions.eq("numResultSn", numResultSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        IpNumResult ipNumResult = (IpNumResult) cr.uniqueResult();
        return ipNumResult;
    }
    
    public RiNumResult getRiNumResult(long numResultSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiNumResult.class);
        cr.add(Restrictions.eq("numResultSn", numResultSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        RiNumResult riNumResult = (RiNumResult) cr.uniqueResult();
        return riNumResult;
    }
    
    public List<IpTransact> getIpTransactsByMRP(long ipsn, String businessUnit, String mrpStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpTransact.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (!StringHelper.isNullorEmpty(mrpStatus)) {
            cr.add(Restrictions.eq("mrpStatus", mrpStatus));            
        }
        List<IpTransact> ipTransacts = cr.list();
        return ipTransacts;        
    }
}
