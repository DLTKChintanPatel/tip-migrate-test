package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZGlobalId;
import java.io.Serializable;
import org.hibernate.Criteria;
import org.hibernate.LockOptions;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "ZGlobalIdDAO")
public class ZGlobalIdDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public long getNextId(String name) {
        return getNextId(name, 1);
    }

    public synchronized long getNextId(String name, int increment) {
        Transaction tx = null;
        long id = 0;

        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            Criteria cr = session.createCriteria(ZGlobalId.class);
            cr.add(Restrictions.eq("name", name));
            ZGlobalId zGlobal = session.load(ZGlobalId.class, name, LockOptions.UPGRADE);
            id = zGlobal.getNextId();
            zGlobal.setNextId(id + increment);
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        }
        return id;
    }
}
