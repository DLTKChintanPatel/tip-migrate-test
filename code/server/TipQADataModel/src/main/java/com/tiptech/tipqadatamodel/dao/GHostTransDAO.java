// LINT_TAG F9A1E1C696FD191A6FCEC29BF9C51D2DC03C0A13899B414DCAAD0B3FD00AC20E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "gHostTransDAO")
public class GHostTransDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }
    public void updateGHostTrans(GHostTrans gHostTrans, Session session) throws Exception{
        Transaction tx = session.beginTransaction();
            tx.setTimeout(1000);
        try {
            session.update(gHostTrans);
            tx.commit();
        } catch(Exception e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    List <GHostTrans> getGHostTransList (Session session) {
        Criteria cr = session.createCriteria (GHostTrans.class);
        cr.add(Restrictions.eq("moduleCode","TCM"));
        cr.add(Restrictions.eq("transtat","R"));
        List <GHostTrans> GHostTransList = cr.list();
        return GHostTransList;
    }


}
