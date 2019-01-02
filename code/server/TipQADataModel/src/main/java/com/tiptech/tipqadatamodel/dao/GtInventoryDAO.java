/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.domain.GtInventoryRequestDTO;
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
@Repository("GtInventoryDAO")
@Transactional
public class GtInventoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtInventory> getInventory(List<String> businessUnits, GtInventoryRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInventory.class);

        if (!StringHelper.isNullorEmpty(req.getItemNumber())) {
            if (req.getItemNumber().contains("%") || req.getItemNumber().contains("_")) {
                cr.add(Restrictions.like("itemNumber", req.getItemNumber()));
            } else {
                cr.add(Restrictions.eq("itemNumber", req.getItemNumber()));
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

        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            if (req.getLocation().contains("%") || req.getLocation().contains("_")) {
                cr.add(Restrictions.like("location", req.getLocation()));
            } else {
                cr.add(Restrictions.eq("location", req.getLocation()));
            }
        }
        /*if (req.getReorder() != 0) {
            cr.add(Restrictions.like("reorder", req.getReorder()));
        }*/

        if (req.getQtyOnHand() != 0) {
            cr.add(Restrictions.like("qtyOnHand", req.getQtyOnHand()));
        }

        if (req.getLastActivity() != null) {
            cr.add(Restrictions.like("lastActivity", req.getLastActivity()));
        }

        if (req.getReorderQty() != 0) {
            cr.add(Restrictions.like("reorderQty", req.getReorderQty()));
        }
        if (!StringHelper.isNullorEmpty(req.getUnitOfMeasure())) {
            if (req.getUnitOfMeasure().contains("%") || req.getUnitOfMeasure().contains("_")) {
                cr.add(Restrictions.like("unitOfMeasure", req.getUnitOfMeasure()));
            } else {
                cr.add(Restrictions.eq("unitOfMeasure", req.getUnitOfMeasure()));
            }
        }

        if (req.getCommentsMtsn() != 0) {
            cr.add(Restrictions.like("commentsMtsn", req.getCommentsMtsn()));
        }

        if (req.getDateModified() != null) {
            cr.add(Restrictions.like("dateModified", req.getDateModified()));
        }

        if (req.getCost() != null) {
            cr.add(Restrictions.like("cost", req.getCost()));

        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if (req.getAttachmentGrp() != 0) {
            cr.add(Restrictions.like("attachmentGrp", req.getAttachmentGrp()));
        }

        List<GtInventory> list = cr.list();
        return list;
    }

    public GtInventory getInventory(String itemNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInventory.class);
        cr.add(Restrictions.eq("itemNumber", itemNumber));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtInventory response = (GtInventory) cr.uniqueResult();
        return response;
    }
    public void saveOrUpdateInventory(GtInventory gtInventory, boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gtInventory);
            } else {
                session.update(gtInventory);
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
}
