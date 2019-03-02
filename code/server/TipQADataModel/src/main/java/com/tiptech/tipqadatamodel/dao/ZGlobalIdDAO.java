// LINT_TAG 258D79B8673D680556F675C0C614E23EA9F7B8D54E06D95F58DED9B9F4300698
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZGlobalId;
import org.hibernate.Criteria;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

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
        
        StatelessSession session = sessionFactory.openStatelessSession();

        try {
            tx = session.beginTransaction();
            Criteria cr = session.createCriteria(ZGlobalId.class);
            cr.add(Restrictions.eq("name", name));
            ZGlobalId zGlobal = (ZGlobalId) cr.uniqueResult();
            id = zGlobal.getNextId();
            zGlobal.setNextId(id + increment);
            session.update(zGlobal);
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            session.close();
        }
        return id;
    }
}
