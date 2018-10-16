// LINT_TAG A82DCA2E39ECA5C75007238598DE1922F523F3AFE77D902BF9114BE90A990CB3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SprType;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "SprTypeDAO")
@Transactional
public class SprTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SprType getSprType( String type, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(SprType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("type", type));
        SprType caTypes = (SprType) ca.uniqueResult();   
        return caTypes;
    }
    
}
