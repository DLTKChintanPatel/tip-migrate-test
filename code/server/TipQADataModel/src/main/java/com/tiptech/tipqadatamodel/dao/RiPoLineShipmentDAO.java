// LINT_TAG B89D118FFC7A6EB7BBFD30519308BC44A3B651E923CEB00A01BB2C5DF8693958
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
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
 * @author Anand
 */
@Repository(value = "RiPoLineShipmentDAO")
@Transactional
public class RiPoLineShipmentDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiPoLineShipment> getSiShipmentsForPO(String businessUnit,String poNumber,long poLine,long releaseNum){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiPoLineShipment.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("poNumber", poNumber));
       cr.add(Restrictions.eq("poLine", poLine));
       cr.add(Restrictions.eq("releaseNum", releaseNum));

       List<RiPoLineShipment> siShipments = cr.list();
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

    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber, Long poLine, Long shipmentNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineShipment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("shipmentNum", shipmentNum));
        return (RiPoLineShipment) cr.uniqueResult();
    }

}
