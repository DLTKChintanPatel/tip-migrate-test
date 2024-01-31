// LINT_TAG 87F95D9246BCEE34F1CEC274EFB99997C59AD27896D0CCDC192DA16D059875E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author lgh
 */

@Repository(value = "FactoryDAO")
@Transactional
public class FactoryDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;    
    
    @Transactional
    public GFactoryCode getFactory(String aFactory, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getFactory(session, aFactory, businessUnits);
    }
        
    public GFactoryCode getFactory(Session session, String aFactory, List<String> businessUnits) {
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.eq("factoryCode", aFactory));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        GFactoryCode gFactoryCode = (GFactoryCode) cr.uniqueResult();
        return gFactoryCode;
    }

    public GFactoryCode getFactoryByModuleName(String aFactory, List<String> businessUnits, String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", aFactory));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)) {
            switch (moduleType) {
                case "CA":
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                    break;
                default:
                    break;
            }
        }
        return querySingle(GFactoryCode.class, conditions);
    }
    
    @Transactional
    public List<GFactoryCode> getFactoryCodesBasedOnModule(List<String> businessUnits, String module) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        
        if(!StringHelper.isNullorEmpty(module)){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(module), "T"));
        }
        
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
    
    @Transactional
    public List<GFactoryCode> getFactoryCodesPerModule(List<String> businessUnits, FindFormFactoryCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
               
        if(!StringHelper.isNullorEmpty(req.getModuleType())){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(req.getModuleType()), "T"));
        }
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("factoryDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("factoryDesc", req.getDescription()));
            }
            
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")){
                cr.add(Restrictions.like("factoryCode", req.getFactoryCode()));
            }else{
                cr.add(Restrictions.eq("factoryCode", req.getFactoryCode()));
            }
        } 
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("factoryCode"));
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
    
    @Transactional
    public List<String> getFactoryCodeCaTypeRelation (List<String> businessUnits, String caType, String useCaTypeToFactory){
        
        StringBuilder sql = new StringBuilder(512);
         sql.append("SELECT G_FACTORY_CODE.FACTORY_CODE \n");
         sql.append("FROM G_FACTORY_CODE \n");
         sql.append("WHERE     (G_FACTORY_CODE.BUSINESS_UNIT IN (:businessUnits)) \n");
         sql.append("AND (APPLIES_TO_CA = 'T') \n");
         sql.append("AND (R_STATUS = 'A') \n");
         if ( "T".equals(useCaTypeToFactory) ) {
            sql.append("AND FACTORY_CODE IN (SELECT FACTORY_CODE \n");
            sql.append("FROM CA_TYPE_FACTORY_CODE_REL \n");
            sql.append("WHERE CA_TYPE = :caType AND BUSINESS_UNIT IN (:businessUnits)) \n");
         }
         sql.append("ORDER BY FACTORY_CODE \n");

         Session session = sessionFactory.getCurrentSession();
         SQLQuery query = session.createSQLQuery(sql.toString());
         query.setParameterList("businessUnits", businessUnits);
         if ( "T".equals(useCaTypeToFactory) ) {
            query.setParameter("caType", caType);
         }
         
         List<String> queryResponse = query.list();
            
         
         return queryResponse;
    }
    
    @Transactional
    public List<GFactoryCode> listFactoryCodes(List<String> businessUnits, ListFactoryCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryDesc())){
            if(req.getFactoryDesc().contains("%") || req.getFactoryDesc().contains("_")){
                cr.add(Restrictions.like("factoryDesc", req.getFactoryDesc()));
            }else{
                cr.add(Restrictions.eq("factoryDesc", req.getFactoryDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")){
                cr.add(Restrictions.like("factoryCode", req.getFactoryCode()));
            }else{
                cr.add(Restrictions.eq("factoryCode", req.getFactoryCode()));
            }
        } 
        
        if("T".equals(req.getAppliesToAm())) {
            cr.add(Restrictions.eq("appliesToAm", "T"));
        } else if("F".equals(req.getAppliesToAm())) {
            cr.add(Restrictions.eq("appliesToAm", "F"));
        }
        if("T".equals(req.getAppliesToIp())) {
            cr.add(Restrictions.eq("appliesToIp", "T"));
        } else if("F".equals(req.getAppliesToIp())) {
            cr.add(Restrictions.eq("appliesToIp", "F"));
        }
        if("T".equals(req.getAppliesToRi())) {
            cr.add(Restrictions.eq("appliesToRi", "T"));
        } else if("F".equals(req.getAppliesToRi())) {
            cr.add(Restrictions.eq("appliesToRi", "F"));
        }
        if("T".equals(req.getAppliesToNc())) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        } else if("F".equals(req.getAppliesToNc())) {
            cr.add(Restrictions.eq("appliesToNc", "F"));
        }
        if("T".equals(req.getAppliesToCa())) {
            cr.add(Restrictions.eq("appliesToCa", "T"));
        } else if("F".equals(req.getAppliesToCa())) {
            cr.add(Restrictions.eq("appliesToCa", "F"));
        }
        if("T".equals(req.getAppliesToDm())) {
            cr.add(Restrictions.eq("appliesToDm", "T"));
        } else if("F".equals(req.getAppliesToDm())) {
            cr.add(Restrictions.eq("appliesToDm", "F"));
        }
    
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;    
    }
    
    @Transactional
    public void updateSaveFactoryCode(GFactoryCode factoryCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                factoryCode.setRStatus("A");
                session.save(factoryCode);
            }
            else{
                session.update(factoryCode);
            }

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

    public List<GFactoryCode> getFactoryCodeList(List<String> factoryCodes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "factoryCode", factoryCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GFactoryCode.class, conditions);
    }

    public GFactoryCode getFactoryCode(String factoryCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        
        return querySingle(GFactoryCode.class, conditions);
    }
}
