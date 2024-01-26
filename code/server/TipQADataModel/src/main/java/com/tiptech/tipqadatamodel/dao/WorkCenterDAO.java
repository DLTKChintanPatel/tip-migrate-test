// LINT_TAG 33AE26816ED40EB79B9F578215B5377D3D3261CC263B06DC251FA54E96028E77
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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
 * @author mob
 */

@Repository(value = "WorkCenterDAO")
@Transactional
public class WorkCenterDAO extends BaseDAO {
    
    public GWorkCenter getWorkCenter(String workCenter, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", workCenter));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return  querySingle(GWorkCenter.class, conditions);
    }
    
    public List<GWorkCenter> getWorkCenterList(FindFormWorkCenterRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkCenter> criteria = builder.createQuery(GWorkCenter.class);
        Root<GWorkCenter> root = criteria.from(GWorkCenter.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));

        if (!StringHelper.isNullorEmpty(req.getrStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getrStatus()));
        } else {
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if (!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            if (req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                predicates.add(builder.like(root.get("workCenter"), req.getWorkCenter()));
            } else {
                predicates.add(builder.equal(root.get("workCenter"), req.getWorkCenter()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getDescription())) {
            if (req.getDescription().contains("%") || req.getDescription().contains("_")) {
                predicates.add(builder.like(root.get("wcDesc"), req.getDescription()));
            } else {
                predicates.add(builder.equal(root.get("wcDesc"), req.getDescription()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getLocateCode())) {
            Root<GLocationWorkCenterRel> subRoot = criteria.from(GLocationWorkCenterRel.class);
           predicates.add(builder.equal(root.get("workCenter"), subRoot.get("workCenter")));
           predicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            predicates.add(builder.equal(subRoot.get("locateCode"), req.getLocateCode()));
        }

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("workCenter")))
                .distinct(true);

        List<GWorkCenter> resultList = session.createQuery(criteria).getResultList();

        return resultList;
    }
    
    public GWorkCenter getWorkCenterRecord(String workCenter, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", workCenter));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GWorkCenter.class, conditions);
    }
    
    public void updateSaveWorkCenter(GWorkCenter workCenter, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                workCenter.setRStatus("A");
                session.save(workCenter);
            }
            else{
                session.update(workCenter);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
}
