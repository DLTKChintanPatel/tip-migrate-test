// LINT_TAG E8F521883812A85975567BC57A1AAC5536D7497DC96CB5C928B1B4C9F0E52898
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.dto.GtLocationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtLocationDAO")
@Transactional
public class GtLocationDAO extends BaseDAO {
    
      @Autowired
    
    private SessionFactory sessionFactory;
    
    public GtLocation getStockRoomLocationWithPk (long gtLocationPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtLocationPk", gtLocationPk));
        return querySingle(GtLocation.class, conditions);
    }

    public List<GtLocation> getStockRoomLocation(List<String> businessUnits, GtLocationRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            if (req.getLocation().contains("%") || req.getLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "location", req.getLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getLocationDesc())) {
            if (req.getLocationDesc().contains("%") || req.getLocationDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "locationDesc", req.getLocationDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "locationDesc", req.getLocationDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "stockRoom", req.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPrimaryGtLocationContact())) {
            if (req.getPrimaryGtLocationContact().contains("%") || req.getPrimaryGtLocationContact().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "primaryGtLocationContact", req.getPrimaryGtLocationContact()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "primaryGtLocationContact", req.getPrimaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getSecondaryGtLocationContact())) {
            if (req.getSecondaryGtLocationContact().contains("%") || req.getSecondaryGtLocationContact().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "secondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "secondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAlternateGtLocationContact())) {
            if (req.getAlternateGtLocationContact().contains("%") || req.getAlternateGtLocationContact().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "alternateGtLocationContact", req.getAlternateGtLocationContact()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "alternateGtLocationContact", req.getAlternateGtLocationContact()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRStatus()));
        }

        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "location"));
        List<GtLocation> list = queryList(GtLocation.class, conditions, orders);
        return list;

    }

    public GtLocation getStockRoomLocation(GtLocationRequestDTO req, String rstatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", req.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
        conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", req.getStockRoom()));
        GtLocation response = querySingle(GtLocation.class, conditions);
        return response;
    }
    
    public GtLocation getStockRoomLocation(long gtLocationPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtLocationPk", gtLocationPk));
        GtLocation response = querySingle(GtLocation.class, conditions);
        return response;
    }
    
    public GtLocation getStockRoomLocation(String Location, String gtType, String stockRoom, String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "location", Location));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtType));
        conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", stockRoom));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        GtLocation response = querySingle(GtLocation.class, conditions);
        return response;
    }

    public GtLocation getLocation(String Location, String gtType, String stockRoom, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "location", Location));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtType));
        conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", stockRoom));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GtLocation response = querySingle(GtLocation.class, conditions);
        return response;
    }
    
    public GtLocation getGtStockRoomLocation(String Location, String gType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtLocation> criteria = builder.createQuery(GtLocation.class);
        Root<GtLocation> root = criteria.from(GtLocation.class);
        
        criteria.select(root).where(
            builder.equal(root.get("location"), Location),
            builder.equal(root.get("gtype"), gType),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        GtLocation gtLocation = session.createQuery(criteria).uniqueResult();
        return gtLocation;
    }

    public void saveOrUpdateStockRoomLocation(GtLocation gtLocation, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtLocation);
            } else {
                session.update(gtLocation);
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

    public void deleteStockRoomLocation(GtLocation location) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(location);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    

    
}
