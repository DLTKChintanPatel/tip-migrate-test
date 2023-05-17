/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "AuditTrailDAO")
@Transactional
public class AuditTrailDAO extends BaseDAO{
    
    public <T> List<T> getAuditTrail(Class<T> classType, Map<String, Object> criteria, String businessUnit) throws Exception{
        List<QueryCondition> conditions = new ArrayList<>();
        //Add criteria from the map
        for(String criteriaName : criteria.keySet()){
            conditions.add(new QueryCondition(ConditionType.EQ,criteriaName,  criteria.get(criteriaName)));
        }
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit",  businessUnit));
        List<T> auditTrailRowList =  queryList(classType, conditions);
        return auditTrailRowList;        
    }

}
