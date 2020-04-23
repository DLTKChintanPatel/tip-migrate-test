// LINT_TAG 2AB2CC461282F2D30F85CD7D68B4A9FEF0EC15570F7477D6F104542153662BA6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "ModelNumberDAO")
@Transactional
public class ModelNumberDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GModelNumber> getModelNumberList(List<String> businessUnits, String modelNumber, String modelDesc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GModelNumber.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(modelNumber)){
           if(modelNumber.contains("%") || modelNumber.contains("_")){
               cr.add(Restrictions.like("modelNumber", modelNumber));
           }else{
               cr.add(Restrictions.eq("modelNumber", modelNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(modelDesc)){
           if(modelDesc.contains("%") || modelDesc.contains("_")){
               cr.add(Restrictions.like("modelDesc", modelDesc));
           }else{
               cr.add(Restrictions.eq("modelDesc", modelDesc));
           }
        }
        cr.addOrder(Order.asc("modelNumber"));
        List<GModelNumber> modelNumberList = cr.list();
        return modelNumberList;
    }

    public GModelNumber getModelNumber(String modelNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GModelNumber.class, conditions);
    }

    public List<GModelToLoginidRel> getLoginIdRelatedToModelNumber(String modelNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GModelToLoginidRel.class, conditions);
    }
}
