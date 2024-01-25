// LINT_TAG 9DE8132AB8AA0FA51C92B89106592CEC952F083FB9733DA6B7C38B41AB8BD0B5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChSourceDAO")
@Transactional
public class ChSourceDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public ChSource getChSource(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.equal(root.get("sourceCode"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits),
                builder.equal(root.get("RStatus"), "A")
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    }

    public ChSource getActiveChSource(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
                builder.equal(root.get("sourceCode"), sourceCode),
                builder.in(root.get("businessUnit")).value(businessUnits),
                builder.equal(root.get("RStatus"), "A")
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    }

    public List<ChSource> getSourceCodeBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * \n");
        sql.append("FROM CH_SOURCE \n");
        sql.append("WHERE \n");
        sql.append("SOURCE_CODE IN ( \n");
        sql.append("SELECT SOURCE_CODE \n");
        sql.append("FROM CH_TYPE_TO_SOURCE \n");
        sql.append("WHERE BUSINESS_UNIT IN :buList \n");
        sql.append("AND CH_TYPE = :chType \n");
        sql.append("GROUP BY SOURCE_CODE ) \n");
        sql.append("AND R_STATUS = :rStatus \n");
        sql.append("AND BUSINESS_UNIT IN :buList \n");
        sql.append("ORDER BY SOURCE_CODE ASC \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("chType", chType);
        query.setParameter("rStatus", "A");
        query.addEntity(ChSource.class);
        List<ChSource> sourceCodeBasedOnChType = query.list();
        return sourceCodeBasedOnChType;
    }
    
    public List<ChSource> getChSource(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChSource> chSource = session.createQuery(criteria).getResultList();
        return chSource;
    } 
    
    public ChSource getSourceCode(String sourceCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.equal(root.get("sourceCode"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnitList)
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    }
    
    public List<ChSource> getSourceCodeList(String sourceCode, String sourceDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(sourceCode)){
            if(sourceCode.contains("%") || sourceCode.contains("_")){
                predicates.add(builder.like(root.get("sourceCode"), sourceCode));
            }else{
                predicates.add(builder.equal(root.get("sourceCode"), sourceCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(sourceDesc)){
            if(sourceDesc.contains("%") || sourceDesc.contains("_")){
                predicates.add(builder.like(root.get("sourceDesc"), sourceDesc));
            }else{
                predicates.add(builder.equal(root.get("sourceDesc"), sourceDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("sourceCode")));
        List<ChSource> chSourceList = session.createQuery(criteria).getResultList();
        return chSourceList;
    }

    public List<ChSource> getChSourceCodeList(List<String> sourceCodeList, List<String> businessUnitList) {
        List<ChSource> chSourceCodeResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "sourceCode", sourceCodeList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        chSourceCodeResponseList = queryList(ChSource.class, conditions);

        return chSourceCodeResponseList;
    }
}
