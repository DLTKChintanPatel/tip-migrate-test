/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.dto.NcLineDataDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialDataDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * Data access Object for the Nonconformance line tables.
 */
@Repository
@Transactional
public class NonconformanceLineDao extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    final static Logger logger = LogManager.getLogger(NonconformanceLineDao.class);

    /**
     * This method retrieves the records from NCLINE_D and NONCONFORM tables for
     * the given NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     */
    public List<NcLineDataDTO> getOrderedNCLineDispositions(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(200);
        queryBuff.append(" SELECT NCLINE_D.*,");
        queryBuff.append(" NONCONFORM.NCNUMBER, NONCONFORM.NC_WHO_RESP, NONCONFORM.NC_STATUS");
        queryBuff.append(" WHERE (");
        queryBuff.append(" (NCLINE_D.NCSN = :NCSN)");
        queryBuff.append(" AND (NCLINE_D.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NCLINE_D.CHILD_DOC_NCSN = NONCONFORM.NCSN)");
        queryBuff.append(" AND (NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT)");
        queryBuff.append(" ) ORDER BY NC_LETTER_ORD, LINE_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery sqlQuery = session.createSQLQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        List<NcLineDataDTO> ncLineDispList = new ArrayList<NcLineDataDTO>();
        NcLineDataDTO ncLineData = null;

        for (Object[] queryRow : queryResponseList) {
            ncLineData = new NcLineDataDTO();

            ncLineData.setNcsn(((BigDecimal) queryRow[0]).longValueExact());
            ncLineData.setNcLetter((String) queryRow[1]);
            ncLineData.setLineNumber(((BigDecimal) queryRow[2]).longValueExact());
            ncLineData.setCauseCode((String) queryRow[3]);
            ncLineData.setDisposition((String) queryRow[4]);
            ncLineData.setLoginid((String) queryRow[5]);
            ncLineData.setLineQty((BigDecimal) queryRow[6]);
            ncLineData.setDispMtsn(((BigDecimal) queryRow[7]).longValueExact()); //
            ncLineData.setDresp((String) queryRow[8]);
            ncLineData.setNdate((Date) queryRow[9]);
            ncLineData.setDispPn((String) queryRow[10]);
            ncLineData.setDispPnSn((String) queryRow[11]);
            ncLineData.setChildDocNcsn(((BigDecimal) queryRow[12]).longValueExact());
            ncLineData.setNcLetterOrd(((BigDecimal) queryRow[13]).longValueExact());
            ncLineData.setPopupComplete((String) queryRow[14]);
            ncLineData.setAttachmentGrp(((BigDecimal) queryRow[15]).longValueExact());
            ncLineData.setBusinessUnit((String) queryRow[16]);
            ncLineData.setCostOfQuality((BigDecimal) queryRow[17]);
            ncLineData.setRevision(((BigDecimal) queryRow[18]).longValueExact());
            ncLineData.setIsTextRevised((String) queryRow[19]);
            ncLineData.setRouteCode((String) queryRow[20]);
            ncLineData.setIsPopupRevised((String) queryRow[21]);
            ncLineData.setIsAttachmentRevised((String) queryRow[22]);
            ncLineData.setDetailTaskPlanReq((String) queryRow[23]);
            ncLineData.setIsLetterDeleted((String) queryRow[24]);
            ncLineData.setReferenceDesignator((String) queryRow[25]);
            ncLineData.setInvestigationMtsn(((BigDecimal) queryRow[26]).longValueExact());
            ncLineData.setAttachmentGrpInvestigation(((BigDecimal) queryRow[27]).longValueExact());
            ncLineData.setIsInvestTextRevised((String) queryRow[28]);
            ncLineData.setIsInvestAttachmentRevised((String) queryRow[29]);
            ncLineData.setSplitToNcnumber((String) queryRow[30]);
            ncLineData.setNclineDPk(((BigDecimal) queryRow[31]).longValueExact());
            ncLineData.setSubTierSupplier((String) queryRow[32]);

            ncLineData.setNcnumber((String) queryRow[33]);
            ncLineData.setNcWhoResp((String) queryRow[34]);
            ncLineData.setNcStatus((String) queryRow[35]);

            ncLineDispList.add(ncLineData);
        }
        return ncLineDispList;
    }

    /**
     * This method retrieves the records from NCLINE_CLS table for the given
     * NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     */
    public List<NclineCls> getOrderedNCLineClosures(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NclineCls.class);
        cr.add(Restrictions.eq("NCSN", ncsn));
        cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));

        return cr.list();
    }

    /**
     * This method retrieves the records from NC_SERIAL_CLS and NC_SERIAL_MASTER
     * tables for the given NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     */
    public List<NcSerialDataDTO> getOrderedNCSerialClosures(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(250);
        queryBuff.append(" SELECT NC_SERIAL_CLS.NC_TRANSACT_SN,");
        queryBuff.append(" NC_SERIAL_CLS.NCSN, NC_SERIAL_CLS.BUSINESS_UNIT,");
        queryBuff.append(" NC_SERIAL_CLS.NC_LETTER, NC_SERIAL_CLS.LINE_NUMBER,");
        queryBuff.append(" NC_SERIAL_CLS.QUANTITY, NC_SERIAL_MASTER.SN,");
        queryBuff.append(" NC_SERIAL_MASTER.DATE_CODE, NC_SERIAL_MASTER.HEAT_CODE,");
        queryBuff.append(" NC_SERIAL_MASTER.LOT_CODE, NC_SERIAL_MASTER.TRACE_CODE,");
        queryBuff.append(" NC_SERIAL_MASTER.STORED_UID, NC_SERIAL_MASTER.CONCATENATED_UID,");
        queryBuff.append(" NC_SERIAL_MASTER.RAW_UID");
        queryBuff.append(" WHERE (");
        queryBuff.append(" (NC_SERIAL_CLS.NCSN = :NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NCSN = NC_SERIAL_MASTER.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT)");
        queryBuff.append(" ) ORDER BY NC_SERIAL_CLS.NC_TRANSACT_SN");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery sqlQuery = session.createSQLQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        NcSerialDataDTO ncSerialData = null;
        List<NcSerialDataDTO> ncSerialClsList = new ArrayList<NcSerialDataDTO>();

        for (Object[] queryRow : queryResponseList) {
            ncSerialData = new NcSerialDataDTO();
            ncSerialData.setNcTransactSn(((BigDecimal) queryRow[0]).longValueExact());
            ncSerialData.setNcsn(((BigDecimal) queryRow[1]).longValueExact());
            ncSerialData.setBusinessUnit((String) queryRow[2]);
            ncSerialData.setNcLetter((String) queryRow[3]);
            ncSerialData.setLineNumber(((BigDecimal) queryRow[4]).longValueExact());
            ncSerialData.setQuantity(((BigDecimal) queryRow[5]));
            ncSerialData.setSn((String) queryRow[6]);
            ncSerialData.setDateCode((String) queryRow[7]);
            ncSerialData.setHeatCode((String) queryRow[8]);
            ncSerialData.setLotCode((String) queryRow[9]);
            ncSerialData.setTraceCode((String) queryRow[10]);
            ncSerialData.setStoredUid((String) queryRow[11]);
            ncSerialData.setConcatenatedUid((String) queryRow[12]);
            ncSerialData.setRawUid((String) queryRow[13]);
            ncSerialClsList.add(ncSerialData);
        }
        return ncSerialClsList;
    }

    /**
     * This method retrieves the records from NC_SERIAL_DISP and
     * NC_SERIAL_MASTER tables for the given NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     */
    public List<NcSerialDataDTO> getOrderedNCSerialDispositions(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(250);
        queryBuff.append(" SELECT DISTINCT NC_SERIAL_DISP.NC_TRANSACT_SN,");
        queryBuff.append(" NC_SERIAL_DISP.NCSN, NC_SERIAL_DISP.BUSINESS_UNIT,");
        queryBuff.append(" NC_SERIAL_DISP.NC_LETTER, NC_SERIAL_DISP.LINE_NUMBER,");
        queryBuff.append(" NC_SERIAL_DISP.QUANTITY, NC_SERIAL_MASTER.SN,");
        queryBuff.append(" NC_SERIAL_MASTER.DATE_CODE, NC_SERIAL_MASTER.HEAT_CODE,");
        queryBuff.append(" NC_SERIAL_MASTER.LOT_CODE, NC_SERIAL_MASTER.TRACE_CODE,");
        queryBuff.append(" NC_SERIAL_MASTER.STORED_UID, NC_SERIAL_MASTER.CONCATENATED_UID,");
        queryBuff.append(" NC_SERIAL_MASTER.RAW_UID");
        queryBuff.append(" WHERE (");
        queryBuff.append(" (NC_SERIAL_DISP.NCSN = :NCSN) ");
        queryBuff.append(" AND (NC_SERIAL_DISP.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_DISP.NCSN = NC_SERIAL_MASTER.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_DISP.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN)");
        queryBuff.append(" AND (NC_SERIAL_DISP.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT)");
        queryBuff.append(" ) ORDER BY NC_SERIAL_DISP.NC_TRANSACT_SN");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery sqlQuery = session.createSQLQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        NcSerialDataDTO ncSerialData = null;
        List<NcSerialDataDTO> ncSerialDispList = new ArrayList<NcSerialDataDTO>();

        for (Object[] queryRow : queryResponseList) {
            ncSerialData = new NcSerialDataDTO();
            ncSerialData.setNcTransactSn(((BigDecimal) queryRow[0]).longValueExact());
            ncSerialData.setNcsn(((BigDecimal) queryRow[1]).longValueExact());
            ncSerialData.setBusinessUnit((String) queryRow[2]);
            ncSerialData.setNcLetter((String) queryRow[3]);
            ncSerialData.setLineNumber(((BigDecimal) queryRow[4]).longValueExact());
            ncSerialData.setQuantity(((BigDecimal) queryRow[5]));
            ncSerialData.setSn((String) queryRow[6]);
            ncSerialData.setDateCode((String) queryRow[7]);
            ncSerialData.setHeatCode((String) queryRow[8]);
            ncSerialData.setLotCode((String) queryRow[9]);
            ncSerialData.setTraceCode((String) queryRow[10]);
            ncSerialData.setStoredUid((String) queryRow[11]);
            ncSerialData.setConcatenatedUid((String) queryRow[12]);
            ncSerialData.setRawUid((String) queryRow[13]);
            ncSerialDispList.add(ncSerialData);
        }
        return ncSerialDispList;
    }

    /**
     * Given an NCLineCls object, this method saves the information in
     * NCLINE_CLS and in NCLINE_CLS_HIST tables.
     *
     * @param ncLineCls
     * @throws Exception
     */
    public void saveNcLineCls(NclineCls ncLineCls) throws Exception {
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ncLineCls);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        NclineClsHist ncLineClsHist = new NclineClsHist();
        PropertyHelper.copyProperties(ncLineCls, ncLineClsHist, PropertyHelper.getNullPropertyNames(ncLineCls));

        session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(ncLineClsHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            logger.error("Error saving NCLineCls Audit trail.", e);
        }
    }

    /**
     * This method deletes the given NcLineCls record from the database.
     * @param ncLineCls
     * @throws Exception 
     */
    public void deleteNcLineCls(NclineCls ncLineCls) throws Exception {
        if (ncLineCls == null) {
            throw new IllegalArgumentException("The input parameter NcLineCls is null");
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(ncLineCls);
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
}
