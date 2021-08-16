// LINT_TAG F7F7F80F12DF53FE8326736B9A78649C0295BAB9FE6D49BBE22571D99278A19D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang.StringUtils;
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
@Repository(value = "GSampleLevelsDAO")
public class GSampleLevelsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GSampleLevels> getInspectionLevelList(String businessUnit, String inspectionLevel, String inspLevelName) {
        Session session = sessionFactory.getCurrentSession();
        return getInspectionLevelList(session, businessUnit, inspectionLevel, inspLevelName);
    }
    
    public List<GSampleLevels> getInspectionLevelList(Session session, String businessUnit, String inspectionLevel, String inspLevelName) {
        Criteria cr = session.createCriteria(GSampleLevels.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNullorEmpty(inspectionLevel)){
            if(inspectionLevel.contains("%") || inspectionLevel.contains("_")){
                cr.add(Restrictions.like("inspectionLevel", inspectionLevel));
            }
            else{
                cr.add(Restrictions.eq("inspectionLevel", inspectionLevel));
            }
        }
        
        if(!isNullorEmpty(inspLevelName)){
            if(inspLevelName.contains("%") || inspLevelName.contains("_")){
                cr.add(Restrictions.like("inspLevelName", inspLevelName));
            }
            else{
                cr.add(Restrictions.eq("inspLevelName", inspLevelName));
            }
        }
        
        List<GSampleLevels> resultList = cr.list();
        return resultList;
    }

    public List<GSampleLevels> getSampleLevelsList(Session session, String busUnit, String planCode, String inspectionLevel, String inspLevelName, String tipDefault) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLevels> criteria = builder.createQuery(GSampleLevels.class);
        Root<GSampleLevels> root = criteria.from(GSampleLevels.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        if (StringUtils.isNotBlank(planCode)) {
            if (planCode.contains("%") || planCode.contains("_")) {
                predicates.add(builder.like(root.get("planCode"), planCode));
            } else {
                predicates.add(builder.equal(root.get("planCode"), planCode));
            }
        }
        if (StringUtils.isNotBlank(inspectionLevel)) {
            if (inspectionLevel.contains("%") || inspectionLevel.contains("_")) {
                predicates.add(builder.like(root.get("inspectionLevel"), inspectionLevel));
            } else {
                predicates.add(builder.equal(root.get("inspectionLevel"), inspectionLevel));
            }
        }
        if (StringUtils.isNotBlank(inspLevelName)) {
            if (inspLevelName.contains("%") || inspLevelName.contains("_")) {
                predicates.add(builder.like(root.get("inspLevelName"), inspLevelName));
            } else {
                predicates.add(builder.equal(root.get("inspLevelName"), inspLevelName));
            }
        }
        if (StringUtils.isNotBlank(tipDefault)) {
            predicates.add(builder.equal(root.get("tipDefault"), tipDefault));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        criteria.select(root).orderBy(
            builder.asc(root.get("planCode")),
            builder.asc(root.get("inspectionLevel"))
        );
        
        List<GSampleLevels> rlist = session.createQuery(criteria).getResultList();
        
        return rlist;        
    }
    
    @Transactional
    public GSampleLevels getInspectionLevel( String businessUnit, String inspectionLevel) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSampleLevels.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));      
        cr.add(Restrictions.eq("inspectionLevel", inspectionLevel));
        GSampleLevels resultList = (GSampleLevels) cr.uniqueResult();
        return resultList;
    }
    
    @Transactional
    public GSampleLevelsExt getInspectionLevelExt( long GSampleLevelsPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSampleLevelsExt.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));      
        cr.add(Restrictions.eq("GSampleLevelsPk", GSampleLevelsPk));
        GSampleLevelsExt resultList = (GSampleLevelsExt) cr.uniqueResult();
        return resultList;
    }

    public List<GSampleLevels> getGSampleLevelList(List<String> sampleLevelList, List<String> businessUnitList) {
        List<GSampleLevels> gSampleLevelResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "inspectionLevel", sampleLevelList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gSampleLevelResponseList = queryList(GSampleLevels.class, conditions);

        return gSampleLevelResponseList;
    }

    public List<GSampleLevelsExt> getGSampleLevelExtListByPkList(List<Long> sampleLevelPkList, List<String> businessUnitList) {
        List<GSampleLevelsExt> gSampleLevelExtResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "GSampleLevelsPk", sampleLevelPkList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gSampleLevelExtResponseList = queryList(GSampleLevelsExt.class, conditions);

        return gSampleLevelExtResponseList;
    }
}
