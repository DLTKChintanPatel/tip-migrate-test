// LINT_TAG E3D5B62753E552434F86D244FCC3B21882B9151F18A66A2983200EAFC1E5B0DD
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostReceiverStatus;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostTransactStatus;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GStandardDeviation;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.domain.IpFirstReceiptAudit;
import com.tiptech.tipqadatamodel.domain.IpMaster;
import com.tiptech.tipqadatamodel.domain.IpNumCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpOperationToCrit;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpRecordToProc;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.domain.IpSampLevelHist;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.ZNextId;


import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.FaiDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IpFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.IpFirstPassYieldReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationQueryDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataUpdateDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCodeIPCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.IpSampLevelQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpTraceableHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.as9102DTO;
import com.tiptech.tipqadatamodel.enums.InspectionRecordColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.math.BigDecimal;
import java.sql.Clob;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Iterator;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository( value = "InspectionDAO" )
@Transactional
public class InspectionDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( InspectionDAO.class );

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    NonconformanceDAO nonconformanceDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    public void resaveIpRecord ( IpRecord ipRecord ) throws Exception {
        Transaction tx = null;

        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( ipRecord );
            IpRecordAudit ipRecordAudit = getIpRecordAudit( ipRecord.getBusinessUnit(), ipRecord.getIpsn(), ipRecord.getRevision() );
            PropertyHelper.copyProperties( ipRecord, ipRecordAudit, PropertyHelper.getNullPropertyNames( ipRecord ) );
            session.saveOrUpdate( ipRecordAudit );
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveIpRecord ( IpRecord ipRecord ) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdIpRecord = null;

        if ( ipRecord.getIpsn() == 0 ) {
            zNextIdIpRecord = getNext( "IP_RECORD", ipRecord.getBusinessUnit(), "IPSN" );
            ipRecord.setIpsn( zNextIdIpRecord.getNextId() );
        }

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( ipRecord );
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        IpRecordAudit ipRecordAudit = new IpRecordAudit();
        PropertyHelper.copyProperties( ipRecord, ipRecordAudit, PropertyHelper.getNullPropertyNames( ipRecord ) );
        IpRecordAudit auditCheck = getIpRecordAudit( ipRecord.getBusinessUnit(), ipRecord.getIpsn(), ipRecord.getRevision() );
        boolean saveAuditTrail = auditCheck == null;
        if ( !saveAuditTrail ) {
            logger.error( "IP Audit Trail revision " + ipRecord.getRevision() + " for ipsn " + ipRecord.getIpsn() + " BU: " + ipRecord.getBusinessUnit() + " already exists in the database." );
        } else {
            session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout( 1000 );
                session.save( ipRecordAudit );

                tx.commit();
            } catch ( Exception e ) {
                if ( tx != null ) {
                    tx.rollback();
                }
                logger.error( "Error saving IP Record Audit trail.", e );
            } finally {
                session.close();
            }
        }

    }

    public void saveIpRecordToProc ( IpRecord ipRecord, List<String> processCodeList ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {  //This list should never be so big we need to commit in batches.
            Date currentDate = dateUtils.getCurrentUTCDate();
            for ( String processCode : processCodeList ) {
                tx = session.beginTransaction();
                tx.setTimeout( 1000 );
                IpRecordToProc ipRecordToProc = new IpRecordToProc();
                ipRecordToProc.setIpsn( ipRecord.getIpsn() );
                ipRecordToProc.setProcessCode( processCode );
                ipRecordToProc.setBusinessUnit( ipRecord.getBusinessUnit() );
                ipRecordToProc.setWhoModified( ipRecord.getWhoModified() );
                ipRecordToProc.setDateModified( currentDate );
                session.save( ipRecordToProc );
                tx.commit();
//                session.flush();  //Hibernate doesn't connect to the pk generator so a flush after each save is needed.
                session.clear();
            }
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void saveIpResult ( IpResult ipResult ) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            saveIpResult(session, ipResult);

            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }

    public void saveIpResult ( Session session, IpResult ipResult ) {

        if (ipResult.getIpResultPk() < 1) {
            session.save( ipResult );
        } else {
            session.update( ipResult );
        }

        IpResultAudit ipResultAudit = new IpResultAudit();
        PropertyHelper.copyProperties( ipResult, ipResultAudit, PropertyHelper.getNullPropertyNames( ipResult ) );

        session.save( ipResultAudit );
    }

    public IpFirstReceipt getIpFirstReceipt(Session session, long ipFirstReceiptPk ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipFirstReceiptPk", ipFirstReceiptPk));
        
        IpFirstReceipt ipFirstReceipt = querySingle(session, IpFirstReceipt.class, conditions);
        return ipFirstReceipt;
    }

    public IpFirstReceipt getIpFirstReceipt( long ipFirstRecptId, Long revision, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getIpFirstReceipt(session, ipFirstRecptId, revision, businessUnit);
    }

    public IpFirstReceipt getIpFirstReceipt( Session session, long ipFirstRecptId, Long revision, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipFirstRecptId", ipFirstRecptId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if ( revision != null ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        }
        IpFirstReceipt ipFirstReceipt = querySingle(session, IpFirstReceipt.class, conditions);
        return ipFirstReceipt;
    }

    public void saveIpFirstReceipt ( IpFirstReceipt ipFirstReceipt ) throws Exception {
        Transaction tx = null;

        if ( ipFirstReceipt.getIpFirstRecptId() == 0 ) {
            ZNextId zNextIdIpRecord = getNext( "IP_FIRST_RECEIPT", ipFirstReceipt.getBusinessUnit(), "IP_FIRST_RECPT_ID" );
            ipFirstReceipt.setIpFirstRecptId( zNextIdIpRecord.getNextId() );
        }

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            IpFirstReceiptAudit ipFirstReceiptAudit = new IpFirstReceiptAudit();
            PropertyHelper.copyProperties( ipFirstReceipt, ipFirstReceiptAudit, PropertyHelper.getNullPropertyNames( ipFirstReceipt ) );
            session.saveOrUpdate( ipFirstReceipt );
            session.save( ipFirstReceiptAudit );
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveIpFirstReceipt ( Session session, IpFirstReceipt ipFirstReceipt ) throws Exception {
        if ( ipFirstReceipt.getIpFirstRecptId() == 0 ) {
            ZNextId zNextIdIpRecord = getNext( "IP_FIRST_RECEIPT", ipFirstReceipt.getBusinessUnit(), "IP_FIRST_RECPT_ID" );
            ipFirstReceipt.setIpFirstRecptId( zNextIdIpRecord.getNextId() );
        }

        IpFirstReceiptAudit ipFirstReceiptAudit = new IpFirstReceiptAudit();
        PropertyHelper.copyProperties( ipFirstReceipt, ipFirstReceiptAudit, PropertyHelper.getNullPropertyNames( ipFirstReceipt ) );
        session.saveOrUpdate( ipFirstReceipt );
//        session.evict(ipFirstReceipt);
        session.save( ipFirstReceiptAudit );
//        session.evict(ipFirstReceiptAudit);
    }

    public boolean deleteIpFirstReceipt( long pk ) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("DELETE FROM IP_FIRST_RECEIPT \n");
        sql.append("WHERE IP_FIRST_RECEIPT_PK = :pkey ");
        Session session = sessionFactory.openSession();

        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        boolean response = false;

        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("pkey", pk);
            query.executeUpdate();
            tx.commit();
            response = true;
        } catch (Exception e) {
            tx.rollback();
        } finally {
            session.close();
        }

        return response;
    }

    public void deleteIpResult ( IpResult ipResult, List<IpResultAudit> ipResultAudit ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            if ( ipResult != null ) {
                session.delete( ipResult );
            }

            if ( ipResultAudit != null ) {
                ipResultAudit.forEach( ( ipra ) -> {
                    session.delete( ipra );
                } );
            }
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

    public IpResult getIpResult ( String businessUnit, long ipsn, String critCode, long critSn ) {
        return getIpResult( businessUnit, ipsn, critCode, critSn, null );
    }

    public IpResult getIpResult ( String businessUnit, long ipsn, String critCode, long critSn, String critType ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));

        IpResult ipResult = querySingle(IpResult.class, conditions);
        return ipResult;
    }

    public IpResult getIpResultByPk(long ipResultPk) {
        Session session = sessionFactory.getCurrentSession();
        return  getIpResultByPk(session, ipResultPk);
    }

    public IpResult getIpResultByPk(Session session, long ipResultPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipResultPk", ipResultPk));
        IpResult ipResult = querySingle(session, IpResult.class, conditions);
        return ipResult;
    }

    public List<IpResultAudit> getIpResultAudit ( String businessUnit, long ipsn, String critCode, long critRev, long critSn, String critType ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));

        List<IpResultAudit> ipResultAuditList = queryList(IpResultAudit.class, conditions);
        return ipResultAuditList;
    }

    public void saveIpCriteria ( Session session, IpCriteria ipCriteria ) throws Exception {
        session.saveOrUpdate( ipCriteria );
    }

    // This method saves the Ip Criteria when using criteria in the inspection
    public void saveIpCriteria ( IpCriteria ipCriteria ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( ipCriteria );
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

    public void saveSiCriteria ( RiCriteria riCriteria ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( riCriteria );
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

    // This method saves the history when using criteria in the inspection
    public void saveIpCriteriaHist ( IpCriteriaHist ipCriteriaHist ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( ipCriteriaHist );
            tx.commit();
            session.close();
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        }
    }

    public long saveIpNumResult ( IpNumResult ipNumResult ) throws Exception {
        Transaction tx = null;
        ZNextId ipNumResultNext = null;
        boolean newIpNumResult = ipNumResult.getNumResultSn() == 0;
        if ( ipNumResult.getNumResultSn() == 0 ) {
            ipNumResultNext = getNext( "IP_NUM_RESULT", ipNumResult.getBusinessUnit(), "NUM_RESULT_SN" );
            ipNumResult.setNumResultSn( ipNumResultNext.getNextId() );
            logger.info( "NEXT ID=" + ipNumResultNext.getNextId() + " PEICE=" + ipNumResult.getPiece() );
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if ( newIpNumResult ) {
                session.save( ipNumResult );
            } else {
                session.update( ipNumResult );
            }
            tx.commit();
            session.close();
        } catch ( Exception iae ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( iae );
            throw exception;

        }
        return ipNumResult.getNumResultSn();
    }

    public void deleteIpNumResult ( IpNumResult ipNumResult ) throws Exception {
        if ( ipNumResult != null ) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout( 1000 );
                session.delete( ipNumResult );
                tx.commit();
                session.close();
            } catch ( IllegalArgumentException iae ) {
                tx.rollback();
                session.close();
                Exception exception = new Exception( iae );
                throw exception;
            }
        }
    }

    public long saveGHostTrans (Session session, GHostTrans gHostTrans) throws Exception {
        saveGHostTransWithSession(session, gHostTrans);
        return getGHostTransPk(session, gHostTrans);
    }


    public long saveGHostTrans ( GHostTrans gHostTrans ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            saveGHostTransWithSession(session, gHostTrans);
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw new Exception( e );
        } finally {
            session.close();
        }
        //Get gHostTransPK, from transId and businessUnit.  Used for populating child traceable records in GHostTransDisp.
        session = sessionFactory.getCurrentSession();
        return getGHostTransPk(session, gHostTrans);
    }

    public long getGHostTransPk(Session session, GHostTrans gHostTrans) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", gHostTrans.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "transId", gHostTrans.getTransId()));
        gHostTrans = querySingle(session, GHostTrans.class, conditions);
        return gHostTrans.getGHostTransPk();
    }

    public void saveGHostTransWithSession (Session session, GHostTrans gHostTrans ) throws Exception {
        ZNextId gHostTransNext = null;
        if ( gHostTrans.getTransId() == 0 ) {
            gHostTransNext = getNext( "G_HOST_TRANS", gHostTrans.getBusinessUnit(), "TRANS_ID" );
            gHostTrans.setTransId( gHostTransNext.getNextId() );
        }
        session.saveOrUpdate( gHostTrans );
    }

    public void saveGHostTransDisp ( GHostTransDisp gHostTransDisp ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            saveGHostTransDisp(session, gHostTransDisp);
            tx.commit();
            session.close();
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        }

    }

    public void saveGHostTransDisp (Session session, GHostTransDisp gHostTransDisp ) throws Exception {
        ZNextId gHostTransDispNext = null;
        if ( gHostTransDisp.getTransId() == 0 ) {
            gHostTransDispNext = getNext( "G_HOST_TRANS_DISP", gHostTransDisp.getBusinessUnit(), "TRANS_ID" );
            gHostTransDisp.setTransId( gHostTransDispNext.getNextId() );
        }
        session.saveOrUpdate( gHostTransDisp );
    }

    public void saveGHostReceiverStatus ( GHostReceiverStatus gHostReceiverStatus ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( gHostReceiverStatus );
            tx.commit();
            session.close();
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        }

    }

    public GHostReceiverStatus getGHostReceiverStatus ( String businessUnit, long risn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        GHostReceiverStatus gHostTrans = querySingle(GHostReceiverStatus.class, conditions);
        return gHostTrans;
    }

    public GHostTransactStatus getGHostTransactStatus ( String businessUnit, long risn, long hostSerialLotSubKey) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostSerialLotSubKey", hostSerialLotSubKey));
        List<GHostTransactStatus> gHostTransactStatus = queryList(GHostTransactStatus.class, conditions);
        if(gHostTransactStatus == null || gHostTransactStatus.size() == 0) {
            return null;
        }
        return gHostTransactStatus.get(0);
    }

    public void saveGHostTransactStatus ( GHostTransactStatus gHostTransactStatus ) throws Exception {
        Transaction tx = null;
        ZNextId gHostTransactStatusNext = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if ( gHostTransactStatus.getTransId() == 0 ) {
                gHostTransactStatusNext = getNext( "G_HOST_TRANS_DISP", gHostTransactStatus.getBusinessUnit(), "TRANS_ID" );
                gHostTransactStatus.setTransId( gHostTransactStatusNext.getNextId() );
            }
            session.saveOrUpdate( gHostTransactStatus );
            tx.commit();
            session.close();
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        }

    }

    public GHostTransDisp getGHostTransDisp ( String businessUnit, long transId, String serialNum ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transId", transId));
        GHostTransDisp gHostTransDisp = querySingle(GHostTransDisp.class, conditions);
        return gHostTransDisp;
    }

    public IpRecord getIpRecord ( String businessUnit, long ipsn ) {
        Session session = sessionFactory.getCurrentSession();
        return getIpRecord(session, businessUnit, ipsn);
    }

    public IpRecord getIpRecord ( Session session, String businessUnit, long ipsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        IpRecord ipRecord = querySingle(IpRecord.class, conditions);
        return ipRecord;
    }

    public List<IpFirstReceipt> getFaiIpRecords ( String partNumber, String partRevision, String operationCode, List<String> buList ) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpFirstReceipt> criteria = builder.createQuery(IpFirstReceipt.class);
        Root<IpFirstReceipt> ipFirstReceiptRoot = criteria.from(IpFirstReceipt.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<IpFirstReceipt> subIpFirstReCritRoot = subquery.from(IpFirstReceipt.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subIpFirstReCritRoot.get("partNumber"), partNumber));
        subPredicates.add(builder.in(subIpFirstReCritRoot.get("businessUnit")).value(buList));
        if ( StringUtils.isNotEmpty( partRevision ) ) {
            subPredicates.add(builder.equal(subIpFirstReCritRoot.get("partRevision"), partRevision));
        }
        if ( StringUtils.isNotEmpty( operationCode ) ) {
            subPredicates.add(builder.equal(subIpFirstReCritRoot.get("operationCode"), operationCode));
        }
        subquery.select(builder.max(subIpFirstReCritRoot.get("ipFirstReceiptPk"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(ipFirstReceiptRoot.get("partNumber"), partNumber));
        predicates.add(builder.in(ipFirstReceiptRoot.get("businessUnit")).value(buList));
        if ( StringUtils.isNotEmpty( partRevision ) ) {
            predicates.add(builder.equal(ipFirstReceiptRoot.get("partRevision"), partRevision));
        }
        if ( StringUtils.isNotEmpty( operationCode ) ) {
            predicates.add(builder.equal(ipFirstReceiptRoot.get("operationCode"), operationCode));
        }
        predicates.add(builder.equal(ipFirstReceiptRoot.get("ipFirstReceiptPk"), subquery));
        criteria.select(ipFirstReceiptRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<IpFirstReceipt> list = session.createQuery(criteria).getResultList();
        return list;
    }

    public IpRecordAudit getIpRecordAudit ( String businessUnit, long ipsn, long revision ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        IpRecordAudit ipRecordAudit = querySingle(IpRecordAudit.class, conditions);
        return ipRecordAudit;
    }

    public void deleteIpRecordAuditTrail( String businessUnit, long ipsn  ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            StringBuilder sb = new StringBuilder( 256 );

            sb.append( "DELETE FROM IP_RECORD_AUDIT WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn   " );
            NativeQuery query = session.createNativeQuery( sb.toString() );

            query.setParameter( "businessUnit", businessUnit );
            query.setParameter( "ipsn", ipsn );
            query.executeUpdate();

            tx.commit();
            session.close();
        } catch ( IllegalArgumentException iae ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( iae );
            throw exception;
        }
    }

    public List<IpResult> getIpResultList ( String businessUnit, long ipsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<IpResult> ipResultList = queryList(IpResult.class, conditions);
        return ipResultList;
    }

    public void deleteIpResults(Session session, String businessUnit, long ipsn  ) throws Exception {
            StringBuilder sb = new StringBuilder( 256 );
            sb.append( "DELETE FROM IP_RESULT WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );
            NativeQuery query = session.createNativeQuery( sb.toString() );

            query.setParameter( "businessUnit", businessUnit );
            query.setParameter( "ipsn", ipsn );
            query.executeUpdate();
    }

    public void deleteIpResultsAudit(Session session, String businessUnit, long ipsn  ) throws Exception {
            StringBuilder sb = new StringBuilder( 256 );
            sb.append( " DELETE FROM IP_RESULT_AUDIT WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );
            NativeQuery query = session.createNativeQuery( sb.toString() );

            query.setParameter( "businessUnit", businessUnit );
            query.setParameter( "ipsn", ipsn );
            query.executeUpdate();
    }

    public void deleteIpNumResult(Session session, String businessUnit, long ipsn  ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "DELETE FROM IP_NUM_RESULT WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "ipsn", ipsn );
        query.executeUpdate();
    }

    public void deleteSpcSession(Session session, String businessUnit, long ipsn  ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "DELETE FROM SPC_SESSION WHERE BUSINESS_UNIT = :businessUnit AND MOD_LINK_SN = :ipsn AND MOD_LINK_FROM = 'IP'  " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "ipsn", ipsn );
        query.executeUpdate();
    }

    public List<IpResult> getFaiIncompleteResultList ( String businessUnit, long ipsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "faiComplete", null));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "faiComplete", "F"));

        List<IpResult> ipResultList = queryList(IpResult.class, conditions, null, groupQueryConditionList);
        if ( ipResultList == null ) {
            ipResultList = new ArrayList<>();
        }
        return ipResultList;
    }

    public List<GDefectCodes> getDefectCodeList (
            List<String> businessUnits,
            String useProcessToDefect,
            String useDefectLocRel,
            List<String> processCodeList ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT G_DEFECT_CODES.* " );
        sb.append( " FROM G_DEFECT_CODES  " );
        sb.append( " WHERE BUSINESS_UNIT IN ( :BUSINESS_UNITS )  " );
        sb.append( " AND APPLIES_TO_IP = 'T'  " );
        sb.append( " AND R_STATUS = 'A'  " );

        //mob 10/4/2016 #33271: Fixed the processCodeList error by passing as an argument from the caller
        if ( "T".equals( useProcessToDefect ) && processCodeList != null && !processCodeList.isEmpty()) {
                sb.append( " AND DEFECT_CODE IN (  " );
                sb.append( "     SELECT DEFECT_CODE   " );
                sb.append( "     FROM G_PROCESS_TO_DEFECT_REL   " );
                sb.append( "     WHERE (PROCESS_CODE IN (:PROCESS_CODE_LIST)" );
                sb.append( "       AND (BUSINESS_UNIT = :BUSINESS_UNIT)))  " );
        }
//            else if ("T".equals(useDefectLocRel)) {
//            sb.append(" AND DEFECT_CODE in ( ");
//            sb.append("     SELECT DEFECT_CODE  ");
//            sb.append("     FROM G_DEFECT_LOC_REL  ");
//            sb.append("     WHERE  (DEFECT_LOCATION = :DEFECT_LOCATION)  ");
//            sb.append("       AND (BUSINESS_UNIT = :BUSINESS_UNIT))) ");
//        }

        sb.append( " ORDER BY DEFECT_CODE " );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( GDefectCodes.class );

        query.setParameterList( "BUSINESS_UNITS", businessUnits );

        if ( "T".equals( useProcessToDefect ) && processCodeList != null && !processCodeList.isEmpty()) {
                query.setParameterList( "PROCESS_CODE_LIST", processCodeList );   //mob 10/4/2016 #33271
                query.setParameter( "BUSINESS_UNIT", businessUnits.get( 0 ) );
        }

        List<GDefectCodes> defectCodeList = query.list();

        return defectCodeList;
    }

    public List<GDefectCodes> getSiDefectCodeList ( List<String> businessUnits ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT G_DEFECT_CODES.* " );
        sb.append( " FROM G_DEFECT_CODES " );
        sb.append( " WHERE BUSINESS_UNIT IN :BUSINESS_UNITS " );
        sb.append( " AND APPLIES_TO_IP = 'T' " );
        sb.append( " AND R_STATUS = 'A' " );
        sb.append( " ORDER BY DEFECT_CODE " );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( GDefectCodes.class );
        query.setParameterList( "BUSINESS_UNITS", businessUnits );

        List<GDefectCodes> defectCodeList = query.list();

        return defectCodeList;
    }

    public List getIPInspectionListingRecords ( List<String> businessUnits, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, List<String> serials ) {
        try {
            boolean isSerialized = ( serials.size() > 0 );
            StringBuilder sql = new StringBuilder( 2048 );
            if ( isSerialized ) {
                sql.append( "SELECT T.SERIAL_NUM, IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, (SELECT G_ITEM_MASTER.PART_DESC FROM G_ITEM_MASTER WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN :BUSINESS_UNITS) AS PART_DESC " );
                sql.append( "FROM IP_RECORD IP, IP_TRANSACT T " );
                sql.append( "WHERE IP.IPSN = T.IPSN AND IP.BUSINESS_UNIT = T.BUSINESS_UNIT AND IP.IS_SERIALIZED = 'T' " );
            } else {
                sql.append( "SELECT '' as SERIAL_NUM, IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, (SELECT G_ITEM_MASTER.PART_DESC FROM G_ITEM_MASTER WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN :BUSINESS_UNITS) AS PART_DESC " );
                sql.append( "FROM IP_RECORD IP " );
                sql.append( "WHERE IP.IS_SERIALIZED = 'F' " );
            }
            sql.append( "AND IP.WORK_ORDER = :OrderNum " );
            if ( operation != null ) {
                sql.append( "AND IP.OPERATION_CODE = :Operation " );
            }
            if ( stepOrder != null ) {
                sql.append( "AND IP.STEP_ORDER = :StepOrder " );
            }
            if ( subStepOrder != null ) {
                sql.append( "AND IP.STEP_ORDER_SUB = :SubStepOrder " );
            }
            if ( ipType != null ) {
                sql.append( "AND IP.TYPE_CODE = :IpType " );
            }
//            sql.append("AND IP.TYPE_CODE = :IpType ");
            //Serials is a list of multiple values, and so can't be added as a parameter.
            if ( isSerialized ) {
                sql.append( "AND T.SERIAL_NUM IN (:Serials) " );
            }
            sql.append( "AND IP.BUSINESS_UNIT = :BUSINESS_UNIT " );  //JPC 12/15/15
            sql.append( "AND IP.R_STATUS = 'A'" );
            sql.append( "ORDER BY IP.IPSN" );
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery( sql.toString() );

            query.setParameterList( "BUSINESS_UNITS", businessUnits );
            query.setParameter( "BUSINESS_UNIT", businessUnits.get( 0 ) );

            query.setParameter( "OrderNum", OrderNum );
            if ( operation != null ) {
                query.setParameter( "Operation", operation );
            }
            if ( stepOrder != null ) {
                query.setParameter( "StepOrder", stepOrder );
            }
            if ( subStepOrder != null ) {
                query.setParameter( "SubStepOrder", subStepOrder );
            }
            if ( ipType != null ) {
                query.setParameter( "IpType", ipType );
            }
            if ( isSerialized ) {
                query.setParameterList( "Serials", serials );
            }
            //Get the query:
            List inspectionListings = query.list();
            return inspectionListings;
        } catch ( Exception e ) {
            throw e;
        }
    }

    private void ipInspectSelect ( StringBuilder sb ) {
        sb.append( "SELECT DISTINCT IP_RECORD.DATE_INSP, \n" );
        sb.append( "IP_RECORD.WORK_ORDER, \n" );
        sb.append( "IP_RECORD.PART_NUMBER, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC, \n" );
        sb.append( "IP_RECORD.PART_REVISION, \n" );
        sb.append( "IP_RECORD.PART_CRITICALITY_CODE, \n" );
        sb.append( "G_PART_CRITICALITY.PART_CRITICALITY_DESC, \n" );
        sb.append( "IP_RECORD.OPERATION_CODE, \n" );
        sb.append( "IP_RECORD.STEP_ORDER, \n" );
        sb.append( "IP_RECORD.STEP_ORDER_SUB, \n" );
        sb.append( "IP_RECORD.PROGRAM_CODE, \n" );
        sb.append( "IP_RECORD.WORK_CENTER, \n" );
        sb.append( "IP_RECORD.LOT_QTY, \n" );
        sb.append( "IP_RECORD.COMM_REF_NUM, \n" );
        sb.append( "IP_RECORD.ORDER_DATE, \n" );
        sb.append( "IP_RECORD.DUE_DATE, \n" );
        sb.append( "IP_RECORD.LOCATION, \n" );
        sb.append( "IP_RECORD.PROJECT, \n" );
        sb.append( "IP_RECORD.CONTRACT, \n" );
        sb.append( "IP_RECORD.FACTORY_CODE, \n" );
        sb.append( "IP_RECORD.DRAWING_REV, \n" );
        sb.append( "IP_RECORD.IPTYPE, \n" );
        sb.append( "IP_RECORD.PART_GROUP, \n" );
        sb.append( "IP_RECORD.QTY_ACCEPTED, \n" );
        sb.append( "IP_RECORD.QTY_SCRAP, \n" );
        sb.append( "IP_RECORD.QTY_MRB, \n" );
        sb.append( "IP_RECORD.COUNTRY, \n" );
        sb.append( "IP_RECORD.DATE_COMPLETED, \n" );
        sb.append( "IP_RECORD.HOST_ORDER_NUMBER, \n" );
        sb.append( "IP_RECORD.IPSN, \n" );
        sb.append( "IP_RECORD.INSP_STATUS  , \n" );
        sb.append( "IP_RECORD.CURRENT_OPERATION, \n" );
        sb.append( "IP_RECORD.CURRENT_OPER_DESC, \n" );
        sb.append( "IP_RECORD.DRAWING_NUMBER, \n" );
        sb.append( "IP_RECORD.SUPPLIER_PART_NUMBER, \n" );
        sb.append( "IP_RECORD.MFG_PROCESS_REF, \n" );
        sb.append( "IP_RECORD.MFG_PART_NUMBER, \n" );
        sb.append( "IP_RECORD.PART_PLANNER, \n" );
        sb.append( "IP_RECORD.IS_KEY_DATA_MODIFIED, \n" );
        sb.append( "IP_RECORD.CHECKED_OUT, \n" );
        sb.append( "IP_RECORD.CHECKED_OUT_BY, \n" );
        sb.append( "IP_RECORD.COPIED_OFFLINE, \n" );
        sb.append( "IP_RECORD.WAREHOUSE, \n" );
        sb.append( "IP_RECORD.REINSPECT, \n" );
        sb.append( "IP_RECORD.STARTED_BY, \n" );
        sb.append( "IP_RECORD.INSP_BY, \n" );
        sb.append( "IP_RECORD.FRACAS_IDENTIFIER, \n" );
        sb.append( "IP_RECORD.PRODUCT_GROUP, \n" );
        sb.append( "IP_RECORD.PRODUCT_SUBGROUP, \n" );
        sb.append( "IP_RECORD.WORK_SUPERVISOR, \n" );
        sb.append( "IP_RECORD.SALES_ORDER_NUMBER, \n" );
        sb.append( "IP_RECORD.SALES_ORDER_LINE_NUMBER, \n" );
        sb.append( "IP_RECORD.CUSTOMER_NUMBER, \n" );
        sb.append( "IP_RECORD.HOST_ORGANIZATION, \n" );
        sb.append( "IP_RECORD.TYPE_CODE, \n" );
        sb.append( "IP_RECORD.IS_SERIALIZED, \n" );
        sb.append( "IP_RECORD.DATE_MODIFIED, \n" );
        sb.append( "IP_RECORD.WHO_MODIFIED, \n" );
        sb.append( "IP_RECORD.REVISION, \n" );
        sb.append( "IP_RECORD.IP_RECORD_PK, \n" );
        sb.append( "IP_RECORD.TYPE_REV, \n" );
        sb.append( "IP_RECORD.FROM_HOST, \n" );
        sb.append( "IP_RECORD.SERIALIZED_FRM_HST, \n" );
        sb.append( "IP_RECORD.IS_LOT_CONTROLLED, \n" );
        sb.append( "IP_RECORD.LOT_RESULT_MTSN, \n" );
        sb.append( "IP_RECORD.R_STATUS, \n" );
        sb.append( "IP_RECORD.ATTACHMENT_GRP, \n" );
        sb.append( "IP_RECORD.USED_IN_Z14_SAMP, \n" );
        sb.append( "IP_RECORD.BUSINESS_UNIT, \n" );
        sb.append( "IP_RECORD.USED_IN_1916_SAMP, \n" );
        sb.append( "IP_RECORD.SUPPLIER, \n" );
        sb.append( "IP_RECORD.ADDITIONAL_CHANGES, \n" );
        sb.append( "IP_RECORD.ORIG_LOT_QTY, \n" );
        sb.append( "IP_RECORD.AUDIT_COMMENTS_MTSN, \n" );
        sb.append( "G_PROJECT.PROJECT_DESC, \n" );
        sb.append( "G_CUSTOMER.CUSTOMER_NAME \n" );
    }


    private IPInspectRecord arrayToIPInspectRecord ( Object item[], List<SelectDTO> selects , Boolean showTrace) {
        IPInspectRecord newRec = new IPInspectRecord();

        newRec.setDateInsp( (Date) item[0] );
        newRec.setWorkOrder( (String) item[1] );
        newRec.setPartNumber( (String) item[2] );
        newRec.setPartDesc( (String) item[3] );
        newRec.setPartRevision( (String) item[4] );
        newRec.setPartCriticalityCode( (String) item[5] );
        newRec.setPartCriticalityDesc( (String) item[6] );
        newRec.setOperationCode( (String) item[7] );
        if ( item[8] != null ) {
            newRec.setStepOrder( ( (BigDecimal) item[8] ).longValueExact() );
        }
        if ( item[9] != null ) {
            newRec.setStepOrderSub( ( (BigDecimal) item[9] ).longValueExact() );
        }
        newRec.setProgramCode( (String) item[10] );
        newRec.setWorkCenter( (String) item[11] );
        if ( item[12] != null ) {
            newRec.setLotQty( (BigDecimal) item[12] );
        }
        newRec.setCommRefNum( (String) item[13] );
        newRec.setOrderDate( (Date) item[14] );
        newRec.setDueDate( (Date) item[15] );
        newRec.setLocation( (String) item[16] );
        newRec.setProject( (String) item[17] );
        newRec.setContract( (String) item[18] );
        newRec.setFactoryCode( (String) item[19] );
        newRec.setDrawingRev( (String) item[20] );
        newRec.setIptype( (String) item[21] );
        newRec.setPartGroup( (String) item[22] );
        if ( item[23] != null ) {
            newRec.setQtyAccepted( (BigDecimal) item[23] );
        }
        if ( item[24] != null ) {
            newRec.setQtyScrap( (BigDecimal) item[24] );
        }
        if ( item[25] != null ) {
            newRec.setQtyMrb( (BigDecimal) item[25] );
        }
        newRec.setCountry( (String) item[26] );
        newRec.setDateCompleted( (Date) item[27] );
        newRec.setHostOrderNumber( (String) item[28] );
        newRec.setIpsn( ( (BigDecimal) item[29] ).longValueExact() );
        newRec.setInspStatus( (String) item[30] );
        newRec.setCurrentOperation( (String) item[31] );
        newRec.setCurrentOperDesc( (String) item[32] );
        newRec.setDrawingNumber( (String) item[33] );
        newRec.setSupplierPartNumber( (String) item[34] );
        newRec.setMfgProcessRef( (String) item[35] );
        newRec.setMfgPartNumber( (String) item[36] );
        newRec.setPartPlanner( (String) item[37] );
        newRec.setIsKeyDataModified( (String) item[38] );
        newRec.setCheckedOut( (String) item[39] );
        newRec.setCheckedOutBy( (String) item[40] );
        newRec.setCopiedOffline( (String) item[41] );
        newRec.setWarehouse( (String) item[42] );
        newRec.setReinspect( (String) item[43] );
        newRec.setStartedBy( (String) item[44] );
        newRec.setInspBy( (String) item[45] );
        newRec.setFracasIdentifier( (String) item[46] );
        newRec.setProductGroup( (String) item[47] );
        newRec.setProductSubgroup( (String) item[48] );
        newRec.setWorkSupervisor( (String) item[49] );
        newRec.setSalesOrderNumber( (String) item[50] );
        newRec.setSalesOrderLineNumber( (String) item[51] );
        newRec.setCustomerNumber( (String) item[52] );
        newRec.setHostOrganization( (String) item[53] );
        newRec.setTypeCode( (String) item[54] );
        newRec.setIsSerialized( (String) item[55] );
        newRec.setDateModified( (Date) item[56] );
        newRec.setWhoModified( (String) item[57] );
        if ( item[58] != null ) {
            newRec.setRevision( ( (BigDecimal) item[58] ).longValueExact() );
        }
        if ( item[59] != null ) {
            newRec.setIpRecordPk( ( (BigDecimal) item[59] ).longValueExact() );
        }
        if ( item[60] != null ) {
            newRec.setTypeRev( ( (BigDecimal) item[60] ).longValueExact() );
        }
        newRec.setFromHost( (String) item[61] );
        newRec.setSerializedFrmHst( (String) item[62] );
        newRec.setIsLotControlled( (String) item[63] );
        if ( item[64] != null ) {
            newRec.setLotResultMtsn( ( (BigDecimal) item[64] ).longValueExact() );
        }
        newRec.setrStatus( (String) item[65] );
        if ( item[66] != null ) {
            newRec.setAttachmentGrp( ( (BigDecimal) item[66] ).longValueExact() );
        }
        newRec.setUsedInZ14Samp( (String) item[67] );
        newRec.setBusinessUnit( (String) item[68] );
        newRec.setUsedIn1916Samp( (String) item[69] );
        newRec.setSupplier( (String) item[70] );
        newRec.setAdditionalChanges((String) item[71] );
        if ( item[72] != null ) {
            newRec.setOrigLotQty(( (BigDecimal) item[72] ).longValueExact() );
        }
        if (item[73] != null) {
            newRec.setAuditCommentsMtsn(((BigDecimal)item[73]).longValueExact());
        }
        newRec.setProjectDesc((String) item[74]);
        newRec.setCustomerName((String) item[75]);
        int i = 75;
        i++;
        if(i < item.length && !isNull(item[i])) {
            if (showTrace != null && showTrace) {
                newRec.setCompositeKey((String) (item[76]));
            } else {
                newRec.setCompositeKey(item[76].toString());
            }
        }
        List<CustomDataDTO> addFields = new ArrayList<>();
        if ( selects != null && selects.size() > 0 ) {
            for ( SelectDTO s : selects ) {
                i++;
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], newRec.getBusinessUnit()));
                addFields.add(data);
            }
        }
        newRec.setAdditionalFields(addFields);
        i++;
        if (i < item.length && !isNull(item[i])) {
            newRec.setTotalCount(((Number) item[i]).longValue());
        }


        return newRec;
    }

    public IPInspectRecord getIPInspect ( Long pk, String customer, List busUnits ) {

        if ( pk == null || busUnits == null ) {
            throw new IllegalArgumentException( "The input arguments cannot be null : PK: " + pk + ",Business Units: " + busUnits );
        }
        StringBuilder sb = new StringBuilder( 4096 );
        ipInspectSelect( sb );
        sb.append(" \n");
        sb.append( " FROM IP_RECORD \n" );
        sb.append( " LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = IP_RECORD.PART_NUMBER \n" );
        sb.append( "                        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( " LEFT JOIN G_PART_CRITICALITY ON G_PART_CRITICALITY.PART_CRITICALITY_CODE = IP_RECORD.PART_CRITICALITY_CODE \n" );
        sb.append( "                        AND G_PART_CRITICALITY.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( " LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = IP_RECORD.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( " LEFT JOIN G_CUSTOMER ON (G_CUSTOMER.CUSTOMER_NUMBER = IP_RECORD.CUSTOMER_NUMBER) \n");
        sb.append( "                        AND (G_CUSTOMER.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT) \n");
        sb.append( " WHERE IP_RECORD.IP_RECORD_PK = :iprecpk \n" );
        if(!isNull(customer) && !customer.isEmpty()) {
            sb.append( "   AND IP_RECORD.CUSTOMER_NUMBER = :customer \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "bus", busUnits );
        query.setParameter( "iprecpk", pk );
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        List<Object[]> qList = query.list();

        IPInspectRecord newRec = null;
        if ( qList != null && !qList.isEmpty() ) {
            newRec = arrayToIPInspectRecord( qList.get( 0 ), null , false);
        }
        return newRec;
    }

    public List<IPInspectRecord> getIPInspectList ( List<String> busUnits, String workOrder, String operation, Long stepOrder, Long stepOrderSub, String partNumber, String customer ) {
        StringBuilder sb = new StringBuilder( 4096 );
        List<IPInspectRecord> records = new ArrayList<>();

        ipInspectSelect( sb );
        sb.append(" \n");
        sb.append( "FROM IP_RECORD \n" );
        sb.append( "LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = IP_RECORD.PART_NUMBER \n" );
        sb.append( "                        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_PART_CRITICALITY ON G_PART_CRITICALITY.PART_CRITICALITY_CODE = IP_RECORD.PART_CRITICALITY_CODE \n" );
        sb.append( "                        AND G_PART_CRITICALITY.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = IP_RECORD.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_CUSTOMER ON (G_CUSTOMER.CUSTOMER_NUMBER = IP_RECORD.CUSTOMER_NUMBER) \n");
        sb.append( "                        AND (G_CUSTOMER.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT) \n");
        sb.append( "WHERE IP_RECORD.BUSINESS_UNIT = :bu \n" );
        sb.append( "AND IP_RECORD.R_STATUS = 'A' \n" );
        if ( StringUtils.isNotBlank( workOrder ) ) {
            sb.append( "AND IP_RECORD.WORK_ORDER = :wo \n" );
        }
        if ( StringUtils.isNotBlank( operation ) ) {
            sb.append( "AND IP_RECORD.OPERATION_CODE = :op \n" );
        }
        if ( stepOrder != null ) {
            sb.append( "AND IP_RECORD.STEP_ORDER = :so \n" );
        }
        if ( stepOrderSub != null ) {
            sb.append( "AND IP_RECORD.STEP_ORDER_SUB = :sob \n" );
        }
        if ( StringUtils.isNotBlank( partNumber ) ) {
            sb.append( "AND IP_RECORD.PART_NUMBER = :pn \n" );
        }
        if(!isNull(customer) && !customer.isEmpty()) {
            sb.append( "AND IP_RECORD.CUSTOMER_NUMBER = :customer \n");
        }

        logger.debug( "IP Inspect List Query is : " + sb.toString() );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "bus", busUnits );
        query.setParameter( "bu", busUnits.get( 0 ) );
        if ( StringUtils.isNotBlank( workOrder ) ) {
            query.setParameter( "wo", workOrder );
        }
        if ( StringUtils.isNotBlank( operation ) ) {
            query.setParameter( "op", operation );
        }
        if ( stepOrder != null ) {
            query.setParameter( "so", stepOrder.longValue() );
        }
        if ( stepOrderSub != null ) {
            query.setParameter( "sob", stepOrderSub.longValue() );
        }
        if ( StringUtils.isNotBlank( partNumber ) ) {
            query.setParameter( "pn", partNumber );
        }
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }

        List<Object[]> qList = query.list();

        for ( Object item[] : qList ) {
            IPInspectRecord newRec = arrayToIPInspectRecord( item, null, false );
            records.add( newRec );
        }

        return records;
    }

    public List<IPInspectRecord> getIPInspectList ( List<String> busUnits, List<Long> ipsn ) {
        StringBuilder sb = new StringBuilder( 4096 );
        List<IPInspectRecord> records = new ArrayList<>();

        ipInspectSelect( sb );
        sb.append(" \n");
        sb.append( "FROM IP_RECORD \n" );
        sb.append( "LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = IP_RECORD.PART_NUMBER \n" );
        sb.append( "                        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_PART_CRITICALITY ON G_PART_CRITICALITY.PART_CRITICALITY_CODE = IP_RECORD.PART_CRITICALITY_CODE \n" );
        sb.append( "                        AND G_PART_CRITICALITY.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = IP_RECORD.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :bus ) \n" );
        sb.append( "LEFT JOIN G_CUSTOMER ON (G_CUSTOMER.CUSTOMER_NUMBER = IP_RECORD.CUSTOMER_NUMBER) \n");
        sb.append( "                        AND (G_CUSTOMER.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT) \n");
        sb.append( "WHERE IP_RECORD.BUSINESS_UNIT = :bu \n" );
        sb.append( "AND IP_RECORD.IPSN IN ( :ipsn ) \n" );

        logger.debug( "IP Inspect List Query is : " + sb.toString() );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "bus", busUnits );
        query.setParameter( "bu", busUnits.get( 0 ) );
        query.setParameterList( "ipsn", ipsn );

        List<Object[]> qList = query.list();

        for ( Object item[] : qList ) {
            IPInspectRecord newRec = arrayToIPInspectRecord( item, null,false );
            records.add( newRec );
        }

        return records;
    }

    public List<IPInspectRecord> getIPInspectList ( List<String> busUnits, String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String dateCode, String lotCode, String heatCode ) {
        StringBuilder sb = new StringBuilder( 4096 );
        List<IPInspectRecord> records = new ArrayList<>();

        sb.append(" SELECT IP_RECORD.IPSN, IP_RECORD.INSP_STATUS  \n");
        sb.append( " FROM IP_TRANSACT \n" );
        sb.append( " LEFT JOIN IP_RECORD ON  IP_TRANSACT.IPSN = IP_RECORD.IPSN AND IP_TRANSACT.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT  \n" );
        sb.append(" WHERE WORK_ORDER = :workOrder \n");
        if(!isNull(stepOrder)) {
            sb.append( " AND IP_RECORD.STEP_ORDER = :stepOrder \n" );
        }
        if(!isNull(stepOrderSub)) {
            sb.append(" AND IP_RECORD.STEP_ORDER_SUB = :stepOrderSub \n");
        }

        sb.append( " AND IP_RECORD.OPERATION_CODE = :operationCode \n" );
        sb.append( " AND IP_RECORD.BUSINESS_UNIT IN (:buList) \n" );
        if(!isNullorEmpty(serialNum)) {
            sb.append(" AND IP_TRANSACT.SERIAL_NUM = :serialNum \n");
        }
        if(!isNullorEmpty(lotCode)) {
            sb.append(" AND IP_TRANSACT.LOT_CODE = :lotCode \n");
        }
        if(!isNullorEmpty(dateCode)) {
            sb.append(" AND IP_TRANSACT.DATE_CODE = :dateCode \n");
        }
        if(!isNullorEmpty(heatCode)) {
            sb.append(" AND IP_TRANSACT.HEAT_CODE = :heatCode \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "workOrder", workOrder );
        if(!isNull(stepOrder)) {
            query.setParameter( "stepOrder", stepOrder );
        }
        if(!isNull(stepOrderSub)) {
            query.setParameter( "stepOrderSub", stepOrderSub );
        }

        query.setParameter( "operationCode", operation );
        query.setParameterList( "buList", busUnits );
        if(!isNullorEmpty(serialNum)) {
            query.setParameter( "serialNum", serialNum );
        }
        if(!isNullorEmpty(lotCode)) {
            query.setParameter( "lotCode", lotCode );
        }
        if(!isNullorEmpty(dateCode)) {
            query.setParameter( "dateCode", dateCode );
        }
        if(!isNullorEmpty(heatCode)) {
            query.setParameter( "heatCode", heatCode );
        }

        List<Object[]> qList = query.list();

        for ( Object item[] : qList ) {
            IPInspectRecord newRec = new IPInspectRecord();
            newRec.setIpsn( ( (BigDecimal) item[0] ).longValueExact() );
            newRec.setInspStatus( (String) item[1] );
            records.add( newRec );
        }

        return records;
    }

    public List<Long> getWorkOrderIpsnList ( String businessUnit, String workOrder, String operationCode, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT IPSN ");
        sql.append(" FROM IP_RECORD ");
        sql.append(" WHERE WORK_ORDER = :workOrder ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND R_STATUS = 'A' ");

        if(!isNull(operationCode)) { // should not be null as the column is not nullable
            sql.append(" AND OPERATION_CODE = :operationCode ");
        }
        if (isNull(stepOrder)) {
            sql.append(" AND STEP_ORDER IS NULL ");
        } else {
            sql.append(" AND STEP_ORDER = :stepOrder ");
        }
        if (isNull(stepOrderSub)) {
            sql.append(" AND STEP_ORDER_SUB IS NULL ");
        } else {
            sql.append(" AND STEP_ORDER_SUB = :stepOrderSub ");
        }

        NativeQuery query = session.createNativeQuery (sql.toString());

        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        if(!isNull(operationCode)) {
            query.setParameter("operationCode", operationCode);
        }
        if(!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(stepOrderSub)) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }

        List<BigDecimal> queryResult = query.list();
        List<Long> inspections = null;
        if ( queryResult == null ) {
            inspections = new ArrayList<>();
        } else {
            inspections = queryResult.stream().map(record -> record.longValue()).collect(Collectors.toList());
        }
        return inspections;
    }

    public List<Long> getIpSnList ( String businessUnit, String workOrder, String operation, Long stepOrder, Long subStepOrder ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT IPSN ");
        sql.append(" FROM IP_RECORD ");
        sql.append(" WHERE WORK_ORDER = :workOrder ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND OPERATION_CODE = :operationCode ");
        sql.append(" AND STEP_ORDER = :stepOrder ");
        sql.append(" AND STEP_ORDER_SUB = :stepOrderSub ");
        sql.append(" AND R_STATUS = 'A' ");
        sql.append(" AND INSP_STATUS = 'C' ");

        NativeQuery query = session.createNativeQuery (sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("operationCode", operation);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", subStepOrder);

        List<Long> inspections = (List<Long>)query.list();

        return inspections;
    }

    public List<IpResult> getIpTransactCriteria ( String businessUnit, Long ipsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));

        List<IpResult> criteria = queryList(IpResult.class, conditions);

        return criteria;
    }

    public  List<IpTransact> getIpTransactionData ( List<String> businessUnit, List<Long> ipsn ) {
        return getIpTransactionData ( businessUnit, ipsn, sessionFactory.getCurrentSession());
    }

    public List<IpTransact> getIpTransactionData (List<String> businessUnit, List<Long> ipsn , Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));

        List<IpTransact> transact = queryList(IpTransact.class, conditions);
        return transact;
    }

    public IpTransact getIpTransactByTransactSn(Session session, String busUnit, long transSn) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpTransact> criteria = builder.createQuery(IpTransact.class);
        Root<IpTransact> root = criteria.from(IpTransact.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("riTransactSn"), transSn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<IpTransact> list = session.createQuery(criteria).getResultList();

        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }

    public List<IpTransact> getIpTransactionData ( List<String> businessUnit, Long ipsn ) {
        List<Long> ipsnList = new ArrayList<>();
        ipsnList.add(ipsn);
        return getIpTransactionData(businessUnit, ipsnList);
    }
    public BigDecimal getNonConformCount ( String workOrder, String businessUnit ) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "SELECT count(*) " );
        sql.append( "from NONCONFORM  " );
        sql.append( "where ((WORK_ORDER = :WORK_ORDER) or exists (Select WORK_ORDER  " );
        sql.append( "						from NC_MULTIPLE_WORK_ORDERS  " );
        sql.append( "						where NCSN = NONCONFORM.NCSN  " );
        sql.append( "    					and BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT  " );
        sql.append( "						and WORK_ORDER = :WORK_ORDER))  " );
        sql.append( "						and (BUSINESS_UNIT = :BUSINESS_UNIT)  " );
        sql.append( "						and (NC_STATUS <> 'VD')  " );
        sql.append( "						and (NC_STATUS <> 'CLS') " );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "WORK_ORDER", workOrder );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
