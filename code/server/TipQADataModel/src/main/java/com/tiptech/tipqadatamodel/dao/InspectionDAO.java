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
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Disjunction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class InspectionDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(InspectionDAO.class);
    
    public void saveIpRecord(IpRecord ipRecord) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdIpRecord = null;

        Session session = sessionFactory.openSession();
        if (ipRecord.getIpsn() == 0) {
            zNextIdIpRecord = getNext("IP_RECORD", ipRecord.getBusinessUnit(), "IPSN", session);
            ipRecord.setIpsn(zNextIdIpRecord.getNextId());
        } 
        IpRecordAudit ipRecordAudit = new IpRecordAudit();
        BeanUtils.copyProperties(ipRecordAudit, ipRecord);

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ipRecord);
            session.save(ipRecordAudit);
            if (zNextIdIpRecord != null) {
                saveNext(zNextIdIpRecord, session);
            }
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }

    }

    public void saveIpRecordToProc(IpRecord ipRecord, List<String> processCodeList) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        for (String processCode : processCodeList) {
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                IpRecordToProc ipRecordToProc = new IpRecordToProc();
                ipRecordToProc.setIpsn(ipRecord.getIpsn());
                ipRecordToProc.setProcessCode(processCode);
                ipRecordToProc.setBusinessUnit(ipRecord.getBusinessUnit());
                ipRecordToProc.setWhoModified(ipRecord.getWhoModified());
                ipRecordToProc.setDateModified(dateUtils.getCurrentDBDate());
                session.saveOrUpdate(ipRecordToProc);
                tx.commit();
                session.close();
            } catch (IllegalArgumentException e) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(e);
                throw exception;
            }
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
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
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
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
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

//    public IpResultAudit getIpResultAudit(String businessUnit, long ipsn, String critCode, long critRev, long critSn) {
//        return getIpResultAudit(businessUnit, ipsn, critCode, critRev, critSn, null);
//    }
    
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
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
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
        Session session = sessionFactory.openSession();
        boolean newIpNumResult = ipNumResult.getNumResultSn() == 0;
        if (ipNumResult.getNumResultSn() == 0) {
            ipNumResultNext = getNext("IP_NUM_RESULT", ipNumResult.getBusinessUnit(), "NUM_RESULT_SN", session);
            ipNumResult.setNumResultSn(ipNumResultNext.getNextId());
            //saveNext(ipNumResultNext, session);
            logger.info("NEXT ID=" + ipNumResultNext.getNextId() + " PEICE="+ipNumResult.getPiece());
        }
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
                gHostTransNext = getNext("G_HOST_TRANS", gHostTrans.getBusinessUnit(), "TRANS_ID", session);
                gHostTrans.setTransId(gHostTransNext.getNextId());
                saveNext(gHostTransNext, session);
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
                gHostTransDispNext = getNext("G_HOST_TRANS_DISP", gHostTransDisp.getBusinessUnit(), "TRANS_ID", session);
                gHostTransDisp.setTransId(gHostTransDispNext.getNextId());
                saveNext(gHostTransDispNext, session);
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

    public IpRecordAudit getIpRecordAudit(String businessUnit, long ipsn) {
        IpRecordAudit ipRecordAudit = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecordAudit.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.desc("revision"));
        List<IpRecordAudit> ipRecordAuditList = cr.list();
        if (ipRecordAuditList == null) {
            ipRecordAudit = new IpRecordAudit();
        } else {
            ipRecordAudit = ipRecordAuditList.get(0);
        }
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

    public List<GDefectCodes> getDefectCodeList(String businessUnit, String masterBusinessUnit, String useProcessToDefect, String useDefectLocRel) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT * ");
        sb.append(" FROM G_DEFECT_CODES  ");
        sb.append(" WHERE BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)  ");
        sb.append(" AND APPLIES_TO_IP = 'T'  ");
        sb.append(" AND R_STATUS = 'A'  ");

        if ("T".equals(useProcessToDefect)) {
            sb.append(" AND DEFECT_CODE IN (  ");
            sb.append("     SELECT DEFECT_CODE   ");
            sb.append("     FROM G_PROCESS_TO_DEFECT_REL   ");
            sb.append("     WHERE (PROCESS_CODE IN processCodeList)   ");
            sb.append("       AND (BUSINESS_UNIT = :BUSINESS_UNIT))  ");
        } else if ("T".equals(useDefectLocRel)) {
            sb.append(" AND DEFECT_CODE in ( ");
            sb.append("     SELECT DEFECT_CODE  ");
            sb.append("     FROM G_DEFECT_LOC_REL  ");
            sb.append("     WHERE  (DEFECT_LOCATION = :DEFECT_LOCATION)  ");
            sb.append("       AND (BUSINESS_UNIT = :BUSINESS_UNIT)) ");
        }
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
            // to nothing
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

