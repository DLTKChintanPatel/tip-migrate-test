// LINT_TAG 2948462262A00463DEE15C32C34A1DABDC57CFDC382F3F08185E04595838744B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtLocation;

import com.tiptech.tipqadatamodel.dto.GtLocationRequestDTO;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
                cr.add(Restrictions.like("Location", req.getLocation()));
            } else {
                cr.add(Restrictions.eq("Location", req.getLocation()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getLocationDesc())) {
            if (req.getLocationDesc().contains("%") || req.getLocationDesc().contains("_")) {
                cr.add(Restrictions.like("LocationDesc", req.getLocationDesc()));
            } else {
                cr.add(Restrictions.eq("LocationDesc", req.getLocationDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("StockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("StockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("Gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("Gtype", req.getGtype()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPrimaryGtLocationContact())) {
            if (req.getPrimaryGtLocationContact().contains("%") || req.getPrimaryGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("PrimaryGtLocationContact", req.getPrimaryGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("PrimaryGtLocationContact", req.getPrimaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getSecondaryGtLocationContact())) {
            if (req.getSecondaryGtLocationContact().contains("%") || req.getSecondaryGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("SecondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("SecondaryGtLocationContact", req.getSecondaryGtLocationContact()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAlternateGtLocationContact())) {
            if (req.getAlternateGtLocationContact().contains("%") || req.getAlternateGtLocationContact().contains("_")) {
                cr.add(Restrictions.like("AlternateGtLocationContact", req.getAlternateGtLocationContact()));
            } else {
                cr.add(Restrictions.eq("AlternateGtLocationContact", req.getAlternateGtLocationContact()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtLocation> list = cr.list();
        return list;

    }

    public GtLocation getStockRoomLocation(String Location, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("Location", Location));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtLocation response = (GtLocation) cr.uniqueResult();
        return response;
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
