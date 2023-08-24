// LINT_TAG 1857ECFD2CDF4D03303127A2A64B580D8E50F7AAFB8F72E131C9CB263C8B260E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiPoLineShipmentDAO")
@Transactional
public class RiPoLineShipmentDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiPoLineShipment> getSiShipmentsForPO(String businessUnit,String poNumber,long poLine,long releaseNum){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum, "riPoLineShipmentId"));

        List<RiPoLineShipment> siShipments = queryList(RiPoLineShipment.class, conditions, session);
        return siShipments;
    }

    public Boolean updateSavePoLineShipment(RiPoLineShipment poLineShipment, Boolean isNewRecord) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(poLineShipment);
            }
            else{
                session.update(poLineShipment);
            }
            tx.commit();
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return response;
    }

    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber, Long poLine, Long shipmentNum, Long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "shipmentNum", shipmentNum, "riPoLineShipmentId"));
        if(releaseNum != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum, "riPoLineShipmentId"));
        }

        return querySingle(session, RiPoLineShipment.class, conditions);
    }

}
