// LINT_TAG E8225498F4448AFF0C50C17685826A9D67ADFB83202511715F627A3628F64390
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiPoLineItemDAO")
public class RiPoLineItemDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public RiPoLineItem getSiRecordsForPO(String businessUnit, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        return getSiRecordsForPO(session, businessUnit, poNumber, poLine, PoLineNumSi, releaseNum);
    }

    public RiPoLineItem getSiRecordsForPO(Session session, String businessUnit, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        if("T".equals(PoLineNumSi)) {
            cr.add(Restrictions.eq("poLine", poLine));
        }
        RiPoLineItem siRecords = (RiPoLineItem)cr.uniqueResult();
        return siRecords;
    }

    public RiPoLineItem getLineItem(Session session, Long releaseNum, String businessUnit, String poNumber, Long lineNumber) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoLineItem> criteria = builder.createQuery(RiPoLineItem.class);
        Root<RiPoLineItem> root = criteria.from(RiPoLineItem.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("releaseNum"), releaseNum));
        predicates.add(builder.equal(root.get("poNumber"), poNumber));
        predicates.add(builder.equal(root.get("poLine"), lineNumber));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiPoLineItem> list = session.createQuery(criteria).getResultList();
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
}
