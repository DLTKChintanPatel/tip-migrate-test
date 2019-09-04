// LINT_TAG 60FCF1B7857B06AF987CF324D36B6C818666BE58F9AFF53175A2EA2B52524AAE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtStockRoomExt;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    @Autowired
    
    private GtTypeDOA gtTypeDAO;

    public List<GtStockRoom> getStockRoom(List<String> businessUnits, GtStockRoomRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoom.class);
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("stockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("stockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoomDesc())) {
            if (req.getStockRoomDesc().contains("%") || req.getStockRoomDesc().contains("_")) {
                cr.add(Restrictions.like("stockRoomDesc", req.getStockRoomDesc()));
            } else {
                cr.add(Restrictions.eq("stockRoomDesc", req.getStockRoomDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getEmpNumScanOnly())) {
            if (req.getEmpNumScanOnly().contains("%") || req.getEmpNumScanOnly().contains("_")) {
                cr.add(Restrictions.like("empNumScanOnly", req.getEmpNumScanOnly()));
            } else {
                cr.add(Restrictions.eq("empNumScanOnly", req.getEmpNumScanOnly()));
            }
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }


        
        List<GtStockRoom> list = cr.list();
        return list;

    }
    
    public List<AcGtAccess> getToolTypeToStockRoomRel(List<String> securityGroups, String busUnit, List<String> gtypeList) {
        if (!gtypeList.isEmpty()) {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(AcGtAccess.class);
            cr.add(Restrictions.in("securityGroup", securityGroups));
            cr.add(Restrictions.eq("businessUnit", busUnit));
            cr.add(Restrictions.in("gtype", gtypeList));
            List<AcGtAccess> response = cr.list();
            List<String> buList = new ArrayList<>();
            if(!isNull(response)){
                buList.add(busUnit);
                for(AcGtAccess acGtAccess : response){
                    GtStockRoom stockRoom = getStockRoom(acGtAccess.getStockRoom(), "A", buList);
                    GtType gtType = gtTypeDAO.getGtType(acGtAccess.getGtype(), buList);
                    acGtAccess.setStockRoomDesc(stockRoom.getStockRoomDesc());
                    acGtAccess.setGtTypeDesc(gtType.getGtypeDesc());
                }
            }
            return response;
        } else {
            return new ArrayList<>();
        }
    }

    public GtStockRoom getStockRoom(String stockRoom, String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoom.class);
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtStockRoom response = (GtStockRoom) cr.uniqueResult();
        return response;
    }
    
    public GtStockRoomExt getStockRoomExt(String stockRoom, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoomExt.class);
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtStockRoomExt response = (GtStockRoomExt) cr.uniqueResult();
        return response;
    }
    
    public GtStockRoom duplicateStockRoom(String stockRoom, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStockRoom.class);
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtStockRoom response = (GtStockRoom) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateStockRoom(GtStockRoom stockRoom, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(stockRoom);
            } else {
                session.update(stockRoom);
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
