// LINT_TAG 7BACEC0B2C92DCCA6B073737FCF3CCCAB5BD94BB5C088A60EE258127EB86AA94
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mob
 */

@Repository(value = "SupplierPerformanceReceivingDAO")
@Transactional
public class SupplierPerformanceReceivingDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReceivingDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getReceivingSuppliersForRating(SupplierPerformanceRequestDTO request, 
            SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitMBUList, boolean includeChildSuppliers) {
        
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%")) && request.getRatingBySupplier();
        Boolean bySupplierSrCategory = !StringHelper.isNullorEmpty(request.getSrCategorySupplier()) && request.getRatingBySupplier();
        String theOtherFields;
        switch (calcType) {
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", RI.PART_NUMBER as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, RI.COMM_REF_NUM as commodity";
                break;
            default:
                theOtherFields = "";
                break;
        }
        //vendor is by default
        sqlChildSupplier.append(" UNION SELECT DISTINCT V.PARENT_V_NUMBER as supplier, ");
        sql.append("SELECT DISTINCT RI.SUPPLIER as supplier, ");
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM RI_RECORD RI, G_VENDOR V WHERE (1=1) ", theOtherFields));
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM RI_RECORD RI, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        /** @TODO use MaxDayBack and QUAL_USES_DATE_REC on dates!!! */
        sqlCommon.append(" AND (((RI.DATE_REC >= :startDateOfMonth) AND (RI.DATE_REC <= :endDateOfMonth)) ");
        sqlCommon.append("   OR ((RI.DATE_COMPLETED >= :startDateOfMonth) AND (RI.DATE_COMPLETED <= :endDateOfMonth))) ");
        sqlCommon.append(" AND (RI.SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (RI.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (RI.INSP_ORIGIN = 'R') ");  //Only (R)eceiving inpections; no (S)ource or (I)nternal
        sqlCommon.append(" AND (RI.BUSINESS_UNIT = :BU) ");

        switch (calcType) {
            //vendor is by default, no need to used here...
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber()) && (!request.getPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (RI.PART_NUMBER = :PART_NUMBER) ");
                }
                else {
                    sqlCommon.append(" AND (RI.PART_NUMBER IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode()) && (!request.getCommodityCode().equals("<ALL>"))) {
                    sqlCommon.append(" AND (RI.COMM_REF_NUM = :COMM_REF_NUM) ");
                }
                else {
                    sqlCommon.append(" AND (RI.COMM_REF_NUM IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (!request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
            default:
                break;
        }
                
        //sqlCommon.append(" AND V.PARENT_V_NUMBER is not NULL ");  //PARENT_V_NUMBER is already filtered in the subquery; not needed here
        
        sql.append(sqlCommon); 
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }

        if (bySupplier) {
            sql.append(" AND (RI.SUPPLIER = :SUPPLIER) ");
        } else if (bySupplierSrCategory) {
            sql.append(" AND (V.SR_CATEGORY = :SR_CATEGORY) ");
        } else {  /* else No filter for suppliers */
            sql.append(" AND (RI.SUPPLIER IS NOT NULL) ");
        }

        sqlChildSupplier.append(" AND (RI.SUPPLIER in (select V_NUMBER from G_VENDOR CV where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER IS NOT NULL) ");
        }
        sqlChildSupplier.append(" AND (CV.BUSINESS_UNIT = RI.BUSINESS_UNIT))) ");

        if(includeChildSuppliers) {
            sql.append(sqlChildSupplier);
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        logger.debug("getReceivingSuppliersForRating query: "+sql.toString());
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
        logger.debug("getReceivingSuppliersForRating result list: "+qryResponseList.size());
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SpSupplierSearch(qryResponse, calcType));
        }
        return response;
        
    }

    public List<SupplierRIDelivery> getSupplierRIDeliveryRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, Date startDateOfMonth, Date endDateOfMonth, 
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,boolean includeChildSuppliers) {
        
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT R.BUSINESS_UNIT, ");
        sql.append("  R.RECEIVER_NUM,");
        sql.append("  S.SR_RECEIVER_ID,");
        sql.append("  R.SUPPLIER,");
        sql.append("  R.SITE_CODE,");
        sql.append("  R.PART_NUMBER,");
        sql.append("  R.PO_NUMBER,");
        sql.append("  R.LINE_NUMBER,");
        sql.append("  R.DATE_REC,");
        sql.append("  R.DUE_DATE,");
        sql.append("  R.DATE_COMPLETED,");
        sql.append("  S.SCHEDULE_DATE,");
        sql.append("  S.DATE_ORG_PROMISED,");
        sql.append("  R.QTY_ACCEPTED,");
        sql.append("  R.QTY_REJECTED,");
        sql.append("  R.LOT_QTY,");
        sql.append("  S.LOT_QTY as SR_LOT_QTY ");
        sql.append("FROM RI_RECORD R, SR_RECEIVER S ");
        sql.append("WHERE (S.RECEIVER_NUM = R.RECEIVER_NUM) ");
        sql.append("  AND (S.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("  AND (R.R_STATUS = 'A') ");
        sql.append("  AND (S.R_STATUS = 'A') ");
        sql.append("  AND (R.INSP_ORIGIN = 'R') ");  //Only (R)eceiving inpections; no (S)ource or (I)nternal
        sql.append("  AND (R.REINSPECT = 'F') ");
        sql.append("  AND (R.DATE_REC >= :startDateOfMonth) AND (R.DATE_REC <= :endDateOfMonth) ");
        //sql.append("  AND (P.PO_NUMBER = R.PO_NUMBER) AND (P.RELEASE_NUM = R.RELEASE_NUM) AND (P.PO_LINE = R.LINE_NUMBER) and (P.BUSINESS_UNIT = R.BUSINESS_UNIT) ");

        //To support Multiple Master BU, we MUST limit results to either the current
        //  LBU when ran from there, or if in the MBU we must find records in itself 
        //  or all child BUs.
        sql.append(" AND (R.BUSINESS_UNIT IN (:CHILD_BU_LIST)) ");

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

        if ("F".equals(srSetup.getNullDateOntime())) {  //ignore receivers with blank dates
            if (srSetup.getUseRecDateMRP().equals("T")) {
                sql.append(" AND (R.DUE_DATE IS NOT NULL) ");
            }
            else if (srSetup.getUseRecDatePromised().equals("T")) {
                sql.append(" AND (S.DATE_ORG_PROMISED IS NOT NULL) ");
            }
            else {  /* Default */
                sql.append(" AND (S.SCHEDULE_DATE IS NOT NULL) ");
            }
        }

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

        List<SupplierRIDelivery> resultList = new ArrayList<>();
        
         for(Object[] item: qryResponse){
            SupplierRIDelivery dto = new SupplierRIDelivery(item);
            resultList.add(dto);
        }
        return resultList;
    }
    
}
