// LINT_TAG 2941D9EF501D22237CA971E3D0A25F6EFB6085CD9169F8FAD2DBE8A0FA3689EB
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GTaskCodeDAO")
@Transactional
public class GTaskCodeDAO extends BaseDAO {

    public List<GTaskCode> getGTaskCodeList(List<String> taskCodeList, List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "taskCode", taskCodeList, "gTaskCodeId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskCodeId"));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GTaskCode.class, conditions, session);
    }
}
