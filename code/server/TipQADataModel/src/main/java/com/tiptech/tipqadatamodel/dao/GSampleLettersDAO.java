// LINT_TAG F64370D7F3D6C9C07DCB8DF8248F50C7F440303B1A8B80DBB211EB6A3A5358D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;
import java.util.List;
import javax.persistence.NoResultException;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;

/**
 *
 * @author Paul
 */
@Repository(value = "GSampleLettersDAO")
@Transactional
public class GSampleLettersDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GSampleLetters> getGSampleLettersList(List<String> busUnitList, String inspectLevel) {
        Session session = sessionFactory.getCurrentSession();

        return getGSampleLettersList(session, busUnitList, inspectLevel);
    }

    public List<GSampleLetters> getGSampleLettersList(Session session, List<String> busUnitList, String inspectLevel) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLetters> criteria = builder.createQuery(GSampleLetters.class);
        Root<GSampleLetters> root = criteria.from(GSampleLetters.class);

        criteria.select(root).where(
                builder.in(root.get("businessUnit")).value(busUnitList),
                builder.equal(root.get("inspectionLevel"), inspectLevel),
                builder.equal(root.get("rStatus"), "A")
        );
        criteria.orderBy(builder.asc(root.get("lotSize")));

        List<GSampleLetters> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public GSampleLetters getGSampleLetters(List<String> busUnit, String inspectLevel, String codeLetter) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspectionLevel", inspectLevel));
        conditions.add(new QueryCondition(ConditionType.EQ, "codeLetter", codeLetter));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gSampleLettersPk"));

        List<GSampleLetters> list = queryList(GSampleLetters.class, conditions, orders);

        GSampleLetters response = null;
        
        if(list.size() > 0){
            response = list.get(0);
        }
        
        return response;
    }
    
    public GSampleLettersExt getGSampleLettersExt(String busUnit, long GSampleLettersPk) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLettersExt> criteria = builder.createQuery(GSampleLettersExt.class);
        Root<GSampleLettersExt> root = criteria.from(GSampleLettersExt.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("GSampleLettersPk"), GSampleLettersPk)
        );
        GSampleLettersExt response = null;
        try{
            response = session.createQuery(criteria).getSingleResult();
        }
        catch (NoResultException nre){
            //returned no results  
        }
        

        return response;
    }

    public GSampleLetters getGSampleLettersByIdentifier(long gSampleLettersPk) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "gSampleLettersPk", gSampleLettersPk));

        return querySingle(GSampleLetters.class, conditions);
    }
}
