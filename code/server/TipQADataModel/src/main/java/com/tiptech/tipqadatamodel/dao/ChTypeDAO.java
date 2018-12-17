// LINT_TAG 14AAC0205C7D141D31D280E0DACD62E27B1B15E9E69CD1506DAFAAA081EF88FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChType;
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

@Repository(value = "ChTypeDAO")
@Transactional
public class ChTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public ChType getChType( String type, long typeRev, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(ChType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if(typeRev > 0){
           ca.add(Restrictions.eq("typeRev", typeRev)); 
        }else{
            ca.add(Restrictions.eq("RStatus", "A")); 
        }
        ca.add(Restrictions.eq("chType", type));
        ChType caTypes = (ChType) ca.uniqueResult();   
        return caTypes;
    }
    
}
