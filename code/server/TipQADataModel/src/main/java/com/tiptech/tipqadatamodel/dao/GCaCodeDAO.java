// LINT_TAG B9950C4552A58506B686FAE7F4124FCBEC67EFF27091DC3C4DE151A400B72F4C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.GCaCode;

import java.util.ArrayList;
import java.util.List;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "GCaCodeDAO")
@Transactional
public class GCaCodeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GCaCode> getCaCodeForCa (List<String> businessUnitList, String caType, String useCaToCa){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCaCode.class);
        if(useCaToCa.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCaCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("correctCode")));
            cr.add(Subqueries.propertyIn("correctCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("caTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCaCode> CaCode = cr.list();   
        return CaCode;
    }
    
    public List<GCaCode> getCaCodeForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTrace","T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GCaCode> CaCode = queryList(GCaCode.class, conditions, session);
        return CaCode;
    }
    
    public List<GCaCode> getCaCodeForCh(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "chTrace","T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GCaCode> CaCode = queryList(GCaCode.class, conditions, session);
        return CaCode;
    }

    public List<GCaCode> getGCaCodeList(List<String> correctCodeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "correctCode", correctCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GCaCode.class, conditions);
    }
}
