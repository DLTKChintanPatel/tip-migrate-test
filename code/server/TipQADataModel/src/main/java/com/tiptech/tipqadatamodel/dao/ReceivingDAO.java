// LINT_TAG 7FBBD88CAEC18ECF858D991F0609C2A4EA9B2B38C7067FDF286C4DFF83E9B351
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.InspectionDAO.logger;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverQueryResponseDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Disjunction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ReceivingDAO")
@Transactional
public class ReceivingDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public boolean validateTraceableCode(String lotCode, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for lot code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.LOT_CODE = :LOT_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT =:BU ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("LOT_CODE", lotCode);
        query.setParameter("BU", businessUnit);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isTraceableCodeValid = (count.intValue() > 0);

        if (!isTraceableCodeValid) {
            /**
             * The below query fits the older logic to validate for lot code
             */
            sql = new StringBuilder(512);
            sql.append("select count(*) ");
            sql.append("from RI_DATE_CODE ");
            sql.append("where RI_DATE_CODE.LOT_CODE = :LOT_CODE ");
            sql.append("  and RI_DATE_CODE.BUSINESS_UNIT =:BU ");
            query = session.createSQLQuery(sql.toString());
            query.setParameter("LOT_CODE", lotCode);
            query.setParameter("BU", businessUnit);
            
            result = (Number)query.uniqueResult();
            count = new BigDecimal(result.toString());
            isTraceableCodeValid = (count.intValue() > 0);
        }
        return isTraceableCodeValid;
    }
    
    public boolean validateHeatCode(String heatCode, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.HEAT_CODE = :HEAT_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT =:BU ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("HEAT_CODE", heatCode);
        query.setParameter("BU", businessUnit);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isHeatCodeValid = (count.intValue() > 0);

        return isHeatCodeValid;
    }
    
    public boolean validateDateCode(String dateCode, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.DATE_CODE = :DATE_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT =:BU ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("DATE_CODE", dateCode);
        query.setParameter("BU", businessUnit);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isDateCodeValid = (count.intValue() > 0);

        return isDateCodeValid;
    }
        
    public boolean validateTraceCode(String traceCode, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.TRACE_CODE = :TRACE_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT =:BU ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("TRACE_CODE", traceCode);
        query.setParameter("BU", businessUnit);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isTraceCodeValid = (count.intValue() > 0);

        return isTraceCodeValid;
    }
    
    public boolean validateTraceablePart(String lotCode, String partNumber, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for traceable part code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_RECORD ");
        sql.append("  where RI_RECORD.PART_NUMBER = :PART_NUMBER ");
        sql.append("  and RI_RECORD.BUSINESS_UNIT =:BU ");
        sql.append("  and (RISN in (SELECT RISN from RI_DATE_CODE where BUSINESS_UNIT = :BU and LOT_CODE = :LOT_CODE)) ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("LOT_CODE", lotCode);
	query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BU", businessUnit);
        
        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isTraceablePartValid = (count.intValue() > 0);
        
        if (!isTraceablePartValid) {
            /**
             * The below query fits the older logic to validate for traceable part code
             */
            sql = new StringBuilder(512);
            sql.append(" select count(*) ");
            sql.append(" from RI_RECORD ");
            sql.append("  where RI_RECORD.PART_NUMBER = :PART_NUMBER ");
            sql.append("  and RI_RECORD.BUSINESS_UNIT =:BU ");
            sql.append("  and (RECEIVER_NUM in (Select RECEIVER_NUM from RI_TRANSACT where BUSINESS_UNIT = :BU and LOT_CODE = :LOT_CODE)) ");
            session = sessionFactory.getCurrentSession();
            query = session.createSQLQuery(sql.toString());
            query.setParameter("LOT_CODE", lotCode);
            query.setParameter("PART_NUMBER", partNumber);
            query.setParameter("BU", businessUnit);
            
            result = (Number)query.uniqueResult();
            count = new BigDecimal(result.toString());
            isTraceablePartValid = (count.intValue() > 0);
        }

        return isTraceablePartValid;
     }
    
    /**
     * This method retrieves the RISN and Part Revision from the RI_RECORD table and returns a collection of
     * RiRecord objects.The Join is between RI_RECORD and RI_SERIAL tables using the given Part, Serial and BU data.
     * 
     * @param aPartNumber
     * @param aSerialNumber
     * @param aBusinessUnit
     * @return Collection of RiRecords
     */
    public Collection<RiRecord> getPartRevAndRISNFromRiRecord(String aPartNumber, String aSerialNumber, String aBusinessUnit) {

        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT RI_RECORD.RISN, RI_RECORD.PART_REVISION ");
        sql.append(" FROM RI_RECORD, RI_SERIAL ");
        sql.append(" WHERE RI_RECORD.RECEIVER_NUM = RI_SERIAL.RECEIVER_NUM ");
		sql.append("  AND RI_SERIAL.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT ");
        sql.append("  AND RI_RECORD.BUSINESS_UNIT =:BU ");
		sql.append("  AND RI_SERIAL.RI_SERIAL_SN = :SERIAL_NUMBER ");
        sql.append("  AND RI_SERIAL.PART_NUMBER = :PART_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("SERIAL_NUMBER", aSerialNumber);
		query.setParameter("PART_NUMBER", aPartNumber);
        query.setParameter("BU", aBusinessUnit);
        
        Collection<RiRecord> riRecords = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        if (queryResult != null) {
            int queryResultSize = queryResult.size();
            RiRecord riRecord;
            for (int i=0; i < queryResultSize; i++) {
                Object[] queryObject = queryResult.get(i);
                Number risn = (Number)queryObject[0];
                riRecord = new RiRecord();
                riRecord.setRisn(((risn != null) ? Long.parseLong(risn.toString()) : 0L));
                riRecord.setPartRevision((String)(queryObject[1]));
                
                riRecords.add(riRecord);
            }
        }
        return riRecords;
    }
    
    /**
     * This method fetches the list of Recently Completed Receiver number Operations.
     * @return 
     */
    public ReceiverQueryResponseDTO getMostRecentlyCompletedReceiptInformation(String partNumber, String serialNumber, String businessUnit) {             
       
        String sql = 
            "SELECT R.RECEIVER_NUM, "+
            "  R.PART_NUMBER, " +
            "  R.DATE_COMPLETED, " +
            "  (SELECT BEGINNING_SN " +
            "  FROM RI_TRANSACT T " +
            "  WHERE T.RECEIVER_NUM = R.RECEIVER_NUM " +
            "  AND T.BUSINESS_UNIT  = R.BUSINESS_UNIT " +
            "  AND T.BEGINNING_SN   = :SERIAL_NUMBER " +
            "  ) AS BEGINNING_SN, " +
            "  (SELECT HEAT_CODE " +
            "  FROM RI_TRANSACT T " +
            "  WHERE T.RECEIVER_NUM = R.RECEIVER_NUM " +
            "  AND T.BUSINESS_UNIT  = R.BUSINESS_UNIT " +
            "  AND T.BEGINNING_SN   = :SERIAL_NUMBER " +
            "  ) AS HEAT_CODE " +
            "FROM RI_RECORD R " +
            "WHERE BUSINESS_UNIT = :BUSINESS_UNIT " +
            "AND RECEIVER_NUM = " +
            "  (SELECT RECEIVER_NUM " +
            "  FROM RI_RECORD " +
            "  WHERE PART_NUMBER  = :PART_NUMBER " +
            "  AND BUSINESS_UNIT  = :BUSINESS_UNIT " +
            "  AND DATE_COMPLETED = " +
            "    (SELECT MAX(RZ.DATE_COMPLETED) " +
            "    FROM RI_RECORD RZ " +
            "    JOIN RI_TRANSACT TZ " +
            "    ON RZ.RECEIVER_NUM     = TZ.RECEIVER_NUM " +
            "    AND RZ.BUSINESS_UNIT   = TZ.BUSINESS_UNIT " +
            "    AND RZ.PART_NUMBER     = :PART_NUMBER " +
            "    AND RZ.BUSINESS_UNIT   = :BUSINESS_UNIT " +
            "    AND RZ.DATE_COMPLETED IS NOT NULL " +
            "    AND TZ.BEGINNING_SN    = :SERIAL_NUMBER " +
            "    AND TZ.PART_NUMBER     = :PART_NUMBER " +
            "    ) " +
            "  )";
        
//This query returns one for each pn/sn combination.

//RI_TRANSACT_SN, BU  -- RI TRANSACT
// RISN and BU or RECEIVER NUM and BU in RI_RECORD
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("SERIAL_NUMBER", serialNumber);
        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object[] queryResult = (Object[])query.uniqueResult();
        
        ReceiverQueryResponseDTO receiverQueryResponseDTO = null;
        if (queryResult != null && queryResult.length == 5) {
            receiverQueryResponseDTO = new ReceiverQueryResponseDTO();
            receiverQueryResponseDTO.setReceiverNumber((String) queryResult[0]);
            receiverQueryResponseDTO.setPartNumber((String) queryResult[1]);
            receiverQueryResponseDTO.setDateCompleted((Date) queryResult[2]);
            receiverQueryResponseDTO.setSerialNumber((String) queryResult[3]);
            receiverQueryResponseDTO.setHeatCode(queryResult[4] == null ? null : (String) queryResult[4]);
        }
        
        return receiverQueryResponseDTO;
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

    public RiRecord getRiRecord(String businessUnit, long risn, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);
        if (!isNull(risn) && risn > 0) {
            cr.add(Restrictions.eq("risn", risn));
        } else {
            cr.add(Restrictions.eq("receiverNum", receiverNum));
        }
        
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        RiRecord riRecord = (RiRecord) cr.uniqueResult();
        return riRecord;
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
    
    public List<PoClauseDetailDTO> getPoClauseDetailList(List<String> businessUnitList, PoClauseDetailRequestDTO req) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select C.BUSINESS_UNIT, R.CLAUSE_CODE, C.CLAUSE_DESC, ");
        sql.append("R.CLAUSE_MTSN, R.ATTACHMENT_GRP, R.RISN ");
        sql.append("from RI_RECEIVER_CLAUSE R, G_CLAUSE_CODE C ");
        sql.append("where R.RISN = :risn and R.CLAUSE_CODE = C.CLAUSE_CODE  ");
        sql.append("and R.BUSINESS_UNIT = :businessUnit and C.BUSINESS_UNIT in (:businessUnitList) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("risn", req.getRisn());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> qryResponse = query.list();

        List<PoClauseDetailDTO> resultList = qryResponse
                .stream()
                .map(poClauseDetail -> new PoClauseDetailDTO(poClauseDetail))
                .collect(Collectors.toList());

        return resultList;
    }
    
    public GClauseCode getClauseCode(List<String> businessUnitList, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GClauseCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("clauseCode", clauseCode));
        GClauseCode resp = (GClauseCode) cr.uniqueResult();
        return resp;
        
    }
    
    public RiPoLineItem getPoRecord(String businessUnit, String poNumber, Long releaseNum, Long poLine) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        cr.add(Restrictions.eq("poLine", poLine));
        RiPoLineItem poLineItem = (RiPoLineItem) cr.uniqueResult();
        return poLineItem;
    }
    
    public void updatePoDetailViewed(String businessUnit, Long risn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("update RI_RECORD SET PURCH_DETAIL_VIEWED = 'T' ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT) and (RISN = :risn)");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("risn", risn);
        query.executeUpdate();
    }
    
}
