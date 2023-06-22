/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import static java.util.Objects.isNull;

@Repository(value = "AuditTrailDAO")
@Transactional
public class AuditTrailDAO extends BaseDAO{
    
    public <T> List<T> getAuditTrail(Class<T> classType, Map<String, Object> criteria, String businessUnit) throws Exception {
        return getAuditTrail(classType, criteria, businessUnit, null);
    }
    
    public <T> List<T> getAuditTrail(Class<T> classType, Map<String, Object> criteria, String businessUnit,
                                     Map<String, List<String>> compositeKeyMap) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        String compositeKeyFieldIdName = null;
        boolean isCompositeKeyPresent = !isNull(compositeKeyMap);
        if (isCompositeKeyPresent) {
            // This generic design assumes compositeKeyMap will always have single entry if any
            compositeKeyFieldIdName = compositeKeyMap.keySet().stream().toList().get(0);
        }
        //Add criteria from the map
        for(String criteriaName : criteria.keySet()){
            if (isCompositeKeyPresent && compositeKeyMap.get(compositeKeyFieldIdName).contains(criteriaName)) {
                conditions.add(new QueryCondition(ConditionType.EQ,criteriaName,  criteria.get(criteriaName), compositeKeyFieldIdName));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,criteriaName,  criteria.get(criteriaName)));
            }
        }
        
        if (isCompositeKeyPresent && compositeKeyMap.get(compositeKeyFieldIdName).contains("businessUnit")) {
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit",  businessUnit, compositeKeyFieldIdName));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit",  businessUnit));
        }
        List<T> auditTrailRowList =  queryList(classType, conditions);
        return auditTrailRowList;        
    }

}
