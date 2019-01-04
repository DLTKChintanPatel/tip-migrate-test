// LINT_TAG E7593F97EC623FB4CFFB7B2468D7DA7312AA05DCD08457AD8AD5B4E0490C20DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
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
@Repository(value = "GSamplePlanDAO")
public class GSamplePlanDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<GSamplePlans> getSamplePlanList(String businessUnit, String module) {
        Session session = sessionFactory.getCurrentSession();
        return getSamplePlanList(session, businessUnit, module);
    }

    public List<GSamplePlans> getSamplePlanList(Session session, String businessUnit, String module) {
        Criteria ca = session.createCriteria(GSamplePlans.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        if("IP".equals(module)) {
            ca.add(Restrictions.eq("samplForIpTrace", "T"));
        } else if("RI".equals(module)) {
            ca.add(Restrictions.eq("samplForRiTrace", "T"));
        }
        List<GSamplePlans> repsonse = ca.list();
        return repsonse;
    }
}
