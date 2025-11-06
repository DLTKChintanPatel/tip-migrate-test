// LINT_TAG C433B3191E767DFBAC4AA5999B3546900F7E1B3271BEC8B491D86B5849B3FFBF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "ModelNumberDAO")
@Transactional
public class ModelNumberDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    public List<GModelNumber> getModelNumberListSupplierRestricted(List<String> businessUnits, String modelNumber, String modelDesc, Map<String , Set<String>> supplierSiteMap, boolean activeBySiteCode){
        return getModelNumberListSupplierRestricted(businessUnits, modelNumber, modelDesc, supplierSiteMap, activeBySiteCode, false);
    }

    public List<GModelNumber> getModelNumberListSupplierRestricted(List<String> businessUnits, String modelNumber, String modelDesc, Map<String , Set<String>> supplierSiteMap, boolean activeBySiteCode, boolean includeInactive){
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT ");
        sql.append(getModelNumColumnList("GM"));
        sql.append(" FROM ");
        sql.append(" G_MODEL_NUMBER GM ");
        sql.append(" JOIN G_ITEM_MASTER IM  ON GM.MODEL_NUMBER = IM.MODEL_NUMBER AND GM.BUSINESS_UNIT = IM.BUSINESS_UNIT ");
        sql.append(utilDAO.joinWihPoLineOnPartNumber("IM"));
        sql.append(" WHERE GM.BUSINESS_UNIT IN (:businessUnits) ");
        if (!includeInactive) {
            sql.append(" AND GM.R_STATUS = 'A' ");
        }
        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteMap, "RI_PO", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        if(!StringHelper.isNullorEmpty(modelNumber)){
            if(modelNumber.contains("%") || modelNumber.contains("_")){
                sql.append(" AND GM.MODEL_NUMBER like :modelNumber ");
            }else{
                sql.append(" AND GM.MODEL_NUMBER = :modelNumber ");
            }
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
            if(modelDesc.contains("%") || modelDesc.contains("_")){
                sql.append(" AND GM.MODEL_DESC like :modelDesc ");
            }else{
                sql.append(" AND GM.MODEL_DESC = :modelDesc ");
            }
        }
        sql.append(" ORDER BY GM.MODEL_NUMBER ASC ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        if(!StringHelper.isNullorEmpty(modelNumber)){
            query.setParameter("modelNumber", modelNumber);
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
            query.setParameter("modelDesc", modelDesc);
        }
        List<Object[]> modelNumberQueryList = query.list();
        List<GModelNumber> modelNumberList = new ArrayList<>();
        for(Object[] modelNumberObj : modelNumberQueryList) {
            modelNumberList.add(getModelNumberObj(modelNumberObj));
        }
        return modelNumberList;
    }

    public GModelNumber getModelNumberObj(Object[] modelNumberObj) {
        GModelNumber modelNumber = new GModelNumber();
        int index = 0;
        modelNumber.setModelNumber((String) modelNumberObj[index++]);
        modelNumber.setBusinessUnit((String) modelNumberObj[index++]);
        modelNumber.setRStatus((String) modelNumberObj[index++]);
        modelNumber.setModelDesc((String) modelNumberObj[index++]);
        modelNumber.setModelNumberMtsn( utilDAO.convertBigDecimalToLong((BigDecimal) modelNumberObj[index++]) );
        modelNumber.setAttachmentGrp(utilDAO.convertBigDecimalToLong((BigDecimal) modelNumberObj[index++]));
        modelNumber.setGModelNumberPk(utilDAO.convertBigDecimalToLong((BigDecimal) modelNumberObj[index++]));
        modelNumber.setRevisedBy((String) modelNumberObj[index++]);
        modelNumber.setDateRevised((Date) modelNumberObj[index++]);
        return modelNumber;
    }

    public StringBuilder getModelNumColumnList(String tablePrefix) {
        StringBuilder sb = new StringBuilder();
        sb.append(tablePrefix + ".MODEL_NUMBER, ");
        sb.append(tablePrefix + ".BUSINESS_UNIT, ");
        sb.append(tablePrefix + ".R_STATUS, ");
        sb.append(tablePrefix + ".MODEL_DESC, ");
        sb.append(tablePrefix + ".MODEL_NUMBER_MTSN, ");
        sb.append(tablePrefix + ".ATTACHMENT_GRP, ");
        sb.append(tablePrefix + ".G_MODEL_NUMBER_PK, ");
        sb.append(tablePrefix + ".REVISED_BY, ");
        sb.append(tablePrefix + ".DATE_REVISED ");
        return sb;
    }

    public List<GModelNumber> getModelNumberList(List<String> businessUnits, String modelNumber, String modelDesc){
        return getModelNumberList(businessUnits, modelNumber, modelDesc, false);
    }

    public List<GModelNumber> getModelNumberList(List<String> businessUnits, String modelNumber, String modelDesc, boolean includeInactive){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if (!includeInactive) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        if(!StringHelper.isNullorEmpty(modelNumber)){
           if(modelNumber.contains("%") || modelNumber.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "modelNumber", modelNumber));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
           if(modelDesc.contains("%") || modelDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "modelDesc", modelDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "modelDesc", modelDesc));
           }
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "modelNumber"));

        List<GModelNumber> modelNumberList = queryList(GModelNumber.class, conditions, orders, session);
        return modelNumberList;
    }

    public GModelNumber getModelNumber(String modelNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GModelNumber.class, conditions);
    }

    public List<GModelToLoginidRel> getLoginIdRelatedToModelNumber(String modelNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GModelToLoginidRel.class, conditions);
    }
}
