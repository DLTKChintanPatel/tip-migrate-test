// LINT_TAG 42657ED30D1D53B0D3A3AB738CEBBC0365AC573696E9132995BD9758A482A45D

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GPlanningType")
@Transactional
public class GPlanningTypeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GPlanningType> getGPlanningTypeList(String planningType, String planningDesc, String rStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery <GPlanningType> criteria = builder.createQuery(GPlanningType.class);
        Root<GPlanningType> root = criteria.from(GPlanningType.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("rStatus"), rStatus));
        } else{
            predicates.add(builder.equal(root.get("rStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(planningType)){
           if(planningType.contains("%") || planningType.contains("_")){
                predicates.add(builder.like(root.get("planningType"), planningType));
            }else{
                predicates.add(builder.equal(root.get("planningType"), planningType));
            }
        }
        
        if(!StringHelper.isNullorEmpty(planningDesc)){
            if(planningDesc.contains("%") || planningDesc.contains("_")){
                predicates.add(builder.like(root.get("planningDesc"), planningDesc));
            }else{
                predicates.add(builder.equal(root.get("planningDesc"), planningDesc));
            }
        }
        
        //criteria.orderBy(builder.asc(root.get("planningType")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GPlanningType> gPlanningTypesList = session.createQuery(criteria).getResultList();
        return gPlanningTypesList;
    }
    
    public GPlanningType getGPlanningType(String planningType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planningType", planningType));
        GPlanningType gPlanningType = querySingle(GPlanningType.class, conditions);
        return gPlanningType;
    }
    
    public GPlanningType getDefaultGPlanningType() {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "isDefault", "T"));
        GPlanningType gPlanningType = querySingle(GPlanningType.class, conditions);
        return gPlanningType;
    }
    
    public GPlanningType getGPlanningTypeByPk(long gPlanningTypePk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GPlanningType.class, gPlanningTypePk);
    }
}
