// LINT_TAG EFA59598BB247C9493DA5349C2E4BF215A7B6F7FDD925D09E32D42E42594F8FE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZGlobalId;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
        
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            Criteria cr = session.createCriteria(ZGlobalId.class);
            cr.add(Restrictions.eq("name", name));
            ZGlobalId zGlobal = (ZGlobalId) cr.uniqueResult();
            if(zGlobal == null) {
                zGlobal = new ZGlobalId();
                zGlobal.setName(name);
                zGlobal.setNextId(1);
            }
            id = zGlobal.getNextId();
            zGlobal.setNextId(id + increment);
            session.saveOrUpdate(zGlobal);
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
