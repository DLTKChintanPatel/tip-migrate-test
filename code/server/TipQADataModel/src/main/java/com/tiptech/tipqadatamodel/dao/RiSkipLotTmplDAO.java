// LINT_TAG 21A3918F6799FF188049F45E5552AEF0155D4789D6A8FE036E4A932BBA729688
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "RiSkipLotTmplDAO")
public class RiSkipLotTmplDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public RiSkipLotTmpl getRiSkipLotTmpl(String businessUnit, String partGroup) {
        Session session = sessionFactory.getCurrentSession();
        return getRiSkipLotTmpl(session, businessUnit, partGroup);
    }
    
    public RiSkipLotTmpl getRiSkipLotTmpl(Session session, String businessUnit, String partGroup) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotTmpl> criteria = builder.createQuery(RiSkipLotTmpl.class);
        Root<RiSkipLotTmpl> root = criteria.from(RiSkipLotTmpl.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("partGroup"), partGroup));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<RiSkipLotTmpl> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        
        return list.get(0);
    }
    
    public List<RiSkipLotTmpl> getRiSkipLotTmplList(Session session, RiSkipLotTmplListRequestDTO req, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotTmpl> criteria = builder.createQuery(RiSkipLotTmpl.class);
        Root<RiSkipLotTmpl> root = criteria.from(RiSkipLotTmpl.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if(!isNullorEmpty(req.getPartGroup())) {
            if(req.getPartGroup().contains("%") || req.getPartGroup().contains("_")) {
                predicates.add(builder.like(root.get("partGroup"), req.getPartGroup()));
            } else {
                predicates.add(builder.equal(root.get("partGroup"), req.getPartGroup()));
            }
        }
        if(!isNull(req.getSkipFrequency())) {
            predicates.add(builder.equal(root.get("skipFrequency"), req.getSkipFrequency()));
        }
        if(!isNull(req.getOverrideDays())) {
            predicates.add(builder.equal(root.get("overrideDays"), req.getOverrideDays()));
        }
        if(!isNull(req.getQualLotsReq())) {
            predicates.add(builder.equal(root.get("qualLotsReq"), req.getQualLotsReq()));
        }
        if(!isNull(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
     
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        return session.createQuery(criteria).getResultList();
    }
    
    public void updateSaveRiSkipLotTmpl(RiSkipLotTmpl template) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.merge(template);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }finally{
            session.close();
        }
    }
}
