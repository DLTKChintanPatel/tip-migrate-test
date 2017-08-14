/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GRiskAssessmentLevelDAO")
@Transactional
public class GRiskAssessmentLevelDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GRiskAssessmentLevel> getRiskAssessmentLevel(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRiskAssessmentLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GRiskAssessmentLevel> riskAssessmentLevel = cr.list();
        return riskAssessmentLevel;
    }

}
