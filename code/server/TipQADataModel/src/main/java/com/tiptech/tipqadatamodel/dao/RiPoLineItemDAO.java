// LINT_TAG A9BADDE97584C582A9EB83FF671D1DDC474654F23CBA8FBDFFCEE7BAF0843571
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "RiPoLineItemDAO")
public class RiPoLineItemDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public RiPoLineItem getSiRecordsForPO(List<String> businessUnitList, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        return getSiRecordsForPO(session, businessUnitList, poNumber, poLine, PoLineNumSi, releaseNum);
    }
    
    @Transactional
    public RiPoLineItem getSiRecordsForPOWithSupplier(String businessUnit, String poNumber, long poLine, long releaseNum, String supplier) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        cr.add(Restrictions.eq("RStatus", "A"));
        RiPoLineItem siRecords = (RiPoLineItem)cr.uniqueResult();
        return siRecords;
    }
    
    @Transactional
    public List<RiPoLineItem> getSiRecordsForPoLineAndPoLineNum(String businessUnit, String poNumber, long poLine) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiPoLineItem> siRecords = cr.list();
        return siRecords;
    }

    public RiPoLineItem getSiRecordsForPO(Session session, List<String> businessUnits, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        //cr.add(Restrictions.eq("businessUnit", businessUnit));
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        cr.add(Restrictions.eq("RStatus", "A"));
        if("T".equals(PoLineNumSi) || poLine != 0) {
            cr.add(Restrictions.eq("poLine", poLine));
        }
        RiPoLineItem siRecords = null;
        List<RiPoLineItem> siRecordList = cr.list();
        if(siRecordList != null && !siRecordList.isEmpty()) {
            siRecords = siRecordList.get(0);
        }
        return siRecords;
    }

    public RiPoLineItem getLineItem(Session session, Long releaseNum, String businessUnit, String poNumber, Long lineNumber) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoLineItem> criteria = builder.createQuery(RiPoLineItem.class);
        Root<RiPoLineItem> root = criteria.from(RiPoLineItem.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(releaseNum != null) {
            predicates.add(builder.equal(root.get("releaseNum"), releaseNum));
        }
        predicates.add(builder.equal(root.get("poNumber"), poNumber));
        predicates.add(builder.equal(root.get("poLine"), lineNumber));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiPoLineItem> list = session.createQuery(criteria).getResultList();
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }

    public Boolean updateSavePoLine(RiPoLineItem poLineItem, Boolean isNewRecord) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                poLineItem.setRStatus("A");
                session.save(poLineItem);
            }
            else{
                session.update(poLineItem);
            }
            tx.commit();
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return response;
    }

    
    public Boolean saveOrUpdateWithTransacation (Object object) {
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            RiPoLineItemAudit hist = new RiPoLineItemAudit();
            BeanUtils.copyProperties(object, hist);
            session.saveOrUpdate(object);
            session.save(hist);
            tx.commit();
            isSuccess = true;

        } catch (Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess ;  
    }

}
