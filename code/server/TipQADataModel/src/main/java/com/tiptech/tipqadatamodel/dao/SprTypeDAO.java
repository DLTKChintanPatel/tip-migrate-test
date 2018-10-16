// LINT_TAG 8864CF98B5DB84C4963E96254EAC9269B1A111A27ED05FA382E7889CE4E7406C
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
