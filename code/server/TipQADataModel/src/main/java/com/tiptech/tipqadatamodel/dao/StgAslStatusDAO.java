// LINT_TAG CAA445B04645A21AD67097C81C49FDBE32C3F469154B02705F332146D4E8D808
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * @author touhid
 */
@Repository(value = "StgAslStatusDAO")
public class StgAslStatusDAO implements StgDao<StgAslStatus, SrValidStatus> {
    private final SessionFactory factory;

    @Autowired
    public StgAslStatusDAO(SessionFactory factory) {
        this.factory = factory;
    }

    @Override
    public SrValidStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrValidStatus) cr.uniqueResult();

    }

    @Override
    public List<StgAslStatus> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAslStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        return (List<StgAslStatus>) cr.list();
    }

    @Override
    public void save(SrValidStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    @Override
    public void create(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    @Override
    public void update(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.update(e);
    }
}
