/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "PartCriticalityDAO")
@Transactional
public class PartCriticalityDAO extends BaseDAO {
    
    public GPartCriticality getPartCriticality(String partCiticality, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
                
        Criteria cr = session.createCriteria(GPartCriticality.class);
        cr.add(Restrictions.eq("partCriticalityCode", partCiticality));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GPartCriticality) cr.uniqueResult();
    }
    
    public List<GPartCriticality> getPartCriticalityList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
                
        Criteria cr = session.createCriteria(GPartCriticality.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GPartCriticality> partCriticalityList = cr.list();
        return partCriticalityList;
    }
    
}
