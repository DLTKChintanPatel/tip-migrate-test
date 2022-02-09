// LINT_TAG 2EA17786A10E028907B39133CE48E887EE5BDFE30B3AB322B93AE8FEAFDCFC1B
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CodeMaintenanceUtilDAO")
@Transactional
public class CodeMaintenanceUtilDAO extends BaseDAO {
    public <T> List<T> queryCode(Class<T> domain, String propertyName, String propertyValue, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        List<T> result = queryList(domain, conditions);
        return result;
    }
}
