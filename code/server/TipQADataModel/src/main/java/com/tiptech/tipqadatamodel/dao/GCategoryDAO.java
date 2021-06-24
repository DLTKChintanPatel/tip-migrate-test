// LINT_TAG FDA5E25E6BA846400FBE8F4B4C73CC622A4973E7404E27388FE0EC7C23484978
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GCategoryDAO")
@Transactional
public class GCategoryDAO extends BaseDAO {

    public List<GCategory> getGCategoryList(GCategoryListRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(request.getCategory())) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "category", request.getCategory()));
        }
        if (!StringHelper.isNullorEmpty(request.getCategoryDesc())) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "categoryDesc", request.getCategoryDesc()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToCa())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", request.getAppliesToCa()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToApq())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToApq", request.getAppliesToApq()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToRsk())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRsk", request.getAppliesToRsk()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToFme())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToFme", request.getAppliesToFme()));
        }
        if (!StringHelper.isNullorEmpty(request.getRStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getRStatus()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GCategory.class, conditions);
    }

    public GCategory getGCategoryByCategory(String category, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "category", category));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GCategory.class, conditions);
    }
}