//    public List<Nonconform> getReceivingNonconformances(String businessUnit, String custNum, String supplier, String siteCode, String loginID, String userAvailNCTypes, RecordStatus recordStatus, String date) {
//        try {
//            //Base query:
//            StringBuilder sql = new StringBuilder(2048);
//            sql.append("SELECT distinct * ");
//            sql.append("FROM NONCONFORM n, NC_TYPE_HIST, NCLINE_C, NCLINE_D ");
//            sql.append("WHERE (n.NC_TYPE=NC_TYPE_HIST.TYPE_CODE (+)) ");
//            sql.append("AND  (n.NC_TYPE_REV=NC_TYPE_HIST.TYPE_REV (+))  ");
//            sql.append("AND  (n.BUSINESS_UNIT=NC_TYPE_HIST.BUSINESS_UNIT (+))  ");
//            sql.append("AND  (n.NCSN=NCLINE_C.NCSN (+))  ");
//            sql.append("AND  (n.BUSINESS_UNIT=NCLINE_C.BUSINESS_UNIT (+))  ");
//            sql.append("AND  (n.NCSN=NCLINE_D.NCSN (+))  ");
//            sql.append("AND  (n.BUSINESS_UNIT=NCLINE_D.BUSINESS_UNIT (+)) ");
//            sql.append("AND  (n.BUSINESS_UNIT = :BUSINESS_UNIT) ");
//            //Now we append additional filters based on session information:
//            if (custNum != null) {
//                sql.append(" AND (n.CUSTOMER_NUMBER = :CUST_NUM) ");
//            }
//            if (supplier != null) {
//                sql.append(" AND (n.NC_SUPPLIER = :SUPPLIER) ");
//            }
//            if (siteCode != null) {
//                sql.append("AND (n.SITE_CODE = :SITE_CODE) ");
//                sql.append("AND (n.NC_WHO_RESP = :LOGIN_ID ");
//                sql.append("OR NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
//                sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
//                sql.append("AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' ");
//                sql.append("AND NCLINE_C.CA_CODE ");
//                sql.append("IN (SELECT CAUSE_CODE ");
//                sql.append("FROM G_CAUSE_CODES ");
//                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
//                sql.append("OR CHARGE_V = 'T')) ");
//                sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
//                sql.append("AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' ");
//                sql.append("AND NCLINE_D.CAUSE_CODE ");
//                sql.append("IN (SELECT CAUSE_CODE ");
//                sql.append("FROM G_CAUSE_CODES ");
//                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
//                sql.append("OR CHARGE_V = 'T')) ");
//                sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' ");
//                sql.append("AND (NCLINE_D.CAUSE_CODE ");
//                sql.append("IN (Select CAUSE_CODE ");
//                sql.append("FROM G_CAUSE_CODES ");
//                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
//                sql.append("OR CHARGE_V = 'T')) ");
//                sql.append("OR (NCLINE_C.CA_CODE ");
//                sql.append("IN (SELECT CAUSE_CODE ");
//                sql.append("FROM G_CAUSE_CODES ");
//                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
//                sql.append("OR CHARGE_V = 'T')))) ");
//            }
//            //TODO add "User Avilable NC Types View List" stuff
//            switch (recordStatus) {
//                case Open:
//                    sql.append(" AND (NOT(n.NC_STATUS IN ('CLS','VD')))");
//                    break;
//                case ClosedInLast365:
//                    sql.append(" AND (n.NC_STATUS = 'CLS') AND (NC_DATE_CLS >= :DATE)");
//                    break;
//                case All:
//                    sql.append(" AND (NOT n.NC_STATUS = 'VD')");
//                    break;
//                default://Do nothing.
//            }
//            Session session = sessionFactory.getCurrentSession();
//            SQLQuery query = session.createSQLQuery(sql.toString());
//            query.addEntity(Nonconform.class);
//            //Set up the sql bindings:
//            query.setParameter("BUSINESS_UNIT", businessUnit);
//            if (custNum != null) {
//                query.setParameter("CUST_NUM", custNum);
//            }
//            if (supplier != null) {
//                query.setParameter("SUPPLIER", supplier);
//            }
//            if (siteCode != null) {
//                query.setParameter("SITE_CODE", siteCode);
//                query.setParameter("LOGIN_ID", loginID);
//            }
//            if (recordStatus.toString().compareToIgnoreCase("ClosedInLast365") == 0) {
//                query.setParameter("DATE", date);
//            }
//            List nonconformances = query.list();
//            return nonconformances;
//        } catch (Exception e) {
//            throw e;
//        }
//    }
//    public List<Correct> getReceivingCorrectiveActions(String businessUnit, String custNum, String supplier, String supplierSite, String caWhoResp, String userAvailCATypes, RecordStatus recordStatus, String date) {
//        try {
//            StringBuilder sql = new StringBuilder(2048);
//            //Base query:
//            sql.append("SELECT distinct c.CASN, c.CANUMBER, c.CA_STATUS, c.CA_PN, c.CA_SUPPLIER, c.CA_WHO_RESP, c.CA_DEPT_RESP, c.CA_SUMMARY, c.CA_PN_COST, c.CA_QTY_NC, c.CA_LOT_QTY, c.CA_QTY_INSP, c.CA_DATE_CREAT, c.CA_PO, c.CA_LN, c.CA_REC_NUM, c.CA_INSPECTOR, c.CA_SUP_PN, c.CA_DRAW_NUM, c.CA_DRAW_REV, NVL(c.CA_EXTENSION, c.CA_DATE_REQ) as CA_DATE_REQ, c.CA_DATE_EFF, c.CA_D_ANSWER, c.CA_FLW_ACTION_DUE, c.CA_TYPE, c.CA_ACTION_REQ, c.CA_BUYER, c.CA_COMMODITY, c.CA_CONTRACT, c.CA_PROJECT, c.CA_PRIORITY, c.CA_PO_OR_MO, c.CA_REV, c.CA_REF_NCR, c.CA_ACTION_BY, c.CA_EFFECTIVITY, c.CA_EFFECT_UNIT, c.CA_EFFECT_QTY, c.CA_REIN_OH, c.CA_REIN_ACC, c.CA_REIN_DISCR, c.CA_FLW_OK, c.CA_FLW_DATE, c.CA_FLW_WHO, c.FOLLOWUP_MTSN, c.CA_EXTENSION, c.CA_NCR_FLAG, c.CA_NCNUMBER, c.FACTORY_CODE, c.CA_FACTORY_CODE, c.CA_LOCATION, c.CA_PN_REV, c.CA_PROGRAMCODE, c.TYPE_REV, c.WHO_MODIFIED, c.DATE_MODIFIED, c.FLW_WHO_MODIFIED, c.FLW_DATE_MODIFIED, c.PROCESS_DATE_DIS, c.PROCESS_DATE_CCA, c.PROCESS_DATE_APPR, c.PROCESS_DATE_FLW, c.PROCESS_DATE_CLS, c.MOD_LINK_FROM, c.MOD_LINK_SN, c.NEXT_ESC_DATE, c.LAST_ESC_LOGINID, c.PLANNER, c.ATTACH_GRP_FLW, c.POPUP_COMPLETE_IDN, c.POPUP_COMPLETE_FLW, c.DATE_IDENTIFIED, c.BUSINESS_UNIT, c.REVISION, c.IS_FOLLOWUP_TEXT_REVISED, c.CA_END_ITEM_SN, c.CUSTOMER_NUMBER, c.APPROVAL_MTSN, c.ATTACH_GRP_APPR, c.LOT_NUMBER, c.TASK_PLAN_COMPLETE, c.WORK_ORDER, c.CA_MODEL_NUMBER, c.WORK_CENTER, c.FRACAS_IDENTIFIER, c.DATE_RESPONSE_RECEIVED, c.IS_IDENT_POPUP_REVISED, c.IS_FOLLOWUP_POPUP_REVISED, c.IS_FOLLOWUP_ATTACHMENT_REVISED, c.IS_APPROVAL_TEXT_REVISED, c.IS_APPROVAL_ATTACHMENT_REVISED, c.PCA_VERIFIED_BY, c.DATE_PCA_VERIFIED, c.EFFECT_VERIFIED, c.EFFECT_VERIFIED_BY, c.DATE_EFFECT_VERIFIED, c.EFFECT_MTSN, c.EFFECT_ATTACHMENT_GRP, c.IS_EFFECT_TEXT_REVISED, c.IS_EFFECT_ATTACHMENT_REVISED, c.PCA_EFFECTIVITY_VERIFIED, c.SITE_CODE, c.REPEAT_DISCREPANCY, c.CUSTOMER_CANUMBER, c.CA_PART_CRITICALITY, c.MFG_PART_NUMBER, c.CUSTOMER_DUE_DATE, c.DATE_SUBMIT_TO_CUST, c.PRODUCT_GROUP, c.PRODUCT_SUBGROUP, c.ESCSN, c.FIRST_PASS_YIELD, c.FIRST_PASS_APPROVAL_DATE, c.WORK_SUPERVISOR, c.CA_DOCUMENT_PRIORITY, c.SALES_ORDER_NUMBER, c.SALES_ORDER_LINE_NUMBER, c.CORRECT_PK ");
//            sql.append("FROM CORRECT c, CALINE_CA_CO, CA_TYPE_HIST ");
//            sql.append("WHERE (c.CA_TYPE=CA_TYPE_HIST.TYPE (+)) ");
//            sql.append("AND (c.TYPE_REV=CA_TYPE_HIST.TYPE_REV (+)) ");
//            sql.append("AND (c.BUSINESS_UNIT=CA_TYPE_HIST.BUSINESS_UNIT (+)) ");
//            sql.append("AND (c.CASN=CALINE_CA_CO.CASN (+)) ");
//            sql.append("AND (c.BUSINESS_UNIT=CALINE_CA_CO.BUSINESS_UNIT(+)) ");
//            sql.append("AND (c.BUSINESS_UNIT = :BUSINESS_UNIT)");
//            //Now we append additional filters based on session information:
//            if (custNum != null) {
//                sql.append(" AND (c.CUSTOMER_NUMBER = :CUST_NUM)");
//            }
//            if (supplier != null) {
//                sql.append(" AND (c.CA_SUPPLIER = :SUPPLIER)");
//            }
//            if (supplierSite != null) {
//                sql.append(" AND (c.SITE_CODE = :SUPPLIER_SITE)");
//                sql.append(" AND (c.CA_WHO_RESP = :CA_WHO_RESP ");
//                sql.append("OR CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
//                sql.append("OR (CALINE_CA_CO.CAUSE_CODE IN ");
//                sql.append("(SELECT CAUSE_CODE FROM G_CAUSE_CODES ");
//                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
//                sql.append("OR CHARGE_V = 'T')))");
//            }
//            /* Commented out until user log in process is documented.
//             if (userAvailCATypes != null){//This needs to be looked at.
//             sqlString += " AND (c.CA_TYPE IN  User Available Ca Types View)";
//             }
//             else{//If 'User Available Ca Types View' is blank:
//             sqlString += " AND (c.CA_TYPE IN ('999'))";
//             }
//             */
//            switch (recordStatus) {
//                case Open:
//                    sql.append(" AND (NOT(c.CA_STATUS IN ('CLS','VD')))");
//                    break;
//                case ClosedInLast365:
//                    sql.append(" AND (c.CA_STATUS = 'CLS') AND (NC_DATE_CLS >= :DATE)");
//                    break;
//                case All:
//                    sql.append(" AND (NOT c.CA_STATUS = 'VD')");
//                    break;
//                default://Do nothing.
//            }
//            Session session = sessionFactory.getCurrentSession();
//            SQLQuery query = session.createSQLQuery(sql.toString());
//            query.addEntity(Correct.class);
//            //Set up the sql bindings:
//            query.setParameter("BUSINESS_UNIT", businessUnit);
//            if (custNum != null) {
//                query.setParameter("CUST_NUM", custNum);
//            }
//            if (supplier != null) {
//                query.setParameter("SUPPLIER", supplier);
//            }
//            if (supplierSite != null) {
//                query.setParameter("SUPPLIER_SITE", supplierSite);
//                query.setParameter("CA_WHO_RESP", caWhoResp);
//            }
//            if (recordStatus.toString().compareToIgnoreCase("ClosedInLast365") == 0) {
//                query.setParameter("DATE", date);
//            }
//            List correctiveActions = query.list();
//            return correctiveActions;
//        } catch (Exception e) {
//            throw e;
//        }
//    }
    public List getReceivingInspectionListingRecords(String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String serials) {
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
            sql.append("AND IP.TYPE_CODE = :IpType ");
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
            query.setParameter("IpType", ipType);
            //Get the query:
            List inspectionListings = query.list();
            return inspectionListings;
        } catch (Exception e) {
            throw e;
        }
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
        BigDecimal count = (BigDecimal) query.uniqueResult();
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
        query.setParameter(
                "BUSINESS_UNIT", businessUnit);
        IpSetup ipSetup = (IpSetup) query.uniqueResult();
        return ipSetup;
    }

    public List<GOperationStatus> getGOperationStatus(String businessUnit, String allowIpUseCriteriaStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationStatus.class
        );
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        if ("T".equals(allowIpUseCriteriaStatus)) {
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
        //cr.add(Restrictions.eq("RStatus", "A"));  //Using rev to look up older type revisions, so r_status is not valid. 

        IpType ipType = (IpType) cr.uniqueResult();
        return ipType;
    }

    public IpType getLatestIpTypeRevision(String typeCode, String businessUnit) throws Exception {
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
        query
                .addEntity(IpType.class
                );
        query.setParameter(
                "BUSINESS_UNIT", businessUnit);
        query.setParameter(
                "TYPE_CODE", typeCode);
        IpType ipType = (IpType) query.uniqueResult();
        return ipType;
    }

    public List<IpCriteriaIntfc> getSpecificCriteria(String[] processCodes,
            Integer lotQty, String businessUnit, String partNumber,
            String operation, String customerNumber, Long stepOrder,
            Long subStepOrder, String partRevision, String hostOrganization,
            String masterBusinessUnit, String loginId, String reqCritApproval,
            String dfltKeyValue) throws Exception {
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
        sql.append(buildQueryCriteriaForSpecificCriteria(processCodes, reqCritApproval, stepOrder,
                subStepOrder));

        SQLQuery query = session.createSQLQuery(sql.toString());

        if ("T".equals(reqCritApproval)) {
            query.addEntity(IpCriteriaHist.class
            );
        } else {
            query.addEntity(IpCriteria.class
            );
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
            Long stepOrderSub) {

        StringBuilder sb = new StringBuilder(1024);

        sb.append(" where ((PART_NUMBER = :PART_NUMBER) or (PART_NUMBER = :SUB)) ");

        sb.append(" and ((OPERATION_CODE = :OPERATION_CODE) or (OPERATION_CODE = :SUB))  ");
        if (processCodes == null) {
            sb.append(" and (PROCESS_CODE = :SUB) ");
        } else {
            if (processCodes.length == 0){
                sb.append(" and (PROCESS_CODE = :SUB) ");            
            } else {
                sb.append(" and ((PROCESS_CODE in (:PROCESS_CODE)) or (PROCESS_CODE = :SUB)) ");
            }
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
        sb.append(" AND LOT_BY_LOT = 'T' ");
        sb.append(" order by DISPLAY_ORDER ");

        return sb.toString();
    }

    private SQLQuery bindParametersForSpecificCriteria(SQLQuery query, String[] processCodes,
            String businessUnit, String partNumber, String operation, String customerNumber,
            Long stepOrder, Long stepOrderSub, String partRevision, String hostOrganization,
            String masterBusinessUnit, String dfltKeyValue) {

        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("SUB", dfltKeyValue);
        query.setParameter("OPERATION_CODE", operation);
        if (processCodes != null) {
            if (processCodes.length > 0){
                query.setParameterList("PROCESS_CODE", processCodes);
            }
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

    public List<IpCommCritIntfc> getCommonCriteria(String[] processCodes, String businessUnit, String operation,
            String masterBusinessUnit, String reqCritApproval, String criteriaType,
            String commRefNum, String partGroup) {

        return getCommonCriteria(processCodes, businessUnit, operation,
                masterBusinessUnit, reqCritApproval, criteriaType,
                commRefNum, partGroup, false);

    }

    public List<IpCommCritIntfc> getCommonCriteria(String[] processCodes, String businessUnit, String operation,
            String masterBusinessUnit, String reqCritApproval, String criteriaType,
            String commRefNum, String partGroup, boolean processUsesOperationCode) {

        List<IpCommCritIntfc> commonCriteriaList = new ArrayList();
        String tableName = new String();
        if ("T".equals(reqCritApproval)) {
            tableName = " IP_COMM_CRIT_HIST ";
        } else {
            tableName = " IP_COMM_CRIT ";
        }

        Session session = sessionFactory.getCurrentSession();
        String sql = buildQueryCriteriaForCommonCriteria(tableName, criteriaType, processUsesOperationCode, reqCritApproval);
        SQLQuery query = session.createSQLQuery(sql);

        if ("T".equals(reqCritApproval)) {
            query.addEntity(IpCommCritHist.class
            );
        } else {
            query.addEntity(IpCommCrit.class
            );
        }

        query = bindParametersForCommonCriteria(query, processCodes, businessUnit,
                operation, masterBusinessUnit, criteriaType, commRefNum, partGroup, processUsesOperationCode);

        commonCriteriaList = query.list();

        return commonCriteriaList;
    }

    private String buildQueryCriteriaForCommonCriteria(String tableName, String criteriaType, boolean processUsesOperationCode, String reqCritApproval) {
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
        sb.append("  AND c.LOT_BY_LOT = 'T' ");

        return sb.toString();
    }

    private SQLQuery bindParametersForCommonCriteria(SQLQuery query, String[] processCodes, String businessUnit,
            String operation, String masterBusinessUnit, String criteriaType, String commRefNum, String partGroup, boolean processUsesOperationCode) {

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
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);

        return query;
    }

    public List<IpCriteriaIntfc> getDefaultCriteria(String businessUnit) {
        List<IpCriteriaIntfc> criteriaList = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpCriteria.class
        );
        cr.add(Restrictions.eq("critCode", "DFLT"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("lotByLot", "T"));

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
            cr = session.createCriteria(IpCommCritHist.class
            );
        } else {
            cr = session.createCriteria(IpCommCrit.class
            );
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
            cr = session.createCriteria(IpCriteriaHist.class
            );
        } else {
            cr = session.createCriteria(IpCriteria.class
            );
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
        //IpNumResult ipNumResult = (IpNumResult) cr.uniqueResult();
        //return ipNumResult;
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

    /*
     public void testNextIdFunctionality() {
     Session session = sessionFactory.openSession();
     Transaction tx = session.beginTransaction();
     tx.setTimeout(10000);
     // --------------------------------
     // for testing only
     // normally we'd build-out the new row from a dto.
     Criteria cr = session.createCriteria(IpRecord.class);
     cr.add(Restrictions.eq("workOrder", "20081024-1026"));
     cr.add(Restrictions.eq("businessUnit", "REP"));
     cr.add(Restrictions.eq("operationCode", "TRAIN"));
     cr.add(Restrictions.eq("stepOrderSub", new Long(1L)));
     IpRecord ipResultList = (IpRecord) cr.uniqueResult();
     // --------------------------------
     ZNextId zNextIdIpRecord = getNext("IP_RECORD", "REP", "IPSN", session);
     ipResultList.setIpsn(zNextIdIpRecord.getNextId());
     ipResultList.setLotNumber("test2");
     try {
     session.save(ipResultList);
     saveNext(zNextIdIpRecord, session);
     tx.commit();
     } catch (Exception e) {
     tx.rollback();
     session.close();
     }
     }
     */
}
