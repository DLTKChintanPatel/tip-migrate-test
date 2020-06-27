// LINT_TAG B047A3814227AC81B6578AA789BC97A08C4256CB0368DC9C40B5A50074E0CEA3
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.RiSerial;
import java.util.ArrayList;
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

@Repository(value = "RiSerialsDAO")
public class RiSerialsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public void saveSISerials(RiSerial riSerial) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riSerial);
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }
    
    public  List<RiSerial> getRiSerialsByBU(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getRiSerialsByBU(session, businessUnit);
    }
    
    public  List<RiSerial> getRiSerialsByBU(Session session, String businessUnit){
      List<RiSerial> riSerials = new ArrayList<>();
      if (businessUnit != null) {
        
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        riSerials = (List<RiSerial>)cr.list();
      } 
      return riSerials;
    }
    @Transactional
    public List<RiSerial> getSerialsByReceiver(String businessUnit, String receiver){
        List<RiSerial> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum",receiver));
        cr.add(Restrictions.eq("RStatus", "A"));
        response = (List<RiSerial>)cr.list();
        return response;
    }
    
    
}
