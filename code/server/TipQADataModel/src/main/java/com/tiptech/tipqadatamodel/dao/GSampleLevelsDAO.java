// LINT_TAG CDC9B726EDFCACDDABF147E4F6F6E2004CC9CF6E6B6BAA27F0997207A3388137
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GSampleLevelsDAO")
@Transactional
public class GSampleLevelsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GSampleLevels> getInspectionLevelList(String businessUnit, String inspectionLevel, String inspLevelName) {
        Session session = sessionFactory.getCurrentSession();
        return getInspectionLevelList(session, businessUnit, inspectionLevel, inspLevelName);
    }
    
    public List<GSampleLevels> getInspectionLevelList(Session session, String businessUnit, String inspectionLevel, String inspLevelName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNullorEmpty(inspectionLevel)){
            if(inspectionLevel.contains("%") || inspectionLevel.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "inspectionLevel", inspectionLevel));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "inspectionLevel", inspectionLevel));
            }
        }
        
        if(!isNullorEmpty(inspLevelName)){
            if(inspLevelName.contains("%") || inspLevelName.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "inspLevelName", inspLevelName));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "inspLevelName", inspLevelName));
            }
        }
        
        List<GSampleLevels> resultList = queryList(GSampleLevels.class, conditions, session);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspectionLevel", inspectionLevel));
        GSampleLevels resultList = querySingle(session, GSampleLevels.class, conditions);
        return resultList;
    }

    /**
     * Retrieves the {@link GSampleLevels} record for the given inspection level within parent/child business units.
     *
     * @param businessUnitList Parent and child business unit to filter
     * @param inspectionLevel  Target inspection level to match
     * @return Matching {@link GSampleLevels} or {@code null} if none exists.
     */
    @Transactional
    public GSampleLevels getInspectionLevel( List<String> businessUnitList, String inspectionLevel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspectionLevel", inspectionLevel));
        GSampleLevels resultList = querySingle(session, GSampleLevels.class, conditions);
        return resultList;
    }
    
    @Transactional
    public GSampleLevelsExt getInspectionLevelExt( long GSampleLevelsPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gSampleLevelsExtId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "GSampleLevelsPk", GSampleLevelsPk, "gSampleLevelsExtId"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateRevised"));
        List<GSampleLevelsExt> result =  queryList(GSampleLevelsExt.class, conditions, orders, session, 1);
        if (!isListNullOrEmpty(result) ) {
            return result.get(0);
        }
        return null;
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
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "GSampleLevelsPk", sampleLevelPkList, "gSampleLevelsExtId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gSampleLevelsExtId"));
        return queryList(GSampleLevelsExt.class, conditions, session);
    }

    public List<GSampleLetters> getGSampleLettersList(List<String> inspectionLevels, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "inspectionLevel", inspectionLevels));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GSampleLetters.class, conditions);
    }

    public List<GSampleLettersExt> getGSampleLettersExtListByPkList(List<Long> pkList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "GSampleLettersPk", pkList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GSampleLettersExt.class, conditions, session);
    }

    public void deleteSampleLettersByInspectionLevel(String inspectionLevel, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE FROM G_SAMPLE_LETTERS \n");
        sql.append(" WHERE \n");
        sql.append(" 	INSPECTION_LEVEL = :inspectionLevel \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inspectionLevel", inspectionLevel);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
