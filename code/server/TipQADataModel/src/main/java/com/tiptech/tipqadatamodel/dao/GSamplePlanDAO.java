// LINT_TAG 4EAC0E6F2B2CE5FAD595B1DE23DC5C114426A042BE3D9A37A6D8DC89F775B6A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
public class GSamplePlanDAO extends BaseDAO{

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
    
    @Transactional
    public List<GSamplePlans> getSamplePlanList(String businessUnit, String planCode, String planName, Long planOrder, String appliesToRi, String appliesToIp) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GSamplePlans.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        if(planOrder != null && planOrder != 0){
            ca.add(Restrictions.eq("planOrder", planOrder));
        }
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                ca.add(Restrictions.like("planCode", planCode));
            }
            else{
                ca.add(Restrictions.eq("planCode", planCode));
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                ca.add(Restrictions.like("planName", planName));
            }
            else{
                ca.add(Restrictions.eq("planName", planName));
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            ca.add(Restrictions.eq("samplForRiTrace", appliesToRi));
        }
        if(!isNullorEmpty(appliesToIp)){
            ca.add(Restrictions.eq("samplForIpTrace", appliesToIp));
        }
        List<GSamplePlans> repsonse = ca.list();
        return repsonse;
    }
    
    @Transactional
    public GSamplePlans getSamplePlan( String businessUnit, String planCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSamplePlans.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));      
        cr.add(Restrictions.eq("planCode", planCode));
        GSamplePlans resultList = (GSamplePlans) cr.uniqueResult();
        return resultList;
    }
    
    @Transactional
    public GSamplePlansExt getSamplePlanExt( long GSamplePlansPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSamplePlansExt.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));      
        cr.add(Restrictions.eq("GSamplePlansPk", GSamplePlansPk));
        GSamplePlansExt resultList = (GSamplePlansExt) cr.uniqueResult();
        return resultList;
    }
}
