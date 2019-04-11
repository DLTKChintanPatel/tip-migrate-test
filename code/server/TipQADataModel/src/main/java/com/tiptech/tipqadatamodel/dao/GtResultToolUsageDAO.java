/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value="GtResultToolUsageDAO")
@Transactional
public class GtResultToolUsageDAO extends BaseDAO{
    
    
    public List<GtResultToolUsage> getGtResultToolUsageList(long gtsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtResultToolUsage.class);
        cr.add(Restrictions.eq("gtsn", gtsn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GtResultToolUsage> resultList = cr.list();
        return resultList;
    }
}
