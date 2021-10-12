// LINT_TAG CD3D21DDE2CEA9542BA6487375776C3BB43E4BC8AC897296B1AF3A72DE6B531A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtConsumables;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "GtConsumablesDAO")
@Transactional
public class GtConsumablesDAO extends BaseDAO {

    public List<GtConsumables> getConsumableItemList(String itemNumber, String itemDesc, String category, String manufacturer, BigDecimal cost, String RStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(itemNumber)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "itemNumber", itemNumber));
        }
        if (!StringHelper.isNullorEmpty(itemDesc)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "itemDesc", itemDesc));
        }
        if (!StringHelper.isNullorEmpty(category)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "category", category));
        }
        if (!StringHelper.isNullorEmpty(manufacturer)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturer", manufacturer));
        }
        if (!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        if (cost != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "cost", cost));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtConsumables.class, conditions);
    }

    public GtConsumables getConsumableItemByItemNumber(String itemNumber, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemNumber", itemNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GtConsumables.class, conditions);
    }

    public List<GtConsumables> getConsumableItemByItemNumberList(List<String> itemNumberList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "itemNumber", itemNumberList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtConsumables.class, conditions);
    }
}
