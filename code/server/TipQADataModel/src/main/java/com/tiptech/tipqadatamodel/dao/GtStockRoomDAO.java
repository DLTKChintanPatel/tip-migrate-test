/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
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
@Repository(value = "GtStockRoomDAO")
@Transactional
public class GtStockRoomDAO extends BaseDAO {
    @Autowired
    
    private SessionFactory sessionFactory;

    public List<GtStockRoom> getStockRoom(List<String> businessUnits, GtStockRoomRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoom.class);
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("StockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("StockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoomDesc())) {
            if (req.getStockRoomDesc().contains("%") || req.getStockRoomDesc().contains("_")) {
                cr.add(Restrictions.like("StockRoomDesc", req.getStockRoomDesc()));
            } else {
                cr.add(Restrictions.eq("StockRoomDesc", req.getStockRoomDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getEmpNumScanOnly())) {
            if (req.getEmpNumScanOnly().contains("%") || req.getEmpNumScanOnly().contains("_")) {
                cr.add(Restrictions.like("EmpNumScanOnly", req.getEmpNumScanOnly()));
            } else {
                cr.add(Restrictions.eq("EmpNumScanOnly", req.getEmpNumScanOnly()));
            }
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        
        List<GtStockRoom> list = cr.list();
        return list;

    }

    public GtStockRoom getStockRoom(String StockRoom, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoom.class);
        cr.add(Restrictions.eq("StockRoom", StockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtStockRoom response = (GtStockRoom) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateStockRoom(GtStockRoom gtStockRoom, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtStockRoom);
            } else {
                session.update(gtStockRoom);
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

    public void deleteStockRoom(GtStockRoom stockRoom) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(stockRoom);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
