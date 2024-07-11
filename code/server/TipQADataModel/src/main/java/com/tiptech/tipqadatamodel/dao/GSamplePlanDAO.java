// LINT_TAG FFEDB441C4CCBF5CE875BBEDA02CF1AE4DBFA7A82A0967143FF9FA8DEB6AE70C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GSamplePlanDAO")
@Transactional
public class GSamplePlanDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<GSamplePlans> getSamplePlanList(String businessUnit, String module) {
        Session session = sessionFactory.getCurrentSession();
        return getSamplePlanList(session, businessUnit, module);
    }

    public List<GSamplePlans> getSamplePlanList(Session session, String businessUnit, String module) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupConditionList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if("IR".equals(module)) {
            groupConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "samplForIpTrace", "T"));
            groupConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "samplForRiTrace", "T"));
        } else if("IP".equals(module)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForIpTrace", "T"));
        } else if("RI".equals(module)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForRiTrace", "T"));
        }

        return queryList(GSamplePlans.class, conditions, session, null, groupConditionList);
    }

    @Transactional
    public List<GSamplePlans> getSamplePlanList(List<String> businessUnitList, String module) {
        Session session = sessionFactory.getCurrentSession();
        return getSamplePlanList(session, businessUnitList, module);
    }

    public List<GSamplePlans> getSamplePlanList(Session session, List<String> businessUnitList, String module) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupConditionList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if("IR".equals(module)) {
            groupConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "samplForIpTrace", "T"));
            groupConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "samplForRiTrace", "T"));
        } else if("IP".equals(module)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForIpTrace", "T"));
        } else if("RI".equals(module)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForRiTrace", "T"));
        }

        return queryList(GSamplePlans.class, conditions, session, null, groupConditionList);
    }
    
    public List<GSamplePlans> getSamplePlanList(Session session, String busUnit, String planCode, String planName, Long planOrder, String appliesToRi, String appliesToIp, String tipDefault) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSamplePlans> criteria = builder.createQuery(GSamplePlans.class);
        Root<GSamplePlans> root = criteria.from(GSamplePlans.class);

        final List<Predicate> predicates = new ArrayList<>(7);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        if (StringUtils.isNotBlank(planCode)) {
            if (planCode.contains("%") || planCode.contains("_")) {
                predicates.add(builder.like(root.get("planCode"), planCode));
            } else {
                predicates.add(builder.equal(root.get("planCode"), planCode));
            }
        }
        if (StringUtils.isNotBlank(planName)) {
            if (planName.contains("%") || planName.contains("_")) {
                predicates.add(builder.like(root.get("planName"), planName));
            } else {
                predicates.add(builder.equal(root.get("planName"), planName));
            }
        }
        if (planOrder != null) {
            predicates.add(builder.equal(root.get("planOrder"), planOrder));
        }
        if (StringUtils.isNotBlank(appliesToRi)) {
            predicates.add(builder.equal(root.get("samplForRiTrace"), appliesToRi));
        }
        if (StringUtils.isNotBlank(appliesToIp)) {
            predicates.add(builder.equal(root.get("samplForIpTrace"), appliesToIp));
        }
        if (StringUtils.isNotBlank(tipDefault)) {
            predicates.add(builder.equal(root.get("tipDefault"), tipDefault));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        criteria.select(root).orderBy(
            builder.asc(root.get("planOrder")),
            builder.asc(root.get("planCode"))
        );
        
        List<GSamplePlans> rlist = session.createQuery(criteria).getResultList();
        
        return rlist;        
    }
    
    @Transactional
    public List<GSamplePlans> getSamplePlanList(String businessUnit, String planCode, String planName, Long planOrder, String appliesToRi, String appliesToIp) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(planOrder != null && planOrder != 0){
            conditions.add(new QueryCondition(ConditionType.EQ, "planOrder", planOrder));
        }
        if(!isNullorEmpty(planCode)){
            if(planCode.contains("%") || planCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "planCode", planCode));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode));
            }
        }
        if(!isNullorEmpty(planName)){
            if(planName.contains("%") || planName.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "planName", planName));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "planName", planName));
            }
        }
        if(!isNullorEmpty(appliesToRi)){
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForRiTrace", appliesToRi));
        }
        if(!isNullorEmpty(appliesToIp)){
            conditions.add(new QueryCondition(ConditionType.EQ, "samplForIpTrace", appliesToIp));
        }
        List<GSamplePlans> repsonse = queryList(GSamplePlans.class, conditions, session);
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
            query.setParameter("appliesToRi", appliesToRi);
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter("appliesToIp", appliesToIp);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode));
        GSamplePlans resultList = querySingle(session, GSamplePlans.class, conditions);
        return resultList;
    }
    
    @Transactional
    public GSamplePlansExt getSamplePlanExt( long GSamplePlansPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gSamplePlansExtId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "GSamplePlansPk", GSamplePlansPk, "gSamplePlansExtId"));
        GSamplePlansExt resultList =  querySingle(session, GSamplePlansExt.class, conditions);
        return resultList;
    }

    public List<GSamplePlans> getSamplePlanList(List<String> planCodeList, List<String> businessUnitList) {
        List<GSamplePlans> gSamplePlanResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "planCode", planCodeList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gSamplePlanResponseList = queryList(GSamplePlans.class, conditions);

        return gSamplePlanResponseList;
    }

    public List<GSamplePlansExt> getSamplePlanExtListByPkList(List<Long> planCodeExtPkList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "GSamplePlansPk", planCodeExtPkList, "gSamplePlansExtId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gSamplePlansExtId"));
        return queryList(GSamplePlansExt.class, conditions, session);
    }
}
