/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import java.util.ArrayList;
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
    
    public GPartCriticality getPartCriticality(String partCiticality, String businessUnit, String parentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(parentBusinessUnit);
        
        Criteria cr = session.createCriteria(GPartCriticality.class);
        cr.add(Restrictions.eq("partCriticalityCode", partCiticality));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        return (GPartCriticality) cr.uniqueResult();
    }
}
