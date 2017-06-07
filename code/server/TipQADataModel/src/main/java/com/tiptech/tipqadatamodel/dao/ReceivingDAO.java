/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.ReceiverQueryResponseDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
     * TODO --Anand
     * @param aPartNumber
     * @param aSerialNumber
     * @param aBusinessUnit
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
        
//TODO --Anand and Jeff review the query
//Jeff: Previous query returned multiple rows, which is incorrect.  This query returns one for each pn/sn combination.
        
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
}
