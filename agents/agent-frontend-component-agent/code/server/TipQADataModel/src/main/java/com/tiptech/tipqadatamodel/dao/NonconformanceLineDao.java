// LINT_TAG B44764C3B30CDC4CA809C89B25A09F530A324DD7F2A2BDE66DEA96E809B88F39
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.dto.NcLineDataDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialDataDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * Data access Object for the Nonconformance line tables.
 */
@Repository( value = "NonconformanceLineDao" )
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
     * @return 
     */
    public List<NcLineDataDTO> getOrderedNCLineDispositions(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(500);
        queryBuff.append(" SELECT ND.NCSN, ND.NC_LETTER, ND.LINE_NUMBER,");
        queryBuff.append(" ND.CAUSE_CODE, ND.DISPOSITION, ND.LOGINID,");
        queryBuff.append(" ND.LINE_QTY, ND.DISP_MTSN, ND.DRESP, ND.NDATE,");
        queryBuff.append(" ND.DISP_PN, ND.DISP_PN_SN, ND.CHILD_DOC_NCSN, ND.NC_LETTER_ORD,");
        queryBuff.append(" ND.POPUP_COMPLETE, ND.ATTACHMENT_GRP, ND.BUSINESS_UNIT,");
        queryBuff.append(" COST_OF_QUALITY, ND.REVISION, ND.IS_TEXT_REVISED,");
        queryBuff.append(" ND.ROUTE_CODE, ND.IS_POPUP_REVISED, ND.IS_ATTACHMENT_REVISED,");
        queryBuff.append(" ND.DETAIL_TASK_PLAN_REQ, ND.IS_LETTER_DELETED, ND.REFERENCE_DESIGNATOR,");
        queryBuff.append(" ND.INVESTIGATION_MTSN, ND.ATTACHMENT_GRP_INVESTIGATION,");
        queryBuff.append(" ND.IS_INVEST_TEXT_REVISED, ND.IS_INVEST_ATTACHMENT_REVISED,");
        queryBuff.append(" ND.SPLIT_TO_NCNUMBER, ND.NCLINE_D_PK, ND.SUBTIER_SUPPLIER,");
        queryBuff.append(" NONCONFORM.NCNUMBER, NONCONFORM.NC_WHO_RESP, NONCONFORM.NC_STATUS");
        queryBuff.append(" FROM NCLINE_D ND, NONCONFORM");
        queryBuff.append(" WHERE ");
        queryBuff.append(" (ND.NCSN = :NCSN)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (ND.NCSN = NONCONFORM.NCSN)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT)");
        queryBuff.append(" ORDER BY NC_LETTER_ORD, LINE_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        List<NcLineDataDTO> ncLineDispList = new ArrayList<>();
        NcLineDataDTO ncLineData;

        for (Object[] queryRow : queryResponseList) {
            ncLineData = new NcLineDataDTO();

            ncLineData.setNcsn((BigDecimal) queryRow[0]);
            ncLineData.setNcLetter((String) queryRow[1]);
            ncLineData.setLineNumber((BigDecimal) queryRow[2]);
            ncLineData.setCauseCode((String) queryRow[3]);
            ncLineData.setDisposition((String) queryRow[4]);
            ncLineData.setLoginid((String) queryRow[5]);
            ncLineData.setLineQty((BigDecimal) queryRow[6]);
            ncLineData.setDispMtsn((BigDecimal) queryRow[7]);
            ncLineData.setDresp((String) queryRow[8]);
            ncLineData.setNdate((Date) queryRow[9]);
            ncLineData.setDispPn((String) queryRow[10]);
            ncLineData.setDispPnSn((String) queryRow[11]);
            ncLineData.setChildDocNcsn((BigDecimal) queryRow[12]);
            ncLineData.setNcLetterOrd((BigDecimal) queryRow[13]);
            ncLineData.setPopupComplete((String) queryRow[14]);
            ncLineData.setAttachmentGrp((BigDecimal) queryRow[15]);
            ncLineData.setBusinessUnit((String) queryRow[16]);
            ncLineData.setCostOfQuality((BigDecimal) queryRow[17]);
            ncLineData.setRevision((BigDecimal) queryRow[18]);
            ncLineData.setIsTextRevised((String) queryRow[19]);
            ncLineData.setRouteCode((String) queryRow[20]);
            ncLineData.setIsPopupRevised((String) queryRow[21]);
            ncLineData.setIsAttachmentRevised((String) queryRow[22]);
            ncLineData.setDetailTaskPlanReq((String) queryRow[23]);
            ncLineData.setIsLetterDeleted((String) queryRow[24]);
            ncLineData.setReferenceDesignator((String) queryRow[25]);
            ncLineData.setInvestigationMtsn((BigDecimal) queryRow[26]);
            ncLineData.setAttachmentGrpInvestigation((BigDecimal) queryRow[27]);
            ncLineData.setIsInvestTextRevised((String) queryRow[28]);
            ncLineData.setIsInvestAttachmentRevised((String) queryRow[29]);
            ncLineData.setSplitToNcnumber((String) queryRow[30]);
            ncLineData.setNclinePk((BigDecimal) queryRow[31]);
            ncLineData.setSubTierSupplier((String) queryRow[32]);

            ncLineData.setNcnumber((String) queryRow[33]);
            ncLineData.setNcWhoResp((String) queryRow[34]);
            ncLineData.setNcStatus((String) queryRow[35]);

            ncLineDispList.add(ncLineData);
        }
        return ncLineDispList;
    }

    /**
     * This method retrieves the records from NCLINE_D and NONCONFORM tables for
     * the given NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     * @return
     */
    public List<NcLineDataDTO> getOrderedNCLineDispositionsByLetter(long ncsn, String ncLetter, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(500);
        queryBuff.append(" SELECT ND.NCSN, ND.NC_LETTER, ND.LINE_NUMBER,");
        queryBuff.append(" ND.CAUSE_CODE, ND.DISPOSITION, ND.LOGINID,");
        queryBuff.append(" ND.LINE_QTY, ND.DISP_MTSN, ND.DRESP, ND.NDATE,");
        queryBuff.append(" ND.DISP_PN, ND.DISP_PN_SN, ND.CHILD_DOC_NCSN, ND.NC_LETTER_ORD,");
        queryBuff.append(" ND.POPUP_COMPLETE, ND.ATTACHMENT_GRP, ND.BUSINESS_UNIT,");
        queryBuff.append(" COST_OF_QUALITY, ND.REVISION, ND.IS_TEXT_REVISED,");
        queryBuff.append(" ND.ROUTE_CODE, ND.IS_POPUP_REVISED, ND.IS_ATTACHMENT_REVISED,");
        queryBuff.append(" ND.DETAIL_TASK_PLAN_REQ, ND.IS_LETTER_DELETED, ND.REFERENCE_DESIGNATOR,");
        queryBuff.append(" ND.INVESTIGATION_MTSN, ND.ATTACHMENT_GRP_INVESTIGATION,");
        queryBuff.append(" ND.IS_INVEST_TEXT_REVISED, ND.IS_INVEST_ATTACHMENT_REVISED,");
        queryBuff.append(" ND.SPLIT_TO_NCNUMBER, ND.NCLINE_D_PK, ND.SUBTIER_SUPPLIER,");
        queryBuff.append(" NONCONFORM.NCNUMBER, NONCONFORM.NC_WHO_RESP, NONCONFORM.NC_STATUS");
        queryBuff.append(" FROM NCLINE_D ND, NONCONFORM");
        queryBuff.append(" WHERE ");
        queryBuff.append(" (ND.NCSN = :NCSN)");
        queryBuff.append(" AND (ND.NC_LETTER = :NC_LETTER)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (ND.NCSN = NONCONFORM.NCSN)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT)");
        queryBuff.append(" ORDER BY NC_LETTER_ORD, LINE_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("NC_LETTER", ncLetter);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        List<NcLineDataDTO> ncLineDispList = new ArrayList<>();
        NcLineDataDTO ncLineData;

        for (Object[] queryRow : queryResponseList) {
            ncLineData = new NcLineDataDTO();

            ncLineData.setNcsn((BigDecimal) queryRow[0]);
            ncLineData.setNcLetter((String) queryRow[1]);
            ncLineData.setLineNumber((BigDecimal) queryRow[2]);
            ncLineData.setCauseCode((String) queryRow[3]);
            ncLineData.setDisposition((String) queryRow[4]);
            ncLineData.setLoginid((String) queryRow[5]);
            ncLineData.setLineQty((BigDecimal) queryRow[6]);
            ncLineData.setDispMtsn((BigDecimal) queryRow[7]);
            ncLineData.setDresp((String) queryRow[8]);
            ncLineData.setNdate((Date) queryRow[9]);
            ncLineData.setDispPn((String) queryRow[10]);
            ncLineData.setDispPnSn((String) queryRow[11]);
            ncLineData.setChildDocNcsn((BigDecimal) queryRow[12]);
            ncLineData.setNcLetterOrd((BigDecimal) queryRow[13]);
            ncLineData.setPopupComplete((String) queryRow[14]);
            ncLineData.setAttachmentGrp((BigDecimal) queryRow[15]);
            ncLineData.setBusinessUnit((String) queryRow[16]);
            ncLineData.setCostOfQuality((BigDecimal) queryRow[17]);
            ncLineData.setRevision((BigDecimal) queryRow[18]);
            ncLineData.setIsTextRevised((String) queryRow[19]);
            ncLineData.setRouteCode((String) queryRow[20]);
            ncLineData.setIsPopupRevised((String) queryRow[21]);
            ncLineData.setIsAttachmentRevised((String) queryRow[22]);
            ncLineData.setDetailTaskPlanReq((String) queryRow[23]);
            ncLineData.setIsLetterDeleted((String) queryRow[24]);
            ncLineData.setReferenceDesignator((String) queryRow[25]);
            ncLineData.setInvestigationMtsn((BigDecimal) queryRow[26]);
            ncLineData.setAttachmentGrpInvestigation((BigDecimal) queryRow[27]);
            ncLineData.setIsInvestTextRevised((String) queryRow[28]);
            ncLineData.setIsInvestAttachmentRevised((String) queryRow[29]);
            ncLineData.setSplitToNcnumber((String) queryRow[30]);
            ncLineData.setNclinePk((BigDecimal) queryRow[31]);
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
     * @return 
     */
    public List<NclineCls> getOrderedNCLineClosures(long ncsn, String businessUnit) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetterOrd"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "lineNumber"));

        return queryList(NclineCls.class, conditions, orders, session);
    }

    /**
     * This method retrieves the records from NC_SERIAL_CLS and NC_SERIAL_MASTER
     * tables for the given NCSN and Business Unit
     *
     * @param ncsn
     * @param businessUnit
     * @return 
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
        queryBuff.append(" NC_SERIAL_MASTER.RAW_UID,");
        queryBuff.append(" NC_SERIAL_MASTER.MOD_LINK_TRANSACT_SN");
        queryBuff.append(" FROM NC_SERIAL_CLS, NC_SERIAL_MASTER");
        queryBuff.append(" WHERE ");
        queryBuff.append(" (NC_SERIAL_CLS.NCSN = :NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NCSN = NC_SERIAL_MASTER.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT)");
        queryBuff.append(" ORDER BY NC_SERIAL_CLS.NC_TRANSACT_SN, NC_LETTER, LINE_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        NcSerialDataDTO ncSerialData;
        List<NcSerialDataDTO> ncSerialClsList = new ArrayList<>();

        for (Object[] queryRow : queryResponseList) {
            ncSerialData = new NcSerialDataDTO();
            ncSerialData.setNcTransactSn((BigDecimal) queryRow[0]);
            ncSerialData.setNcsn((BigDecimal) queryRow[1]);
            ncSerialData.setBusinessUnit((String) queryRow[2]);
            ncSerialData.setNcLetter((String) queryRow[3]);
            ncSerialData.setLineNumber((BigDecimal) queryRow[4]);
            ncSerialData.setQuantity(((BigDecimal) queryRow[5]));
            ncSerialData.setSn((String) queryRow[6]);
            ncSerialData.setDateCode((String) queryRow[7]);
            ncSerialData.setHeatCode((String) queryRow[8]);
            ncSerialData.setLotCode((String) queryRow[9]);
            ncSerialData.setTraceCode((String) queryRow[10]);
            ncSerialData.setStoredUid((String) queryRow[11]);
            ncSerialData.setConcatenatedUid((String) queryRow[12]);
            ncSerialData.setRawUid((String) queryRow[13]);
            ncSerialData.setModLinkTransactSn((BigDecimal) queryRow[14]);
            ncSerialClsList.add(ncSerialData);
        }
        return ncSerialClsList;
    }
    
    public List<NcSerialDataDTO> getNCSerialClosuresByModLink(long ncsn, String modLinkFrom, long modLinkSn, String businessUnit, List<String> businessUnitList) {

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
        queryBuff.append(" NC_SERIAL_MASTER.RAW_UID, NCLINE_D.DISPOSITION, G_DISP_CODES.MRP_DIS_CODE");
        queryBuff.append(" FROM NC_SERIAL_CLS, NC_SERIAL_MASTER, NCLINE_D, G_DISP_CODES");
        queryBuff.append(" WHERE ");
        queryBuff.append(" (NC_SERIAL_CLS.NCSN = :NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NCSN = NC_SERIAL_MASTER.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NCSN = NCLINE_D.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_CLS.NC_LETTER = NCLINE_D.NC_LETTER)");
        queryBuff.append(" AND (NC_SERIAL_CLS.LINE_NUMBER = NCLINE_D.LINE_NUMBER)");
        queryBuff.append(" AND (NC_SERIAL_CLS.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT)");
        queryBuff.append(" AND (G_DISP_CODES.DIS_CODE = NCLINE_D.DISPOSITION)");
        queryBuff.append(" AND (G_DISP_CODES.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST))");
//        if(!StringHelper.isNullorEmpty(lotCode)){
//            queryBuff.append(" AND (NC_SERIAL_MASTER.LOT_CODE = :LOT_CODE)");
//        } else {
//            queryBuff.append(" AND (NC_SERIAL_MASTER.LOT_CODE IS NULL or NC_SERIAL_MASTER.LOT_CODE = '' )");
//        }
//        if(!StringHelper.isNullorEmpty(dateCode)){
//            queryBuff.append(" AND (NC_SERIAL_MASTER.DATE_CODE = :DATE_CODE)");
//        } else {
//            queryBuff.append(" AND (NC_SERIAL_MASTER.DATE_CODE IS NULL or NC_SERIAL_MASTER.DATE_CODE = '' )");
//        }
//        if(!StringHelper.isNullorEmpty(heatCode)){
//            queryBuff.append(" AND (NC_SERIAL_MASTER.HEAT_CODE = :HEAT_CODE)");
//        } else {
//            queryBuff.append(" AND (NC_SERIAL_MASTER.HEAT_CODE IS NULL or NC_SERIAL_MASTER.HEAT_CODE = '' )");
//        }
        queryBuff.append(" AND (NC_SERIAL_MASTER.MOD_LINK_TRANSACT_SN = :modLinkSn)");
        queryBuff.append(" AND (NC_SERIAL_MASTER.MOD_LINK_FROM = :modLinkFrom)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);
        sqlQuery.setParameter("BUSINESS_UNIT_LIST", businessUnitList);
//        if(!StringHelper.isNullorEmpty(lotCode)){
//            sqlQuery.setParameter("LOT_CODE", lotCode);
//        }
//        if(!StringHelper.isNullorEmpty(dateCode)){
//            sqlQuery.setParameter("DATE_CODE", dateCode);
//        }
//        if(!StringHelper.isNullorEmpty(heatCode)){
//            sqlQuery.setParameter("HEAT_CODE", heatCode);
//        }
        sqlQuery.setParameter("modLinkSn", modLinkSn);
        sqlQuery.setParameter("modLinkFrom", modLinkFrom);
        List<Object[]> queryResponseList = sqlQuery.list();
        NcSerialDataDTO ncSerialData;
        List<NcSerialDataDTO> ncSerialClsList = new ArrayList<>();

        for (Object[] queryRow : queryResponseList) {
            ncSerialData = new NcSerialDataDTO();
            ncSerialData.setNcTransactSn((BigDecimal) queryRow[0]);
            ncSerialData.setNcsn((BigDecimal) queryRow[1]);
            ncSerialData.setBusinessUnit((String) queryRow[2]);
            ncSerialData.setNcLetter((String) queryRow[3]);
            ncSerialData.setLineNumber((BigDecimal) queryRow[4]);
            ncSerialData.setQuantity(((BigDecimal) queryRow[5]));
            ncSerialData.setSn((String) queryRow[6]);
            ncSerialData.setDateCode((String) queryRow[7]);
            ncSerialData.setHeatCode((String) queryRow[8]);
            ncSerialData.setLotCode((String) queryRow[9]);
            ncSerialData.setTraceCode((String) queryRow[10]);
            ncSerialData.setStoredUid((String) queryRow[11]);
            ncSerialData.setConcatenatedUid((String) queryRow[12]);
            ncSerialData.setRawUid((String) queryRow[13]);
            ncSerialData.setDisposition((String) queryRow[14]);
            ncSerialData.setMrpDisCode((String) queryRow[15]);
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
     * @return 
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
        queryBuff.append(" FROM NC_SERIAL_DISP, NC_SERIAL_MASTER");
        queryBuff.append(" WHERE ");
        queryBuff.append(" (NC_SERIAL_DISP.NCSN = :NCSN) ");
        queryBuff.append(" AND (NC_SERIAL_DISP.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND (NC_SERIAL_DISP.NCSN = NC_SERIAL_MASTER.NCSN)");
        queryBuff.append(" AND (NC_SERIAL_DISP.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN)");
        queryBuff.append(" AND (NC_SERIAL_DISP.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT)");
        queryBuff.append(" ORDER BY NC_SERIAL_DISP.NC_TRANSACT_SN, NC_LETTER, LINE_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> queryResponseList = sqlQuery.list();
        NcSerialDataDTO ncSerialData;
        List<NcSerialDataDTO> ncSerialDispList = new ArrayList<>();

        for (Object[] queryRow : queryResponseList) {
            ncSerialData = new NcSerialDataDTO();
            ncSerialData.setNcTransactSn((BigDecimal) queryRow[0]);
            ncSerialData.setNcsn((BigDecimal) queryRow[1]);
            ncSerialData.setBusinessUnit((String) queryRow[2]);
            ncSerialData.setNcLetter((String) queryRow[3]);
            ncSerialData.setLineNumber((BigDecimal) queryRow[4]);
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

    public void saveNcSerialCls(NcSerialCls ncSerialCls) throws Exception {
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ncSerialCls);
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
    
     public NcLineDataDTO getOrderedNCLineDispByLineLetter(long ncsn, String letter, long line, String businessUnit, List<String> buList) {

        if (ncsn <= 0 || StringHelper.isNullorEmpty(businessUnit)) {
            throw new IllegalArgumentException(
                    "The provided arguments are invalid. NCSN: " + ncsn + ", Business Unit: " + businessUnit);
        }

        StringBuilder queryBuff = new StringBuilder(500);
        queryBuff.append(" SELECT ND.NCSN, ND.NC_LETTER, ND.LINE_NUMBER,");
        queryBuff.append(" ND.CAUSE_CODE, ND.DISPOSITION, ND.LOGINID, ND.LINE_QTY,");
        queryBuff.append(" NONCONFORM.NCNUMBER, NONCONFORM.NC_WHO_RESP, NONCONFORM.NC_STATUS, G_DISP_CODES.MRP_DIS_CODE");
        queryBuff.append(" FROM NCLINE_D ND, NONCONFORM, G_DISP_CODES");
        queryBuff.append(" WHERE (ND.NCSN = :NCSN)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = :BUSINESS_UNIT)");
        queryBuff.append(" AND ND.LINE_NUMBER = :LINE_NUMBER");
        queryBuff.append(" AND ND.NC_LETTER = :LETTER");
        queryBuff.append(" AND (ND.NCSN = NONCONFORM.NCSN)");
        queryBuff.append(" AND (ND.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT)");
        queryBuff.append(" AND (ND.DISPOSITION = G_DISP_CODES.DIS_CODE)");
        queryBuff.append(" AND (G_DISP_CODES.BUSINESS_UNIT IN (:buList))");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(queryBuff.toString());
        sqlQuery.setParameter("NCSN", ncsn);
        sqlQuery.setParameter("BUSINESS_UNIT", businessUnit);
        sqlQuery.setParameter("LINE_NUMBER", line);
        sqlQuery.setParameter("LETTER", letter);
        sqlQuery.setParameter("buList", buList);

        List<Object[]> queryResponseList = sqlQuery.list();
        NcLineDataDTO ncLineData = new NcLineDataDTO();
        if(queryResponseList.size() > 0) {
            ncLineData.setNcsn((BigDecimal) queryResponseList.get(0)[0]);
            ncLineData.setNcLetter((String) queryResponseList.get(0)[1]);
            ncLineData.setLineNumber((BigDecimal) queryResponseList.get(0)[2]);
            ncLineData.setCauseCode((String) queryResponseList.get(0)[3]);
            ncLineData.setDisposition((String) queryResponseList.get(0)[4]);
            ncLineData.setLoginid((String) queryResponseList.get(0)[5]);
            ncLineData.setLineQty((BigDecimal) queryResponseList.get(0)[6]);

            ncLineData.setNcnumber((String) queryResponseList.get(0)[7]);
            ncLineData.setNcWhoResp((String) queryResponseList.get(0)[8]);
            ncLineData.setNcStatus((String) queryResponseList.get(0)[9]);
            ncLineData.setMrpDisCode((String) queryResponseList.get(0)[10]);
        } else {
            ncLineData = null;
        }
        return ncLineData;
    }

    public List<NclineD> getNclineDPerChildNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "childDocNcsn", ncsn));
        List <NclineD> list = queryList(NclineD.class, conditions, session);
        return list;
    }

    public List<Ncline> getOrderedNCLineDiscrepancy(long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetterOrd"));
        return queryList(Ncline.class, conditions, orderConditions);
    }
}
