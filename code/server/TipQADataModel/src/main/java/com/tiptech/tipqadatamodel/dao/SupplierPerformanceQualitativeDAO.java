// LINT_TAG CF304D30A47E73464FC42954661D8483716ABD05F4B4BA64D661ED6975473493
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQic;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


/**
 *
 * @author mwi
 */

@Repository(value = "SupplierPerformanceQualitativeDAO")
@Transactional
public class SupplierPerformanceQualitativeDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceQualitativeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrQicRanks> getSupplierQualitativeRecords(String supplierNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber, "srQicRanksId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "srQicRanksId"));
        List<SrQicRanks> result = queryList(SrQicRanks.class, conditions);
        return result;
        
//        List<SrQicRanks> results = cr.list();
//        List<SrQicRanks> response = new ArrayList<>();
//
//        for(int i=0;i<=results.size()-1 && results.size() > 0;i++){
//            if(response.isEmpty()){
//                response.add(results.get(i));
//            }
//            else{
//                boolean isExist = false;
//                for(int j =0; (j<=(response.size()-1)) && !isExist;j++){
//                    if(results.get(i).getBusinessUnit().equals(response.get(j).getBusinessUnit()) && results.get(i).getQicCode().equals(response.get(j).getQicCode()) && results.get(i).getQicWeight() == response.get(j).getQicWeight() && results.get(i).getSrCategory().equals(response.get(j).getSrCategory()) && results.get(i).getSupplierNumber().equals(response.get(j).getSupplierNumber())){
//                        isExist = true;
//                    }
//                    else{
//                        if(j == (response.size()-1)){
//                            response.add(results.get(i));
//                        }
//                    }
//                }
//            }
//        }
//        return response;        
    }
    
    public List<SrVendorRateQic> getSupplierQualitativeRatingRecords(String supplierNumber, String businessUnit, String rYr, String rMnt) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"supplierNumber", supplierNumber , "srVendorRateQicId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit , "srVendorRateQicId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"ratingYear", Long.parseLong(rYr) , "srVendorRateQicId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"ratingMonth", Long.parseLong(rMnt) , "srVendorRateQicId"));
        List<SrVendorRateQic> result = queryList(SrVendorRateQic.class, conditions);
        return result;        
    }
    
    public List<SpSupplierSearch> getSuppliersForQualitativeRating(SupplierPerformanceRequestDTO request,
            SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, List<String> businessUnitMBUList){
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%")) && request.getRatingBySupplier();
        Boolean bySupplierSrCategory = !StringHelper.isNullorEmpty(request.getSrCategorySupplier()) && request.getRatingBySupplier();
        String theOtherFields = ", null as partNumber, null as commodity";
        
        sql.append("select distinct SQR.SUPPLIER_NUMBER as supplier, ");
        
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM SR_QIC_RANKS SQR, G_VENDOR V WHERE (1=1) ", theOtherFields));
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM SR_QIC_RANKS SQR, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        
        sqlCommon.append(" AND (SQR.SUPPLIER_NUMBER = V.V_NUMBER) ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (SQR.BUSINESS_UNIT = :businessUnit) ");

        sql.append(sqlCommon); 
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");
        
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }
        
        if (bySupplier) {
            sql.append(" AND (SQR.SUPPLIER_NUMBER = :SUPPLIER) ");
        } else if (bySupplierSrCategory) {
            sql.append(" AND (V.SR_CATEGORY = :SR_CATEGORY) ");
        } else {  /* else No filter for suppliers */
            sql.append(" AND (SQR.SUPPLIER_NUMBER IS NOT NULL) ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("BU_LIST", businessUnitMBUList);
        query.setParameter("businessUnit", request.getBusinessUnit());
        
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }

        switch (calcType) {
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (!request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_PN", request.getSrCategoryPartNumber());
                }
                break;
            case COMMODITY:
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
        List<SpSupplierSearch> response = new ArrayList();
        qryResponseList.forEach((qryResponse) -> {
            response.add(new SpSupplierSearch(qryResponse, calcType));
        });
        return response;
        
    }
        
}
