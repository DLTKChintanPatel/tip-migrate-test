// LINT_TAG 87F95D9246BCEE34F1CEC274EFB99997C59AD27896D0CCDC192DA16D059875E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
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
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", aFactory));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return querySingle(session, GFactoryCode.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if(!StringHelper.isNullorEmpty(module)){
            conditions.add(new QueryCondition(ConditionType.EQ, StringHelper.formatAppliesTo(module), "T"));
        }
        return queryList(GFactoryCode.class, conditions);
    }
    
    @Transactional
    public List<GFactoryCode> getFactoryCodesPerModule(List<String> businessUnits, FindFormFactoryCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFactoryCode> criteria = builder.createQuery(GFactoryCode.class);
        Root<GFactoryCode> root = criteria.from(GFactoryCode.class);


        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        if (!StringHelper.isNullorEmpty(req.getModuleType())) {
            predicates.add(builder.equal(root.get(StringHelper.formatAppliesTo(req.getModuleType())), "T"));
        }

        if (!StringHelper.isNullorEmpty(req.getDescription())) {
            if (req.getDescription().contains("%") || req.getDescription().contains("_")){
                predicates.add(builder.like(root.get("factoryDesc"), req.getDescription()));
            } else {
                predicates.add(builder.equal(root.get("factoryDesc"), req.getDescription()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            if (req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")) {
                predicates.add(builder.like(root.get("factoryCode"), req.getFactoryCode()));
            } else {
                predicates.add(builder.equal(root.get("factoryCode"), req.getFactoryCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getLocateCode())) {
            Root<GLocationFactoryRel> subRoot = criteria.from(GLocationFactoryRel.class);
            predicates.add(builder.equal(root.get("factoryCode"), subRoot.get("factoryCode")));
            predicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            predicates.add(builder.equal(subRoot.get("locateCode"), req.getLocateCode()));
        }

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("factoryCode")))
                .distinct(true);

        List<GFactoryCode> resultList = session.createQuery(criteria).getResultList();
        System.out.println("Here is the criteria factory DAO ==>"+ session.createQuery(criteria).unwrap(org.hibernate.query.Query.class).getQueryString());
        return resultList;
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
         NativeQuery query = session.createNativeQuery(sql.toString());
         query.setParameterList("businessUnits", businessUnits);
         if ( "T".equals(useCaTypeToFactory) ) {
            query.setParameter("caType", caType);
         }
         
         List<String> queryResponse = query.list();
            
         
         return queryResponse;
    }
    
    @Transactional
    public List<GFactoryCode> listFactoryCodes(List<String> businessUnits, ListFactoryCodeRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRStatus()));
        }

        if(!StringHelper.isNullorEmpty(req.getFactoryDesc())){
            if(req.getFactoryDesc().contains("%") || req.getFactoryDesc().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "factoryDesc", req.getFactoryDesc()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "factoryDesc", req.getFactoryDesc()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "factoryCode", req.getFactoryCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", req.getFactoryCode()));
            }
        }

        if("T".equals(req.getAppliesToAm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "T"));
        } else if("F".equals(req.getAppliesToAm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "F"));
        }
        if("T".equals(req.getAppliesToIp())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"));
        } else if("F".equals(req.getAppliesToIp())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "F"));
        }
        if("T".equals(req.getAppliesToRi())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", "T"));
        } else if("F".equals(req.getAppliesToRi())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", "F"));
        }
        if("T".equals(req.getAppliesToNc())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
        } else if("F".equals(req.getAppliesToNc())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "F"));
        }
        if("T".equals(req.getAppliesToCa())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
        } else if("F".equals(req.getAppliesToCa())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "F"));
        }
        if("T".equals(req.getAppliesToDm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDm", "T"));
        } else if("F".equals(req.getAppliesToDm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDm", "F"));
        }

        return queryList(GFactoryCode.class, conditions);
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
