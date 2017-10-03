/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import java.util.List;
import org.hibernate.Criteria;

import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StandardClosureDAO")
@Transactional
public class StandardClosureDAO extends BaseDAO{

    public List<GStandardClosure> getStandardClosureFromDb(List<String> buList) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardClosure.class);
        cr.add(Restrictions.in("businessUnit", buList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GStandardClosure> gStandardClosureList = cr.list();  
        return gStandardClosureList;
    }
}
