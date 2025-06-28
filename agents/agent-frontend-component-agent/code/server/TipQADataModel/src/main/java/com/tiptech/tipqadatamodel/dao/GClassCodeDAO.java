// LINT_TAG CEBC817E571A18512A3BA9D2D304A95AFBB425DC4015BEB6BC7158D4E0CAC6AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GClassCodeDAO")
@Transactional
public class GClassCodeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GClassCode> getClassCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        List<GClassCode> response = queryList(GClassCode.class, conditions, session);
        return response;
     }

    public List<GClassCode> getClassCodeList (String classCode, List<String> businessUnitList, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "classification", classCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GClassCode> response = queryList(GClassCode.class, conditions, session);
        return response;
    }
     
//    public List<GClassCode> getClassCodeList(String classification, String description, String classCriticalityCode, String RStatus, List<String> businessUnitList) {
//        Session session = sessionFactory.getCurrentSession();
//
//        CriteriaBuilder builder = session.getCriteriaBuilder();
//        CriteriaQuery<GClassCode> criteria = builder.createQuery(GClassCode.class);
//        Root<GClassCode> root = criteria.from(GClassCode.class);
//
//        List<Predicate> predicates = new ArrayList<>(3);
//        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
//
//        if(!StringHelper.isNullorEmpty(RStatus)){
//            predicates.add(builder.equal(root.get("RStatus"), RStatus));
//        }else{
//            predicates.add(builder.equal(root.get("RStatus"), "A"));
//        }
//  
//        if(!StringHelper.isNullorEmpty(classification)){
//            if(classification.contains("%") || classification.contains("_")){
//                predicates.add(builder.like(root.get("classification"), classification));
//            }else{
//                predicates.add(builder.equal(root.get("classification"), classification));
//            }
//        }
//        
//        if(!StringHelper.isNullorEmpty(description)){
//            if(description.contains("%") || description.contains("_")){
//                predicates.add(builder.like(root.get("description"), description));
//            }else{
//                predicates.add(builder.equal(root.get("description"), description));
//            }
//        }
//        
//        if(!StringHelper.isNullorEmpty(classCriticalityCode)){
//            predicates.add(builder.equal(root.get("classCriticalityCode"), classCriticalityCode));
//        }
//        
//        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//        List<GClassCode> response = session.createQuery(criteria).getResultList();
//
//        return response;
//    }
    
    public GClassCode getClassCode(String classification, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GClassCode> criteria = builder.createQuery(GClassCode.class);
        Root<GClassCode> root = criteria.from(GClassCode.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("classification"), classification));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GClassCode response = (GClassCode) session.createQuery(criteria).uniqueResult();

        return response;
    }
    
    public List<GClassCode> getClassCodeList(String classification, String description, String classCriticalityCode, String RStatus, List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();
        buildGClassCodeDataSelectSql(sb);
        sb.append(" FROM G_CLASS_CODE \n");
        sb.append(" LEFT JOIN G_CLASS_CODE_EXT \n");
        sb.append(" ON G_CLASS_CODE.G_CLASS_CODE_PK = G_CLASS_CODE_EXT.G_CLASS_CODE_PK \n");
        sb.append(" AND G_CLASS_CODE.BUSINESS_UNIT = G_CLASS_CODE_EXT.BUSINESS_UNIT \n");
        sb.append(" WHERE G_CLASS_CODE.BUSINESS_UNIT IN (:businessUnits) \n");
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            sb.append("AND G_CLASS_CODE.R_STATUS = :rStatus \n");
        }else{
            sb.append("AND G_CLASS_CODE.R_STATUS = 'A' \n");
        }
  
        if(!StringHelper.isNullorEmpty(classification)){
            if(classification.contains("%") || classification.contains("_")){
                sb.append("AND G_CLASS_CODE.CLASSIFICATION LIKE :classification \n");
            }else{
                sb.append("AND G_CLASS_CODE.CLASSIFICATION = :classification \n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                sb.append("AND G_CLASS_CODE.DESCRIPTION LIKE :description \n");
            }else{
                sb.append("AND G_CLASS_CODE.DESCRIPTION = :description \n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(classCriticalityCode)){
            sb.append("AND G_CLASS_CODE.CLASS_CRITICALITY_CODE = :classCriticalityCode \n");
        }
        sb.append(" ORDER BY G_CLASS_CODE.CLASSIFICATION ASC \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnitList);
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            query.setParameter("rStatus", RStatus);
        }
  
        if(!StringHelper.isNullorEmpty(classification)){
            query.setParameter("classification", classification);
        }
        
        if(!StringHelper.isNullorEmpty(description)){
            query.setParameter("description", description);
        }
        
        if(!StringHelper.isNullorEmpty(classCriticalityCode)){
            query.setParameter("classCriticalityCode", classCriticalityCode);
        }
        List<GClassCode> response = new ArrayList<>();
        List<Object[]> qlist = query.list();
        for ( Object item[] : qlist ){
            GClassCode code = prepareGClassCodeFrmObject(item);
            response.add(code);
        }
        return response;
    }

    private void buildGClassCodeDataSelectSql(StringBuilder sb) {
        sb.append(" SELECT G_CLASS_CODE.CLASSIFICATION, \n");
        sb.append(" G_CLASS_CODE.DESCRIPTION, \n");
        sb.append(" G_CLASS_CODE.BUSINESS_UNIT, \n");
        sb.append(" G_CLASS_CODE.R_STATUS, \n");
        sb.append(" G_CLASS_CODE.G_CLASS_CODE_PK, \n");
        sb.append(" G_CLASS_CODE.CLASS_CRITICALITY_CODE, \n");
        sb.append(" G_CLASS_CODE_EXT.DATE_REVISED, \n");
        sb.append(" G_CLASS_CODE_EXT.REVISED_BY \n");
    }

    private GClassCode prepareGClassCodeFrmObject(Object item[]) {
        GClassCode classCode = new GClassCode();
        classCode.setClassification((String) item[0] );
        classCode.setDescription( (String) item[1] );
        classCode.setBusinessUnit((String) item[2]);
        classCode.setRStatus((String) item[3]);
        classCode.setGClassCodePk(item[4] != null ? ((BigDecimal) item[4]).longValue() : null);
        classCode.setClassCriticalityCode((String) item[5]);
        classCode.setDateRevised( (item[6] != null) ? (Date)item[6] : null);
        classCode.setRevisedBy((String) item[7] );
        return classCode;
    }

    public List<GClassCode> getClassCodeList(List<String> classCodes, List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder();
        buildGClassCodeDataSelectSql(sb);
        sb.append(" FROM G_CLASS_CODE \n");
        sb.append(" LEFT JOIN G_CLASS_CODE_EXT \n");
        sb.append(" ON G_CLASS_CODE.G_CLASS_CODE_PK = G_CLASS_CODE_EXT.G_CLASS_CODE_PK \n");
        sb.append(" AND G_CLASS_CODE.BUSINESS_UNIT = G_CLASS_CODE_EXT.BUSINESS_UNIT \n");
        sb.append(" WHERE G_CLASS_CODE.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append(" AND G_CLASS_CODE.CLASSIFICATION IN (:classifications) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("classifications", classCodes);
        query.setParameter("businessUnits", businessUnitList);

        List<Object[]> qlist = query.list();
        List<GClassCode> classCodeList = new ArrayList<>();
        for (Object item[] : qlist) {
            GClassCode obj = prepareGClassCodeFrmObject(item);
            classCodeList.add(obj);
        }
        return classCodeList;
    }
}
