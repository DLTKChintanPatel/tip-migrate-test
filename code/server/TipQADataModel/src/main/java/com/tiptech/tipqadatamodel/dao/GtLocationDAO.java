// LINT_TAG 8492F37523B55AECDFABD0656BD222801680C96686A37ECEE3A92ED425C1E676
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
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtLocationDAO")
@Transactional
public class GtLocationDAO extends BaseDAO{
    
      @Autowired
    
    private SessionFactory sessionFactory;

    public List<GtLocation> getStockRoomLocation(List<String> businessUnits, GtLocationRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            if (req.getLocation().contains("%") || req.getLocation().contains("_")) {
                cr.add(Restrictions.like("location", req.getLocation()));
            } else {
                cr.add(Restrictions.eq("location", req.getLocation()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getLocationDesc())) {
            if (req.getLocationDesc().contains("%") || req.getLocationDesc().contains("_")) {
                cr.add(Restrictions.like("locationDesc", req.getLocationDesc()));
            } else {
                cr.add(Restrictions.eq("locationDesc", req.getLocationDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("stockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("stockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPrimaryGtLocationContact())) {
            if (req.getPrimaryGtLocationContact().contains("%") || req.getPrimaryGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("primaryGtLocationContact", req.getPrimaryGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("primaryGtLocationContact", req.getPrimaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getSecondaryGtLocationContact())) {
            if (req.getSecondaryGtLocationContact().contains("%") || req.getSecondaryGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("secondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("secondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAlternateGtLocationContact())) {
            if (req.getAlternateGtLocationContact().contains("%") || req.getAlternateGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("alternateGtLocationContact", req.getAlternateGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("alternateGtLocationContact", req.getAlternateGtLocationContact()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        cr.addOrder(Order.asc("location"));
        List<GtLocation> list = cr.list();
        return list;

    }

    public GtLocation getStockRoomLocation(GtLocationRequestDTO req, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("location", req.getLocation()));
        cr.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));
        cr.add(Restrictions.eq("RStatus", rstatus));
        cr.add(Restrictions.eq("gtype", req.getGtype()));
        cr.add(Restrictions.eq("stockRoom", req.getStockRoom()));
        GtLocation response = (GtLocation) cr.uniqueResult();
        return response;
    }
    public List<GtLocation> duplicateStockRoomLocation(String Location,List<String> businessUnits, String gtype, String stockRoom) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("location", Location));
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GtLocation> response = cr.list();
        return response;
    }
    
    public GtLocation getStockRoomLocation(long gtLocationPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("gtLocationPk", gtLocationPk));
        GtLocation response = (GtLocation) cr.uniqueResult();
        return response;
    }
    
    public GtLocation getStockRoomLocation(String Location, String gtType, String stockRoom, String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("location", Location));
        cr.add(Restrictions.eq("gtype", gtType));
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtLocation response = (GtLocation) cr.uniqueResult();
        return response;
    }

    public GtLocation getLocation(String Location, String gtType, String stockRoom, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("location", Location));
        cr.add(Restrictions.eq("gtype", gtType));
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GtLocation response = (GtLocation) cr.uniqueResult();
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
