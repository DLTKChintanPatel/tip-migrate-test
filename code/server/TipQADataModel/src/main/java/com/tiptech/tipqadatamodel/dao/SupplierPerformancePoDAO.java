// LINT_TAG 1DEBCB03E72B665BA12DBC1536639924C4523E8C3003C4543D14F0F24AD81DD6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierPORecord;
import com.tiptech.tipqadatamodel.dto.PoDetailsDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
 * @author mob
 */
@Repository(value = "SupplierPerformancePoDAO")
@Transactional
public class SupplierPerformancePoDAO {

    final static Logger logger = LogManager.getLogger(SupplierPerformancePoDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getPoSuppliersForRating(SupplierPerformanceRequestDTO request, 
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitMBUList, boolean includeChildSuppliers) {
        
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%")) && request.getRatingBySupplier();
        Boolean bySupplierSrCategory = !StringHelper.isNullorEmpty(request.getSrCategorySupplier()) && request.getRatingBySupplier();
        Boolean calcByCommodity = false;
        String theOtherFields = "";
        String joinIMForCommodity = "";
        switch (calcType) {
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", P.PART_NUMBER as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, G.COMM_REF_NUM as commodity";
                calcByCommodity = true;
                joinIMForCommodity = "AND (P.BUSINESS_UNIT = G.BUSINESS_UNIT) AND (P.PART_NUMBER = G.PART_NUMBER) AND (P.PART_REVISION = G.PART_REVISION) "; 
                break;
            default:
                break;
        }
        //vendor is by default
        sqlChildSupplier.append(" UNION SELECT DISTINCT V.PARENT_V_NUMBER as supplier, ");
        sql.append("SELECT DISTINCT P.SUPPLIER as supplier, ");
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM RI_PO_LINE_ITEM P, G_VENDOR V ", theOtherFields));
            if (calcByCommodity) {
                sqlCommon.append(", G_ITEM_MASTER G ");
            }
            sqlCommon.append("WHERE (1=1) ");
            if (calcByCommodity) {
                sqlCommon.append(joinIMForCommodity);
            }
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM RI_PO_LINE_ITEM P, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            if (calcByCommodity) {
                sqlCommon.append(", G_ITEM_MASTER G ");
            }
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
            if (calcByCommodity) {
                sqlCommon.append(joinIMForCommodity);
            }
        }
        
        /** @TODO use MaxDayBack and QUAL_USES_DATE_REC on dates!!! */
        sqlCommon.append(" AND ((P.PROCESS_DATE >= :startDateOfMonth) AND (P.PROCESS_DATE <= :endDateOfMonth)) ");
        sqlCommon.append(" AND (P.SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (P.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (P.BUSINESS_UNIT = :BU) ");

        switch (calcType) {
            /* vendor is by default, no need to used here... */
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber()) && (!request.getPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (P.PART_NUMBER = :PART_NUMBER) ");
                }
                else {
                    sqlCommon.append(" AND (P.PART_NUMBER IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode()) && (!request.getCommodityCode().equals("<ALL>"))) {
                    sqlCommon.append(" AND (G.COMM_REF_NUM = :COMM_REF_NUM) ");
                }
                else {
                    sqlCommon.append(" AND (G.COMM_REF_NUM IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (!request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
            default:
                break;
        }
                
        //sqlCommon.append(" AND V.PARENT_V_NUMBER is not NULL ");
        sql.append(sqlCommon); 
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }

        if (bySupplier) {
            sql.append(" AND (P.SUPPLIER = :SUPPLIER) ");
        } else if (bySupplierSrCategory) {
            sql.append(" AND (V.SR_CATEGORY = :SR_CATEGORY) ");
        } else {
            /* else No filter for suppliers */
            sql.append("AND (P.SUPPLIER IS NOT NULL) ");
        }

        sqlChildSupplier.append(" AND (P.SUPPLIER in (select V_NUMBER from G_VENDOR CV where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER IS NOT NULL) ");
        }
        sqlChildSupplier.append(" AND (CV.BUSINESS_UNIT = P.BUSINESS_UNIT))) ");

        if(includeChildSuppliers) {
            sql.append(sqlChildSupplier);
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        logger.debug("getPoSuppliersForRating query: "+sql.toString());
        query.setParameterList("BU_LIST", businessUnitMBUList);
        query.setParameter("BU", request.getBusinessUnit());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }

        switch (calcType) {
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber()) && (!request.getPartNumber().equals("<ALL>"))) {
                    query.setParameter("PART_NUMBER", request.getPartNumber());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_PN", request.getSrCategoryPartNumber());
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode()) && (!request.getCommodityCode().equals("<ALL>"))) {
                    query.setParameter("COMM_REF_NUM", request.getCommodityCode());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (!request.getSrCategoryCommodity().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_CC", request.getSrCategoryCommodity());
                }
                break;
            default:
                break;
        }

        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        } else if (bySupplierSrCategory) {
            query.setParameter("SR_CATEGORY", request.getSrCategorySupplier());
        }
        
        List<Object[]> qryResponseList = query.list();
        logger.debug("getPoSuppliersForRating result list: "+qryResponseList.size());
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SpSupplierSearch(qryResponse, calcType));
        }
        return response;
        
    }

    public List<SupplierPORecord> getSupplierPORecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, Date startDateOfMonth, Date endDateOfMonth, List<String> childBusinessUnitList, 
            List<String> businessUnitMBUList, String whichDueDate, Boolean isPriorOutstanding, boolean includeChildSuppliers) {
        
        StringBuilder sql = new StringBuilder(2048);
        
        String dueDateField;
        switch (whichDueDate) {
            case "M":
                dueDateField = "H.DATE_MRP_NEEDED";
                break;
            case "P":
                dueDateField = "H.DATE_ORG_PROMISED";
                break;
            default:
                dueDateField = "H.SCHEDULE_DATE";
                break;
        }

        // rjw 2/8/2018 : 
        //  We need to find all PO's for a supplier that have been completed in 
        //    the current period, or that are still open from a previous period.        
        //
        //  There may not being any RI_RECORDS or SR_RECEIVERS for a PO, so we
        //    use a union and find where not exists to get those 
        //  We'll use a "With" temp table to get PO, Shipment & some lookup fields
        //    then do 2 selects joined by the union.
        //  Once we get the set of data, we'll do some filtering on the outer select.
        //
        //  So it looks something like this:
        //  with POData as (.. RI_PO_LINE_ITEM, RI_PO_LINE_SHIPMENT ...),
        //       
        //  select * from (
        //    select [bunch of fields] from POData, RI_RECORD, SR_RECEIVER
        //      where [exists] 
        //    union
        //    select [bunch of fields] from POData
        //      where not exists (select from RI_RECORD, SR_RECEIVER)
        //  )
        //  where [part_number = ..] or [comm_ref_num = ..] or [part_buyer = ..] etc
        //
        //  Unfortunately the field order in the inner selects are important as we're 
        //    mapping the results to the SupplierPORecord, otherwise we could
        //    just do a select * from POData.
                
        sql.append("with POData as (");
        sql.append("  SELECT P.BUSINESS_UNIT, P.SUPPLIER,  P.SITE_CODE,  P.PART_NUMBER, ");
        sql.append("    P.PO_NUMBER,  P.PO_LINE, H.SCHEDULE_DATE,  H.DATE_ORG_PROMISED, ");
        sql.append("    P.PO_LINE_STATUS,  P.RELEASE_NUM,  H.SHIPMENT_NUM,  H.SHIPMENT_QTY,  H.DATE_MRP_NEEDED,  P.PROCESS_DATE, ");
        sql.append("    :PO_PERIOD as PO_PERIOD, ");
        sql.append("    (select COMM_REF_NUM from G_ITEM_MASTER where PART_NUMBER = p.PART_NUMBER and BUSINESS_UNIT in (:BU_MBU_LIST)) as COMM_REF_NUM, ");
        sql.append("    (select PART_BUYER from G_ITEM_MASTER where PART_NUMBER = p.PART_NUMBER and BUSINESS_UNIT in (:BU_MBU_LIST)) as PART_BUYER ");
        sql.append("  FROM RI_PO_LINE_ITEM P, RI_PO_LINE_SHIPMENT H ");
        sql.append(" WHERE (P.SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR ");
        if(includeChildSuppliers) {
            sql.append("   WHERE (V_NUMBER = :SUPPLIER OR PARENT_V_NUMBER = :SUPPLIER) ");
        } else {
            sql.append("   WHERE (V_NUMBER = :SUPPLIER) ");
        }
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT in (:BU_MBU_LIST) or G_VENDOR.BUSINESS_UNIT IN (:CHILD_BU_LIST)))) ");
        /* To support Multiple Master BU, we MUST limit results to either the current
            LBU when ran from there, or if in the MBU we must find records in itself 
            or all child BUs. */
        sql.append("   AND (P.BUSINESS_UNIT IN (:CHILD_BU_LIST)) ");
        if (isPriorOutstanding) {
            sql.append(String.format("  AND (%s < :startDateOfMonth) ", dueDateField));
        } else {
            sql.append(String.format("  AND (%s >= :startDateOfMonth) AND (%s <= :endDateOfMonth) ", dueDateField, dueDateField));
        }
        sql.append("  AND (H.PO_NUMBER = P.PO_NUMBER) ");
        sql.append("  AND (H.RELEASE_NUM = P.RELEASE_NUM) ");
        sql.append("  AND (H.PO_LINE = P.PO_LINE) ");
        sql.append("  and (H.BUSINESS_UNIT = P.BUSINESS_UNIT) ");
        sql.append("  AND (H.SHIPMENT_QTY > 0) ");
        sql.append(") ");
        sql.append("SELECT * from (");
        sql.append("  SELECT P.BUSINESS_UNIT, ");
        sql.append("    R.RECEIVER_NUM, ");
        sql.append("    S.SR_RECEIVER_ID, ");
        sql.append("    P.SUPPLIER, ");
        sql.append("    P.SITE_CODE, ");
        sql.append("    P.PART_NUMBER, ");
        sql.append("    P.PO_NUMBER, ");
        sql.append("    P.PO_LINE, ");
        sql.append("    R.DATE_REC, ");
        sql.append("    R.DUE_DATE, ");
        sql.append("    R.DATE_COMPLETED, ");
        sql.append("    P.SCHEDULE_DATE, ");
        sql.append("    P.DATE_ORG_PROMISED, ");
        sql.append("    R.QTY_ACCEPTED, ");
        sql.append("    R.QTY_REJECTED, ");
        sql.append("    R.LOT_QTY, ");
        sql.append("    S.LOT_QTY as SR_LOT_QTY, ");
        sql.append("    P.PO_LINE_STATUS, ");
        sql.append("    P.RELEASE_NUM, ");
        sql.append("    P.SHIPMENT_NUM, ");
        sql.append("    P.SHIPMENT_QTY, ");
        sql.append("    P.DATE_MRP_NEEDED, ");
        sql.append("    P.PROCESS_DATE, ");
        sql.append("    P.PO_PERIOD, ");
        sql.append("    P.COMM_REF_NUM, ");
        sql.append("    P.PART_BUYER ");
        sql.append("  FROM POData P, RI_RECORD R, SR_RECEIVER S ");
        sql.append("  WHERE (P.PO_NUMBER = R.PO_NUMBER) AND (P.RELEASE_NUM = R.RELEASE_NUM) ");
        sql.append("      AND (P.PO_LINE = R.LINE_NUMBER) AND (P.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("    AND (S.RECEIVER_NUM = R.RECEIVER_NUM) AND (S.SHIPMENT_NUM = P.SHIPMENT_NUM) ");
        sql.append("      AND (S.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("    AND (R.R_STATUS = 'A') ");
        sql.append("    AND (S.R_STATUS = 'A') ");
        sql.append("    AND (R.INSP_ORIGIN = 'R') ");
        sql.append("    AND (R.REINSPECT = 'F') ");
        if (isPriorOutstanding) {
          sql.append("    AND (R.DATE_REC >= :startDateOfMonth) AND (R.DATE_REC <= :endDateOfMonth) ");
        }
        else {
          sql.append("    AND (R.DATE_REC <= :endDateOfMonth) ");
        }
        sql.append("  UNION ");
        sql.append("  SELECT P.BUSINESS_UNIT, ");
        sql.append("    '' as RECEIVER_NUM, ");
        sql.append("    0 as SR_RECEIVER_ID, ");
        sql.append("    P.SUPPLIER, ");
        sql.append("    P.SITE_CODE, ");
        sql.append("    P.PART_NUMBER, ");
        sql.append("    P.PO_NUMBER, ");
        sql.append("    P.PO_LINE, ");
        sql.append("    null as DATE_REC, ");
        sql.append("    null as DUE_DATE, ");
        sql.append("    null as DATE_COMPLETED, ");
        sql.append("    P.SCHEDULE_DATE, ");
        sql.append("    P.DATE_ORG_PROMISED, ");  
        sql.append("    0 as QTY_ACCEPTED, ");
        sql.append("    0 as QTY_REJECTED, ");
        sql.append("    0 as LOT_QTY, ");
        sql.append("    0 as SR_LOT_QTY, ");
        sql.append("    P.PO_LINE_STATUS, ");
        sql.append("    P.RELEASE_NUM, ");
        sql.append("    P.SHIPMENT_NUM, ");
        sql.append("    P.SHIPMENT_QTY, ");
        sql.append("    P.DATE_MRP_NEEDED, "); 
        sql.append("    P.PROCESS_DATE, ");
        sql.append("    P.PO_PERIOD, ");
        sql.append("    P.COMM_REF_NUM, ");
        sql.append("    P.PART_BUYER ");
        sql.append("  FROM POData P ");
        sql.append("  WHERE not exists ( ");
        sql.append("    SELECT RISN from RI_RECORD R, SR_RECEIVER S ");
        sql.append("      WHERE (P.PO_NUMBER = R.PO_NUMBER) AND (P.RELEASE_NUM = R.RELEASE_NUM) ");
        sql.append("      AND (P.PO_LINE = R.LINE_NUMBER) AND (P.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("      AND (R.R_STATUS = 'A') ");
        sql.append("      AND (R.INSP_ORIGIN = 'R') ");
        sql.append("      AND (R.REINSPECT = 'F') ");
        sql.append("      AND (S.RECEIVER_NUM = R.RECEIVER_NUM) AND (S.SHIPMENT_NUM = P.SHIPMENT_NUM) ");
        sql.append("      AND (S.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("    ) ");
        sql.append(") ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append(" AS PO_DATA ");
        }
        sql.append(" where (SHIPMENT_QTY > 0) ");
        //sql.append("AND (PO_LINE_STATUS = 'O') ");
        //sql.append("AND (SHIPMENT_QTY > SR_LOT_QTY) ");
                
        // Now add limiting conditions to the Outer Select
        
        //Replaced Purchase Types w/ Exclude Part Buyers
        if (!StringHelper.isNullorEmpty(srSetup.getExcludeReceiversWithBuyer())) {
            sql.append("  AND (PART_BUYER <> :PART_BUYER OR PART_BUYER IS NULL) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            sql.append("  AND (PART_NUMBER = :PART_NUMBER) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            sql.append("  AND (COMM_REF_NUM  = :COMM_REF_NUM) ");
        }

        if (isPriorOutstanding) {
            sql.append("  AND (PO_LINE_STATUS = 'O') ");
            sql.append("  and ((SR_LOT_QTY is null) or (SHIPMENT_QTY > SR_LOT_QTY )) ");
        }

        sql.append("ORDER BY PO_NUMBER, RELEASE_NUM, PO_LINE, SHIPMENT_NUM, DATE_REC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("CHILD_BU_LIST", childBusinessUnitList);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);
        query.setParameter("SUPPLIER", spSupplierSearch.getSupplier());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            query.setParameter("PART_NUMBER", spSupplierSearch.getPartNumber());
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            query.setParameter("COMM_REF_NUM", spSupplierSearch.getCommodity());
        }
        
        if (!StringHelper.isNullorEmpty(srSetup.getExcludeReceiversWithBuyer())) {
            query.setParameter("PART_BUYER", srSetup.getExcludeReceiversWithBuyer());
        }

        query.setParameter("PO_PERIOD", isPriorOutstanding ? "P" : "C");

        List<Object[]> qryResponse = query.list();

        List<SupplierPORecord> resultList = new ArrayList<>();
        
         for(Object[] item: qryResponse){
            SupplierPORecord dto = new SupplierPORecord(item);
            resultList.add(dto);
        }
        return resultList;
    }

    public boolean isValidReceiverRecForLetterDistReport(PoDetailsDTO poDetails, SrVendorLetter reportSetup) {
        boolean validRecord = false;
        BigDecimal lowerPoint = new BigDecimal("0.00");
        if(reportSetup == null) {
            return true;
        }
        if((lowerPoint.compareTo(poDetails.getDaysEarly()) != 0 && "T".equals(reportSetup.getShowEarly())) ||
                (lowerPoint.compareTo(poDetails.getDaysLate()) != 0 && "T".equals(reportSetup.getShowLate())) ||
                    ((lowerPoint.compareTo(poDetails.getDaysLate()) == 0 && lowerPoint.compareTo(poDetails.getDaysEarly()) == 0)
                            && "T".equals(reportSetup.getShowOntime()))) {
            validRecord = true;
        }

        return validRecord;
    }
    
    public List<PoDetailsDTO> getPoDetailsForReport(String supplier, String siteCode, List<String> businessUnits, boolean bySiteCode, Date fromDate, Date toDate, SrVendorLetter reportSetup){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT RI_RECORD.po_number         AS po_number,\n" +
                    "         RI_RECORD.line_number       AS po_line,\n" +
                    "         RI_RECORD.release_num       AS release_num,\n" +
                    "         RI_RECORD.part_number       AS part_number,\n" +
                    "         RI_RECORD.date_rec          AS date_rec,\n" +
                    "         RI_RECORD.BUSINESS_UNIT,\n" +
                    "         SR_RECEIVER.date_org_promised AS S_P_date,\n" +
                    "         SR_RECEIVER.lot_qty         AS qty_received,\n" +
                    "         SR_DELIVERY.days_early      AS days_early,\n" +
                    "         SR_DELIVERY.days_late       AS days_late \n" +
                    "    FROM SR_RECEIVER\n" +
                    "         LEFT JOIN SR_DELIVERY\n" +
                    "             ON     (SR_RECEIVER.RECEIVER_NUM = SR_DELIVERY.RECEIVER_NUM)\n" +
                    "                AND (SR_RECEIVER.SR_RECEIVER_ID = SR_DELIVERY.SR_RECEIVER_ID)\n" +
                    "                AND (SR_RECEIVER.BUSINESS_UNIT = SR_DELIVERY.BUSINESS_UNIT),\n" +
                    "         RI_RECORD\n" +
                    "   WHERE     RI_RECORD.receiver_num = SR_RECEIVER.receiver_num\n" +
                    "         AND RI_RECORD.business_unit = SR_RECEIVER.business_unit\n" +
                    "         AND RI_RECORD.SUPPLIER = :SUPPLIER \n");
        //Todo: Idetify if site code is needed in query or not, remove filter if not needed
        if(bySiteCode){
            sql.append("         AND RI_RECORD.SITE_CODE = :SITE_CODE \n");
        }
        sql.append("         AND (RI_RECORD.BUSINESS_UNIT IN (:BUSINESS_UNITS))\n" +
                    "         AND (    (RI_RECORD.DATE_REC >= :FROM_DATE)\n" +
                    "              AND (RI_RECORD.DATE_REC < :TO_DATE))\n" +
                    "         AND (   ( ( (sr_delivery.DAYS_EARLY = 0 AND sr_delivery.DAYS_LATE = 0)))\n" +
                    "              OR ( (sr_delivery.DAYS_EARLY > 0))\n" +
                    "              OR ( (sr_delivery.DAYS_LATE > 0)))\n" +
                    "         AND RI_RECORD.r_status = 'A'\n" +
                    "         AND sr_receiver.r_status = 'A'\n" +
                    "ORDER BY RI_RECORD.date_rec");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("BUSINESS_UNITS", businessUnits);
        query.setParameter("SUPPLIER", supplier);
        if(bySiteCode){
            query.setParameter("SITE_CODE", siteCode);
        }
        query.setParameter("FROM_DATE", fromDate);
        query.setParameter("TO_DATE", toDate);

        List<Object[]> qryResponse = query.list();

        List<PoDetailsDTO> resultList = new ArrayList<>();
        
         for(Object[] item: qryResponse){
            PoDetailsDTO dto = new PoDetailsDTO(item);
            if(isValidReceiverRecForLetterDistReport(dto, reportSetup)) {
                resultList.add(dto);
            }
        }
        
        return resultList;
    }
    
}