//        BigDecimal count = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal count = new BigDecimal( result.toString() );
        return count;
    }

    public int getOpenInspectionCount ( String workOrder, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<String> inspStatuses = new ArrayList<>();
        inspStatuses.add("W");
        inspStatuses.add("S");

        conditions.add(new QueryCondition(ConditionType.IN, "inspStatus", inspStatuses));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        int openInspectionCount = queryList(IpRecord.class, conditions).size();

        return openInspectionCount;
    }

    public List<IpRecord> getIpRecord ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));

        List<IpRecord> ipRecordList = queryList(IpRecord.class, conditions);

        return ipRecordList;
    }

    public IpRecord getOneIpRecord ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        IpRecord ipRecord = querySingle(IpRecord.class, conditions);
        return ipRecord;
    }

    public IpSetup getIpSetup ( String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getIpSetup(session, businessUnit);
    }

    public IpSetup getIpSetup ( Session session, String businessUnit ) {
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM IP_SETUP A" );
        sb.append( " WHERE A.IPSETUP_SN = " );
        sb.append( " (SELECT MAX(B.IPSETUP_SN) " );
        sb.append( "  FROM IP_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpSetup.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        IpSetup ipSetup = (IpSetup) query.uniqueResult();
        return ipSetup;
    }

    public List<GOperationStatus> getGOperationStatus ( List<String> buList, String allowIpUseCriteriaStatus ) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("appliesToIp"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        if ( "F".equals( allowIpUseCriteriaStatus ) ) {
            predicates.add(builder.equal(root.get("excludeCriteriaReportsIp"), "F"));
            predicates.add(builder.equal(root.get("suppressCriteriaMeasureIp"), "F"));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
            builder.asc(root.get("statusCode"))
        );

        List<GOperationStatus> gOperationStatusList = session.createQuery(criteria).getResultList();
        return gOperationStatusList;
    }

    public List<GOperationStatus> getGOperationStatusForRI ( List<String> businessUnits, String allowRiUseCriteriaStatus ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", "T" ));

        if ( "T".equals( allowRiUseCriteriaStatus ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "excludeCriteriaReportsRi", "F" ));
            conditions.add(new QueryCondition(ConditionType.EQ, "suppressCriteriaMeasureRi", "F" ));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "statusCode"));

        List<GOperationStatus> gOperationStatusList = queryList(GOperationStatus.class, conditions, orders);
        return gOperationStatusList;
    }

    public GOperationStatus getGOperationsStatus(List<String> buList, String statusCode) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("statusCode"), statusCode));
        // Build Predicate List Ends
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GOperationStatus> opList = session.createQuery(criteria).getResultList();

        if(opList.isEmpty()) {
            return null;
        }
        return opList.get(0);
    }

    public IpType getIpType ( String typeCode, long typeRev, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", typeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        IpType ipType = querySingle(IpType.class, conditions);
        return ipType;
    }

    public IpType retrieveLatestIpTypeRevision ( String typeCode, String businessUnit ) throws Exception {
        StringBuilder sql = new StringBuilder( 256 );
        sql.append( " select A.* " );
        sql.append( " from IP_TYPE A" );
        sql.append( " where TYPE_REV = (select max(TYPE_REV) " );
        sql.append( "                     from IP_TYPE B" );
        sql.append( "                    where (B.TYPE_CODE = :TYPE_CODE) " );
        sql.append( "                      and (B.R_STATUS='A') " );
        sql.append( "                      and (B.BUSINESS_UNIT = :BUSINESS_UNIT)) " );
        sql.append( " and a.business_unit = :BUSINESS_UNIT " );
        sql.append( " and a.type_code = :TYPE_CODE " );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.addEntity( IpType.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "TYPE_CODE", typeCode );

        IpType ipType = (IpType) query.uniqueResult();
        return ipType;
    }

    public List<IpCriteriaIntfc> getSpecificCriteria (
            String[] processCodes,
            Integer lotQty,
            List<String> businessUnits,
            String partNumber,
            String operation,
            String customerNumber,
            Long stepOrder,
            Long subStepOrder,
            String partRevision,
            String hostOrganization,
            String loginId,
            String reqCritApproval,
            String dfltKeyValue,
            String inspectionType ) throws Exception {

        List<IpCriteriaIntfc> specificCriteriaDTOList = new ArrayList();
        String tableName = new String();
        if ( "T".equals( reqCritApproval ) ) {
            tableName = " IP_CRITERIA_HIST ";
        } else {
            tableName = " IP_CRITERIA ";
        }

        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder( 1000 );
        sql.append( " select * from " );
        sql.append( tableName );
        sql.append(
                buildQueryCriteriaForSpecificCriteria(
                        processCodes,
                        reqCritApproval,
                        stepOrder,
                        subStepOrder,
                        inspectionType,
                        customerNumber) );

        NativeQuery query = session.createNativeQuery( sql.toString() );

        if ( "T".equals( reqCritApproval ) ) {
            query.addEntity( IpCriteriaHist.class );
        } else {
            query.addEntity( IpCriteria.class );
        }

        query = bindParametersForSpecificCriteria( query, processCodes, businessUnits, partNumber,
                operation, customerNumber, stepOrder,
                subStepOrder, partRevision, hostOrganization,
                dfltKeyValue );

        logger.debug( "Specific Criteria Query is : " + query.getQueryString() );

        specificCriteriaDTOList = query.list();
        return specificCriteriaDTOList;
    }

    private String buildQueryCriteriaForSpecificCriteria ( String[] processCodes, String reqCritApproval, Long stepOrder,
            Long stepOrderSub, String inspectionType, String customerNumber ) {

        StringBuilder sb = new StringBuilder( 1024 );

        sb.append( " where ((PART_NUMBER = :PART_NUMBER) or (PART_NUMBER = :SUB)) " );

        sb.append( " and ((OPERATION_CODE = :OPERATION_CODE) or (OPERATION_CODE = :SUB))  " );
        if ( processCodes == null || processCodes.length == 0 ) {
            sb.append( " and (PROCESS_CODE = :SUB) " );
        } else {
            sb.append( " and ((PROCESS_CODE in (:PROCESS_CODE)) or (PROCESS_CODE = :SUB)) " );
        }
        if ( customerNumber == null ) {
            sb.append( " and ((CUSTOMER_NUMBER IS NULL) or (CUSTOMER_NUMBER =:SUB)) " );
        } else {
            sb.append( " and ((CUSTOMER_NUMBER = :CUSTOMER_NUMBER) or (CUSTOMER_NUMBER =:SUB))  " );
        }

        if ( stepOrder == null ) {
            sb.append( " and (STEP_ORDER IS NULL) " );
        } else {
            sb.append( " and ((STEP_ORDER IS NULL) or (STEP_ORDER = :STEP_ORDER)) " );
        }
        if ( stepOrderSub == null ) {
            sb.append( " and (STEP_ORDER_SUB IS NULL) " );
        } else {
            sb.append( " and ((STEP_ORDER_SUB IS NULL) or (STEP_ORDER_SUB = :STEP_ORDER_SUB)) " );
        }
        sb.append( " and ((PART_REVISION = '') or (PART_REVISION IS NULL) or (PART_REVISION = :PART_REVISION))  " );
        sb.append( " and ((HOST_ORGANIZATION = '') or (HOST_ORGANIZATION IS NULL) or (HOST_ORGANIZATION = :HOST_ORGANIZATION)) " );

        if ( "T".equals( reqCritApproval ) ) {
            sb.append( " AND CRIT_REV = " );
            sb.append( "     (SELECT MAX(CRIT_REV) " );
            sb.append( "        FROM IP_CRITERIA_HIST B " );
            sb.append( "        WHERE B.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN " );
            sb.append( "          AND B.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT " );
            sb.append( "          AND B.CRIT_STATUS = 'A') " );
            sb.append( " AND EXISTS " );
            sb.append( "    (SELECT CRIT_SN " );
            sb.append( "       FROM IP_CRITERIA C " );
            sb.append( "      WHERE C.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN " );
            sb.append( "        AND C.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT ) " );
        }

        sb.append( " AND BUSINESS_UNIT in :BUSINESS_UNITS " );
        switch ( inspectionType ) {  //JPC 6/16/16  ID#32853
            case "L":
                sb.append( " AND LOT_BY_LOT = 'T' " );
                break;
            case "E":
                sb.append( " AND ENGINEERING = 'T' " );
                break;
            case "R":
                sb.append( " AND REWORK = 'T' " );
                break;
            case "F":
                sb.append( " AND FIRSTARTICLE = 'T' " );
                break;
            default:
                sb.append( " AND LOT_BY_LOT = 'T' " );
                logger.error( "InspectionType is not L, E, F, or R in get Specific Criteria." );
                break;
        }

        sb.append( " order by DISPLAY_ORDER " );

        return sb.toString();
    }

    private NativeQuery bindParametersForSpecificCriteria (
            NativeQuery query,
            String[] processCodes,
            List<String> businessUnits,
            String partNumber,
            String operation,
            String customerNumber,
            Long stepOrder,
            Long stepOrderSub,
            String partRevision,
            String hostOrganization,
            String dfltKeyValue ) {

        query.setParameter( "PART_NUMBER", partNumber );
        query.setParameter( "SUB", dfltKeyValue );
        query.setParameter( "OPERATION_CODE", operation );

        if ( processCodes != null && processCodes.length > 0 ) {
            query.setParameterList( "PROCESS_CODE", processCodes );
        }
        if ( customerNumber != null  ) {
            query.setParameter( "CUSTOMER_NUMBER", customerNumber );
        }
        if ( stepOrder != null ) {
            query.setParameter( "STEP_ORDER", stepOrder );
        }
        if ( stepOrderSub != null ) {
            query.setParameter( "STEP_ORDER_SUB", stepOrderSub );
        }
        query.setParameter( "PART_REVISION", partRevision );
        query.setParameter( "HOST_ORGANIZATION", hostOrganization );
        query.setParameterList( "BUSINESS_UNITS", businessUnits );

        return query;
    }

    public List<IpCommCritIntfc> getCommonCriteria (
            String[] processCodes,
            List<String> businessUnits,
            String operation,
            String reqCritApproval,
            String criteriaType,
            String commRefNum,
            String partGroup,
            String inspectionType, String warehouse ) {

        return getCommonCriteria(
                processCodes,
                businessUnits,
                operation,
                reqCritApproval,
                criteriaType,
                commRefNum,
                partGroup,
                false,
                inspectionType, warehouse );

    }

    public List<IpCommCritIntfc> getCommonCriteria (
            String[] processCodes,
            List<String> businessUnits,
            String operation,
            String reqCritApproval,
            String criteriaType,
            String commRefNum,
            String partGroup,
            boolean processUsesOperationCode,
            String inspectionType, String warehouse ) {

        List<IpCommCritIntfc> commonCriteriaList = new ArrayList();
        String tableName = new String();
        if ( "T".equals( reqCritApproval ) ) {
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

        NativeQuery query = session.createNativeQuery( sql );

        if ( "T".equals( reqCritApproval ) ) {
            query.addEntity( IpCommCritHist.class );
        } else {
            query.addEntity( IpCommCrit.class );
        }

        query = bindParametersForCommonCriteria(
                query,
                processCodes,
                businessUnits,
                operation,
                criteriaType,
                commRefNum,
                partGroup,
                processUsesOperationCode,
                warehouse);

        commonCriteriaList = query.list();

        // Getting criteCodeOrder if criteriaType = "P"
        if (commonCriteriaList != null && commonCriteriaList.size() > 0 && !isNullorEmpty(criteriaType) && "P".equals(criteriaType)) {
            List<String> critCodes = commonCriteriaList.stream().map(x -> x.getCritCode()).collect(Collectors.toList());
            List<IpPgrpToCrit> partGroupCriteriaRel = getPartGroupCriteriaRelByCritCodes(critCodes, partGroup, operation, warehouse, businessUnits);
            Map<String, Long> critCodeOrderMap = new HashMap<>();
            for (IpPgrpToCrit ipPgrpToCrit : partGroupCriteriaRel) {
                String key = ipPgrpToCrit.getCritCode() + "#" + (isNull(operation) ? "" : operation) + "#" + (isNull(warehouse) ? "" : warehouse);
                critCodeOrderMap.put(key, ipPgrpToCrit.getCritCodeOrder());
            }
            for (IpCommCritIntfc commCrit : commonCriteriaList) {
                String key = commCrit.getCritCode() + "#" + (isNull(operation) ? "" : operation) + "#" + (isNull(warehouse) ? "" : warehouse);
                commCrit.setCritCodeOrder(critCodeOrderMap.get(key));
            }
        }

        // Getting critCodeOrder if criteriaType = "O"
        if (commonCriteriaList != null && commonCriteriaList.size() > 0 && !isNullorEmpty(criteriaType) && "O".equals(criteriaType) && !isNullorEmpty(operation)) {
            List<String> critCodes = commonCriteriaList.stream().map(x -> x.getCritCode()).collect(Collectors.toList());
            List<IpOperationToCrit> operationCriteriaRel = getOperationCriteriaRelByCritCodes(critCodes, operation, businessUnits);
            Map<String, Long> critCodeOrderMap = new HashMap<>();
            for (IpOperationToCrit ipOperationToCrit : operationCriteriaRel) {
                String key = ipOperationToCrit.getCritCode();
                critCodeOrderMap.put(key, ipOperationToCrit.getCritCodeOrder());
            }
            for (IpCommCritIntfc commCrit : commonCriteriaList) {
                String key = commCrit.getCritCode();
                commCrit.setCritCodeOrder(critCodeOrderMap.get(key));
            }
        }

        return commonCriteriaList;
    }

    private String buildQueryCriteriaForCommonCriteria (
            String tableName,
            String criteriaType,
            boolean processUsesOperationCode,
            String reqCritApproval,
            String inspectionType,
            String warehouse) {

        StringBuilder sb = new StringBuilder( 1024 );

        sb.append( " SELECT c.* FROM " );
        sb.append( tableName + " c " );
        switch ( criteriaType ) {
            case "C":
                sb.append( " , ip_comm_to_crit x " );
                sb.append(" LEFT JOIN  ip_comm_to_crit_ext x1 on ");
                sb.append(" (x.IP_COMM_TO_CRIT_PK = x1.IP_COMM_TO_CRIT_PK) ");
                break;
            case "P":
                sb.append( " , ip_pgrp_to_crit x " );
                sb.append(" LEFT JOIN  ip_pgrp_to_crit_ext x1 on ");
                sb.append(" (x.IP_PGRP_TO_CRIT_PK = x1.IP_PGRP_TO_CRIT_PK) ");
                break;
            case "R":
                sb.append( " , ip_process_to_crit x " );
                sb.append(" LEFT JOIN  ip_process_to_crit_ext x1 on ");
                sb.append(" (x.IP_PROCESS_TO_CRIT_PK = x1.IP_PROCESS_TO_CRIT_PK) ");
                break;
            case "O":
                sb.append( " , ip_operation_to_crit x" );
                sb.append(" LEFT JOIN  ip_operation_to_crit_ext x1 on ");
                sb.append(" (x.IP_OPERATION_TO_CRIT_PK = x1.IP_OPERATION_TO_CRIT_PK) ");
                break;
            default:
                break;
        }

        sb.append( " WHERE (c.crit_code = x.crit_code) " );

        switch ( criteriaType ) {
            case "C":
                sb.append( " AND (x.comm_ref_num = :COMM_REF_NUM)  " );
                if ( processUsesOperationCode ) {
                    sb.append( " AND (x.operation_code = :OPERATION_CODE) " );
                } else {
                    sb.append( " AND ((x.operation_code IS NULL) or (x.operation_code = '')) " );

                }
                if(!isNullorEmpty(warehouse)) {
                    sb.append( " AND (x.WAREHOUSE = :WAREHOUSE or x.WAREHOUSE IS NULL or x.WAREHOUSE = '') " );
                } else {
                    sb.append( " AND (x.WAREHOUSE IS NULL or x.WAREHOUSE = '' ) " );
                }
                sb.append(" AND (x1.R_STATUS = 'A' or x1.R_STATUS IS NULL or x1.R_STATUS = '') ");
                break;
            case "P":
                sb.append( " AND (x.part_group = :PART_GROUP)  " );
                if ( processUsesOperationCode ) {
                    sb.append( " AND (x.operation_code = :OPERATION_CODE) " );
                } else {
                    sb.append( " AND (x.operation_code IS NULL or x.operation_code = '' ) " );
                }
                if(!isNullorEmpty(warehouse)) {
                    sb.append( " AND (x.WAREHOUSE = :WAREHOUSE or x.WAREHOUSE IS NULL or x.WAREHOUSE = '') " );
                } else {
                    sb.append( " AND (x.WAREHOUSE IS NULL or x.WAREHOUSE = '' ) " );
                }

                sb.append(" AND (x1.R_STATUS = 'A' or x1.R_STATUS IS NULL or x1.R_STATUS = '') ");
                break;
            case "R":
                sb.append( " AND (x.process_code in (:PROCESS_CODE)) " );
                if(!isNullorEmpty(warehouse)) {
                    sb.append( " AND (x.WAREHOUSE = :WAREHOUSE or x.WAREHOUSE IS NULL or x.WAREHOUSE = '' )" );
                } else {
                    sb.append( " AND (x.WAREHOUSE IS NULL or x.WAREHOUSE = '' ) " );
                }
                sb.append(" AND (x1.R_STATUS = 'A' or x1.R_STATUS IS NULL or x1.R_STATUS = '') ");
                break;
            case "O":
                sb.append( " AND (x.operation_code = :OPERATION_CODE) " );
                sb.append(" AND (x1.R_STATUS = 'A' or x1.R_STATUS IS NULL or x1.R_STATUS = '') ");
                break;
            default:
                break;
        }
        sb.append( " AND x.BUSINESS_UNIT in :BUSINESS_UNITS " );
        sb.append( " AND c.BUSINESS_UNIT in :BUSINESS_UNITS " );
        // Bug 2521530: when the same CRIT_CODE exists in more than one BU in the user's BU
        // list, the independent BU filters above produce a non-deterministic cartesian.
        // Correlate c.BUSINESS_UNIT to the relation's BU when a local copy exists; otherwise
        // fall back to the lexicographically-first BU in the user's list. IP_COMM_CRIT is
        // the BU-ownership anchor even when the outer query reads from IP_COMM_CRIT_HIST.
        sb.append( " AND c.BUSINESS_UNIT = (" );
        sb.append( "   SELECT MIN(c2.BUSINESS_UNIT) FROM IP_COMM_CRIT c2 " );
        sb.append( "    WHERE c2.CRIT_CODE = c.CRIT_CODE " );
        sb.append( "      AND c2.BUSINESS_UNIT in :BUSINESS_UNITS " );
        sb.append( "      AND (c2.BUSINESS_UNIT = x.BUSINESS_UNIT " );
        sb.append( "           OR NOT EXISTS (SELECT 1 FROM IP_COMM_CRIT c3 " );
        sb.append( "                            WHERE c3.CRIT_CODE = c.CRIT_CODE " );
        sb.append( "                              AND c3.BUSINESS_UNIT = x.BUSINESS_UNIT " );
        sb.append( "                              AND c3.BUSINESS_UNIT in :BUSINESS_UNITS)) " );
        sb.append( " ) " );

        if ( "T".equals( reqCritApproval ) ) {
            sb.append( "  AND CRIT_REV = (SELECT MAX(CRIT_REV) " );
            sb.append( "                    FROM IP_COMM_CRIT_HIST B  " );
            sb.append( "                   WHERE B.CRIT_CODE = C.CRIT_CODE  " );
            sb.append( "                     AND B.BUSINESS_UNIT = C.BUSINESS_UNIT  " );
            sb.append( "                     AND CRIT_STATUS = 'A')  " );
            sb.append( "                     AND EXISTS (SELECT CRIT_CODE FROM IP_COMM_CRIT E  " );
            sb.append( "                                  WHERE E.CRIT_CODE = c.CRIT_CODE  " );
            sb.append( "                                    AND E.BUSINESS_UNIT = c.BUSINESS_UNIT )   " );
        }

        switch ( inspectionType ) {  //JPC 6/16/16  ID#32853
            case "L":
                sb.append( " AND c.LOT_BY_LOT = 'T' " );
                break;
            case "E":
                sb.append( " AND c.ENGINEERING = 'T' " );
                break;
            case "R":
                sb.append( " AND c.REWORK = 'T' " );
                break;
            case "F":
                sb.append( " AND FIRSTARTICLE = 'T' " );
                break;
            default:
                sb.append( " AND c.LOT_BY_LOT = 'T' " );
                logger.error( "InspectionType is not L, E, F, or R in get Common Criteria." );
                break;
        }

        return sb.toString();
    }

    private NativeQuery bindParametersForCommonCriteria (
            NativeQuery query,
            String[] processCodes,
            List<String> businessUnits,
            String operation,
            String criteriaType,
            String commRefNum,
            String partGroup,
            boolean processUsesOperationCode,
            String warehouse) {

        switch ( criteriaType ) {
            case "C":
                query.setParameter( "COMM_REF_NUM", commRefNum );
                if ( processUsesOperationCode ) {
                    query.setParameter( "OPERATION_CODE", operation );
                }
                if(!isNullorEmpty(warehouse)) {
                    query.setParameter("WAREHOUSE", warehouse);
                }
                break;
            case "P":
                query.setParameter( "PART_GROUP", partGroup );
                if ( processUsesOperationCode ) {
                    query.setParameter( "OPERATION_CODE", operation );
                }
                if(!isNullorEmpty(warehouse)) {
                    query.setParameter("WAREHOUSE", warehouse);
                }
                break;
            case "R":
                if ( processCodes != null ) {
                    if ( processCodes.length > 0 ) {
                        query.setParameterList( "PROCESS_CODE", processCodes );
                    } else {
                        query.setParameter( "PROCESS_CODE", "" );
                    }
                } else {
                    query.setParameter( "PROCESS_CODE", "" );
                }
                if(!isNullorEmpty(warehouse)) {
                    query.setParameter("WAREHOUSE", warehouse);
                }
                break;
            case "O":
                query.setParameter( "OPERATION_CODE", operation );
                break;
            default:
                break;
        }
        query.setParameterList( "BUSINESS_UNITS", businessUnits );

        return query;
    }

    public List<IpCriteriaIntfc> getDefaultCriteria ( String businessUnit, String inspectionType ) {
        List<IpCriteriaIntfc> criteriaIntfcList = new ArrayList<>();
        List<IpCriteria> criteriaList;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", "DFLT"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        switch ( inspectionType ) {  //JPC 6/16/16  ID#32853
            case "L":
                conditions.add(new QueryCondition(ConditionType.EQ, "lotByLot", "T"));
                break;
            case "E":
                conditions.add(new QueryCondition(ConditionType.EQ, "engineering", "T"));
                break;
            case "R":
                conditions.add(new QueryCondition(ConditionType.EQ, "rework", "T"));
                break;
            default:
                conditions.add(new QueryCondition(ConditionType.EQ, "lotByLot", "T"));
                logger.error( "InspectionType is not L, E, or R in get Default Criteria." );
                break;
        }

        criteriaList = queryList(IpCriteria.class, conditions);
        criteriaIntfcList.addAll(criteriaList);
        return criteriaIntfcList;
    }


    public IpCommCritIntfc getCriteria ( String critCode, Long critRev, String businessUnit ) {
        return getCriteria( critCode, critRev, businessUnit, false );
    }

    public IpCommCritIntfc getCriteria ( String critCode, Long critRev, String businessUnit, boolean useHistory ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        IpCommCritIntfc ipCommCrit = null;
        if ( useHistory ) {
            ipCommCrit = querySingle(IpCommCritHist.class, conditions);
        } else {
            ipCommCrit = querySingle(IpCommCrit.class, conditions);
        }
        return ipCommCrit;
    }

    public RiCommCritIntfc getSiCommCriteria ( String critCode, Long critRev, String businessUnit, boolean useHistory ) {
        Session session = sessionFactory.getCurrentSession();
        return getRiCommCriteria(session, critCode, critRev, businessUnit, useHistory);
    }

    public RiCommCritIntfc getRiCommCriteria(Session session, String critCode, Long critRev, String businessUnit, boolean useHistory) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RiCommCritIntfc riCommCrit = null;
        if ( useHistory ) {
            riCommCrit = querySingle(session, RiCommCritHist.class, conditions);
        } else {
            riCommCrit = querySingle(session, RiCommCrit.class, conditions);
        }
        return riCommCrit;
    }

    public IpCriteriaIntfc getCriteria ( long critSn, Long critRev, String businessUnit ) {
        return getCriteria( critSn, critRev, businessUnit, false );
    }

    public IpCriteriaIntfc getCriteria ( long critSn, Long critRev, String businessUnit, boolean useHistory ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        IpCriteriaIntfc ipCriteria = null;
        if ( useHistory ) {
            ipCriteria = querySingle(IpCriteriaHist.class, conditions);
        } else {
            ipCriteria = querySingle(IpCriteria.class, conditions);
        }

        return ipCriteria;
    }

    public RiCriteria getSiCriteria ( long critSn, Long critRev, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getRiCriteria(session, critSn, critRev, businessUnit);
    }

    public RiCriteria getRiCriteria(Session session, long critSn, Long critRev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, RiCriteria.class, conditions);
    }

    public List<IpNumResult> getIpNumResultByIPSN ( long ipsn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(IpNumResult.class, conditions);
    }

    public List<RiNumResult> getRiNumResultByRISN ( long risn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(RiNumResult.class, conditions);
    }

    public List<IpNumResult> getIpNumResultByCrit ( long ipsn, String businessUnit, String critCode, long critSn, String critType ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));
        return queryList(IpNumResult.class, conditions);
    }

    public List<RiNumResult> getRiNumResultByCrit ( long risn, String businessUnit, String critCode, long critSn, String critType ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));
        return queryList(RiNumResult.class, conditions);
    }

    public IpNumResult getIpNumResult ( long numResultSn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "numResultSn", numResultSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(IpNumResult.class, conditions);
    }

    public RiNumResult getRiNumResult ( long numResultSn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "numResultSn", numResultSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(RiNumResult.class, conditions);
    }

    public List<IpTransact> getIpTransactsByMRP ( long ipsn, String businessUnit, String mrpStatus ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if ( !isNullorEmpty( mrpStatus ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "mrpStatus", mrpStatus));
        }
        List<IpTransact> ipTransacts = queryList(IpTransact.class, conditions);
        return ipTransacts;
    }

    public List<IpType> getIpTypes ( String busUnit , String typeCode, Long typeRev) {
        List<QueryCondition> conditions = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        if(!isNullorEmpty(typeCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", typeCode));
        }
        if(!isNull(typeRev)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        }
        List<IpType> ipTypes = queryList(IpType.class, conditions, session);
        if ( ipTypes == null ) {
            ipTypes = new ArrayList<>();
        }
        return ipTypes;
    }

    public List<IpType> getIpTypes ( String busUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeOrder"));
        List<IpType> ipTypes = queryList(IpType.class, conditions, orders);
        if ( ipTypes == null ) {
            ipTypes = new ArrayList<>();
        }
        return ipTypes;
    }

    public List<IpFirstReceipt> getIpFaiDetailList ( List<String> businessUnits,String firstArticleKeyRel, String partNumber, String operationCode ) {
        //O is operation and part number, Else P is just part number
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if("O".equals(firstArticleKeyRel)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        }
        List<IpFirstReceipt> response = queryList(IpFirstReceipt.class, conditions);
        return response;
    }

    public boolean isIPHasDestroyedSerialNumber ( String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "mrpStatus", "D"));
        if ( "P".equals( snUniqueOrSnPn ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<IpTransact> ipTransactList = queryList(IpTransact.class, conditions);
        return ( ipTransactList.size() > 0 );
    }


    public IpTransact getLastIpTransact ( Session session, List<String> buList, String partNumber, String serialNum , boolean allPartFilter) {
        StringBuilder sb = new StringBuilder( 256 );

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("SELECT \n");
        }else{
            sb.append("SELECT TOP 1 \n");
        }
        sb.append( " TRANS.* FROM IP_TRANSACT TRANS \n" );
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("TRANS.PART_NUMBER"));
        }
        sb.append( "WHERE TRANS.BUSINESS_UNIT IN ( :buList ) \n" );
        sb.append( "AND TRANS.SERIAL_NUM = :serialNum \n" );
        sb.append( "AND TRANS.R_STATUS = 'A' \n" );
        if(!allPartFilter)  {
            sb.append(" AND TRANS.PART_NUMBER = :partNumber \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" AND ROWNUM = 1 \n");
        }
        sb.append( "ORDER BY TRANS.DATE_TRANSACT DESC \n" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpTransact.class );

        query.setParameterList( "buList", buList );
//        query.setParameterList( "partList", partList );
        query.setParameter( "serialNum", serialNum );
        if(!allPartFilter) {
            query.setParameter( "partNumber", partNumber );
        }

        List<IpTransact> qlist = query.list();
        IpTransact response = null;
        if ( qlist != null && qlist.size() > 0 ) {
            // most recent record
            response = qlist.get( 0 );
        }
        return response;
    }

    public List<IpRecord> getIpResultPerPartNum ( List<String> businessUnit, String partNumber ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<IpRecord> ipRecord = queryList(IpRecord.class, conditions);
        return ipRecord;
    }

    private StringBuilder getSpecificCriteriaQueryFilterString (IpSpecificCriteriaRequestDTO request, String alias) {
        StringBuilder sb = new StringBuilder( 256 );
        if ( !isNullorEmpty( request.getOperationCode() ) ) {
            if ( request.getOperationCode().contains( "%" ) || request.getOperationCode().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".OPERATION_CODE like :operationCode)\n" );
            } else {
                sb.append( "         AND (" + alias + ".OPERATION_CODE = :operationCode)\n" );
            }
        }
        if ( request.getStepOrder() != null && request.getStepOrder() != 0L ) {
            sb.append( "         AND (" + alias + ".STEP_ORDER = :stepOrder)\n" );
        }
        if ( request.getStepOrderSub() != null && !request.getStepOrderSub().equals( 0 ) ) {
            sb.append( "         AND (" + alias + ".STEP_ORDER_SUB = :stepOrderSub)\n" );
        }
        if ( !isNullorEmpty( request.getPartNumber() ) ) {
            if ( request.getPartNumber().contains( "%" ) || request.getPartNumber().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".PART_NUMBER like :partNumber)\n" );
            } else {
                sb.append( "         AND (" + alias + ".PART_NUMBER = :partNumber)\n" );
            }
        }
        if ( !isNullorEmpty( request.getPartRevision() ) ) {
            if ( request.getPartRevision().contains( "%" ) || request.getPartRevision().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".PART_REVISION like :partRevision)\n" );
            } else {
                sb.append( "         AND (" + alias + ".PART_REVISION = :partRevision)\n" );
            }
        }
        if ( !isNullorEmpty( request.getCritCode() ) ) {
            if ( request.getCritCode().contains( "%" ) || request.getCritCode().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".CRIT_CODE like :critCode)\n" );
            } else {
                sb.append( "         AND (" + alias + ".CRIT_CODE = :critCode)\n" );
            }
        }
        if ( !isNullorEmpty( request.getDefectLocation() ) ) {
            if ( request.getDefectLocation().contains( "%" ) || request.getDefectLocation().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".DEFECT_LOCATION like :defectLocation)\n" );
            } else {
                sb.append( "         AND (" + alias + ".DEFECT_LOCATION = :defectLocation)\n" );
            }
        }
        if ( !isNullorEmpty( request.getRefrenceLocation() ) ) {
            if ( request.getRefrenceLocation().contains( "%" ) || request.getRefrenceLocation().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".REFERENCE_LOCATION like :refrenceLocation)\n" );
            } else {
                sb.append( "         AND (" + alias + ".REFERENCE_LOCATION = :refrenceLocation)\n" );
            }
        }

        if ( !isNullorEmpty( request.getProcessCode() ) ) {
            if ( request.getProcessCode().contains( "%" ) || request.getProcessCode().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".PROCESS_CODE like :processCode)\n" );
            } else {
                sb.append( "         AND (" + alias + ".PROCESS_CODE = :processCode)\n" );
            }
        }
        if ( !isNullorEmpty( request.getCritStatus() ) ) {
            if ( request.getCritStatus().contains( "%" ) || request.getCritStatus().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".CRIT_STATUS like :critStatus)\n" );
            } else {
                sb.append( "         AND (" + alias + ".CRIT_STATUS = :critStatus)\n" );
            }
        }

        if ( !isNullorEmpty( request.getRevisionRequired() ) ) {
            sb.append( "         AND (" + alias + ".REQUIRE_REVISION = :requireRevision)\n" );
        }

        if(request.getDateApproved() != null){
            sb.append("         AND (" + alias + ".DATE_APPROVED >= :dateApprovedFrom)\n" );
            sb.append("         AND (" + alias + ".DATE_APPROVED < :dateApprovedTo)\n" );
        }

        if(request.getDateCompleted()!= null){
            sb.append("         AND (" + alias + ".DATE_COMPLETED >= :dateCompletedFrom)\n" );
            sb.append("         AND (" + alias + ".DATE_COMPLETED < :dateCompletedTo)\n" );
        }

        if(request.getDateRevised()!= null){
            sb.append("         AND (" + alias + ".CRIT_DATE >= :dateRevisedFrom)\n" );
            sb.append("         AND (" + alias + ".CRIT_DATE < :dateRevisedTo)\n" );
        }

        if ( !isNullorEmpty( request.getApprovedBy() ) ) {
            if ( request.getApprovedBy().contains( "%" ) || request.getApprovedBy().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".APPROVED_BY like :approvedBy)\n" );
            } else {
                sb.append( "         AND (" + alias + ".APPROVED_BY = :approvedBy)\n" );
            }
        }

        if ( !isNullorEmpty( request.getCompletedBy() ) ) {
            if ( request.getCompletedBy().contains( "%" ) || request.getCompletedBy().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".COMPLETED_BY like :completedBy)\n" );
            } else {
                sb.append( "         AND (" + alias + ".COMPLETED_BY = :completedBy)\n" );
            }
        }
        if ( !isNullorEmpty( request.getRevisedBy() ) ) {
            if ( request.getRevisedBy().contains( "%" ) || request.getRevisedBy().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".WHO_MODIFIED like :revisedBy)\n" );
            } else {
                sb.append( "         AND (" + alias + ".WHO_MODIFIED = :revisedBy)\n" );
            }
        }
        if ( !isNullorEmpty( request.getSkillLevel() ) ) {
            if ( request.getSkillLevel().contains( "%" ) || request.getSkillLevel().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".SKILL_LEVEL like :skillLevel)\n" );
            } else {
                sb.append( "         AND (" + alias + ".SKILL_LEVEL = :skillLevel)\n" );
            }
        }

        if(!isNullorEmpty((request.getAccountability()))) {
            sb.append("AND " + alias + ".ACCOUNTABILITY = :accountability \n");
        }

        if ( !isNullorEmpty( request.getCustomer() ) ) {
            if ( request.getCustomer().contains( "%" ) || request.getCustomer().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".CUSTOMER_NUMBER like :customerNumber)\n" );
            } else {
                sb.append( "         AND (" + alias + ".CUSTOMER_NUMBER = :customerNumber)\n" );
            }
        }
        if(!isNullorEmpty(request.getPrvntIfPriorCritIncmp())) {
            sb.append( "         AND (" + alias + ".PRVNT_IF_PRIOR_CRIT_INCMP = :prvntIfPriorCritIncmp)\n" );
        }
        if(!isNullorEmpty(request.getApproved())) {
            if("T".equals(request.getApproved())) {
                sb.append( " AND (" + alias + ".DATE_APPROVED IS NOT NULL)\n" );
            } else if("F".equals(request.getApproved())) {
                sb.append( " AND (" + alias + ".DATE_APPROVED IS NULL)\n" );
            }
        }
        if(!isNullorEmpty(request.getCompleted())) {
            if("T".equals(request.getCompleted())) {
                sb.append( " AND (" + alias + ".DATE_COMPLETED IS NOT NULL)\n" );
            } else if("F".equals(request.getCompleted())) {
                sb.append( " AND (" + alias + ".DATE_COMPLETED IS NULL)\n" );
            }
        }

        if ( !isNullorEmpty( request.getMachineDataDeviceId() ) ) {
            if ( request.getMachineDataDeviceId().contains( "%" ) || request.getMachineDataDeviceId().contains( "_" ) ) {
                sb.append( "         AND (" + alias + ".MACHINE_DATA_DEVICE_ID like :machineDataDeviceId)\n" );
            } else {
                sb.append( "         AND (" + alias + ".MACHINE_DATA_DEVICE_ID = :machineDataDeviceId)\n" );
            }
        }

        sb.append( "         AND (" + alias + ".BUSINESS_UNIT IN (:buList))\n" );

        return sb;
    }

    private NativeQuery getQueryWithFilters (IpSpecificCriteriaRequestDTO request, List<String> buList, StringBuilder queryString) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( queryString.toString() );

        query.setParameterList( "buList", buList );
        if ( !isNullorEmpty( request.getOperationCode() ) ) {
            query.setParameter( "operationCode", request.getOperationCode() );
        }
        if ( request.getStepOrder() != null && request.getStepOrder() != 0 ) {
            query.setParameter( "stepOrder", request.getStepOrder() );
        }
        if ( request.getStepOrderSub()!= null && request.getStepOrderSub()!= 0 ) {
            query.setParameter( "stepOrderSub", request.getStepOrderSub() );
        }
        if ( !isNullorEmpty( request.getPartNumber() ) ) {
            query.setParameter( "partNumber", request.getPartNumber() );
        }
        if ( !isNullorEmpty( request.getPartRevision() ) ) {
            query.setParameter( "partRevision", request.getPartRevision() );
        }
        if ( !isNullorEmpty( request.getCritCode() ) ) {
            query.setParameter( "critCode", request.getCritCode() );
        }
        if ( !isNullorEmpty( request.getDefectLocation() ) ) {
            query.setParameter( "defectLocation", request.getDefectLocation() );
        }
        if ( !isNullorEmpty( request.getRefrenceLocation() ) ) {
            query.setParameter( "refrenceLocation", request.getRefrenceLocation() );
        }
        if ( !isNullorEmpty( request.getApprovedBy() ) ) {
            query.setParameter( "approvedBy", request.getApprovedBy() );
        }
        if ( !isNullorEmpty( request.getCompletedBy() ) ) {
            query.setParameter( "completedBy", request.getCompletedBy() );
        }
        if ( !isNullorEmpty( request.getCustomer() ) ) {
            query.setParameter( "customerNumber", request.getCustomer() );
        }
        if ( !isNullorEmpty( request.getSkillLevel() ) ) {
            query.setParameter( "skillLevel", request.getSkillLevel() );
        }
        if(!isNullorEmpty((request.getAccountability()))) {
            query.setParameter("accountability", request.getAccountability());
        }
        if ( !isNullorEmpty( request.getRevisedBy() ) ) {
            query.setParameter( "revisedBy", request.getRevisedBy() );
        }
        if ( !isNullorEmpty( request.getProcessCode() ) ) {
            query.setParameter( "processCode", request.getProcessCode() );
        }
        if ( !isNullorEmpty( request.getCritStatus() ) ) {
            query.setParameter( "critStatus", request.getCritStatus() );
        }
        if(!isNullorEmpty(request.getRevisionRequired())){
            query.setParameter( "requireRevision", request.getRevisionRequired());
        }
        if(!isNullorEmpty(request.getMachineDataDeviceId())){
            query.setParameter( "machineDataDeviceId", request.getMachineDataDeviceId());
        }
        if(request.getDateApproved() != null){
            query.setParameter( "dateApprovedFrom", request.getDateApproved());
            query.setParameter( "dateApprovedTo", dateUtils.addDay(request.getDateApproved(), 1));
        }
        if(request.getDateCompleted()!= null){
            query.setParameter( "dateCompletedFrom", request.getDateCompleted());
            query.setParameter( "dateCompletedTo", dateUtils.addDay(request.getDateCompleted(), 1));
        }
        if(request.getDateRevised()!= null){
            query.setParameter( "dateRevisedFrom", request.getDateRevised());
            query.setParameter( "dateRevisedTo", dateUtils.addDay(request.getDateRevised(), 1));
        }
        if(!isNullorEmpty(request.getPrvntIfPriorCritIncmp())) {
            query.setParameter( "prvntIfPriorCritIncmp", request.getPrvntIfPriorCritIncmp());
        }

        return query;
    }

    public GetIpCriteriaHistAuditTrailResponseDTO getActiveSpecificCriteriaList ( IpSpecificCriteriaRequestDTO request, List<String> buList) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "SELECT * \n" );

        sb.append( "FROM IP_CRITERIA ipc WHERE CRIT_CODE <> 'DFLT'\n" );

        sb.append(getSpecificCriteriaQueryFilterString(request, "ipc"));

        sb.append( "ORDER BY OPERATION_CODE\n" );

        NativeQuery query = getQueryWithFilters(request, buList, sb);
        query.addEntity( IpCriteria.class );

        GetIpCriteriaHistAuditTrailResponseDTO response = new GetIpCriteriaHistAuditTrailResponseDTO();
        List<IpCriteria> ipCritList = query.list();
        response.setIpCriteriaList(ipCritList);

        return response;
    }

    public GetIpCriteriaHistAuditTrailResponseDTO getInactiveSpecificCriteriaList ( IpSpecificCriteriaRequestDTO request, List<String> buList) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "WITH MaxRevisions AS ( \n" );
        sb.append( "SELECT CRIT_SN AS crit_sn_max, BUSINESS_UNIT AS bu_max, MAX(CRIT_REV) AS highest_revision \n" );
        sb.append( "FROM IP_CRITERIA_HIST \n" );
        sb.append( "GROUP BY CRIT_SN, BUSINESS_UNIT ), \n" );
        sb.append( "ActiveRecords AS ( \n" );
        sb.append( "SELECT CRIT_SN AS crit_sn_active, BUSINESS_UNIT AS bu_active \n" );
        sb.append( "FROM IP_CRITERIA ic \n" );
        sb.append( "WHERE ic.CRIT_CODE <> 'DFLT' \n" );
        sb.append(getSpecificCriteriaQueryFilterString(request, "ic"));
        sb.append( ") \n" );
        sb.append( "SELECT * \n" );
        sb.append( "FROM IP_CRITERIA_HIST ipch\n" );
        sb.append( "JOIN MaxRevisions mr ON ipch.CRIT_SN = mr.crit_sn_max AND ipch.BUSINESS_UNIT = mr.bu_max AND ipch.CRIT_REV = mr.highest_revision \n" );
        sb.append( "LEFT JOIN ActiveRecords ar ON ar.crit_sn_active = ipch.CRIT_SN AND ar.bu_active = ipch.BUSINESS_UNIT \n" );
        sb.append( "WHERE ar.crit_sn_active IS NULL \n" ); // Only take the records that exist on the history table but not on the main table
        sb.append( "AND ipch.CRIT_CODE <> 'DFLT' \n" );

        sb.append(getSpecificCriteriaQueryFilterString(request, "ipch"));

        sb.append( "ORDER BY ipch.OPERATION_CODE\n" );

        NativeQuery query = getQueryWithFilters(request, buList, sb);
        query.addEntity( IpCriteriaHist.class );

        GetIpCriteriaHistAuditTrailResponseDTO response = new GetIpCriteriaHistAuditTrailResponseDTO();
        List<IpCriteriaHist> ipCritListHist = query.list();
        List<IpCriteria> ipCritList = new ArrayList<>();
        ipCritListHist.forEach(hist -> {
            IpCriteria crit = new IpCriteria();
            BeanUtils.copyProperties(hist, crit);
            ipCritList.add(crit);
        });
        response.setIpCriteriaList(ipCritList);

        return response;
    }

    public GetIpCriteriaHistAuditTrailResponseDTO getSpecificCrit(IpSpecificCriteriaRequestDTO request, boolean useHistory, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        if(useHistory){
            sql.append( " FROM IP_CRITERIA_HIST WHERE CRIT_CODE <> 'DFLT' \n" );
        }
        else{
            sql.append( " FROM IP_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n" );
        }


        sql.append(" AND  ((CRIT_CODE = :critCode))  AND ");



        if(!isNullorEmpty(request.getOperationCode())) {
            sql.append(" (OPERATION_CODE = :operationCode) AND ");
        }
        else{
            sql.append(" (OPERATION_CODE is null OR OPERATION_CODE = '') AND ");
        }

        if(!isNullorEmpty(request.getPartNumber())){
            sql.append(" (PART_NUMBER = :partNumber) AND ");
        }
        else{
            sql.append(" (PART_NUMBER is null OR PART_NUMBER = '') AND ");
        }

        if(!isNullorEmpty(request.getProcessCode())){
            sql.append(" (PROCESS_CODE = :processCode) AND ");
        }
        else{
            sql.append(" (PROCESS_CODE is null OR PROCESS_CODE = '') AND ");
        }

        if(!isNullorEmpty(request.getPartRevision())){
            sql.append(" (PART_REVISION = :partRevision) AND ");
        }
        else{
            sql.append(" (PART_REVISION is null OR PART_REVISION = '') AND ");
        }

        if(!isNullorEmpty(request.getCustomer())){
            sql.append(" (CUSTOMER_NUMBER = :customerNumber) AND ");
        }
        else{
            sql.append(" (CUSTOMER_NUMBER is null OR CUSTOMER_NUMBER = '') AND ");
        }

        if(request.getStepOrder() != null){
            sql.append(" (STEP_ORDER = :stepOrder) AND ");
        }
        else{
            sql.append(" (STEP_ORDER is null OR STEP_ORDER = 0) AND ");
        }

        if(request.getStepOrderSub()!= null){
            sql.append(" (STEP_ORDER_SUB = :stepOrderSub) AND ");
        }
        else{
            sql.append(" (STEP_ORDER_SUB is null OR STEP_ORDER_SUB = 0) AND ");
        }

        if(!isNull(businessUnitList) && businessUnitList.size() > 0) {
            sql.append("  BUSINESS_UNIT IN :businessUnit  \n");
        } else {
            sql.append("  BUSINESS_UNIT = :businessUnit  \n");
        }

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        if(!isNull(businessUnitList) && businessUnitList.size() > 0) {
            query.setParameterList("businessUnit", businessUnitList);
        } else {
            query.setParameter("businessUnit", request.getBusinessUnit());
        }

         if ( !isNullorEmpty( request.getOperationCode() ) ) {
            query.setParameter( "operationCode", request.getOperationCode() );
        }
        if ( request.getStepOrder() != null && request.getStepOrder() != 0 ) {
            query.setParameter( "stepOrder", request.getStepOrder() );
        }
        if ( request.getStepOrderSub() != null && request.getStepOrderSub() != 0 ) {
            query.setParameter( "stepOrderSub", request.getStepOrderSub() );
        }
        if ( !isNullorEmpty( request.getPartNumber() ) ) {
            query.setParameter( "partNumber", request.getPartNumber() );
        }
        if ( !isNullorEmpty( request.getPartRevision() ) ) {
            query.setParameter( "partRevision", request.getPartRevision() );
        }
        if ( !isNullorEmpty( request.getCritCode() ) ) {
            query.setParameter( "critCode", request.getCritCode() );
        }
        if ( !isNullorEmpty( request.getCustomer() ) ) {
            query.setParameter( "customerNumber", request.getCustomer() );
        }
        if ( !isNullorEmpty( request.getProcessCode() ) ) {
            query.setParameter( "processCode", request.getProcessCode() );
        }

        //Execute query and get response:
        GetIpCriteriaHistAuditTrailResponseDTO response = new GetIpCriteriaHistAuditTrailResponseDTO();
        if(useHistory){
            List<IpCriteriaHist> ipCritListHist = query.list();
            response.setIpCriteriaHistList(ipCritListHist);
        }
        else{
            List<IpCriteria> ipCritList = query.list();
            response.setIpCriteriaList(ipCritList);
        }

        return response;
    }

    private String faiDtoSelect () {
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT IP_FIRST_RECEIPT.PART_NUMBER, \n" ); // 0
        sql.append( "IP_FIRST_RECEIPT.PART_REVISION, \n" );
        sql.append( "IP_FIRST_RECEIPT.OPERATION_CODE, \n" );
        sql.append( "IP_FIRST_RECEIPT.FIRST_DATE, \n" );
        sql.append( "IP_FIRST_RECEIPT.FORCE_FI_ON_NEXT_R, \n" );
        sql.append( "IP_FIRST_RECEIPT.IP_FIRST_RECPT_ID, \n" );  // 5
        sql.append( "IP_FIRST_RECEIPT.BUSINESS_UNIT, \n" );
        sql.append( "IP_FIRST_RECEIPT.REVISION, \n" );
        sql.append( "IP_FIRST_RECEIPT.WHO_MODIFIED, \n" );
        sql.append( "IP_FIRST_RECEIPT.DATE_MODIFIED, \n" );
        sql.append( "IP_FIRST_RECEIPT.PART_TYPE, \n" );         // 10
        sql.append( "IP_FIRST_RECEIPT.FAI_TYPE, \n" );
        sql.append( "IP_FIRST_RECEIPT.REASON, \n" );
        sql.append( "IP_FIRST_RECEIPT.IPSN, \n" );
        sql.append( "IP_FIRST_RECEIPT.SERIAL_NUM, \n" );
        sql.append( "IP_FIRST_RECEIPT.REVIEWED_BY, \n" );       // 15
        sql.append( "IP_FIRST_RECEIPT.REVIEW_DATE, \n" );
        sql.append( "IP_FIRST_RECEIPT.FAI_ORG_CODE, \n" );
        sql.append( "IP_FIRST_RECEIPT.PO_NUMBER, \n" );
        sql.append( "IP_FIRST_RECEIPT.FAI_COMPLETE, \n" );
        sql.append( "IP_FIRST_RECEIPT.COMPLETED_BY, \n" );      // 20
        sql.append( "IP_FIRST_RECEIPT.DATE_COMPLETED, \n" );
        sql.append( "IP_FIRST_RECEIPT.HARD_COPY, \n" );
        sql.append( "IP_FIRST_RECEIPT.REASON_FOR_REACTIVATION, \n" );
        sql.append( "IP_FIRST_RECEIPT.ORIGINATING_BUSINESS_UNIT, \n" );
        sql.append( "IP_FIRST_RECEIPT.SUPERSEDED_PART_NUMBER, \n" );  // 25
        sql.append( "IP_FIRST_RECEIPT.SUPERSEDED_PART_REVISION, \n" );
        sql.append( "IP_FIRST_RECEIPT.FAI_SCOPE_MTSN, \n" );
        sql.append( "IP_FIRST_RECEIPT.FAI_SCOPE_ATTACH_GRP, \n" );
        sql.append( "IP_FIRST_RECEIPT.IS_FAI_SCOPE_TEXT_REVISED, \n" );
        sql.append( "IP_FIRST_RECEIPT.IS_FAI_ATTACHMENT_REVISED, \n" );  // 30
        sql.append( "IP_FIRST_RECEIPT.CONFIG_EFFECTIVE_DATE, \n" );
        sql.append( "IP_FIRST_RECEIPT.DESIGN_CHANGE, \n" );
        sql.append( "IP_FIRST_RECEIPT.MFG_SOURCES, \n" );
        sql.append( "IP_FIRST_RECEIPT.MFG_PROCESSES, \n" );
        sql.append( "IP_FIRST_RECEIPT.MFG_INSP_METHODS, \n" );     // 35
        sql.append( "IP_FIRST_RECEIPT.MFG_LOCATION, \n" );
        sql.append( "IP_FIRST_RECEIPT.TOOLING_MATERIALS, \n" );
        sql.append( "IP_FIRST_RECEIPT.NATURAL_MAN_MADE_EVENT, \n" );
        sql.append( "IP_FIRST_RECEIPT.PRODUCTION_LAPSE, \n" );
        sql.append( "IP_FIRST_RECEIPT.FAI_OTHER, \n" );              // 40
        sql.append( "IP_FIRST_RECEIPT.CUSTOMER_APPROVAL_REQ, \n" );
        sql.append( "IP_FIRST_RECEIPT.CUSTOMER_ENG_EVAL, \n" );
        sql.append( "IP_FIRST_RECEIPT.CUSTOMER_OVERSIGHT_REQ, \n" );
        sql.append( "IP_FIRST_RECEIPT.IP_FIRST_RECEIPT_PK, \n" );
        sql.append( "IP_RECORD.WORK_ORDER, \n" );                    // 45
        sql.append( "IP_RECORD.FACTORY_CODE, \n" );
        sql.append( "IP_RECORD.R_STATUS \n" );
        return sql.toString();
    }

    private FaiDTO buildFaiDTO ( Object[] item ) {
        FaiDTO dto = new FaiDTO();

        dto.setPartNumber( (String) item[0] );
        dto.setPartRevision( (String) item[1] );
        dto.setOperationCode( (String) item[2] );
        if ( item[3] != null ) {
            dto.setFirstDate( (Date) item[3] );
        }
        dto.setForceFiOnNextR( (String) item[4] );
        if ( item[5] != null ) {
            dto.setIpFirstRecptId( ( (BigDecimal) item[5] ).longValueExact() );
        }
        dto.setBusinessUnit( (String) item[6] );
        if ( item[7] != null ) {
            dto.setRevision( ( (BigDecimal) item[7] ).longValueExact() );
        }
        dto.setWhoModified( (String) item[8] );
        if ( item[9] != null ) {
            dto.setDateModified( (Date) item[9] );
        }
        dto.setPartType( (String) item[10] );
        dto.setFaiType( (String) item[11] );
        dto.setReason( (String) item[12] );
        if ( item[13] != null ) {
            dto.setIpsn( ( (BigDecimal) item[13] ).longValueExact() );
        }
        dto.setSerialNum( (String) item[14] );
        dto.setReviewedBy( (String) item[15] );
        if ( item[16] != null ) {
            dto.setReviewDate( (Date) item[16] );
        }
        dto.setFaiOrgCode( (String) item[17] );
        dto.setPoNumber( (String) item[18] );
        dto.setFaiComplete( (String) item[19] );
        dto.setCompletedBy( (String) item[20] );
        if ( item[21] != null ) {
            dto.setDateCompleted( (Date) item[21] );
        }
        dto.setHardCopy( (String) item[22] );
        dto.setReasonForReactivation( (String) item[23] );
        dto.setOriginatingBusinessUnit( (String) item[24] );
        dto.setSupersededPartNumber( (String) item[25] );
        dto.setSupersededPartRevision( (String) item[26] );
        if ( item[27] != null ) {
            dto.setFaiScopeMtsn( ( (BigDecimal) item[27] ).longValueExact() );
        }
        if ( item[28] != null ) {
            dto.setFaiScopeAttachGrp( ( (BigDecimal) item[28] ).longValueExact() );
        }
        dto.setIsFaiScopeTextRevised( (String) item[29] );
        dto.setIsFaiAttachmentRevised( (String) item[30] );
        if ( item[31] != null ) {
            dto.setConfigEffectiveDate( (Date) item[31] );
        }
        dto.setDesignChange( (String) item[32] );
        dto.setMfgSources( (String) item[33] );
        dto.setMfgProcesses( (String) item[34] );
        dto.setMfgInspMethods( (String) item[35] );
        dto.setMfgLocation( (String) item[36] );
        dto.setToolingMaterials( (String) item[37] );
        dto.setNaturalManMadeEvent( (String) item[38] );
        dto.setProductionLapse( (String) item[39] );
        dto.setFaiOther( (String) item[40] );
        dto.setCustomerApprovalReq( (String) item[41] );
        dto.setCustomerEngEval( (String) item[42] );
        dto.setCustomerOversightReq( (String) item[43] );
        if ( item[44] != null ) {
            dto.setIpFirstReceiptPk( ( (BigDecimal) item[44] ).longValueExact() );
        }
        dto.setWorkOrder( (String) item[45] );
        dto.setFactoryCode( (String) item[46] );
        dto.setrStatus( (String) item[47] );
        return dto;
    }

    public List<FaiDTO> queryFai ( List<String> buList, List<String> criteria, Map<String, Object> values ) {
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( faiDtoSelect() );
        sql.append( "FROM IP_FIRST_RECEIPT \n" );
        sql.append( "LEFT JOIN IP_RECORD ON IP_RECORD.BUSINESS_UNIT = IP_FIRST_RECEIPT.BUSINESS_UNIT \n" );
        sql.append( "      AND IP_RECORD.IPSN = IP_FIRST_RECEIPT.IPSN \n" );
        sql.append( "WHERE IP_FIRST_RECEIPT.BUSINESS_UNIT IN ( :bus ) \n " );

        for ( String item : criteria ) {
            sql.append( "AND " );
            sql.append( item );
            sql.append( " \n" );
        }

        logger.debug( "queryFai: " + sql.toString() );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList( "bus", buList );

        Iterator it = values.entrySet().iterator();
        while ( it.hasNext() ) {
            Map.Entry pair = (Map.Entry)it.next();
            query.setParameter( (String)pair.getKey(), pair.getValue() );
        }

        List<FaiDTO> list = new ArrayList<>();

        List<Object[]> result = query.list();
        for ( Object[] item : result ) {
            FaiDTO dto = buildFaiDTO( item );
            list.add( dto );
        }
        return list;
    }

    // This method saves the Ip Criteria and it's history record for maintenance screen
    public void saveIpCriteriaAndHist ( IpCriteria ipCriteria , boolean isNewRecord, Long instMtsnForHist, Long reviewMtsnForHist) throws Exception {
        ZNextId zNextIdIpCrit = null;

        if (isNewRecord) {
            zNextIdIpCrit = getNext("IP_CRITERIA", ipCriteria.getBusinessUnit(), "CRIT_SN");
            ipCriteria.setCritSn(zNextIdIpCrit.getNextId());
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            IpCriteriaHist ipResultHist = new IpCriteriaHist();
            PropertyHelper.copyProperties( ipCriteria, ipResultHist, PropertyHelper.getNullPropertyNames( ipCriteria ) );

            ipResultHist.setInstMtsn(instMtsnForHist);
            ipResultHist.setReviewCommentsMtsn(reviewMtsnForHist);
            session.save( ipResultHist );

            session.saveOrUpdate( ipCriteria );

            saveRequiredToolList(session, ipCriteria);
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

    public List<IpCriteriaHist> getIpCriteriaHistory (long critSn, String businessUnit) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "critRev"));
        List<IpCriteriaHist> critAuditTrailList = queryList(IpCriteriaHist.class, conditions, orders);
        return critAuditTrailList;
    }

    public CriteriaUsageListResponseDTO getIpCriteriaUsage(List<String> businessUnitList, String critCode, long critSn){
        StringBuilder sb = new StringBuilder( 256 );

        sb.append( "SELECT DISTINCT ip_record.IPSN,\n" +
        "                ip_record.WORK_ORDER,\n" +
        "                ip_record.DATE_COMPLETED,\n" +
        "                ip_record.DATE_INSP,\n" +
        "                ip_record.PART_NUMBER,\n" +
        "                ip_record.OPERATION_CODE,\n" +
        "                ip_record.BUSINESS_UNIT,\n" +
        "                ip_result.CRIT_CODE,\n" +
        "                ip_result.CRIT_REV\n" +
        "  FROM ip_record, IP_RESULT\n" +
        " WHERE     ip_record.IPSN = IP_RESULT.IPSN\n" +
        "       AND ip_record.BUSINESS_UNIT = IP_RESULT.BUSINESS_UNIT\n" +
        "       AND IP_RESULT.crit_code = :critCode \n" +
        "       AND IP_RESULT.crit_sn = :critSn \n" +
        "       AND (IP_RESULT.BUSINESS_UNIT IN (:businessUnitList))" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "businessUnitList", businessUnitList );
        query.setParameter( "critCode", critCode );
        query.setParameter( "critSn", critSn );

        List<Object[]> queryList = query.list();
        CriteriaUsageListResponseDTO response = new CriteriaUsageListResponseDTO();
        List<CriteriaUsageDTO> critUsageList = new ArrayList<>();
        for(Object[] element: queryList){
            CriteriaUsageDTO record = new CriteriaUsageDTO(element);
            critUsageList.add(record);
        }
        response.setCriteriaUsageList(critUsageList);
        return response;
    }

    public List<IpCommCritHist> getIpCommonCriteriaHistoryList (String critCode, String businessUnit) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "critRev"));

        List<IpCommCritHist> critAuditTrailList = queryList(IpCommCritHist.class, conditions, orders);
        return critAuditTrailList;
    }

    public IpCommCritHist getIpCommonCriteriaHistory (String critCode, String businessUnit, Long critRev) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));

        List<IpCommCritHist> critAuditTrailList = queryList(IpCommCritHist.class, conditions);
        return critAuditTrailList.isEmpty() ? null : critAuditTrailList.get(0);
    }

    public IpCriteriaHist getIpCriteriaHistory(long critSn, Long critRev, String businessUnit) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        return querySingle(IpCriteriaHist.class, conditions);

    }
        
    public IpCriteria getIpCriteriaByCritSn(long critSn, String businessUnit) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        IpCriteria critRecord = querySingle(IpCriteria.class, conditions);
        return critRecord;
    }

    public void deleteIpCriteria ( IpCriteria ipCriteria ) throws Exception {
        if ( ipCriteria != null ) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout( 1000 );
                session.delete( ipCriteria );
                tx.commit();
                session.close();
            } catch ( IllegalArgumentException iae ) {
                tx.rollback();
                session.close();
                Exception exception = new Exception( iae );
                throw exception;
            }
        }
    }

    // This method saves the Ip Criteria and it's history record for maintenance screen
    public void saveIpCommonCriteriaAndHist ( IpCommCrit ipCommonCriteria, List<IpCritRequiredTools> requiredToolList, Long instMtsnForHist, Long reviewMtsnForHist, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            IpCommCritHist ipResultHist = new IpCommCritHist();
            PropertyHelper.copyProperties( ipCommonCriteria, ipResultHist, PropertyHelper.getNullPropertyNames( ipCommonCriteria ) );

            ipResultHist.setInstMtsn(instMtsnForHist);
            ipResultHist.setReviewCommentsMtsn(reviewMtsnForHist);

            if(isNew){
                session.save( ipCommonCriteria );
            }
            else{
                session.update( ipCommonCriteria );
            }
            session.save( ipResultHist );
            if (requiredToolList != null) {
                for (IpCritRequiredTools item : requiredToolList) {
                    item.setCritCode(ipCommonCriteria.getCritCode());
                    item.setCritSn(0);
                    item.setCritRev(ipCommonCriteria.getCritRev());
                    item.setBusinessUnit(ipCommonCriteria.getBusinessUnit());
                    session.save(item);
                }
            }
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

    public IpCommCrit getIpCommonCriteriaByCritCode(String critCode, String businessUnit) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        IpCommCrit critRecord = querySingle(IpCommCrit.class, conditions);
        return critRecord;
    }

    public void deleteIpCommonCriteria ( IpCommCrit ipCommonCriteria, List<IpCritRequiredTools> ipCritRequiredTools) throws Exception {
        if ( ipCommonCriteria != null ) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout( 1000 );
                session.delete( ipCommonCriteria );
                StringBuilder sb = new StringBuilder( 256 );

                if (!isNull(ipCritRequiredTools) && !ipCritRequiredTools.isEmpty()) {
                    for(IpCritRequiredTools ipCritRequiredTool : ipCritRequiredTools) {
                        session.delete(ipCritRequiredTool);
                    }
                }

                tx.commit();
                session.close();
            } catch ( IllegalArgumentException iae ) {
                tx.rollback();
                session.close();
                Exception exception = new Exception( iae );
                throw exception;
            }
        }
    }

    public IpCriteria getIpCriteria(long critSn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getIpCriteria(session, critSn, busUnit);
    }

    public IpCriteria getIpCriteria(Session session, long critSn, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpCriteria> criteria = builder.createQuery(IpCriteria.class);
        Root<IpCriteria> root = criteria.from(IpCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critSn"), critSn)
//                builder.equal(root.get("RStatus"), "A")
        );
        List<IpCriteria> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    public Map<Long, List<IPInspectRecord>> queryIpListPagination(List<String> buList, QueryOptionsDTO qOptions, String rStatus,
                                                                  Map<String, String> loadOptions, Boolean exportingData,
                                                                  String loginId, Boolean showTrace) {
        Session session = sessionFactory.getCurrentSession();
        String compositeKeyExpression = getCompositeKeyExpression(showTrace);
        Map<Long, List<IPInspectRecord>> resultMap = new HashMap<>();
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";

        List<SelectDTO> selects = qOptions.getSelects();

        if (CollectionUtils.isNotEmpty(selects)) {
            paginationUtilDAO.updateEnumWithCustomFields(selects);
        }

        if(loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        Map<String, Object> filterParams = new HashMap<>();
        if (loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = InspectionRecordColumns.toMap();
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(loadOptions.get("filter"), columnMapping);
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
            filterString = filterString.replace("#compositeKey", compositeKeyExpression);
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        StringBuilder sql = new StringBuilder(4096);
        sql.append("With  ");
        CteQueryResponseDTO businessUnitsCte = paginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        sql.append(businessUnitsCte.getQueryString() + ",");
        CteQueryResponseDTO countryCodesByLoginIdCte = PaginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodesByLoginId", lockString);
        sql.append(countryCodesByLoginIdCte.getQueryString() + ",");
        CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "IP_RECORD", "PART_NUMBER", false, businessUnitsCte.getCteName());
        sql.append(itemMasterCte.getQueryString() + ",");
        CteQueryResponseDTO securityGroupCte = paginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString);
        sql.append(securityGroupCte.getQueryString() + ",");
        CteQueryResponseDTO exportControlActiveCte = paginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);
        sql.append(exportControlActiveCte.getQueryString() + ",");
        CteQueryResponseDTO exportLicenseCte = paginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCte.getCteName());
        sql.append(exportLicenseCte.getQueryString() + ",");
        CteQueryResponseDTO initialInspectionListCTE = getBaseSelectionInspectionListCTE("InitialIpListCTE", lockString, qOptions, rStatus, filterString, compositeKeyExpression);
        sql.append(initialInspectionListCTE.getQueryString() + ",");

        CteQueryResponseDTO exportUnrestrictedInspectionListCte = getInspectionListAfterFilteringExportUnrestrictedCTE(lockString, initialInspectionListCTE.getCteName(), itemMasterCte.getCteName(), exportControlActiveCte.getCteName(),
                securityGroupCte.getCteName(), countryCodesByLoginIdCte.getCteName(), exportLicenseCte.getCteName());

        sql.append(exportUnrestrictedInspectionListCte.getQueryString() + "\n");

        final String queryAlias = "PR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString(exportUnrestrictedInspectionListCte.getCteName(), queryAlias));

        if (isListNullOrEmpty(sortOptions)) {
            sql.append(" ORDER BY " + queryAlias + ".IP_RECORD_PK DESC \n");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = InspectionRecordColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "PR", i == 0));
                sql.append("\n");
            }
        }

        if(exportingData != null && !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        logger.debug("queryIpList: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());


        query.setParameter("busUnit", buList.get(0));
        query.setParameter("businessUnit", buList.get(0));
        query.setParameterList("buList", buList);

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        query.setParameter("loginId", loginId);
        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        List<Object[]> queryResponse = query.list();
        List<IPInspectRecord> records = new ArrayList<>();
        for(Object item[] : queryResponse) {
            IPInspectRecord newRec = arrayToIPInspectRecord( item, selects, showTrace );
            records.add( newRec );
        }

        totalCount = records.size() > 0 ? records.get(0).getTotalCount() : 0;
        resultMap.put(totalCount, records);
        return resultMap;
    }

    public CteQueryResponseDTO getBaseSelectionInspectionListCTE(String cteName, String lockString, QueryOptionsDTO qOptions,
                                                                 String rStatus, String filterString, String compositeKeyExpression
    ) {

        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");

        ipInspectSelect( sql );
        sql.append( ", \n" );
        sql.append(compositeKeyExpression).append(" AS compositeKey \n");

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append( "FROM IP_RECORD " + lockString + " \n" );
        sql.append( "LEFT JOIN G_ITEM_MASTER " + lockString + " ON G_ITEM_MASTER.PART_NUMBER = IP_RECORD.PART_NUMBER \n" );
        sql.append( "                        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append( "LEFT JOIN G_PART_CRITICALITY " + lockString + " ON G_PART_CRITICALITY.PART_CRITICALITY_CODE = IP_RECORD.PART_CRITICALITY_CODE \n" );
        sql.append( "                        AND G_PART_CRITICALITY.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append( "LEFT JOIN G_PROJECT " + lockString + " ON G_PROJECT.PROJECT = IP_RECORD.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append( "LEFT JOIN G_CUSTOMER " + lockString + " ON (G_CUSTOMER.CUSTOMER_NUMBER = IP_RECORD.CUSTOMER_NUMBER) \n");
        sql.append( "                        AND (G_CUSTOMER.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT) \n");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }

        sql.append( "WHERE IP_RECORD.BUSINESS_UNIT = :busUnit \n" );
        if (!isNullorEmpty(rStatus) && ("I").equals(rStatus)) {
            sql.append( "AND IP_RECORD.R_STATUS = 'I' \n" );
        } else {
            sql.append( "AND IP_RECORD.R_STATUS = 'A' \n" );
        }

        //38313 - Find out if query criterias has IPSN number
        boolean hasIpsn = false;
        for(String crit : qOptions.getCriteria()) {
            if(crit.contains("IP_RECORD.IPSN =")) {
                sql.append("AND \n");
                hasIpsn = true;
                break;
            }
        }

        for(String crit : qOptions.getCriteria()) {
            if(hasIpsn) {
                //38313 - If querying by IPSN then ignore all other criteria except Project Control criteria
                if(crit.contains("IP_RECORD.IPSN =") || crit.contains("IP_RECORD.PROJECT IN") ) {
                    crit = crit.replace("AND IP_RECORD.IPSN =", "IP_RECORD.IPSN =");
                    crit = crit.replace("OR IP_RECORD.IPSN =", "IP_RECORD.IPSN =");
                    sql.append(crit);
                    sql.append("\n");
                }
            } else {
                sql.append(crit);
                sql.append("\n");
            }
        }

        if(!filterString.isEmpty()){
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    public CteQueryResponseDTO getInspectionListAfterFilteringExportUnrestrictedCTE(String lockString, String ipListResultCte,
                                                                            String itemMasterInfoCte, String exportControlActiveCte, String securityGroupCte, String countryCodesByLoginIdCte, String exportLicenseCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "InspectionListAfterFilteringExportUnrestrictedCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT ipRecord.* \n");
        sql.append("    FROM " + ipListResultCte + " ipRecord " + lockString + "\n");
        sql.append("    LEFT JOIN " + itemMasterInfoCte + " IMI " + lockString + " ON (ipRecord.PART_NUMBER = IMI.PART_NUMBER) \n");
        sql.append("    CROSS APPLY " + exportControlActiveCte + " ECA " + lockString + " \n");
        sql.append("    WHERE  1 = 1 \n");
        // apply export control and proprietary logic
        sql.append(" AND " + exportLicenseDAO.filterExportUnrestrictedQueryString(lockString, "IMI",
                exportControlActiveCte, securityGroupCte, countryCodesByLoginIdCte, exportLicenseCte));
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    @Transactional
    public IpSampLevel getIpSampLevel(Long masterPk, String planCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getIpSampLevel(session, masterPk, planCode, busUnit);
    }

    public IpSampLevel getIpSampLevel(Session session, Long masterPk, String planCode, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit,"ipSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode,"ipSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipMasterPk", masterPk,"ipSampLevelId"));
        IpSampLevel response = querySingle(session, IpSampLevel.class, conditions);

        return response;
    }

    @Transactional
    public IpMaster getIpMasterRecord(String partNumber, String operationCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getIpMasterRecord(session, partNumber, operationCode, busUnit);
    }

    public IpMaster getIpMasterRecord(Session session, String partNumber, String operationCode, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        IpMaster response = querySingle(IpMaster.class, conditions);

        return response;
    }

    @Transactional
    public List<IpRecord> getInspectionRecordsByDpmSn(long dpmSn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dpmSn", dpmSn));
        List<IpRecord> responseList = queryList(IpRecord.class, conditions);

        return responseList;
    }

    @Transactional
    public List<IpRecord> getIpRecordsWithLinedNcQty(IpFirstPassYieldReportRequestDTO req, Date toDate) {
        List<IpRecord> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT IP.PART_NUMBER , ");
        sql.append(" IP.OPERATION_CODE , ");
        sql.append(" IP.WORK_CENTER , ");
        sql.append(" IP.LOCATION , ");
        sql.append(" IP.FACTORY_CODE , ");
        sql.append(" IP.PROCESS_CODE , ");
        sql.append(" IP.PROJECT , ");
        sql.append(" IP.DATE_COMPLETED , ");
        sql.append(" IP.LOT_QTY , ");
        sql.append(" IP.QTY_MRB , ");
        sql.append(" ( SELECT SUM(NC_QTY_NC) FROM NONCONFORM ");
        sql.append("   WHERE BUSINESS_UNIT = IP.BUSINESS_UNIT ");
        sql.append("   AND MOD_LINK_FROM = 'IP' ");
        sql.append("   AND MOD_LINK_SN = IP.IPSN ");
        sql.append("   AND NC_STATUS = 'CLS' ");
        sql.append(" ) linkedNcQty ");
        sql.append(" FROM IP_RECORD IP ");
        sql.append(" WHERE IP.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND IP.R_STATUS = :rStatus ");
        sql.append(" AND IP.INSP_STATUS = :inspStatus ");
        sql.append(" AND IP.REINSPECT = :reInspect ");

        if(!isNullorEmpty(req.getWorkOrder())) {
            sql.append(" AND IP.WORK_ORDER = :workOrder ");
        }
        if(!isNullorEmpty(req.getPartNumber())) {
            sql.append(" AND IP.PART_NUMBER = :partNumber ");
        }
        if(!isNullorEmpty(req.getOperationCode())) {
            sql.append(" AND IP.OPERATION_CODE = :operationCode ");
        }
        if(!isNullorEmpty(req.getFactoryCode())) {
            sql.append(" AND IP.FACTORY_CODE = :factoryCode ");
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            sql.append(" AND IP.WORK_CENTER = :workCenter ");
        }
        if(!isNullorEmpty(req.getCommodityCode())) {
            sql.append(" AND IP.COMM_REF_NUM = :commRefNum ");
        }
        if(!isNullorEmpty(req.getPartGroup())) {
            sql.append(" AND IP.PART_GROUP = :partGroup ");
        }
        if(!isNullorEmpty(req.getProject())) {
            sql.append(" AND IP.PROJECT = :project ");
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            sql.append(" AND IP.LOCATION = :location ");
        }
        if(!isNullorEmpty(req.getProgramCode())) {
            sql.append(" AND IP.PROGRAM_CODE = :programCode ");
        }
        sql.append(" AND IP.DATE_COMPLETED >= :fromDate ");
        sql.append(" AND IP.DATE_COMPLETED <= :toDate ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameter("rStatus", "A");
        query.setParameter("inspStatus", "C");
        query.setParameter("reInspect", "F");
        if(!isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if(!isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if(!isNullorEmpty(req.getOperationCode())) {
            query.setParameter("operationCode", req.getOperationCode());
        }
        if(!isNullorEmpty(req.getFactoryCode())) {
            query.setParameter("factoryCode", req.getFactoryCode());
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
        if(!isNullorEmpty(req.getCommodityCode())) {
            query.setParameter("commRefNum", req.getCommodityCode());
        }
        if(!isNullorEmpty(req.getPartGroup())) {
            query.setParameter("partGroup", req.getPartGroup());
        }
        if(!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            query.setParameter("location", req.getLocationCode());
        }
        if(!isNullorEmpty(req.getProgramCode())) {
            query.setParameter("programCode", req.getProgramCode());
        }
        query.setParameter("fromDate", req.getDateFrom());
        query.setParameter("toDate", toDate);

        List<Object[]> ipRecordList = query.list();
        for(Object[] ipRecordObject : ipRecordList) {
            int index = 0;
            IpRecord ipRecord = new IpRecord();
            ipRecord.setPartNumber((String) ipRecordObject[index++]);
            ipRecord.setOperationCode((String) ipRecordObject[index++]);
            ipRecord.setWorkCenter((String) ipRecordObject[index++]);
            ipRecord.setLocation((String) ipRecordObject[index++]);
            ipRecord.setFactoryCode((String) ipRecordObject[index++]);
            ipRecord.setProcessCode((String) ipRecordObject[index++]);
            ipRecord.setProject((String) ipRecordObject[index++]);
            ipRecord.setDateCompleted((Date) ipRecordObject[index++]);
            ipRecord.setLotQty((BigDecimal) ipRecordObject[index++]);
            BigDecimal qtyMrb = ipRecordObject[index] == null ? BigDecimal.ZERO : (BigDecimal) ipRecordObject[index];
            index++;
            BigDecimal linkedNcQty = ipRecordObject[index] == null ? BigDecimal.ZERO : (BigDecimal) ipRecordObject[index];
            ipRecord.setQtyMrb(qtyMrb.add(linkedNcQty));
            response.add(ipRecord);
        }
        return response;
    }

    public SnSetup getIpSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT * FROM SN_SETUP WHERE SNSETUP_SN = ");
        sb.append(" (SELECT MAX(SNSETUP_SN) FROM SN_SETUP WHERE (BUSINESS_UNIT = :businessUnit )) AND (BUSINESS_UNIT =  :businessUnit )");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("businessUnit", businessUnit);
        SnSetup response = (SnSetup) query.uniqueResult();
        return response;
    }

    public List<IpTraceableHistoryResponseDTO> getIpTraceableHistoryList(String workOrder, String serialNumber, String partNumber, List<String> businessUnitList){
        List<IpTraceableHistoryResponseDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(3000);
        sql.append( "SELECT ");
        sql.append( "SN_TRANS_HIST.CONCATENATED_UID, ");
        sql.append( "SN_TRANS_HIST.DATE_CODE, ");
        sql.append( "SN_TRANS_HIST.HEAT_CODE, ");
        sql.append( "SN_TRANS_HIST.LOT_CODE, ");
        sql.append( "SN_TRANS_HIST.OPERATOR, ");
        sql.append( "SN_TRANS_HIST.PART_NUMBER, ");
        sql.append( "SN_TRANS_HIST.REVISION, ");
        sql.append( "SN_TRANS_HIST.STEP_ORDER, ");
        sql.append( "SN_TRANS_HIST.STORED_UID, ");
        sql.append( "SN_TRANS_HIST.WORK_CENTER, ");
        sql.append( "SN_TRANS_HIST.WORK_ORDER, ");
        sql.append( "SN_TRANS_HIST.NCNUMBER, ");
        sql.append( "SN_TRANS_HIST.OPERATION, ");
        sql.append( "SN_TRANS_HIST.PART_REV, ");
        sql.append( "SN_TRANS_HIST.DEFECTNUM, ");
        sql.append( "SN_TRANS_HIST.STEP_ORDER_SUB, ");
        sql.append( "SN_TRANS_HIST.WHO_MODIFIED, ");
        sql.append( "SN_TRANS_HIST.DATE_MODIFIED, ");
        sql.append( "SN_TRANS_HIST.OPDATETIME, ");
        sql.append( "SN_TRANS_HIST.COMPONENT, ");
        sql.append( "SN_TRANS_HIST.COMPVEND, ");
        sql.append( "SN_TRANS_HIST.DEFECT_QTY, ");
        sql.append( "SN_TRANS_HIST.SERIALNUM, ");
        sql.append( "SN_TRANS_HIST.IS_TEXT_REVISED, ");
        sql.append( "SN_TRANS_HIST.RETEST_INSP, ");
        sql.append( "SN_TRANS_HIST.PREV_WORK_ORDER, ");
        sql.append( "SN_TRANS_HIST.OPERRESP, ");
        sql.append( "SN_TRANS_HIST.IS_ATTACHMENT_REVISED, ");
        sql.append( "SN_TRANS_HIST.SN_TRANS_HIST_PK, ");
        sql.append( "SN_TRANS_HIST.TRANS_HIST_MTSN, ");
        sql.append( "SN_TRANS_HIST.ATTACHMENT_GRP, ");
        sql.append( "SN_TRANS_HIST.NCSN, ");
        sql.append( "SN_TRANS_HIST.BUSINESS_UNIT, ");
        sql.append( "IP_RECORD.IPSN, ");
        sql.append( "NCLINE_D.REFERENCE_DESIGNATOR, ");
        sql.append( "IP_TIME.DURATION ");
        sql.append( "FROM SN_TRANS_HIST ");
        sql.append( "LEFT JOIN IP_RECORD ");
        sql.append( "ON (IP_RECORD.WORK_ORDER = SN_TRANS_HIST.WORK_ORDER AND IP_RECORD.PART_NUMBER = SN_TRANS_HIST.PART_NUMBER AND IP_RECORD.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append( "LEFT JOIN NCLINE_D ");
        sql.append( "ON (NCLINE_D.NCSN = SN_TRANS_HIST.NCSN AND NCLINE_D.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append( "LEFT JOIN IP_TIME ");
        sql.append( "ON (IP_TIME.IPSN = IP_RECORD.IPSN AND IP_TIME.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append( "WHERE  ");
        sql.append( "SN_TRANS_HIST.R_STATUS = 'A' ");
        if(!isNullorEmpty(workOrder)) {
            sql.append( "AND SN_TRANS_HIST.WORK_ORDER = :workOrder  ");
        }
        if(!isNullorEmpty(serialNumber)) {
            sql.append( "AND SN_TRANS_HIST.SERIALNUM = :serialNumber  ");
        }
        if(!isNullorEmpty(partNumber)) {
            sql.append( "AND SN_TRANS_HIST.PART_NUMBER = :partNumber ");
        }
        sql.append( "AND SN_TRANS_HIST.BUSINESS_UNIT IN (:businessUnitList) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if ( !isNullorEmpty( workOrder ) ) {
            query.setParameter( "workOrder", workOrder );
        }
        if ( !isNullorEmpty( serialNumber ) ) {
            query.setParameter( "serialNumber", serialNumber );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber );
        }
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> records = query.list();
        for(Object[] record : records){
            response.add(new IpTraceableHistoryResponseDTO(record));
        }
        return response;
    }

    public List<IpCritRequiredTools> getIpCriteriaReqToolList(String critCode, long critRev, long critSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<IpCritRequiredTools> response = queryList(IpCritRequiredTools.class, conditions);
        return response;
    }

    public GetIpCriteriaHistAuditTrailResponseDTO getSpecificCriteriaForImport ( IpSpecificCriteriaRequestDTO request, List<String> buList, String dfltKeyValue) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "SELECT * \n" );
        sb.append( "FROM IP_CRITERIA_HIST WHERE CRIT_STATUS = 'A'\n" );
	    sb.append( "AND (CRIT_CODE = :critCode)\n" );
	    sb.append( "AND CRIT_REV = \n" );
        sb.append( "(SELECT MAX(CRIT_REV) \n" );
        sb.append( "FROM IP_CRITERIA_HIST B \n" );
        sb.append( "WHERE B.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN \n" );
        sb.append( "AND B.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT \n" );
        sb.append( "AND B.CRIT_STATUS = 'A') \n" );
        sb.append( "AND EXISTS \n" );
        sb.append( "(SELECT CRIT_SN \n" );
        sb.append( "FROM IP_CRITERIA C \n" );
        sb.append( "WHERE C.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN \n" );
        sb.append( "AND C.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT ) \n" );

        if ( !isNullorEmpty( request.getOperationCode() ) ) {
            sb.append( "         AND ((OPERATION_CODE = :operationCode) or (OPERATION_CODE = :dflt))\n" );
        }
        if ( !isNullorEmpty( request.getPartNumber() ) ) {
            sb.append( "         AND ((PART_NUMBER = :partNumber) or (PART_NUMBER = :dflt))\n" );
        }
        if ( !isNullorEmpty( request.getPartRevision() ) ) {
            sb.append( "         AND (PART_REVISION = :partRevision)\n" );
        }
        if ( !isNullorEmpty( request.getProcessCode() ) ) {
            sb.append( "         AND ((PROCESS_CODE = :processCode) or (PROCESS_CODE = :dflt))\n" );
        }
        if ( !isNullorEmpty( request.getCustomer() ) ) {
            sb.append( "         AND ((CUSTOMER_NUMBER = :customerNumber) or (CUSTOMER_NUMBER = :dflt))\n" );
        }
        sb.append( "         AND (BUSINESS_UNIT IN (:buList))\n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpCriteriaHist.class );

        query.setParameterList( "buList", buList );
	    query.setParameter( "critCode", request.getCritCode() );
        if ( !isNullorEmpty( request.getOperationCode() ) ) {
            query.setParameter( "operationCode", request.getOperationCode() );
            query.setParameter( "dflt", dfltKeyValue );
        }
        if ( !isNullorEmpty( request.getPartNumber() ) ) {
            query.setParameter( "partNumber", request.getPartNumber() );
            query.setParameter( "dflt", dfltKeyValue );
        }
        if ( !isNullorEmpty( request.getPartRevision() ) ) {
            query.setParameter( "partRevision", request.getPartRevision() );
        }
        if ( !isNullorEmpty( request.getCustomer() ) ) {
            query.setParameter( "customerNumber", request.getCustomer() );
            query.setParameter( "dflt", dfltKeyValue );
        }
        if ( !isNullorEmpty( request.getProcessCode() ) ) {
            query.setParameter( "processCode", request.getProcessCode() );
            query.setParameter( "dflt", dfltKeyValue );
        }
        GetIpCriteriaHistAuditTrailResponseDTO response = new GetIpCriteriaHistAuditTrailResponseDTO();
        List<IpCriteriaHist> ipCritListHist = query.list();
        response.setIpCriteriaHistList(ipCritListHist);

        return response;
    }

    public IpNumResult getIpNumResultForImport ( IpNumResult request) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "SELECT * \n" );
        sb.append( "FROM IP_NUM_RESULT WHERE R_STATUS = 'A'\n" );
	sb.append( "AND (CRIT_CODE = :critCode)\n" );
	sb.append( "AND CRIT_TYPE = 'S'\n" );
        sb.append( "AND (IPSN = :ipsn)\n" );

        if ( request.getCritSn() != null ) {
            sb.append( "AND (CRIT_SN = :critSn)\n" );
        }
        if ( !isNullorEmpty( request.getSerialNum() ) ) {
            sb.append( "AND (SERIAL_NUM = :serialNum)\n" );
        }
        if ( !isNullorEmpty( request.getPiece() ) ) {
            sb.append( "AND (PIECE = :piece)\n" );
        }
        if ( !isNullorEmpty( request.getMeasurementType() ) ) {
            sb.append( "AND (MEASUREMENT_TYPE = :measurementType)\n" );
        }
        sb.append( "AND (BUSINESS_UNIT = :businessUnit)\n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpNumResult.class );

        query.setParameter( "businessUnit", request.getBusinessUnit() );
	query.setParameter( "critCode", request.getCritCode() );
        query.setParameter( "ipsn", request.getIpsn() );
        if ( request.getCritSn() != null ) {
            query.setParameter( "critSn", request.getCritSn() );
        }
        if ( !isNullorEmpty( request.getSerialNum() ) ) {
            query.setParameter( "serialNum", request.getSerialNum() );
        }
        if ( !isNullorEmpty( request.getPiece() ) ) {
            query.setParameter( "piece", request.getPiece() );
        }
        if ( !isNullorEmpty( request.getMeasurementType() ) ) {
            query.setParameter( "measurementType", request.getMeasurementType() );
        }
        IpNumResult response = (IpNumResult) query.uniqueResult();

        return response;
    }

    public IpNumCustDataCalcHist saveIpNumCustDataCalcHist(IpNumCustDataCalcHist ipNumCustDataCalcHist, String customDataCalc) {
        Session session = sessionFactory.getCurrentSession();
        Clob clob = session.getLobHelper().createClob(customDataCalc);
        ipNumCustDataCalcHist.setCustomDataCalc(clob);
        boolean success = saveOrUpdate(ipNumCustDataCalcHist);
        if(success) {
            return ipNumCustDataCalcHist;
        } else {
            return null;
        }
    }
    public IpNumCustDataCalcHist getLatestRevisionIpNumCustDataCalcHistByIpNumResultFk(long ipNumResultFk) {
        Session session = sessionFactory.getCurrentSession();
        return getLatestRevisionIpNumCustDataCalcHistByIpNumResultFk(session, ipNumResultFk);
    }

    public IpNumCustDataCalcHist getLatestRevisionIpNumCustDataCalcHistByIpNumResultFk(Session session, long ipNumResultFk) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT A.* \n");
        sql.append(" FROM IP_NUM_CUST_DATA_CALC_HIST A\n");
        sql.append(" INNER JOIN (SELECT MAX(REVISION) AS MAX_REV\n");
        sql.append(" FROM IP_NUM_CUST_DATA_CALC_HIST\n");
        sql.append(" WHERE IP_NUM_RESULT_FK = :ipNumResultFk) B\n");
        sql.append(" ON A.REVISION = B.MAX_REV\n");
        sql.append(" WHERE A.IP_NUM_RESULT_FK = :ipNumResultFk\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(IpNumCustDataCalcHist.class);

        query.setParameter("ipNumResultFk", ipNumResultFk);

        IpNumCustDataCalcHist response = (IpNumCustDataCalcHist) query.uniqueResult();

        return response;
    }

    public List<IpRecord> getIpRecords(List<Long> ipsnList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "ipsn", ipsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(IpRecord.class, conditions, orders);
    }

    public List<IpResultToolUsageDTO> getIpResultToolUsageList(long ipsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT  ");
        sql.append("IPT.CRIT_SN, ");
        sql.append("IPT.CRIT_CODE, ");
        sql.append("IPT.DATE_USED, ");
        sql.append("IC.CRIT_DESC ,");
        sql.append("IPT.TOOL_NUM, ");
        sql.append("AI.FIRSTNAME, ");
        sql.append("AI.LASTNAME, ");
        sql.append("GM.TOOL_NUM_DESC, ");
        sql.append("GM.LAST_CAL_DATE, ");
        sql.append("GM.CAL_DUE_DATE, ");
        sql.append("GTC.GTSN ");
        sql.append(" FROM IP_RESULT_TOOL_USAGE IPT ");
        sql.append(" LEFT JOIN GT_MASTER GM ON IPT.TOOL_NUM = GM.TOOL_NUM AND IPT.BUSINESS_UNIT = GM.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN AC_IDS AI ON AI.LOGINID = IPT.LOGINID ");
        sql.append(" LEFT JOIN GT_CAL_RECORD GTC ON IPT.TOOL_NUM = GTC.TOOL_NUM AND GTC.CAL_COMPLETE = 'T' ");
        sql.append(" LEFT JOIN IP_CRITERIA IC ON IC.CRIT_SN = IPT.CRIT_SN AND IC.BUSINESS_UNIT = IPT.BUSINESS_UNIT ");
        sql.append(" WHERE IPT.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND IPT.IPSN = :ipsn ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("ipsn", ipsn);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();

        List<IpResultToolUsageDTO> toolUsageList = new ArrayList<>();
        for(Object[] result : queryResult) {

            IpResultToolUsageDTO dto = new IpResultToolUsageDTO();

            int index = 0 ;

            if (result[index] != null) {
                dto.setCritsn(((BigDecimal) result[index]).longValue());
            }
            index++;

            dto.setCritCode((String)result[index++]);

            if ( result[index] != null ) {
                dto.setDateRecorded((Date)result[index]);
            }
            index++;

            dto.setCritDesc((String)result[index++]);
            dto.setAssetNum((String) result[index++]);
            dto.setFirstName((String) result[index++]);
            dto.setLastName((String) result[index++]);
            dto.setAssetDesc((String) result[index++]);

            if ( result[index] != null) {
                dto.setDateLastCalibrated((Date) result[index]);
            }
            index++;

            if ( result[index] != null) {
                dto.setCalDueDate((Date) result[index]);
            }
            index++;

            if ( result[index] != null) {
                dto.setCalSeqNum(((BigDecimal) result[index]).longValue());
            }
            index++;

            toolUsageList.add(dto);
        }
        return toolUsageList;
    }


    public String getIpInspectionReportSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT IPR.*, ");  // We shouldn't be doing this, but this does not appear to be used anywhere except to provide visible SQL to the user
        sql.append(" GIM.PART_DESC, ");
        sql.append(" A1.LASTNAME AS INSPECT_LAST, ");
        sql.append(" A1.FIRSTNAME AS INSPECT_FIRST, ");
        sql.append(" A2.LASTNAME AS STARTED_LAST, ");
        sql.append(" A2.FIRSTNAME AS STARTED_FIRST, ");
        sql.append(" A3.LASTNAME AS MODIFIED_LAST, ");
        sql.append(" A3.FIRSTNAME AS MODIFIED_FIRST \n");
        sql.append(" FROM \n IP_RECORD IPR LEFT JOIN AC_IDS A1 ON (IPR.INSP_BY=A1.LOGINID) \n");
        sql.append(" LEFT JOIN AC_IDS A2 ON (IPR.STARTED_BY=A2.LOGINID) \n");
        sql.append(" LEFT JOIN AC_IDS A3 ON (IPR.WHO_MODIFIED=A3.LOGINID) \n");
        sql.append(" LEFT JOIN G_ITEM_MASTER GIM ON (IPR.PART_NUMBER=GIM.PART_NUMBER) \n");
        sql.append(" AND (GIM.BUSINESS_UNIT IN :buList ) ");
        sql.append(" WHERE \n (IPR.IPSN = :ipsn ) \n AND (IPR.BUSINESS_UNIT = :bu ) \n");
        sql.append("ORDER BY IPR.IPSN ");
        return sql.toString();
    }

    public String getAllIpRecordSql() {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT * FROM IP_RECORD ");
        sql.append(" WHERE (IPSN in :ipSnList) ");
        sql.append(" And (BUSINESS_UNIT = :BU) ");
        sql.append(" ORDER BY WORK_ORDER");
        return sql.toString(); //QARBON -->IP_RECORD
    }

    public List<IpCriteria> getIpCriteriaForGenericIntf (String critCode, String businessUnit, String partNumber, String partRevision) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if(!isNullorEmpty(partRevision)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        }
        List<IpCriteria> recordList = new ArrayList<>();
        recordList = queryList(IpCriteria.class, conditions);
        return recordList;
    }

    public void deleteIpProcessCodes(Session session, String businessUnit, long ipsn) throws Exception {
        StringBuilder sb = new StringBuilder(256);
        sb.append("DELETE FROM IP_RECORD_TO_PROC WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ipsn", ipsn);
        query.executeUpdate();
    }

    public List<as9102DTO> getAs9102InitialData(IpFaiReportRequestDTO req, List<String> buList, boolean controlInspectionsAtMbu) {
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select fr.part_number,  \n");
        sql.append("prt.part_desc,  \n");
        sql.append("COALESCE(ipt.SERIAL_NUM, fr.SERIAL_NUM) as SERIAL_NUM,  \n");  // IP_TRANSACT.SERIAL_NUM (not BEGINNING_SN — that column exists only on RI_TRANSACT), fallback to IP_FIRST_RECEIPT
        sql.append("fr.ipsn,  \n");
        sql.append("fr.PART_REVISION,  \n");
        sql.append("rec.DRAWING_NUMBER,  \n");   // 5
        sql.append("rec.DRAWING_REV,  \n");
        sql.append("rec.ADDITIONAL_CHANGES,  \n");
        sql.append("rec.MFG_PROCESS_REF,  \n");
        sql.append("fr.FAI_ORG_CODE,  \n");
        sql.append("fr.PO_NUMBER,  \n");   // 10
        sql.append("fr.part_type,  \n");
        sql.append("fr.fai_type,  \n");
        sql.append("fr.reason,  \n");
        // Bug 2534482: Section 19 must reflect the per-criteria FAI Completed Checkbox (IP_RESULT.FAI_COMPLETE)
        // from the Criteria Tab, NOT the header-level IP_FIRST_RECEIPT.FAI_COMPLETE.
        // Derived: 'T' if ALL criteria for this IPSN have FAI_COMPLETE='T', else 'F'.
        sql.append("CAST((CASE WHEN (SELECT COUNT(*) FROM IP_RESULT ir WHERE ir.IPSN = fr.IPSN AND ir.BUSINESS_UNIT = fr.BUSINESS_UNIT AND COALESCE(ir.FAI_COMPLETE, 'F') != 'T') = 0 THEN 'T' ELSE 'F' END) AS VARCHAR2(1)) AS FAI_COMPLETE, \n");
        sql.append("fr.completed_by,  \n");   // 15
        sql.append("usr1.firstname,  \n");
        sql.append("usr1.lastname,  \n");
        sql.append("fr.DATE_COMPLETED,  \n");
        sql.append("fr.REVIEWED_BY,  \n");
        sql.append("usr2.firstname firstname2,  \n");   // 20
        sql.append("usr2.lastname lastname2,  \n");
        sql.append("fr.REVIEW_DATE, \n");
        sql.append("fr.BUSINESS_UNIT, \n");
        sql.append("fr.IP_FIRST_RECPT_ID, \n");
        sql.append("fr.REVISION, \n");   // 25
        sql.append("rec.WORK_ORDER, \n");
        sql.append("fr.FAI_SCOPE_MTSN, \n");
        sql.append("fr.FAI_SCOPE_ATTACH_GRP \n");
        sql.append("from ip_first_receipt fr \n");
        sql.append("inner join ip_record rec on rec.ipsn = fr.ipsn and rec.BUSINESS_UNIT = fr.BUSINESS_UNIT \n");
        sql.append("left join g_item_master prt on prt.part_number = fr.part_number and prt.BUSINESS_UNIT in ( :buList ) \n");
        sql.append("left join ac_ids usr1 on usr1.LOGINID = fr.COMPLETED_BY \n");
        sql.append("left join ac_ids usr2 on usr2.LOGINID = fr.REVIEWED_BY \n");
        sql.append("left join ip_transact ipt on ipt.IPSN = rec.IPSN and ipt.BUSINESS_UNIT = rec.BUSINESS_UNIT \n");
        sql.append("where fr.business_unit in ( :buList ) \n");

        if ( controlInspectionsAtMbu ) {
            sql.append("and prt.business_unit = ( :busUnit ) \n");
        }

        if (req.getIpsn() != null && req.getIpsn() > 0) {
            sql.append("and fr.ipsn = :ipsn \n");
        }
        if (StringUtils.isNotBlank(req.getPartNumber())) {
            sql.append("and fr.part_number like :partNumber \n");
        }
        if (StringUtils.isNotBlank((req.getPartRevision()))) {
            sql.append("and fr.part_revision like :partRev \n");
        }
        if (req.getFirstDateFrom() != null) {
            sql.append("and fr.first_date >= :from \n");
        }
        if (req.getFirstDateTo() != null) {
            sql.append("and fr.first_date < :to \n");
        }
        if (StringUtils.isNotBlank(req.getSerialNum())) {
            sql.append("and fr.serial_num like :serial \n");
        }
        if (StringUtils.isNotBlank(req.getReviewedBy())) {
            sql.append("and fr.reviewed_by like :reviewby \n");
        }
        if (StringUtils.isNotBlank(req.getMfgProcessRef())) {
            sql.append("and rec.mfg_process_ref like :mfgprocref \n");
        }
        if (StringUtils.isNotBlank(req.getWorkOrder())) {
            sql.append("and rec.work_order like :workorder \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        if ( controlInspectionsAtMbu ) {
            query.setParameter( "busUnit", req.getBusinessUnit() );
        }
        query.setParameterList( "buList", buList );
        if (req.getIpsn() != null && req.getIpsn() > 0) {
            query.setParameter( "ipsn", req.getIpsn() );
        }
        if (StringUtils.isNotBlank(req.getPartNumber())) {
            query.setParameter( "partNumber", req.getPartNumber());
        }
        if (StringUtils.isNotBlank((req.getPartRevision()))) {
            query.setParameter("partRev", req.getPartRevision());
        }
        if (req.getFirstDateFrom() != null) {
            query.setParameter("from", req.getFirstDateFrom());
        }
        if (req.getFirstDateTo() != null) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(req.getFirstDateTo());
            cal.add(Calendar.DATE, 1); //minus number would decrement the days
            Date toDate = cal.getTime();
            query.setParameter("to", toDate);
        }
        if (StringUtils.isNotBlank(req.getSerialNum())) {
            query.setParameter("serial", req.getSerialNum());
        }
        if (StringUtils.isNotBlank(req.getReviewedBy())) {
            query.setParameter("reviewby", req.getReviewedBy());
        }
        if (StringUtils.isNotBlank(req.getMfgProcessRef())) {
            query.setParameter("mfgprocref", req.getMfgProcessRef());
        }
        if (StringUtils.isNotBlank(req.getWorkOrder())) {
            query.setParameter("workorder", req.getWorkOrder());
        }

        List<as9102DTO> resultList = new ArrayList<>();
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");

        List<Object[]> queryResult = query.list();
        if (queryResult != null && !queryResult.isEmpty()) {
            for (Object[] item : queryResult) {
                as9102DTO dto = new as9102DTO();

                dto.setPartNumber((String) item[0]);
                dto.setPartDesc((String) item[1]);
                dto.setSerialNum((String) item[2]);
                dto.setSn( item[3].toString() );
                dto.setPartRevision((String) item[4]);
                dto.setDrawingNumber((String) item[5]);
                dto.setDrawingRev((String) item[6]);
                dto.setAdditionalChanges((String) item[7]);
                dto.setMfgProcessRef((String) item[8]);
                dto.setvNumber((String) item[9]);
                dto.setPoNumber((String) item[10]);
                // Oracle JDBC returns CHAR(1) columns as java.lang.Character while SQL Server returns String.
                // Use Objects.toString so the same code works on both drivers (bug 2688558 QE retest on Oracle).
                String ptype = java.util.Objects.toString(item[11], null);
                if ("D".equals(ptype)) {
                    dto.setDetailFAI("X");
                    dto.setAssemblyFAI(" ");
                } else {
                    dto.setDetailFAI(" ");
                    dto.setAssemblyFAI("X");
                }
                String ftype = java.util.Objects.toString(item[12], null);
                if ("F".equals(ftype)) {
                    dto.setFullFAI("X");
                    dto.setPartialFAI(" ");
                } else {
                    dto.setFullFAI(" ");
                    dto.setPartialFAI("X");
                }
                dto.setReason((String) item[13]);
                // CASE expression literal 'T'/'F' is CHAR(1) on Oracle and comes back as Character.
                String complete = java.util.Objects.toString(item[14], null);
                // Bug 2534482: item[14] is now derived from IP_RESULT.FAI_COMPLETE (per-criteria Criteria Tab checkboxes).
                // 'T' = ALL criteria marked FAI Complete → Section 19 = No (no documented nonconformance)
                // 'F' = ANY criteria NOT marked FAI Complete → Section 19 = Yes (documented nonconformance exists)
                if ("T".equals(complete)) {
                    dto.setCompleteFAI(" ");          // Don't mark "Yes" (no nonconformances)
                    dto.setIncompleteFAI("X");        // Mark "No" (FAI complete, no issues)
                } else {
                    dto.setCompleteFAI("X");          // Mark "Yes" (has nonconformances)
                    dto.setIncompleteFAI(" ");        // Don't mark "No"
                }
                dto.setCompletedBy((String) item[15]);
                String name = StringHelper.getConcatenatedString((String) item[16], (String) item[17]);
                if (StringUtils.isNotBlank(name)) {
                    dto.setCompletedByName(name);
                }
                if (item[18] != null) {
                    dto.setCompletedByDate(sdf.format(dateUtils.convertToBuTimeZone((Date) item[18], buTimeZoneId)));
                }
                dto.setReviewedBy((String) item[19]);
                name = StringHelper.getConcatenatedString((String) item[20], (String) item[21]);
                if (StringUtils.isNotBlank(name)) {
                    dto.setReviewedByName(name);
                }
                if (item[22] != null) {
                    dto.setReviewedByDate(sdf.format(dateUtils.convertToBuTimeZone((Date) item[22], buTimeZoneId)));
                }
                dto.setName(item[23].toString() + item[24].toString() + "-" + item[25].toString());
                dto.setWorkOrder((String) item[26]);
                dto.setBusinessUnit((String) item[23]);
                dto.setFaiScopeMtsn(item[27] != null? ( (BigDecimal) item[27] ).longValueExact(): 0l);
                dto.setFaiScopeAttachGrp(item[28] != null? ((BigDecimal) item[28]).longValueExact(): 0);
                resultList.add(dto);
            }
        }

        return resultList;
    }

    public IpFirstReceipt getIpFirstReceiptForAs9102(String partNumber, String partRevision, String serialNum, boolean useSerialNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if ( partRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        }
        if ( useSerialNumber) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", serialNum));
        }
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "ipFirstReceiptPk"));
        List<IpFirstReceipt> results= queryList(IpFirstReceipt.class, conditions, orders);
        if(results.isEmpty()) {
            return null;
        } else {
            return results.get(0);
        }
    }

    @Transactional
    public List<IpSampLevelHist> getIpSampLevelHistList(long ipMasterPk, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipMasterPk", ipMasterPk, "ipSampLevelHistId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "ipSampLevelHistId"));
        List<IpSampLevelHist> response = queryList(IpSampLevelHist.class, conditions);
        return response;
    }

    @Transactional
    public List<IpSampLevel> getIpSampLevel(IpSampLevelQueryRequestDTO request) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit(),"ipSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipMasterPk", request.getIpMasterPk(), "ipSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<IpSampLevel> ipSampLevels = queryList(IpSampLevel.class, conditions);
        return ipSampLevels;
    }

    public List<IpMaster> getIpMasterList(IpMasterRelationQueryDTO request) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT DISTINCT IP_MASTER.IP_MASTER_PK, PART_NUMBER, OPERATION_CODE, IP_MASTER.R_STATUS, IP_MASTER.BUSINESS_UNIT ");
        sql.append(" FROM IP_MASTER LEFT JOIN IP_SAMP_LEVEL ");
        sql.append(" ON IP_MASTER.IP_MASTER_PK = IP_SAMP_LEVEL.IP_MASTER_PK ");
        sql.append(" WHERE IP_MASTER.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND IP_MASTER.R_STATUS = :rStatus ");


        if(!isNullorEmpty(request.getPartNumber())) {
            if(request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sql.append(" AND IP_MASTER.PART_NUMBER LIKE :partNumber ");
            } else {
                sql.append(" AND IP_MASTER.PART_NUMBER = :partNumber ");
            }

        }
        if(!isNullorEmpty(request.getOperationCode())) {
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")) {
                sql.append(" AND IP_MASTER.OPERATION_CODE LIKE :operationCode ");
            } else {
                sql.append(" AND IP_MASTER.OPERATION_CODE = :operationCode ");
            }

        }
        if(!isNullorEmpty(request.getCurrLevel())) {
            if(request.getCurrLevel().contains("%") || request.getCurrLevel().contains("_")) {
                sql.append(" AND IP_SAMP_LEVEL.CURR_LEVEL LIKE :currLevel ");
            } else {
                sql.append(" AND IP_SAMP_LEVEL.CURR_LEVEL = :currLevel ");
            }
        }
        if(!isNullorEmpty(request.getPrevLevel())) {
            if(request.getPrevLevel().contains("%") || request.getPrevLevel().contains("_")) {
                sql.append(" AND IP_SAMP_LEVEL.PREV_LEVEL LIKE :prevLevel ");
            } else {
                sql.append(" AND IP_SAMP_LEVEL.PREV_LEVEL = :prevLevel ");
            }
        }
        if(!isNullorEmpty(request.getChangeDirection())) {
            sql.append(" AND IP_SAMP_LEVEL.CHANGE_DIRECTION = :changeDirection ");
        }
        if(!isNullorEmpty(request.getChangeId())) {
            if(request.getChangeId().contains("%") || request.getChangeId().contains("_")) {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_ID LIKE :changeId");
            } else {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_ID = :changeId");
            }

        }
        if(!isNullorEmpty(request.getChangeSource())) {
            if(request.getChangeSource().contains("%") || request.getChangeSource().contains("_")) {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_SOURCE LIKE :changeSource ");
            } else {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_SOURCE = :changeSource ");
            }
        }
        if(!isNullorEmpty(request.getChangeReason())) {
            if(request.getChangeReason().contains("%") || request.getChangeReason().contains("_")) {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_REASON LIKE :changeReason ");
            } else {
                sql.append(" AND IP_SAMP_LEVEL.CHANGE_REASON = :changeReason ");
            }
        }
        if(!isNull(request.getCurrentLevelRevision())) {
            sql.append(" AND IP_SAMP_LEVEL.CURR_LVL_REV = :currentLevelRevision ");
        }
        if(!isNull(request.getChangeDateFrom())) {
            sql.append(" AND IP_SAMP_LEVEL.CHANGE_DATE > :changeDateFrom ");
        }
        if(!isNull(request.getChangeDateTo())) {
            sql.append("AND IP_SAMP_LEVEL.CHANGE_DATE < :changeDateTo ");
        }

        if(!isNullorEmpty(request.getDiscontinue())) {
            sql.append(" AND IP_SAMP_LEVEL.DISCONTINUE = :discontinue ");
        }

        if(!isNullorEmpty(request.getUseAsSamp())) {
            sql.append(" AND IP_SAMP_LEVEL.USE_AS_SAMP = :useAsSamp ");
        }
        sql.append(" AND (IP_SAMP_LEVEL.R_STATUS IS NULL OR IP_SAMP_LEVEL.R_STATUS = 'A')  ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!isNullorEmpty(request.getOperationCode())) {
            query.setParameter("operationCode", request.getOperationCode());

        }
        if(!isNullorEmpty(request.getCurrLevel())) {
            query.setParameter("currLevel", request.getCurrLevel());
        }
        if(!isNullorEmpty(request.getPrevLevel())) {
            query.setParameter("prevLevel", request.getPrevLevel());
        }
        if(!isNullorEmpty(request.getChangeDirection())) {
            query.setParameter("changeDirection", request.getChangeDirection());
        }
        if(!isNullorEmpty(request.getChangeId())) {
            query.setParameter("changeId", request.getChangeId());
        }
        if(!isNullorEmpty(request.getChangeSource())) {
            query.setParameter("changeSource", request.getChangeSource());
        }
        if(!isNullorEmpty(request.getChangeReason())) {
            query.setParameter("changeReason", request.getChangeReason());
        }
        if(!isNull(request.getCurrentLevelRevision())) {
            query.setParameter("currentLevelRevision", request.getCurrentLevelRevision());
        }

        if(!isNull(request.getChangeDateFrom())) {
            query.setParameter("changeDateFrom", request.getChangeDateFrom());
        }

        if(!isNull(request.getChangeDateTo())) {
            query.setParameter("changeDateTo", request.getChangeDateTo());
        }

        if(!isNullorEmpty(request.getDiscontinue())) {
            query.setParameter("discontinue", request.getDiscontinue());
        }

        if(!isNullorEmpty(request.getUseAsSamp())) {
            query.setParameter("useAsSamp", request.getUseAsSamp());
        }
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("rStatus", request.getrStatus());
        List<IpMaster> response = new ArrayList<>();
        List<Object []> queryList = query.list();
        for(Object [] queryObject : queryList) {
            IpMaster ipMaster = new IpMaster();
            ipMaster.setIpMasterPk(Long.valueOf(queryObject[0].toString())); /// Index Add
            ipMaster.setPartNumber((String) queryObject[1]);
            ipMaster.setOperationCode((String) queryObject[2]);
            ipMaster.setrStatus((String) queryObject[3]);
            ipMaster.setBusinessUnit((String) queryObject[4]);
            response.add(ipMaster);
        }
        return response;
     }

    public int clearNcsnInIpTransact(Session session, long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("UPDATE IP_TRANSACT SET CHILD_NCSN = NULL \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND CHILD_NCSN = :ncsn ");
        sql.append("  AND R_STATUS = 'A' ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    private String getCompositeKeyExpression(Boolean showTrace) {
        List<String> pkList = new ArrayList<>();
        pkList.add("IP_RECORD.IP_RECORD_PK");   // Main NC record PK

        if (showTrace != null && showTrace) {
            pkList.add("IP_TRANSACT.IP_TRANSACT_SN");
        }
        return getNestedConcatString(pkList, "'|'").toString();
    }

    public int clearNcsnInIpResult(Session session, long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("UPDATE IP_RESULT SET CHILD_NCSN = NULL \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND CHILD_NCSN = :ncsn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public List<IpResult> getIpResultPerNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "childNcsn", ncsn));

        List<IpResult> ipResults = queryList(IpResult.class, conditions);
        return ipResults;
    }

    public List<ProcessCodeIPCriteriaDTO> getProcessCodeIpCritria(String[] processCodes, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        List<ProcessCodeIPCriteriaDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(128);
        sql.append(" SELECT c.crit_code, x.process_code, p.process_spec, p.process_category, p.customer_approval, p.special_process FROM IP_COMM_CRIT  c ");
        sql.append(" INNER JOIN ip_process_to_crit x ");
        sql.append("    ON  (c.crit_code = x.crit_code) AND x.process_code in (:PROCESS_CODE) AND x.BUSINESS_UNIT in (:BUSINESS_UNITS) ");
        sql.append(" INNER JOIN g_process_codes p ");
        sql.append("    ON (x.process_code = p.process_code) AND p.BUSINESS_UNIT in (:BUSINESS_UNITS) ");
        sql.append(" LEFT JOIN ip_process_to_crit_ext x1 ");
        sql.append("    ON (x.IP_PROCESS_TO_CRIT_PK = x1.IP_PROCESS_TO_CRIT_PK) ");
        sql.append(" WHERE ");
        sql.append(" c.BUSINESS_UNIT in (:BUSINESS_UNITS) ");
        sql.append(" AND x1.R_STATUS = 'A' or x1.R_STATUS IS NULL ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("PROCESS_CODE", processCodes);
        query.setParameterList("BUSINESS_UNITS", buList);

        List<Object[]> resultList = query.list();
        if(resultList.size() > 0) {
            for (Object result[] : resultList) {
                ProcessCodeIPCriteriaDTO dto = new ProcessCodeIPCriteriaDTO();
                dto.setCritCode((String)result[0]);
                dto.setProcessCode((String)result[1]);
                dto.setProcessSpec((String)result[2]);
                dto.setProcessCategory((String)result[3]);
                dto.setCustomerApproval((String)result[4]);
                dto.setSpecialProcess((String)result[5]);
                response.add(dto);
            }
        }
        return response;
    }

    public List<IpPgrpToCrit> getPartGroupCriteriaRelByCritCodes(List<String> critCodes, String partGroup, String operation, String warehouse, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT iptc.* \n");
        sql.append(" FROM \n");
        sql.append("    IP_PGRP_TO_CRIT iptc \n");
        sql.append(" LEFT JOIN IP_PGRP_TO_CRIT_EXT iptce ON \n");
        sql.append("    iptce.IP_PGRP_TO_CRIT_PK = iptc.IP_PGRP_TO_CRIT_PK \n");
        sql.append(" WHERE \n");
        sql.append("    iptc.CRIT_CODE IN :critCodes \n");
        sql.append("    AND iptc.PART_GROUP = :partGroup \n");
        sql.append("    AND iptc.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append("    AND (iptce.R_STATUS = 'A' OR iptce.R_STATUS IS NULL OR iptce.R_STATUS = '') \n");

        if (!isNullorEmpty(operation)) {
            sql.append("    AND iptc.OPERATION_CODE = :operation \n");
        } else {
            sql.append("    AND (iptc.OPERATION_CODE IS NULL OR iptc.OPERATION_CODE = '') \n");
        }

        if (!isNullorEmpty(warehouse)) {
            sql.append("    AND (iptc.WAREHOUSE = :warehouse OR iptc.WAREHOUSE IS NULL OR iptc.WAREHOUSE = '') \n");
        } else {
            sql.append("    AND (iptc.WAREHOUSE IS NULL OR iptc.WAREHOUSE = '') \n");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(IpPgrpToCrit.class);
        query.setParameterList("critCodes", critCodes);
        query.setParameter("partGroup", partGroup);
        query.setParameterList("businessUnitList", businessUnitList);

        if (!isNullorEmpty(operation)) {
            query.setParameter("operation", operation);
        }
        if (!isNullorEmpty(warehouse)) {
            query.setParameter("warehouse", warehouse);
        }

        return query.list();
    }

    public List<IpOperationToCrit> getOperationCriteriaRelByCritCodes(List<String> critCodes, String operationCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT iotc.* \n");
        sql.append(" FROM \n");
        sql.append("    IP_OPERATION_TO_CRIT iotc \n");
        sql.append(" LEFT JOIN IP_OPERATION_TO_CRIT_EXT iotce ON \n");
        sql.append("    iotce.IP_OPERATION_TO_CRIT_PK = iotc.IP_OPERATION_TO_CRIT_PK \n");
        sql.append(" WHERE \n");
        sql.append("    iotc.CRIT_CODE IN :critCodes \n");
        sql.append("    AND iotc.OPERATION_CODE = :operationCode \n");
        sql.append("    AND iotc.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append("    AND (iotce.R_STATUS = 'A' OR iotce.R_STATUS IS NULL OR iotce.R_STATUS = '') \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(IpOperationToCrit.class);
        query.setParameterList("critCodes", critCodes);
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);

        return query.list();
    }

    public void saveOnlyIpCriteria (Session session, IpCriteria ipCriteria) {
        ZNextId zNextIdIpCrit = getNext("IP_CRITERIA", ipCriteria.getBusinessUnit(), "CRIT_SN");
        ipCriteria.setCritSn(zNextIdIpCrit.getNextId());
        session.save(ipCriteria);
        IpCriteriaHist ipResultHist = new IpCriteriaHist();
        PropertyHelper.copyProperties( ipCriteria, ipResultHist, PropertyHelper.getNullPropertyNames( ipCriteria ) );
        session.save(ipResultHist);
        saveRequiredToolList(session, ipCriteria);
    }

    public GStandardDeviation getStandardDeviation(String letter, String inspectLevel, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gStandardDeviationId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "sampleCode", letter, "gStandardDeviationId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspectionLevel", inspectLevel, "gStandardDeviationId"));
        GStandardDeviation response = querySingle(GStandardDeviation.class, conditions);

        return response;
    }

    public List<IpCriteria> getIpSpecificCritByCritSnList(Session session, List<Long> critSnList, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append(" FROM IP_CRITERIA \n" );
        sql.append("   WHERE CRIT_SN in :critSnList \n" );
        sql.append( "   AND BUSINESS_UNIT = :businessUnit \n" );
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("critSnList", critSnList);
        query.addEntity(IpCriteria.class);

        List<IpCriteria> ipCriteriaList =  query.list();

        return ipCriteriaList;
    }
    public List<IpCriteriaHist> getIpSpecificCritHistByCritSnList(Session session, List<Long> critSnList, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append(" FROM IP_CRITERIA_HIST \n" );
        sql.append(" WHERE CRIT_SN in :critSnList \n" );
        sql.append(" AND BUSINESS_UNIT = :businessUnit \n" );
        sql.append( "AND CRIT_REV = \n" );
        sql.append( "(SELECT MAX(CRIT_REV) \n" );
        sql.append( "FROM IP_CRITERIA_HIST B \n" );
        sql.append( "WHERE B.CRIT_SN = IP_CRITERIA_HIST.CRIT_SN \n" );
        sql.append( "AND B.BUSINESS_UNIT = IP_CRITERIA_HIST.BUSINESS_UNIT) \n" );
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("critSnList", critSnList);
        query.addEntity(IpCriteriaHist.class);

        List<IpCriteriaHist> ipCriteriaHistList =  query.list();

        return ipCriteriaHistList;
    }

    private void saveRequiredToolList(Session session, IpCriteria ipCriteria) {
        if (!isNull(ipCriteria.getRequiredToolsList()) && !ipCriteria.getRequiredToolsList().isEmpty()) {
            for (IpCritRequiredTools item: ipCriteria.getRequiredToolsList()) {
                item.setCritCode(ipCriteria.getCritCode());
                item.setCritSn(ipCriteria.getCritSn());
                item.setCritRev(ipCriteria.getCritRev());
                item.setBusinessUnit(ipCriteria.getBusinessUnit());
                session.save(item);
            }
        }
    }

    public void updateNcKeyData(Session session, NcKeyDataUpdateDTO ncKeyData, String businessUnit) throws Exception {

        try {
            List<BaseDAO.QueryCondition> conditions;
            conditions = new ArrayList<>();
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "sn", ncKeyData.getOldSerialNum()));
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "ncsn", ncKeyData.getNcsn()));
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
            NcSerialMaster ncSerialMaster = querySingle(session, NcSerialMaster.class, conditions);
            ncSerialMaster.setSn(ncKeyData.getNewSerialNum());
            ncSerialMaster.setDateCode(ncKeyData.getDateCode());
            ncSerialMaster.setHeatCode(ncKeyData.getHeatCode());
            ncSerialMaster.setLotCode(ncKeyData.getLotCode());
            ncSerialMaster.setTraceCode(ncKeyData.getTraceCode());
            session.update(ncSerialMaster);

            nonconformanceDAO.updateNcLine(session, ncKeyData, businessUnit);
            nonconformanceDAO.updateNcLineD(session, ncKeyData, businessUnit);
            nonconformanceDAO.updateSNTrans(session, ncKeyData, businessUnit);


        } catch (Exception e) {
            throw e;
        }

    }

    public List<IpType> getIpTypeList(String typeCode, String typeDesc, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if (StringUtils.isNotEmpty(typeCode)) {
            if (typeCode.contains("%") || typeCode.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "typeCode", typeCode));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", typeCode));
            }
        }
        if (StringUtils.isNotEmpty(typeDesc)) {
            if (typeDesc.contains("%") || typeDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "typeCode", typeDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", typeDesc));
            }
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeOrder"));
        return queryList(IpType.class, conditions, orders);
    }
}
