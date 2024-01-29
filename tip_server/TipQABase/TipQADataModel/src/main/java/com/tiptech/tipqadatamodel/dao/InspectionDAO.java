package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.domain.IpFirstReceiptAudit;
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
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.AsBuiltLlInfoDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Disjunction;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
        PropertyHelper.copyProperties(ipRecord, ipRecordAudit, PropertyHelper.getNullPropertyNames(ipRecord));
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
            PropertyHelper.copyProperties(ipResult, ipResultAudit, PropertyHelper.getNullPropertyNames(ipResult)); 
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
        } catch (IllegalArgumentException e) {
            if (tx != null) {
                tx.rollback();
            }
            throw new Exception(e);
        } finally {
            session.close();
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
        NativeQuery query = session.createNativeQuery(sb.toString());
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
                sql.append("AND IP.TYPE_CODE = :IpType ");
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
            NativeQuery query = session.createNativeQuery(sql.toString());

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
        NativeQuery query = session.createNativeQuery(sql.toString());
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
        
        NativeQuery query = session.createNativeQuery(sb.toString());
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
        

        if ("F".equals(allowIpUseCriteriaStatus)) {
            cr.add(Restrictions.eq("excludeCriteriaReportsIp", "F"));
            cr.add(Restrictions.eq("suppressCriteriaMeasureIp", "F"));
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
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(IpType.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("TYPE_CODE", typeCode);
        
        IpType ipType = (IpType) query.uniqueResult();
        return ipType;
    }

    public List<IpCriteriaIntfc> getSpecificCriteria(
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
        
        List<IpCriteriaIntfc> specificCriteriaDTOList = new ArrayList();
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

        NativeQuery query = session.createNativeQuery(sql.toString());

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
            case "D": 
                sb.append(" AND LOT_BY_LOT = 'T' ");
                break;    
            case "E": 
                sb.append(" AND ENGINEERING = 'T' ");
                break;
            case "R": 
                sb.append(" AND REWORK = 'T' ");
                break;
            case "F":
                sb.append(" AND FIRSTARTICLE = 'T' ");
                break;
            default: 
                sb.append(" AND LOT_BY_LOT = 'T' ");
                logger.error("InspectionType is not L, E, or R in get Specific Criteria.");
                break;
        }
        
        sb.append(" order by DISPLAY_ORDER ");

        return sb.toString();
    }

    private NativeQuery bindParametersForSpecificCriteria(
            NativeQuery query, 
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
            String inspectionType,
            String warehouse) {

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
                inspectionType,
                warehouse);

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
            String inspectionType,
            String warehouse) {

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
                inspectionType,
                warehouse);
        
        NativeQuery query = session.createNativeQuery(sql);

