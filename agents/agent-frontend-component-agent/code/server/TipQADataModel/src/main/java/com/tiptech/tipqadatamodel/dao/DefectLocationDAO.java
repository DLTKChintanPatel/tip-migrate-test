// LINT_TAG FC15B76B19D37AC33EAB26BE0A96760C6B5FF87F14B4AE005920E12A33E7CCD9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectLocationDAO")
@Transactional
public class DefectLocationDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectLocation> getDefectLocations(String moduleType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditions = new ArrayList<>();
        if("IR".equals(moduleType)) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"),
                            new QueryCondition(ConditionType.EQ, "appliesToRi", "T"))));
        } else if ("NC".equals(moduleType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
        } else if("IP".equals(moduleType)){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"));
        } else if("RI".equals(moduleType)){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", "T"));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectLocation"));

        return queryList(GDefectLocation.class, conditions, session, orders, groupQueryConditions);
    }

    public List<GDefectLocation> getCaDefectLocation (List<String> businessUnits, String caType, String useCaToDefectLocation){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDefectLocation> criteria = builder.createQuery(GDefectLocation.class);
        Root<GDefectLocation> root = criteria.from(GDefectLocation.class);
        List<Predicate> predicates = new ArrayList<>();

        if (useCaToDefectLocation.equalsIgnoreCase("T")) {
            Subquery<String> subquery = criteria.subquery(String.class);
            Root<CaTypeDefectLocationRel> subRoot = subquery.from(CaTypeDefectLocationRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("caType"), caType));
            subquery.select(subRoot.get("defectLocation"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("defectLocation"));
            predicates.add(builder.in(root.get("defectLocation")).value(subquery));
        }

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("appliesToCa"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("defectLocation")));
        List<GDefectLocation> response = session.createQuery(criteria).getResultList();
        return response;
    }
     
     public List<GDefectLocation> getDefectLocationList(List<String> businessUnits, String moduleType, String defectLocation, String defectLocDesc){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
            switch (moduleType){
            case "CA":
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                break;
            case "IP":
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"));
                break;
            case "NC":
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
                break;
            case "RI":
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", "T"));
                break;
            case "SFE":
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSfe", "T"));
                break;
            default:
                break;
            }
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation)){
           if(defectLocation.contains("%") || defectLocation.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "defectLocation", defectLocation));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
           }
        }
        if(!StringHelper.isNullorEmpty(defectLocDesc)){
           if(defectLocDesc.contains("%") || defectLocDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "defectLocDesc", defectLocDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "defectLocDesc", defectLocDesc));
           }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectLocation"));
        
        List<GDefectLocation> caDefectLocation = queryList(GDefectLocation.class, conditions, orders, session);
        return caDefectLocation;
     }
     
     public List<GDefectLocation> getDefectLocationList(List<String> businessUnits, String RStatus, GDefectLocation defectLocation){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
           conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A")); 
        }
        
        
        if(!StringHelper.isNullorEmpty(defectLocation.getDefectLocation())){
           if(defectLocation.getDefectLocation().contains("%") || defectLocation.getDefectLocation().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "defectLocation", defectLocation.getDefectLocation()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation.getDefectLocation()));
           }
        }
        if(!StringHelper.isNullorEmpty(defectLocation.getDefectLocDesc())){
           if(defectLocation.getDefectLocDesc().contains("%") || defectLocation.getDefectLocDesc().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "defectLocDesc", defectLocation.getDefectLocDesc()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "defectLocDesc", defectLocation.getDefectLocDesc()));
           }
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToCa())){
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", defectLocation.getAppliesToCa()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToIp())){
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", defectLocation.getAppliesToIp()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToNc())){
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", defectLocation.getAppliesToNc()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToRi())){
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi", defectLocation.getAppliesToRi()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToSfe())){
             conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSfe", defectLocation.getAppliesToSfe()));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectLocation"));
        List<GDefectLocation> caDefectLocation = queryList(GDefectLocation.class, conditions, orders, session);
        return caDefectLocation;
     }
     
    public void updateSaveDefectLocation(GDefectLocation defectLocation, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                defectLocation.setRStatus("A");
                session.save(defectLocation);
            }
            else{
                session.update(defectLocation);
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
    
    public GDefectLocation getDefectLocation (String businessUnit, String defectLocation){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GDefectLocation response = querySingle(session, GDefectLocation.class, conditions);
        return response;
    }

    public GDefectLocation getGDefectLocationByModuleName(String defectLocation, EnumTypes.MODULE_NAME moduleName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        switch (moduleName) {
            case CA:
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                break;
            default:
                break;
        }
        return querySingle(GDefectLocation.class, conditions);
    }

    public List<GDefectLocation> getGDefectLocationList(List<String> defectLocationList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "defectLocation", defectLocationList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GDefectLocation.class, conditions);
    }
}
