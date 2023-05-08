// LINT_TAG 1B12462A53E57BF90A81B726F15AE41FC4B6625E73C76BB01DD041F4762C8095
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SprType;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "SprTypeDAO")
@Transactional
public class SprTypeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SprType getSprType( String type, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", type));
        SprType caTypes = querySingle(session, SprType.class, conditions);
        return caTypes;
    }
    
}
