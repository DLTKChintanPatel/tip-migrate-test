// LINT_TAG A2F6F1BC27EDDD2B53C91A4249A5DDA750851CF319C8BD7F35E8E46C13D99254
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

    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber,long poLine,long shipmentNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineShipment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("shipmentNum", shipmentNum));
        return (RiPoLineShipment) cr.uniqueResult();
    }

}
