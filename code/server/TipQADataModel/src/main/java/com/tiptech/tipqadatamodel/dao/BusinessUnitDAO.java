package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class BusinessUnitDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public AcIdsBum getAcIdsBum(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AcIdsBum acIdsBum = (AcIdsBum) cr.uniqueResult();
        return acIdsBum;
    }

    public AcIds getAcIds(String loginId) {
        AcIds acIds = new AcIds();
        try {
            Session session = sessionFactory.getCurrentSession();
            session.beginTransaction();
            Criteria cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("loginid", loginId));
            acIds = (AcIds) cr.uniqueResult();
            session.getTransaction().commit();
        } catch (Exception e) {
            e.printStackTrace();
            System.out.println(e.getMessage());
        }
        return acIds;

    }

    public GBusinessUnit getGBusinessUnit(String businessUnit) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }
    
    public List<GBusinessUnit> getGBusinessUnitChildren(String parentUnit) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("parentBu", parentUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GBusinessUnit> children = cr.list();
        return children;
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
