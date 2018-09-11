// LINT_TAG 4C34D34EC160DC56D9FBF09CA4EF1D920BDD3651F03DF83F0CC0E3CE8ADCA28A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GAqlSampleDAO")
@Transactional
public class GAqlSampleDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GAqlSample> getAQLListByPlanCode(List<String> businessUnitList, String planCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        if(!isNullorEmpty(planCode)){
            ca.add(Restrictions.like("planCode",planCode +"%"));
        }
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus","A"));
        ca.add(Restrictions.isNotNull("aql"));
        ca.setProjection(Projections.distinct(Projections.property("aql")));
        List<GAqlSample> repsonse = ca.list(); 
        return repsonse;
     }
}
