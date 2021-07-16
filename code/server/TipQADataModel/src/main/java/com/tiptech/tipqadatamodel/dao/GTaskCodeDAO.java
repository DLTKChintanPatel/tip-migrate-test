// LINT_TAG 94F28E34B69B6174311DF382471A4B2BE08AFDE7259B45ECF480DB744AB45F63
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GTaskCodeDAO")
@Transactional
public class GTaskCodeDAO extends BaseDAO {

    public List<GTaskCode> getGTaskCodeList(List<String> taskCodeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "taskCode", taskCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GTaskCode.class, conditions);
    }
}