//        if ("T".equals(reqCritApproval)) {
//            query.addEntity(IpCommCritHist.class);
//        } else {
//            query.addEntity(IpCommCrit.class);
//        }

        query = bindParametersForCommonCriteria(
                query, 
                processCodes, 
                businessUnit,
                operation, 
                masterBusinessUnit, 
                criteriaType, 
                commRefNum, 
                partGroup, 
                processUsesOperationCode,
                warehouse);
        
        List<Object[]> olist = query.list();
        
        List<IpCommCritIntfc> result = new ArrayList<>();
        IpCommCritIntfc dto;
        
        for (Object[] item : olist) {
            dto = "T".equals(reqCritApproval) ? new IpCommCritHist() : new IpCommCrit();
            buildDtoFromArray(dto, item);
            result.add(dto);
        }
       

        return result;
    }
    
    private void buildDtoFromArray(IpCommCritIntfc dto, Object[] item) {
        int idx = 0;
        dto.setPk(((BigDecimal)item[idx++]).longValue());
        dto.setCritCode((String) item[idx++]);
        if (item[idx] != null) {
            dto.setCritRev(((BigDecimal)item[idx++]).longValue());
        }
        dto.setCritDesc((String) item[idx++]);
        if (item[idx] != null) {
            dto.setAql((BigDecimal)item[idx++]);
        } else {
            idx++;
        }
        dto.setMeasurementReq((String) item[idx++]);
        dto.setWhoModified((String) item[idx++]);
        if (item[idx] != null) {
            dto.setSpecMin((BigDecimal)item[idx++]);
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setSpecMax((BigDecimal)item[idx++]);
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setTarget((BigDecimal)item[idx++]);
        } else {
            idx++;
        }
        dto.setPlanCode((String) item[idx++]);
        if (item[idx] != null) {
            dto.setPercentQty(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setInstMtsn(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        dto.setSkillLevel((String) item[idx++]);
        if (item[idx] != null) {
            dto.setAttachmentGrp(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        dto.setBusinessUnit((String) item[idx++]);
        if (item[idx] != null) {
            dto.setAttachmentGrpTemplate(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        dto.setMeasurementType((String) item[idx++]);
        dto.setToleranceType((String) item[idx++]);
        dto.setPreloadQtyType((String) item[idx++]);
        if (item[idx] != null) {
            dto.setNumberRowsPerPiece(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setAttachmentGrpViewable(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        dto.setToolNumbersRequired((String) item[idx++]);
        if (item[idx] != null) {
            dto.setMinimumNumberToolsRequired(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setReviewCommentsMtsn(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        dto.setPrvntIfPriorCritIncmp((String) item[idx++]);
        if (item[idx] != null) {
            dto.setMinimumDecimalPrecision(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
        if (item[idx] != null) {
            dto.setCritCodeOrder(((BigDecimal)item[idx++]).longValue());
        } else {
            idx++;
        }
    }

    private String buildQueryCriteriaForCommonCriteria(
            String tableName, 
            String criteriaType, 
            boolean processUsesOperationCode, 
            String reqCritApproval,
            String inspectionType,
            String warehouse) {
        
        StringBuilder sb = new StringBuilder(1024);

        if("T".equals(reqCritApproval)){
            sb.append("SELECT c.IP_COMM_CRIT_HIST_PK, \n");
        } else {
            sb.append("SELECT c.IP_COMM_CRIT_PK, \n");
        }
        sb.append("  c.CRIT_CODE, \n");
        sb.append("  c.CRIT_REV, \n");
        sb.append("  c.CRIT_DESC, \n");
        sb.append("  c.AQL, \n");
        sb.append("  c.MEASUREMENT_REQ, \n");
        sb.append("  c.WHO_MODIFIED, \n");
        sb.append("  c.SPEC_MIN, \n");
        sb.append("  c.SPEC_MAX, \n");
        sb.append("  c.TARGET, \n");
        sb.append("  c.PLAN_CODE, \n");
        sb.append("  c.PERCENT_QTY, \n");
        sb.append("  c.INST_MTSN, \n");
        sb.append("  c.SKILL_LEVEL, \n");
        sb.append("  c.ATTACHMENT_GRP, \n");
        sb.append("  c.BUSINESS_UNIT, \n");
        sb.append("  c.ATTACHMENT_GRP_TEMPLATE, \n");
        sb.append("  c.MEASUREMENT_TYPE, \n");
        sb.append("  c.TOLERANCE_TYPE, \n");
        sb.append("  c.PRELOAD_QTY_TYPE, \n");
        sb.append("  c.NUMBER_ROWS_PER_PIECE, \n");
        sb.append("  c.ATTACHMENT_GRP_VIEWABLE, \n");
        sb.append("  c.TOOL_NUMBERS_REQUIRED, \n");
        sb.append("  c.MINIMUM_NUMBER_TOOLS_REQUIRED, \n");
        sb.append("  c.REVIEW_COMMENTS_MTSN, \n");
        sb.append("  c.PRVNT_IF_PRIOR_CRIT_INCMP, \n");
        sb.append("  c.MIN_DECIMAL_PRECISION, \n");
        sb.append("  x.CRIT_CODE_ORDER \n");
        //sb.append(" SELECT * FROM ");
        sb.append("FROM " + tableName + " c ");
        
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

        String nullWarehouse = "(x.WAREHOUSE is null) or (x.WAREHOUSE = '')";
        if (!StringHelper.isNullorEmpty(warehouse)) {
            //if non-null warehouse in inspection, then include criteria with specific
            // warehouse and also include criteria with null warehouse.
            sb.append(" AND ((x.WAREHOUSE = :WAREHOUSE) or ").append(nullWarehouse).append(") ");
        }
        else {
            //if null warehouse in inspection, then include only criteria with null warehouse.
            sb.append(" AND (").append(nullWarehouse).append(") ");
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
            case "D": 
                sb.append(" AND c.LOT_BY_LOT = 'T' ");
                break;    
            case "E": 
                sb.append(" AND c.ENGINEERING = 'T' ");
                break;
            case "R": 
                sb.append(" AND c.REWORK = 'T' ");
                break;
            case "F": 
                sb.append(" AND c.FIRSTARTICLE = 'T' ");
                break;    
            default: 
                sb.append(" AND c.LOT_BY_LOT = 'T' ");
                logger.error("InspectionType is not L, D, E, R or F in get Common Criteria.");
                break;
        }

        return sb.toString();
    }

    private NativeQuery bindParametersForCommonCriteria(
            NativeQuery query, 
            String[] processCodes, 
            String businessUnit,
            String operation, 
            String masterBusinessUnit, 
            String criteriaType, 
            String commRefNum, 
            String partGroup, 
            boolean processUsesOperationCode,
            String warehouse) {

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
        if (!StringHelper.isNullorEmpty(warehouse)) {
            query.setParameter("WAREHOUSE", warehouse);
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);

        return query;
    }

    public List<IpCriteriaIntfc> getDefaultCriteria(String businessUnit, String inspectionType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpCriteria.class);
        
        cr.add(Restrictions.eq("critCode", "DFLT"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        
        switch (inspectionType) {  //JPC 6/16/16  ID#32853
            case "L": 
                cr.add(Restrictions.eq("lotByLot", "T"));
                break;
            case "D": 
                cr.add(Restrictions.eq("lotByLot", "T"));
                break;    
            case "E": 
                cr.add(Restrictions.eq("engineering", "T"));
                break;
            case "R": 
                cr.add(Restrictions.eq("rework", "T"));
                break;
            case "F": 
                cr.add(Restrictions.eq("firstarticle", "T"));
                break;    
            default: 
                cr.add(Restrictions.eq("lotByLot", "T"));
                logger.error("InspectionType is not L, E, or R in get Default Criteria.");
                break;
        }        
        
        return cr.list();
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

    public IpCriteriaIntfc getCriteria(long critSn, Long critRev, String businessUnit) {
        return getCriteria(critSn, critRev, businessUnit, false);
    }

    public IpCriteriaIntfc getCriteria(long critSn, Long critRev, String businessUnit, boolean useHistory) {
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
        IpCriteriaIntfc ipCriteria = null;
        if (useHistory) {
            ipCriteria = (IpCriteriaHist) cr.uniqueResult();
        } else {
            ipCriteria = (IpCriteria) cr.uniqueResult();
        }
        return ipCriteria;
    }

    public List<IpNumResult> getIpNumResultByIPSN(long ipsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpNumResult.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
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
    
    public IpNumResult getIpNumResult(long numResultSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpNumResult.class);
        cr.add(Restrictions.eq("numResultSn", numResultSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        IpNumResult ipNumResult = (IpNumResult) cr.uniqueResult();
        return ipNumResult;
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
    
    public void writeFAIRecord(IpFirstReceipt ipFirstReceipt) throws Exception{
        Transaction tx = null;
        
        ZNextId zNextIdIpFirstReceipt = null;

        if (ipFirstReceipt.getIpFirstRecptId() == 0) {
            zNextIdIpFirstReceipt = getNext("IP_FIRST_RECEIPT", ipFirstReceipt.getBusinessUnit(), "IP_FIRST_RECPT_ID");
            ipFirstReceipt.setIpFirstRecptId(zNextIdIpFirstReceipt.getNextId());
        } 
        
        
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            IpFirstReceiptAudit ipFirstReceiptAudit = new IpFirstReceiptAudit();
            PropertyHelper.copyProperties(ipFirstReceipt, ipFirstReceiptAudit, PropertyHelper.getNullPropertyNames(ipFirstReceipt)); 
            session.saveOrUpdate(ipFirstReceipt);
            session.save(ipFirstReceiptAudit);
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
    
    public List<IpResult> getIncompleteFAI(String businessUnit, long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResult.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("faiComplete", "F"));
        
        List<IpResult> ipResult = cr.list();
        return ipResult; 
        
    }
    
    public IpFirstReceipt checkFAIExists(String partNumber, String ignorePartRev, String partRevision, String operation, List <String> businessUnits, String firstArticleKeyRel) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT * ");
        sb.append(" FROM IP_FIRST_RECEIPT IFR");
        sb.append(" WHERE IFR.IP_FIRST_RECPT_ID = ");
        sb.append(" (SELECT MAX(FR.IP_FIRST_RECPT_ID) ");
        sb.append("  FROM IP_FIRST_RECEIPT FR");
        sb.append("  WHERE (FR.BUSINESS_UNIT IN (:BUSINESS_UNIT)) ");
        sb.append("  AND FR.PART_NUMBER = :PART_NUMBER ");
        if ("F".equals(ignorePartRev)){
            if (partRevision != null){
                sb.append(" AND FR.PART_REVISION = :PART_REVISION ");
            } else {
                sb.append(" AND FR.PART_REVISON IS NULL ");
            }
        }
        if ("O".equals(firstArticleKeyRel)){
            sb.append(" AND FR.OPERATION_CODE = :OPERATION_CODE ");
        }
        sb.append(") and IFR.business_unit IN (:BUSINESS_UNIT) ");
        sb.append(" AND IFR.PART_NUMBER = :PART_NUMBER ");
        
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(IpFirstReceipt.class);
        query.setParameter("BUSINESS_UNIT", businessUnits);
        query.setParameter("PART_NUMBER", partNumber);
        if (("F".equals(ignorePartRev)) && (partRevision != null)){
            query.setParameter("PART_REVISION", partRevision);  
        }
        if ("O".equals(firstArticleKeyRel)){
            query.setParameter("OPERATION_CODE", operation);            
        }
        
        IpFirstReceipt ipFirstReceipt = (IpFirstReceipt) query.uniqueResult();
        
        return ipFirstReceipt;
    }
    
    public List<AsBuiltLlInfoDTO> getAsBuiltIpInfo(Session session, String partNumber, String serialNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT REC.IPSN, IR.IP_RESULT_PK, NR.IP_NUM_RESULT_PK, IPC.CRIT_CODE, IPC.CRIT_DESC, NR.DATE_CAPTURE, NR.DATA_COLLECTION, NR.MEASURE, NR.ATTRIBUTE, IR.CRIT_GROUP_ORDER, IR.CRIT_CODE_ORDER, NR.PIECE \n");
        sql.append("FROM IP_RECORD REC \n");
        sql.append("INNER JOIN IP_RESULT IR ON IR.IPSN = REC.IPSN AND IR.BUSINESS_UNIT = REC.BUSINESS_UNIT \n");
        sql.append("INNER JOIN IP_CRITERIA_HIST IPC ON IPC.CRIT_SN = IR.CRIT_SN AND IPC.CRIT_REV = IR.CRIT_REV AND IPC.BUSINESS_UNIT = IR.ORIGINATING_BUSINESS_UNIT AND IPC.CONFIGURATION_REPORTABLE = 'T' \n");
        sql.append("INNER JOIN IP_TRANSACT IT ON IT.IPSN = REC.IPSN AND IT.BUSINESS_UNIT = REC.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN IP_NUM_RESULT NR ON NR.IPSN = REC.IPSN \n");
        sql.append("                           AND NR.BUSINESS_UNIT = REC.BUSINESS_UNIT \n");
        sql.append("                           AND NR.CRIT_CODE = IR.CRIT_CODE \n");
        sql.append("                           AND NR.CRIT_TYPE = IR.CRIT_TYPE  \n");
        sql.append("                           AND NR.CRIT_SN = IR.CRIT_SN \n");
        sql.append("                           AND NR.R_STATUS = 'A' \n");
        sql.append("WHERE REC.BUSINESS_UNIT = :bu \n");
        sql.append("AND REC.R_STATUS = 'A' \n");
        sql.append("AND REC.WORK_ORDER IN ( SELECT WORK_ORDER FROM G_SERIAL_ASSIGN WHERE BUSINESS_UNIT = :bu AND PART_NUMBER = :pn AND SERIALNUM = :sn ) \n");
        sql.append("AND REC.IPTYPE <> 'R' \n");
        sql.append("AND IT.SERIAL_NUM = :sn \n");
        sql.append("AND REC.PART_NUMBER = :pn \n");
        sql.append("ORDER BY REC.IPSN, IR.CRIT_GROUP_ORDER, IR.CRIT_CODE_ORDER, IR.IP_RESULT_PK, NR.PIECE, NR.IP_NUM_RESULT_PK ");
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("bu", businessUnit);
        query.setParameter("sn", serialNumber);
        query.setParameter("pn", partNumber);
        
        List<Object[]> queryResults = query.list();
        
        List<AsBuiltLlInfoDTO> res = new ArrayList<>();
        
        if (queryResults != null) {
            SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yy");
        
            for (Object[] item : queryResults) {
                AsBuiltLlInfoDTO dto = new AsBuiltLlInfoDTO();
                dto.setLevel(0);
                dto.setCritCode((String) item[3]);
                dto.setDescription((String) item[4]);
                if (item[5] != null) {
                    dto.setCapture(sdf.format((Date) item[5]));
                } else if (item[6] != null && !item[6].equals("")) {
                    dto.setCapture((String) item[6]);
                } else if (item[7] != null) {
                    dto.setCapture(((BigDecimal) item[7]).toString());
                } else {
                    dto.setCapture((String) item[8]);
                }
                res.add(dto);
            }
        }
        
        return res;
    }
}
