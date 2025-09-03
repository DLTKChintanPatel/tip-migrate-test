// LINT_TAG 63FC322AED27DA025C69EA3AAFD5AD8AC0326932CA9CF0B443BE3556BCB1F898
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierNCRecord;
import com.tiptech.tipqadatamodel.domain.SupplierNcLetterAndLineLevel;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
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

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;


/**
 *
 * @author mwi
 */

@Repository(value = "NonconformanceRatingDAO")
@Transactional
public class NonconformanceRatingDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NonconformanceRatingDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SrSetupDAO srSetupDAO;
    
    public List<SupplierNCRecord> getSupplierNonconformanceRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList, Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers){
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select N.NCSN, N.NCNUMBER, N.NC_STATUS, N.TYPE_SR_CLASS, ");
        sql.append("N.NC_PN, 0 as lotsRated, N.NC_QTY_NC, 0 as piecesRated, N.NC_LOT_QTY, N.NC_DATE_DIS, ");
        sql.append("N.NC_DATE_CLS, N.NC_DATE_APPR, N.NC_SUPPLIER, N.SITE_CODE, ");
        sql.append("N.NC_TYPE, N.NC_TYPE_REV, N.BUSINESS_UNIT ");
        sql.append("from NONCONFORM N, NC_TYPE_HIST NT ");
        if(includeChildSuppliers) {
            sql.append("where (N.NC_SUPPLIER in (select V_NUMBER from G_VENDOR where (V_NUMBER = :SUPPLIER or PARENT_V_NUMBER = :SUPPLIER) ");
        } else {
            sql.append("where (N.NC_SUPPLIER in (select V_NUMBER from G_VENDOR where (V_NUMBER = :SUPPLIER) ");
        }
        sql.append("and (BUSINESS_UNIT in (:BU_MBU_LIST) or BUSINESS_UNIT IN (:CHILD_BU_LIST)))) ");
        
        switch (spSupplierSearch.getCalcType()) {
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
                    sql.append(" and N.NC_PN = :partNumber ");
                } 
                else {
                sql.append(" and N.NC_PN IS NOT NULL ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
                    sql.append(" and N.NC_COMMODITY = :commodity ");
                } 
                else {
                    sql.append(" and N.NC_COMMODITY IS NOT NULL ");
                }
                break;
            default:
                break;
        }
        sql.append("and (N.BUSINESS_UNIT in (:CHILD_BU_LIST)) ");
        
        sql.append("and (N.NC_TYPE = NT.TYPE_CODE) and (N.BUSINESS_UNIT = NT.BUSINESS_UNIT) and (N.NC_TYPE_REV = NT.TYPE_REV) and (NT.TYPE_SR_RATE = 'T') ");
        sql.append("and (((NT.MOVE_CCA_TO_CLS = 'T') and ");
        sql.append("(((NT.SR_USE_NC_TYPE_STATUS = 'WA') and (N.NC_STATUS in ('WA','WCL','WCA','CLS')) and (N.NC_DATE_DIS >= :fromDate) and (N.NC_DATE_DIS < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'WCL') and (N.NC_STATUS in ('WCL','WCA','CLS')) and (N.NC_DATE_APPR >= :fromDate) and (N.NC_DATE_APPR < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'CLS') and (N.NC_STATUS in ('CLS')) and (N.NC_DATE_CLS >= :fromDate) and (N.NC_DATE_CLS < :toDate)))) ");
        sql.append("or ");
        sql.append("((NT.MOVE_CCA_TO_CLS = 'F') ");
        sql.append("and (((NT.SR_USE_NC_TYPE_STATUS = 'WA') and (N.NC_STATUS in ('WA','WCL','CLS')) and (N.NC_DATE_DIS >= :fromDate) AND (N.NC_DATE_DIS < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'WCL') and (N.NC_STATUS in ('WCL','CLS')) and (N.NC_DATE_APPR >= :fromDate) and (N.NC_DATE_APPR < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'CLS') and (N.NC_STATUS in ('CLS')) and (N.NC_DATE_CLS >= :fromDate) and (N.NC_DATE_CLS < :toDate))))) ");
        sql.append("and ( ");
        sql.append("((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'C') and ");
        sql.append("(N.NCSN in (select C.NCSN from NCLINE_C C, G_CAUSE_CODES G ");
        sql.append("where (C.CA_CODE = G.CAUSE_CODE) ");
        sql.append("and (G.BUSINESS_UNIT = N.BUSINESS_UNIT or G.BUSINESS_UNIT in (:BU_MBU_LIST)) ");
        sql.append("and (C.BUSINESS_UNIT = N.BUSINESS_UNIT) and (G.CHARGE_V = 'T')))) ");
        sql.append("or ");
        sql.append("((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'D') ");
        sql.append("and (N.NCSN in (select D.NCSN from NCLINE_D D, G_CAUSE_CODES G ");
        sql.append("where (D.CAUSE_CODE = G.CAUSE_CODE) ");
        sql.append("and (G.BUSINESS_UNIT = N.BUSINESS_UNIT or G.BUSINESS_UNIT in (:BU_MBU_LIST)) ");
        sql.append("and (D.BUSINESS_UNIT = N.BUSINESS_UNIT) and (G.CHARGE_V = 'T'))))) ");
                
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("CHILD_BU_LIST", childBusinessUnitList);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);
        query.setParameter("fromDate", startDateOfMonth);
        query.setParameter("toDate", endDateOfMonth);
        query.setParameter("SUPPLIER", spSupplierSearch.getSupplier());

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            query.setParameter("partNumber", spSupplierSearch.getPartNumber());
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            query.setParameter("commodity", spSupplierSearch.getCommodity());
        }
        
        logger.debug("SQL query is : " + sql.toString());
        
        List<Object[]> qryResponse = query.list();
        
        List<SupplierNCRecord> resultList = new ArrayList<>();
        
        for(Object[] item: qryResponse){
            SupplierNCRecord dto = new SupplierNCRecord(item);
            resultList.add(dto);
        }
        
        return resultList;
        
    }
    
    public List<SupplierNcLetterAndLineLevel> getLineAndLetterLevelDetails (long scsn, String businessUnit, List<String> businessUnitMBUList){
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select ND.NCSN, ND.NC_LETTER, ND.LINE_NUMBER, ND.CAUSE_CODE, ");
        sql.append("ND.DISPOSITION, ND.LINE_QTY ");
        sql.append("from NCLINE_D ND, NONCONFORM N, G_CAUSE_CODES GCC ");
        sql.append("where ND.NCSN = :scsn ");
        sql.append("and (ND.BUSINESS_UNIT = :businessUnit) ");
        sql.append("and (N.NCSN = ND.NCSN) ");
        sql.append("and (N.BUSINESS_UNIT = ND.BUSINESS_UNIT) ");
        sql.append("and (ND.CAUSE_CODE = GCC.CAUSE_CODE) ");
        sql.append("and (GCC.BUSINESS_UNIT = ND.BUSINESS_UNIT or GCC.BUSINESS_UNIT in (:BU_MBU_LIST)) ");
        sql.append("and (GCC.CHARGE_V = 'T') ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("scsn", scsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);  
        
        logger.debug("SQL query is : " + sql.toString());
        
        List<Object[]> qryResponse = query.list();
        
        List<SupplierNcLetterAndLineLevel> resultList = new ArrayList<>();
        
        for(Object[] item: qryResponse){
            SupplierNcLetterAndLineLevel dto = new SupplierNcLetterAndLineLevel(item);
            resultList.add(dto);
        }
        
        return resultList;
    }
    
    public List<SpSupplierSearch> getSuppliersForNcRating(SupplierPerformanceRequestDTO request, 
            SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitMBUList, boolean includeChildSuppliers){
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%")) && request.getRatingBySupplier();
        Boolean bySupplierSrCategory = !StringHelper.isNullorEmpty(request.getSrCategorySupplier()) && request.getRatingBySupplier();
        String theOtherFields = "";
        
        switch (calcType) {
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", N.NC_PN as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, N.NC_COMMODITY as commodity";
                break;
            default:
                break;
        }
        
        sqlChildSupplier.append(" union select distinct V.PARENT_V_NUMBER as supplier, ");
        
        sql.append("select distinct N.NC_SUPPLIER as supplier, ");
        
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM NONCONFORM N, NC_TYPE NT, G_VENDOR V WHERE (1=1) ", theOtherFields));
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM NONCONFORM N, NC_TYPE NT, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        
        sqlCommon.append(" AND (N.NC_SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (N.BUSINESS_UNIT = :businessUnit) ");
        switch (calcType) {
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber()) && (!request.getPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" and N.NC_PN = :partNumber ");
                } 
                else {
                    sqlCommon.append(" and N.NC_PN IS NOT NULL ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode()) && (!request.getCommodityCode().equals("<ALL>"))) {
                    sqlCommon.append(" and N.NC_COMMODITY = :commodity ");
                } 
                else {
                    sqlCommon.append(" and N.NC_COMMODITY IS NOT NULL ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (!request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
            default:
                break;
        }
        sqlCommon.append(" and N.NC_TYPE = NT.TYPE_CODE ");
        sqlCommon.append(" and N.BUSINESS_UNIT = NT.BUSINESS_UNIT ");
        sqlCommon.append(" and NT.TYPE_SR_RATE = 'T' ");
        sqlCommon.append(" and (((NT.MOVE_CCA_TO_CLS = 'T') ");
        sqlCommon.append(" and (((NT.SR_USE_NC_TYPE_STATUS = 'WA') ");
        sqlCommon.append(" and (N.NC_STATUS in ('WA', 'WCL', 'WCA', 'CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_DIS >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_DIS < :toDate)) ");
        sqlCommon.append(" or ((NT.SR_USE_NC_TYPE_STATUS = 'WCL') ");
        sqlCommon.append(" and (N.NC_STATUS IN ('WCL', 'WCA', 'CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_APPR >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_APPR < :toDate)) ");
        sqlCommon.append(" or ((NT.SR_USE_NC_TYPE_STATUS = 'CLS') ");
        sqlCommon.append(" and (N.NC_STATUS in ('CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_CLS >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_CLS < :toDate)))) ");
        sqlCommon.append(" or (((NT.MOVE_CCA_TO_CLS = 'F') ");
        sqlCommon.append(" and (((NT.SR_USE_NC_TYPE_STATUS = 'WA') ");
        sqlCommon.append(" and (N.NC_STATUS in ('WA', 'WCL', 'CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_DIS >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_DIS < :toDate)) ");
        sqlCommon.append(" or ((NT.SR_USE_NC_TYPE_STATUS = 'WCL') ");
        sqlCommon.append(" and (N.NC_STATUS IN ('WCL', 'CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_APPR >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_APPR < :toDate)) ");
        sqlCommon.append(" or ((NT.SR_USE_NC_TYPE_STATUS = 'CLS') ");
        sqlCommon.append(" and (N.NC_STATUS in ('CLS')) ");
        sqlCommon.append(" and (N.NC_DATE_CLS >= :fromDate) ");
        sqlCommon.append(" and (N.NC_DATE_CLS < :toDate)))))) ");
        sqlCommon.append(" and (((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'C') ");
        sqlCommon.append(" and (N.NCSN in ");
        sqlCommon.append(" (select C.NCSN ");
        sqlCommon.append(" from NCLINE_C C, G_CAUSE_CODES G ");
        sqlCommon.append(" where (C.CA_CODE = G.CAUSE_CODE) ");
        sqlCommon.append(" and G.BUSINESS_UNIT in (:BU_LIST) ");
        sqlCommon.append(" and (C.BUSINESS_UNIT = N.BUSINESS_UNIT) ");
        sqlCommon.append(" and (G.CHARGE_V = 'T')))) ");
        sqlCommon.append(" or ((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'D') ");
        sqlCommon.append(" and (N.NCSN in ");
        sqlCommon.append(" (select D.NCSN ");
        sqlCommon.append(" from NCLINE_D D, G_CAUSE_CODES G ");
        sqlCommon.append(" where (D.CAUSE_CODE = G.CAUSE_CODE) ");
        sqlCommon.append(" and G.BUSINESS_UNIT in (:BU_LIST) ");
        sqlCommon.append(" and (D.BUSINESS_UNIT = N.BUSINESS_UNIT) ");
        sqlCommon.append(" and (G.CHARGE_V = 'T'))))) ");
        
        sql.append(sqlCommon); 
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");
        
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }
        
        if (bySupplier) {
            sql.append(" AND (N.NC_SUPPLIER = :SUPPLIER) ");
        } else if (bySupplierSrCategory) {
            sql.append(" AND (V.SR_CATEGORY = :SR_CATEGORY) ");
        } else {  /* else No filter for suppliers */
            sql.append(" AND (N.NC_SUPPLIER IS NOT NULL) ");
        }
        
        sqlChildSupplier.append(" AND (N.NC_SUPPLIER in (select V_NUMBER from G_VENDOR CV where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER IS NOT NULL) ");
        }
        sqlChildSupplier.append(" AND (CV.BUSINESS_UNIT = N.BUSINESS_UNIT))) ");

        if(includeChildSuppliers) {
            sql.append(sqlChildSupplier);
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        logger.debug("getSuppliersForNcRating query: "+sql.toString());
        query.setParameterList("BU_LIST", businessUnitMBUList);
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("fromDate", startDateOfMonth);
        query.setParameter("toDate", endDateOfMonth);

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }

        switch (calcType) {
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber()) && (!request.getPartNumber().equals("<ALL>"))) {
                    query.setParameter("partNumber", request.getPartNumber());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_PN", request.getSrCategoryPartNumber());
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode()) && (!request.getCommodityCode().equals("<ALL>"))) {
                    query.setParameter("commodity", request.getCommodityCode());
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
        
        logger.debug("SQL query is : " + sql.toString());
        
        List<Object[]> qryResponseList = query.list();
        logger.debug("getSuppliersForNcRating result list: "+qryResponseList.size());
        List<SpSupplierSearch> response = new ArrayList();
        qryResponseList.forEach((qryResponse) -> {
            response.add(new SpSupplierSearch(qryResponse, calcType));
        });
        return response;
        
    }

    public List<Nonconform> getSupplierNcRecordsForReport(String supplier, String siteCode, List<String> businessUnitsForNCs, List<String> businessUnits, boolean bySiteCode,
                                                       Date fromDate, Date toDate, String srCategory) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select N.NCNUMBER, N.BUSINESS_UNIT, N.NC_PN, N.NC_QTY_NC, N.NC_DATE_CLS, N.NCSN, NT.SR_CAUSE_CODE_USED_FROM_TAB ");
        sql.append("from NONCONFORM N, NC_TYPE_HIST NT ");
        sql.append("where (N.NC_TYPE = NT.TYPE_CODE) ");
        sql.append("and (N.NC_TYPE_REV = NT.TYPE_REV) ");
        sql.append("and (N.BUSINESS_UNIT = NT.BUSINESS_UNIT) ");
        sql.append("and (NT.TYPE_SR_RATE = 'T') ");
        sql.append("and (N.NC_SUPPLIER = :NC_SUPPLIER) ");
        if(bySiteCode) {
            sql.append("AND N.SITE_CODE = :SITE_CODE ");
        }
        sql.append("and (N.BUSINESS_UNIT in (:BUSINESS_UNITS_FOR_NCS)) ");


        sql.append("and (((NT.MOVE_CCA_TO_CLS = 'T') and ");
        sql.append("(((NT.SR_USE_NC_TYPE_STATUS = 'WA') and (N.NC_STATUS in ('WA','WCL','WCA','CLS')) and (N.NC_DATE_DIS >= :fromDate) and (N.NC_DATE_DIS < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'WCL') and (N.NC_STATUS in ('WCL','WCA','CLS')) and (N.NC_DATE_APPR >= :fromDate) and (N.NC_DATE_APPR < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'CLS') and (N.NC_STATUS in ('CLS')) and (N.NC_DATE_CLS >= :fromDate) and (N.NC_DATE_CLS < :toDate)))) ");
        sql.append("or ");
        sql.append("((NT.MOVE_CCA_TO_CLS = 'F') ");
        sql.append("and (((NT.SR_USE_NC_TYPE_STATUS = 'WA') and (N.NC_STATUS in ('WA','WCL','CLS')) and (N.NC_DATE_DIS >= :fromDate) AND (N.NC_DATE_DIS < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'WCL') and (N.NC_STATUS in ('WCL','CLS')) and (N.NC_DATE_APPR >= :fromDate) and (N.NC_DATE_APPR < :toDate)) ");
        sql.append("or ");
        sql.append("((NT.SR_USE_NC_TYPE_STATUS = 'CLS') and (N.NC_STATUS in ('CLS')) and (N.NC_DATE_CLS >= :fromDate) and (N.NC_DATE_CLS < :toDate))))) ");
        sql.append("and ( ");
        sql.append("((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'C') and ");
        sql.append("(N.NCSN in (select C.NCSN from NCLINE_C C, G_CAUSE_CODES G ");
        sql.append("where (C.CA_CODE = G.CAUSE_CODE) ");
        sql.append("and (G.BUSINESS_UNIT = N.BUSINESS_UNIT or G.BUSINESS_UNIT in (:BUSINESS_UNITS)) ");
        sql.append("and (C.BUSINESS_UNIT = N.BUSINESS_UNIT) and (G.CHARGE_V = 'T')))) ");
        sql.append("or ");
        sql.append("((NT.SR_CAUSE_CODE_USED_FROM_TAB = 'D') ");
        sql.append("and (N.NCSN in (select D.NCSN from NCLINE_D D, G_CAUSE_CODES G ");
        sql.append("where (D.CAUSE_CODE = G.CAUSE_CODE) ");
        sql.append("and (G.BUSINESS_UNIT = N.BUSINESS_UNIT or G.BUSINESS_UNIT in (:BUSINESS_UNITS)) ");
        sql.append("and (D.BUSINESS_UNIT = N.BUSINESS_UNIT) and (G.CHARGE_V = 'T'))))) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("BUSINESS_UNITS_FOR_NCS", businessUnitsForNCs);
        query.setParameterList("BUSINESS_UNITS", businessUnits);
        query.setParameter("fromDate", fromDate);
        query.setParameter("toDate", toDate);
        query.setParameter("NC_SUPPLIER", supplier);
        if(bySiteCode) {
            query.setParameter("SITE_CODE", siteCode);
        }

        logger.debug("SQL query is : " + sql.toString());

        List<Object[]> qryResponse = query.list();

        List<Nonconform> resultList = new ArrayList<>();

        if(qryResponse != null && !qryResponse.isEmpty()) {
            for (Object[] item : qryResponse) {
                Nonconform entry = new Nonconform();
                entry.setNcnumber((String) item[0]);
                entry.setBusinessUnit((String) item[1]);
                entry.setNcPn((String) item[2]);
                entry.setNcQtyNc((BigDecimal) item[3]);
                entry.setNcDateCls((Date) item[4]);

                String srCauseCodeUsedFromTab = (String) item[6];
                if ("D".equals(srCauseCodeUsedFromTab)) {
                    long ncsn = ((BigDecimal)item[5]).longValue();
                    String businessUnit = (String) item[1];

                    entry.setSupplierRespQty(getSupplierRespQty(ncsn, businessUnit, businessUnits, srCategory));
                }
                resultList.add(entry);
            }
        }

        return resultList;
    }

    public BigDecimal getSupplierRespQty (long ncsn, String businessUnit, List<String> businessUnits, String srCategory) {
        BigDecimal supplierRespQty = BigDecimal.valueOf(0L);

        StringBuilder sql = new StringBuilder(2048);

        sql.append("with N as (select NCSN, BUSINESS_UNIT, NC_TYPE, NC_TYPE_REV, NC_QTY_NC ");
        sql.append("from NONCONFORM ");
        sql.append("where BUSINESS_UNIT = :BUSINESS_UNIT and NCSN = :NCSN), ");
        sql.append("NT as (select SR_CAUSE_CODE_USED_FROM_TAB ");
        sql.append("from NC_TYPE_HIST ");
        sql.append("join N on NC_TYPE_HIST.BUSINESS_UNIT = N.BUSINESS_UNIT and NC_TYPE_HIST.TYPE_CODE = N.NC_TYPE and NC_TYPE_HIST.TYPE_REV = N.NC_TYPE_REV), ");
        sql.append("NSD as (select NC_LETTER, LINE_NUMBER, NC_TRANSACT_SN ");
        sql.append("from NC_SERIAL_DISP ");
        sql.append("join N on NC_SERIAL_DISP.BUSINESS_UNIT = N.BUSINESS_UNIT and NC_SERIAL_DISP.NCSN = N.NCSN), ");
        sql.append("NSM as (select NC_TRANSACT_SN ");
        sql.append("from NC_SERIAL_MASTER ");
        sql.append("join N on NC_SERIAL_MASTER.BUSINESS_UNIT = N.BUSINESS_UNIT and NC_SERIAL_MASTER.NCSN = N.NCSN ");
        sql.append("and NC_SERIAL_MASTER_PK not in (select NC_SERIAL_MASTER_PK from NC_SERIAL_MASTER where SN is null or SN = '')), ");
        sql.append("NLD as (select NCLINE_D.NCSN, NCLINE_D.BUSINESS_UNIT, NC_LETTER, LINE_NUMBER, LINE_QTY, CAUSE_CODE  ");
        sql.append("from NCLINE_D  ");
        sql.append("join N on NCLINE_D.BUSINESS_UNIT = N.BUSINESS_UNIT and NCLINE_D.NCSN = N.NCSN and 'D' = (select SR_CAUSE_CODE_USED_FROM_TAB from NT) ");
        sql.append("union all ");
        sql.append("select NCLINE_D.NCSN, NCLINE_D.BUSINESS_UNIT, NCLINE_D.NC_LETTER, NCLINE_D.LINE_NUMBER, NCLINE_D.LINE_QTY, NCLINE_C.CA_CODE as CAUSE_CODE  ");
        sql.append("from NCLINE_C  ");
        sql.append("join N on NCLINE_C.BUSINESS_UNIT = N.BUSINESS_UNIT and NCLINE_C.NCSN = N.NCSN ");
        sql.append("join NCLINE_D on NCLINE_C.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT and NCLINE_C.NCSN = NCLINE_D.NCSN and NCLINE_C.NC_LETTER = NCLINE_D.NC_LETTER ");
        sql.append("where 'C' = (select SR_CAUSE_CODE_USED_FROM_TAB from NT)), ");
        sql.append("GCC as (select CAUSE_CODE from G_CAUSE_CODES ");
        sql.append("where G_CAUSE_CODES.BUSINESS_UNIT IN (:BUSINESS_UNITS) ");
        sql.append("and G_CAUSE_CODES.CHARGE_V = 'T'), ");
        sql.append("SERIAL as (select count(distinct s.NC_TRANSACT_SN) as Serial_NumDefectItems, count(s.NC_TRANSACT_SN) as Serial_NumDefects ");
        sql.append("from (select NSD.NC_TRANSACT_SN  ");
        sql.append("from NSD ");
        sql.append("join NSM on NSM.NC_TRANSACT_SN = NSD.NC_TRANSACT_SN ");
        sql.append("join NLD on NLD.NC_LETTER = NSD.NC_LETTER and NLD.LINE_NUMBER = NSD.LINE_NUMBER ");
        sql.append("join GCC on NLD.CAUSE_CODE = GCC.CAUSE_CODE) s), ");
        sql.append("NONSERIAL as (select (case when sum(NLD.LINE_QTY) > n.NC_QTY_NC then n.NC_QTY_NC else sum(NLD.LINE_QTY) end) as NonSerial_NumDefectItems, ");
        sql.append("sum(NLD.LINE_QTY) as NonSerial_NumDefects ");
        sql.append("from NLD ");
        sql.append("join N on NLD.BUSINESS_UNIT = N.BUSINESS_UNIT and NLD.NCSN = N.NCSN ");
        sql.append("join GCC on NLD.CAUSE_CODE = GCC.CAUSE_CODE ");
        sql.append("group by N.NCSN, N.NC_QTY_NC) ");
        sql.append("select (case when Serial_NumDefectItems = 0 then NonSerial_NumDefectItems else Serial_NumDefectItems end) as NumDefectItems, ");
        sql.append("(case when Serial_NumDefects = 0 then NonSerial_NumDefects else Serial_NumDefects end) as NumDefects ");
        sql.append("from SERIAL, NONSERIAL ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNITS", businessUnits);

        logger.debug("SQL query is : " + sql.toString());

        List<Object[]> qryResponse = query.list();

        if(qryResponse != null && !qryResponse.isEmpty()) {
            // Use overloaded method to search across multiple business units (e.g., MBU + CBU)
            // since SR setup records might exist in parent BU but not in NC's child BU
            SrSetup srSetup = srSetupDAO.getActiveCategory(srCategory, businessUnits);
            for (Object[] item : qryResponse) {
                if (srSetup != null && "F".equals(srSetup.getAlwNcpcsGtNcqty())) {
                    supplierRespQty = (BigDecimal) item[0];
                } else {
                    supplierRespQty = (BigDecimal) item[1];
                }
            }
        }

        return supplierRespQty;
    }
        
}
