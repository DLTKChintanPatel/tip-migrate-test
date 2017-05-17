/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.math.BigDecimal;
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
        boolean isTraceableCodeValid = false;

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
        isTraceableCodeValid = (count.intValue() > 0);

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
        boolean isTraceablePartValid = false;

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for traceable part code
         */
        sql.append("select count(*) ");
        sql.append("from RI_RECORD ");
        sql.append("where RI_RECORD.LOT_CODE = :LOT_CODE ");
	sql.append("  and RI_RECORD.PART_NUMBER = :PART_NUMBER ");
        sql.append("  and RI_RECORD.BUSINESS_UNIT =:BU ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("LOT_CODE", lotCode);
	query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BU", businessUnit);
        
        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        isTraceablePartValid = (count.intValue() > 0);
        
        if (!isTraceablePartValid) {
            /**
             * The below query fits the older logic to validate for traceable part code
             */
            sql = new StringBuilder(512);
            sql.append("select count(*) ");
            sql.append("from RI_RECORD ");
            sql.append("where RI_RECORD.LOT_CODE = :LOT_CODE ");
            sql.append("  and RI_RECORD.PART_NUMBER = :PART_NUMBER ");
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
    
}
