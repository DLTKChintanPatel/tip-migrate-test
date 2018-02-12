/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardText;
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
 * @author Anand
 */
@Repository(value = "GStandardTextDAO")
@Transactional
public class GStandardTextDAO {
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GStandardText> getStandardText(List<String> businessUnitList, String appliesToRiCriteria) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardText.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToRiCriteria", appliesToRiCriteria));
        List<GStandardText> siStdLines = cr.list();
        return siStdLines;
    }
    
}
