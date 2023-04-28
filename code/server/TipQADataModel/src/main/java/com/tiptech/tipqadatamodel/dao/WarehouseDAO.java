// LINT_TAG 5A1278675AC0E101AEBA5433BE71522F3998A44D21E06B1629A17F0FE63553E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.dto.WarehouseItemRelationDTO;
import com.tiptech.tipqadatamodel.dto.WarehouseMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

/**
 *
 * @author rs
 */

@Repository(value = "WarehouseDAO")
@Transactional
public class WarehouseDAO extends  BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    public List<GWarehouse> getWarehouseList(List<String> businessUnits, String warehouse, String location, String country,String reqBaanAutomation, String autoCompleteReceiver) {
        Session session = sessionFactory.getCurrentSession();
        return getWarehouseList(session, businessUnits, warehouse, location, country, reqBaanAutomation, autoCompleteReceiver);
    }

    public List<GWarehouse> getWarehouseList(Session session, List<String> businessUnits, String warehouse, String location, String country,String reqBaanAutomation, String autoCompleteReceiver) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(warehouse)){
           if(warehouse.contains("%") || warehouse.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "warehouse", warehouse));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", warehouse));
           }
        }
        if(!StringHelper.isNullorEmpty(location)){
           if(location.contains("%") || location.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "location", location));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "location", location));
           }
        }
        if(!StringHelper.isNullorEmpty(country)){
           if(country.contains("%") || country.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "country", country));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "country", country));
           }
        }
        if(!StringHelper.isNullorEmpty(reqBaanAutomation)){
            conditions.add(new QueryCondition(ConditionType.EQ, "reqBaanAutomation", reqBaanAutomation));
        }
        if(!StringHelper.isNullorEmpty(autoCompleteReceiver)){
            conditions.add(new QueryCondition(ConditionType.EQ, "autoCompleteReceiver", autoCompleteReceiver));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "warehouse"));
        List<GWarehouse> warehouseList = queryList(GWarehouse.class, conditions, orders, session);
        return warehouseList;
    }
    
    public List<GWarehouse> getWarehouseList(List<String> businessUnits, String warehouse, String location, String country, String reqBaanAutomation, String autoCompleteReceiver, String RStatus) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWarehouse> criteria = builder.createQuery(GWarehouse.class);
        Root<GWarehouse> root = criteria.from(GWarehouse.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("RStatus"), RStatus));
        predicates.add(root.get("businessUnit").in(businessUnits));
        if (!StringHelper.isNullorEmpty(warehouse)) {
            if (warehouse.contains("%") || warehouse.contains("_")) {
                predicates.add(builder.like(root.get("warehouse"), warehouse));
            } else {
                predicates.add(builder.equal(root.get("warehouse"), warehouse));
            }
        }

        if (!StringHelper.isNullorEmpty(location)) {
            if (location.contains("%") || location.contains("_")) {
                predicates.add(builder.like(root.get("location"), location));
            } else {
                predicates.add(builder.equal(root.get("location"), location));
            }
        }

        if (!StringHelper.isNullorEmpty(country)) {
            if (country.contains("%") || country.contains("_")) {
                predicates.add(builder.like(root.get("country"), country));
            } else {
                predicates.add(builder.equal(root.get("country"), country));
            }
        }

        if (!StringHelper.isNullorEmpty(reqBaanAutomation)) {
            predicates.add(builder.equal(root.get("reqBaanAutomation"), reqBaanAutomation));
        }

        if (!StringHelper.isNullorEmpty(autoCompleteReceiver)) {
            predicates.add(builder.equal(root.get("autoCompleteReceiver"), autoCompleteReceiver));
        }
        criteria.select(root).where(predicates.toArray(new Predicate[]{}));
        List<GWarehouse> warehouseList = session.createQuery(criteria).getResultList();
        return warehouseList;
    }

    public List<GWarehouse> getWarehouse(String warehouse, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWarehouse> criteria = builder.createQuery(GWarehouse.class);
        Root<GWarehouse> root = criteria.from(GWarehouse.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(root.get("businessUnit").in(businessUnits));
        if (!StringHelper.isNullorEmpty(warehouse)) {
            if (warehouse.contains("%") || warehouse.contains("_")) {
                predicates.add(builder.like(root.get("warehouse"), warehouse));
            } else {
                predicates.add(builder.equal(root.get("warehouse"), warehouse));
            }
        }
        criteria.select(root).where(predicates.toArray(new Predicate[]{}));
        return session.createQuery(criteria).getResultList();
    }

    public boolean warehouseExists(String warehouse, List<String> businessUnitList){
        boolean exists = false;
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT WAREHOUSE \n");
        sb.append("FROM G_WAREHOUSE \n");
        sb.append("WHERE G_WAREHOUSE.WAREHOUSE = :warehouse \n");
        sb.append("AND G_WAREHOUSE.BUSINESS_UNIT in :businessUnits \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("warehouse", warehouse);
        query.setParameter("businessUnits", businessUnitList);
        List response = query.getResultList();
        if(!response .isEmpty()){
            exists = true;
        }
        return exists;
    }

    public GWarehouse saveOrUpdateWarehouseRecord(GWarehouse record, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }
    
    public List<WarehouseItemRelationDTO> getWarehouseItemRelationDTOs(String warehouse, String businessUnit, long maxRecordCount) {
        StringBuilder sql = new StringBuilder();

        sql.append("  SELECT IR.PART_NUMBER, PART_DESC, IR.TRACE_BY_SERIAL_NUMBER, IR.TRACE_BY_LOT_CODE, IR.TRACE_BY_SHELF_LIFE, IR.SHELF_LIFE, IR.TRACE_BY_HEAT_CODE, IR.TRACE_BY_TRACE_CODE, IR.TRACE_BY_DATE_CODE, IR.ITEM_TYPE, IR.WHO_MODIFIED, IR.DATE_MODIFIED, IR.R_STATUS, IR.BUSINESS_UNIT, IR.WAREHOUSE ");
        sql.append("  FROM G_WAREHOUSE_TO_ITEM_REL IR ");
        sql.append("  JOIN G_ITEM_MASTER IM ");
        sql.append("  ON IM.PART_NUMBER = IR.PART_NUMBER ");
        sql.append("  AND IM.BUSINESS_UNIT = IR.BUSINESS_UNIT ");
        sql.append("  WHERE IR.BUSINESS_UNIT = :businessUnit AND IR.WAREHOUSE = :warehouse ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("warehouse", warehouse);

        if(maxRecordCount > 0) {
            query.setMaxResults(((int)maxRecordCount));
        }

        List<Object[]> resultList = query.list();

        List<WarehouseItemRelationDTO> result = resultList
                .stream()
                .map(warehouseItemRelSingleResult -> new WarehouseItemRelationDTO(warehouseItemRelSingleResult))
                .collect(Collectors.toList());

        return result;

    }
    
    
    // This function is not tested or invoked yet.
    public boolean updateWarehouseItemRelationDTO(WarehouseItemRelationDTO warehouseItemRelation, Session session) {
        StringBuilder sql = new StringBuilder();
        
        sql.append(" UPDATE G_WAREHOUSE_TO_ITEM_REL ");
        sql.append(" SET ITEM_TYPE= :itemType, TRACE_BY_DATE_CODE= :dateCode, TRACE_BY_TRACE_CODE= :traceCode, TRACE_BY_HEAT_CODE= :heatCode, WHO_MODIFIED= :whoModified, DATE_MODIFIED= :dateModified ");
        sql.append(" WHERE BUSINESS_UNIT= :businessUnit AND WAREHOUSE= :warehouse AND PART_NUMBER= :partNumber ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", warehouseItemRelation.getBusinessUnit());
        query.setParameter("warehouse", warehouseItemRelation.getWarehouse());
        query.setParameter("partNumber", warehouseItemRelation.getPartNumber());
        query.setParameter("itemType", warehouseItemRelation.getItemType());
        query.setParameter("traceCode", warehouseItemRelation.getTraceByTraceCode());
        query.setParameter("dateCode", warehouseItemRelation.getTraceByDateCode());
        query.setParameter("heatCode", warehouseItemRelation.getTraceByHeatCode());
        boolean isSuccess ;
        try {
            query.executeUpdate();
            isSuccess = true;
        } catch(Exception e) {
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }

    // This function is not tested or invoked yet.
    public boolean updateWarehouseItemRelationDTOs(List<WarehouseItemRelationDTO> warehouseItemRelations) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess =true;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(3000);
            for(WarehouseItemRelationDTO relation: warehouseItemRelations) {
                updateWarehouseItemRelationDTO(relation, session);
            }
            tx.commit();
            isSuccess =true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess =false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public boolean updateWarehouseItemRelations(WarehouseMassUpdateRequestDTO massUpdate, String whoModified, Date dateModified) {
        StringBuilder sql;

        for(int i = 0; i < massUpdate.getPartNumber().size(); i += 500) {
            List<String> pns = new ArrayList<>();
            for (int j = 0; j < 500; j++) {
                if ((i + j) < massUpdate.getPartNumber().size()) {
                    pns.add(massUpdate.getPartNumber().get(i + j));
                }
            }

            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(10000);

            try {
                sql = new StringBuilder();
                sql.append(" UPDATE G_WAREHOUSE_TO_ITEM_REL");
                sql.append(" SET ITEM_TYPE= :itemType, TRACE_BY_DATE_CODE= :dateCode, TRACE_BY_TRACE_CODE= :traceCode, TRACE_BY_HEAT_CODE= :heatCode, WHO_MODIFIED= :whoModified, DATE_MODIFIED= :dateModified");
                sql.append(" WHERE BUSINESS_UNIT = :businessUnit ");
                sql.append(" AND PART_NUMBER IN :pns ");
                sql.append(" AND WAREHOUSE = :warehouse ");
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("whoModified", whoModified);
                query.setParameter("dateModified", dateModified);
                query.setParameter("itemType", massUpdate.getItemType());
                query.setParameter("traceCode", massUpdate.getTraceByTraceCode());
                query.setParameter("dateCode", massUpdate.getTraceByDateCode());
                query.setParameter("heatCode", massUpdate.getTraceByHeatCode());
                query.setParameter("businessUnit", massUpdate.getBusinessUnit());
                query.setParameter("warehouse", massUpdate.getWarehouse());
                query.setParameterList("pns", pns);
                query.executeUpdate();
                tx.commit();
                session.close();
            } catch (Exception e) {
                tx.rollback();
                session.close();
                throw e;
            }
        }

        return true;
    }

}
