/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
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
 * @author jmc
 */
@Repository(value = "GCommCodeDAO")
@Transactional
public class GCommCodeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GCommCode> getCommCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
     
    public List<GCommCode> getCommodityCodeList(String commodityCode, String description, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        if(!isNullorEmpty(commodityCode)){
            if(commodityCode.contains("_") || commodityCode.contains("%"))
            {
                cr.add(Restrictions.like("commRefNum", commodityCode));
            }
            else{
                cr.add(Restrictions.eq("commRefNum", commodityCode));
            }
        }
        if(!isNullorEmpty(description)){
            if(description.contains("_") || description.contains("%"))
            {
                cr.add(Restrictions.like("commDesc", description));
            }
            else{
                cr.add(Restrictions.eq("commDesc", description));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
    
    public GCommCode getCommodityCode(String commodityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GCommCode commCodes = (GCommCode) cr.uniqueResult();   
        return commCodes;
    }
}
