// LINT_TAG 98CC34BFC7F3E2FD1A659A6CE5A7F20CBBD5776D16420522BE36334FC7A82B61
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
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
@Repository(value = "StgAslDAO")
public class StgAslDAO implements StgDao<StgAsl, SrPartNumberStatus> {
    private final SessionFactory factory;
    @Autowired
    public StgAslDAO(SessionFactory factory) {
        this.factory = factory;
    }

    @Override
    public SrPartNumberStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrPartNumberStatus) cr.uniqueResult();
    }

    @Override
    public List<StgAsl> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAsl.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        return (List<StgAsl>) cr.list();
    }

    @Override
    public void save(SrPartNumberStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    @Override
    public void create(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    @Override
    public void update(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.update(e);
    }
}


