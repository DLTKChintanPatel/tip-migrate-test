// LINT_TAG 546C63B2A6D81DB9CB7CB859C676017E0DB70CC71D1D3A3158D18BC4271BED33
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClassCode;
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
 * @author Dhaivat
 */
@Repository(value = "GClassCodeDAO")
@Transactional
public class GClassCodeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GClassCode> getClassCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GClassCode.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
//        ca.add(Restrictions.eq("RStatus","A"));
        List<GClassCode> response = ca.list(); 
        return response;
     }
}
