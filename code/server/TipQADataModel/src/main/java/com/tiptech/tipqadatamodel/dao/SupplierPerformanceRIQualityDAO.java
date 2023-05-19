// LINT_TAG 1066BF556E34F69EBFE501C69D13FA6C22DB34FB0BFDF1FF7FDD6358AB981C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierRIQuality;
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

import java.lang.annotation.Native;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceRIQualityDAO")
@Transactional
public class SupplierPerformanceRIQualityDAO {

    final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SupplierRIQuality> getSupplierRIQualityRecords(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList, 
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) {
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT R.BUSINESS_UNIT, ");
        sql.append("  R.RECEIVER_NUM,");
        sql.append("  R.SUPPLIER,");
        sql.append("  R.SITE_CODE,");
        sql.append("  R.PART_NUMBER,");
        sql.append("  R.PO_NUMBER,");
        sql.append("  R.LINE_NUMBER,");
        sql.append("  R.DATE_REC,");
        sql.append("  R.DATE_COMPLETED,");
        sql.append("  R.DUE_DATE,");
        sql.append("  R.QTY_ACCEPTED,");
        sql.append("  R.QTY_REJECTED,");
        sql.append("  R.QTY_SCRAP,");
        sql.append("  R.LOT_QTY, ");
        sql.append("  I.RECEIVING_OPPORTUNITY_COUNT, ");
        sql.append("  (SELECT sum(L.LINE_QTY) ");
        sql.append("     FROM NONCONFORM N, NCLINE_D L, G_CAUSE_CODES C ");
        sql.append("     WHERE (L.NCSN = N.NCSN) ");
        sql.append("       AND (L.CAUSE_CODE = C.CAUSE_CODE) ");
        sql.append("       AND (C.BUSINESS_UNIT IN (L.BUSINESS_UNIT, (SELECT PARENT_BU FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT = L.BUSINESS_UNIT ");
        sql.append("       AND BUSINESS_UNIT_REV = (SELECT MAX(BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT = L.BUSINESS_UNIT)))) ");
        sql.append("       AND (C.CHARGE_V = 'T') ");
        sql.append("       AND (L.BUSINESS_UNIT = N.BUSINESS_UNIT) ");
        sql.append("       AND (N.MOD_LINK_SN = R.RISN) ");
        sql.append("       AND (N.BUSINESS_UNIT = R.BUSINESS_UNIT)");
        sql.append("       AND (N.MOD_LINK_FROM = 'RI')");
        sql.append("     ) as DEFECT_QTY ");
        sql.append("FROM RI_RECORD R, G_ITEM_MASTER I ");
        sql.append("WHERE (I.PART_NUMBER = R.PART_NUMBER) ");
        sql.append("AND (I.BUSINESS_UNIT IN (R.BUSINESS_UNIT, (SELECT PARENT_BU FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT = R.BUSINESS_UNIT ");
        sql.append("AND BUSINESS_UNIT_REV = (SELECT MAX(BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT = R.BUSINESS_UNIT)))) ");
        sql.append("  AND (R.R_STATUS = 'A') ");
        sql.append("  AND (R.INSP_ORIGIN = 'R') ");  //Only (R)eceiving inpections; no (S)ource or (I)nternal

        //To support Multiple Master BU, we MUST limit results to either the current
        //  LBU when ran from there, or if in the MBU we must find records in itself 
        //  or all child BUs.
        sql.append(" AND (R.BUSINESS_UNIT IN (:CHILD_BU_LIST)) ");

        if ("T".equals(srSetup.getQualUsesDateRec())) {
            sql.append("  AND (R.DATE_REC >= :startDateOfMonth) AND (R.DATE_REC <= :endDateOfMonth) ");
        }
        else {
            sql.append("  AND (R.DATE_COMPLETED >= :startDateOfMonth) AND (R.DATE_COMPLETED <= :endDateOfMonth) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            sql.append(" AND (R.PART_NUMBER = :PART_NUMBER) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            sql.append(" AND (R.COMM_REF_NUM  = :COMM_REF_NUM) ");
        }
        
        sql.append(" AND (R.SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR ");
        if(includeChildSuppliers) {
            sql.append("  WHERE (V_NUMBER = :SUPPLIER OR PARENT_V_NUMBER = :SUPPLIER) ");
        } else {
            sql.append("  WHERE (V_NUMBER = :SUPPLIER) ");
        }
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT in (:BU_MBU_LIST) or G_VENDOR.BUSINESS_UNIT IN (:CHILD_BU_LIST)))) ");

        //Replaced Purchase Types w/ Exclude Part Buyers
        if (!StringHelper.isNullorEmpty(srSetup.getExcludeReceiversWithBuyer())) {
            sql.append(" AND (R.PART_BUYER <> :PART_BUYER OR R.PART_BUYER IS NULL) ");
        }
        //if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
        //    sql.append(" AND (P.PURCHASE_TYPE IN (:PURCHASE_TYPES)) ");
        //}
        
        // Receiver must have evidence of quality to show up
        //njp 11/01/18: don't filter the records with accepted and rejected qty 0.
        //sql.append(" and (R.QTY_ACCEPTED + R.QTY_REJECTED > 0)");

        sql.append("ORDER BY R.RECEIVER_NUM, R.SITE_CODE, R.PART_NUMBER, R.DATE_REC, R.DATE_COMPLETED ");
        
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
        //if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
        //    List<String> pTypes = Pattern.compile(";")
        //                                .splitAsStream(srSetup.getPoPurchaseTypes())
        //                                .collect(Collectors.toList());
        //    query.setParameterList("PURCHASE_TYPES", pTypes);
        //}

        List<Object[]> qryResponse = query.list();

        List<SupplierRIQuality> resultList = new ArrayList<>();
        
         for (Object[] item: qryResponse) {
            SupplierRIQuality dto = new SupplierRIQuality(item);
//            dto.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            dto.setMessage("RI Quality");
            resultList.add(dto);
        }
        return resultList;
    }
    
}
