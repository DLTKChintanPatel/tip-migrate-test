// LINT_TAG 9ED677661E0A4E1765F4265C67D15624987F801C654CB72AA034A18B20ABB3CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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

    public List<GModelNumber> getModelNumberListSupplierRestricted(List<String> businessUnits, String modelNumber, String modelDesc, Map<String , Set<String>> supplierSiteMap){
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT ");
        sql.append(getModelNumColumnList("GM"));
        sql.append(" FROM ");
        sql.append(" G_MODEL_NUMBER GM ");
        sql.append(" JOIN G_ITEM_MASTER IM  ON GM.MODEL_NUMBER = IM.MODEL_NUMBER AND GM.BUSINESS_UNIT = IM.BUSINESS_UNIT ");
        sql.append(utilDAO.joinWihPoLineOnPartNumber("IM"));
        sql.append(" WHERE GM.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND R_STATUS = 'A' ");
        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteMap, "RI", "SUPPLIER", "SITE_CODE"));
        if(!StringHelper.isNullorEmpty(modelNumber)){
            if(modelNumber.contains("%") || modelNumber.contains("_")){
                sql.append(" AND MODEL_NUMBER like :modelNumber ");
            }else{
                sql.append(" AND MODEL_NUMBER = :modelNumber ");
            }
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
            if(modelDesc.contains("%") || modelDesc.contains("_")){
                sql.append(" AND MODEL_DESC like :modelDesc ");
            }else{
                sql.append(" AND MODEL_DESC = :modelDesc ");
            }
        }
        sql.append(" ORDER BY MODEL_NUMBER ASC ");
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
        modelNumber.setModelNumber((String) modelNumberObj[0]);
        modelNumber.setBusinessUnit((String) modelNumberObj[1]);
        modelNumber.setRStatus((String) modelNumberObj[2]);
        modelNumber.setModelDesc((String) modelNumberObj[3]);
        modelNumber.setModelNumberMtsn((long) modelNumberObj[4]);
        modelNumber.setAttachmentGrp((long) modelNumberObj[5]);
        modelNumber.setGModelNumberPk((long) modelNumberObj[6]);
        modelNumber.setRevisedBy((String) modelNumberObj[7]);
        modelNumber.setDateRevised((Date) modelNumberObj[8]);
        return modelNumber;
    }

    public StringBuilder getModelNumColumnList(String tablePrefix) {
        StringBuilder sb = new StringBuilder();
        sb.append(tablePrefix + ".MODEL_NUMBER");
        sb.append(tablePrefix + ".BUSINESS_UNIT");
        sb.append(tablePrefix + ".R_STATUS");
        sb.append(tablePrefix + ".MODEL_DESC");
        sb.append(tablePrefix + ".MODEL_NUMBER_MTSN");
        sb.append(tablePrefix + ".ATTACHMENT_GRP");
        sb.append(tablePrefix + ".G_MODEL_NUMBER_PK");
        sb.append(tablePrefix + ".REVISED_BY");
        sb.append(tablePrefix + ".DATE_REVISED");
        return sb;
    }

    public List<GModelNumber> getModelNumberList(List<String> businessUnits, String modelNumber, String modelDesc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GModelNumber.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(modelNumber)){
           if(modelNumber.contains("%") || modelNumber.contains("_")){
               cr.add(Restrictions.like("modelNumber", modelNumber));
           }else{
               cr.add(Restrictions.eq("modelNumber", modelNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
           if(modelDesc.contains("%") || modelDesc.contains("_")){
               cr.add(Restrictions.like("modelDesc", modelDesc));
           }else{
               cr.add(Restrictions.eq("modelDesc", modelDesc));
           }
        }
        cr.addOrder(Order.asc("modelNumber"));
        List<GModelNumber> modelNumberList = cr.list();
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
