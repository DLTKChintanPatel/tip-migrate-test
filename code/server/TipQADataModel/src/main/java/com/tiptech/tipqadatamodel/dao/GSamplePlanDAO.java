// LINT_TAG 6454F6D5BECCD9C9F9F5C13D11C78E44BAB474C4AF575E34B4872B5BB46BEEDA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
    public List<GSamplePlans> getFullSamplePlanList(String businessUnit, String planCode, String planName, Long planOrder, String appliesToRi, String appliesToIp) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append("(SELECT PLAN_CODE,\n");
        sql.append("       BUSINESS_UNIT,\n");
        sql.append("       PLAN_NAME,\n");
        sql.append("       PLAN_ORDER,\n");
        sql.append("       SAMPL_FOR_RI_TRACE,\n");
        sql.append("       SAMPL_FOR_IP_TRACE,\n");
        sql.append("       TIP_DEFAULT,\n");
        sql.append("       G_SAMPLE_PLANS_PK\n");
        sql.append("  FROM G_SAMPLE_PLANS\n");
        sql.append(" WHERE (TIP_DEFAULT = 'F') AND (BUSINESS_UNIT = :businessUnit)\n");
        if(planOrder != null && planOrder != 0){
            sql.append("   AND PLAN_ORDER = :planOrder\n");
        }
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                sql.append("   AND PLAN_CODE LIKE :planCode\n");
            }
            else{
                sql.append("   AND PLAN_CODE = :planCode\n");
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                sql.append("   AND PLAN_NAME LIKE :planName\n");
            }
            else{
                sql.append("   AND PLAN_NAME = :planName\n");
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            sql.append("   AND SAMPL_FOR_RI_TRACE = :appliesToRi\n");
        }
        if(!isNullorEmpty(appliesToIp)){
            sql.append("   AND SAMPL_FOR_IP_TRACE = :appliesToIp\n");
        }
        sql.append("UNION\n");
        sql.append("SELECT PLAN_CODE,\n");
        sql.append("       BUSINESS_UNIT,\n");
        sql.append("       AUTO_LEVEL_DESC AS PLAN_NAME,\n");
        sql.append("       NULL               AS PLAN_ORDER,\n");
        sql.append("       'T'             AS SAMPL_FOR_RI_TRACE,\n");
        sql.append("       'T'             AS SAMPL_FOR_IP_TRACE,\n");
        sql.append("       'T'             AS TIP_DEFAULT,\n");
        sql.append("       0               AS G_SAMPLE_PLANS_PK\n");
        sql.append("  FROM G_AUTO_LEVEL\n");
        sql.append(" WHERE     (SAMPLE_TYPE = 'Z1.4' OR SAMPLE_TYPE = '1916')\n");
        sql.append("       AND (BUSINESS_UNIT = :businessUnit)\n");
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                sql.append("   AND PLAN_CODE LIKE :planCode\n");
            }
            else{
                sql.append("   AND PLAN_CODE = :planCode\n");
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                sql.append("   AND AUTO_LEVEL_DESC LIKE :planName\n");
            }
            else{
                sql.append("   AND AUTO_LEVEL_DESC = :planName\n");
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            sql.append("   AND 'T' = :appliesToRi\n");
        }
        if(!isNullorEmpty(appliesToIp)){
            sql.append("   AND 'T' = :appliesToIp\n");
        }
        sql.append(") ORDER BY PLAN_ORDER\n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", businessUnit);
        if(planOrder != null && planOrder != 0){
            query.setParameter("planOrder", planOrder);
        }
        if(!isNullorEmpty(planCode)){
            query.setParameter("planCode", planCode);
        }
        if(!isNullorEmpty(planName)){
            query.setParameter("planName", planName);
        }
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter("samplForRiTrace", appliesToRi);
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter("samplForIpTrace", appliesToIp);
        }
        List<Object[]> entries = query.list();
        List<GSamplePlans> response = new ArrayList<>();
        for(Object[] values : entries) {
            GSamplePlans object = new GSamplePlans();
            object.setPlanCode((String)values[0]);
            object.setBusinessUnit((String)values[1]);
            object.setPlanName((String)values[2]);
            object.setPlanOrder(!isNull(values[3]) ? Long.valueOf(((Number)values[3]).toString()) : null);
            object.setSamplForRiTrace((String)values[4]);
            object.setSamplForIpTrace((String)values[5]);
            object.setTipDefault((String)values[6]);
            object.setGSamplePlansPk(!isNull(values[7]) ? Long.valueOf(((Number)values[7]).toString()) : null);
            response.add(object);
        }
        return response;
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
    
    @Transactional
    public List<GSamplePlans> getFullSamplePlanList(String businessUnit, String planCode, String planName, Long planOrder, String appliesToRi, String appliesToIp) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append("(SELECT PLAN_CODE,\n");
        sql.append("       BUSINESS_UNIT,\n");
        sql.append("       PLAN_NAME,\n");
        sql.append("       PLAN_ORDER,\n");
        sql.append("       SAMPL_FOR_RI_TRACE,\n");
        sql.append("       SAMPL_FOR_IP_TRACE,\n");
        sql.append("       TIP_DEFAULT,\n");
        sql.append("       G_SAMPLE_PLANS_PK\n");
        sql.append("  FROM G_SAMPLE_PLANS\n");
        sql.append(" WHERE (TIP_DEFAULT = 'F') AND (BUSINESS_UNIT = :businessUnit)\n");
        if(planOrder != null && planOrder != 0){
            sql.append("   AND PLAN_ORDER = :planOrder\n");
        }
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                sql.append("   AND PLAN_CODE LIKE :planCode\n");
            }
            else{
                sql.append("   AND PLAN_CODE = :planCode\n");
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                sql.append("   AND PLAN_NAME LIKE :planName\n");
            }
            else{
                sql.append("   AND PLAN_NAME = :planName\n");
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            sql.append("   AND SAMPL_FOR_RI_TRACE = :appliesToRi\n");
        }
        if(!isNullorEmpty(appliesToIp)){
            sql.append("   AND SAMPL_FOR_IP_TRACE = :appliesToIp\n");
        }
        sql.append("UNION\n");
        sql.append("SELECT PLAN_CODE,\n");
        sql.append("       BUSINESS_UNIT,\n");
        sql.append("       AUTO_LEVEL_DESC AS PLAN_NAME,\n");
        sql.append("       NULL               AS PLAN_ORDER,\n");
        sql.append("       'T'             AS SAMPL_FOR_RI_TRACE,\n");
        sql.append("       'T'             AS SAMPL_FOR_IP_TRACE,\n");
        sql.append("       'T'             AS TIP_DEFAULT,\n");
        sql.append("       0               AS G_SAMPLE_PLANS_PK\n");
        sql.append("  FROM G_AUTO_LEVEL\n");
        sql.append(" WHERE     (SAMPLE_TYPE = 'Z1.4' OR SAMPLE_TYPE = '1916')\n");
        sql.append("       AND (BUSINESS_UNIT = :businessUnit)\n");
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                sql.append("   AND PLAN_CODE LIKE :planCode\n");
            }
            else{
                sql.append("   AND PLAN_CODE = :planCode\n");
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                sql.append("   AND AUTO_LEVEL_DESC LIKE :planName\n");
            }
            else{
                sql.append("   AND AUTO_LEVEL_DESC = :planName\n");
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            sql.append("   AND 'T' = :appliesToRi\n");
        }
        if(!isNullorEmpty(appliesToIp)){
            sql.append("   AND 'T' = :appliesToIp\n");
        }
        sql.append(") ORDER BY PLAN_ORDER\n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", businessUnit);
        if(planOrder != null && planOrder != 0){
            query.setParameter("planOrder", planOrder);
        }
        if(!isNullorEmpty(planCode)){
            query.setParameter("planCode", planCode);
        }
        if(!isNullorEmpty(planName)){
            query.setParameter("planName", planName);
        }
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter("samplForRiTrace", appliesToRi);
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter("samplForIpTrace", appliesToIp);
        }
        List<Object[]> entries = query.list();
        List<GSamplePlans> response = new ArrayList<>();
        for(Object[] values : entries) {
            GSamplePlans object = new GSamplePlans();
            object.setPlanCode((String)values[0]);
            object.setBusinessUnit((String)values[1]);
            object.setPlanName((String)values[2]);
            object.setPlanOrder(!isNull(values[3]) ? Long.valueOf(((Number)values[3]).toString()) : null);
            object.setSamplForRiTrace((String)values[4]);
            object.setSamplForIpTrace((String)values[5]);
            object.setTipDefault((String)values[6]);
            object.setGSamplePlansPk(!isNull(values[7]) ? Long.valueOf(((Number)values[7]).toString()) : null);
            response.add(object);
        }
        return response;
    }
}
