// LINT_TAG 8024C566E8ACF070648DBAF99C4C7546F29B4AE5CFD98A8612EFD40F05B82251
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;

@Repository(value = "RiPoDistributionsDAO")
@Transactional
public class RiPoDistributionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public RiPoDistributions getRiPodistributions(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoDistributions.class);
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (RiPoDistributions) cr.uniqueResult();
    }

    public Boolean savePoDistribution(RiPoDistributions riPoDistributions) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riPoDistributions);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
}
