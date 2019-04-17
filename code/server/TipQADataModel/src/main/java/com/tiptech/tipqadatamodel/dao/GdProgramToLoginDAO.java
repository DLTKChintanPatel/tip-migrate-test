// LINT_TAG 26858A3F9CB7AC33049F60D0B88589E98917056450695419B99AFF82773A5476
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GdProgramToLoginDAO")
@Transactional
public class GdProgramToLoginDAO extends BaseDAO {
    
    public List<GdProgramToLogin> getGdProgramToLoginList(String programCode, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        List<GdProgramToLogin> response = queryList(GdProgramToLogin.class, conditions);
        return response;
    }
    
    public GdProgramToLogin getGdProgramToLogin(String programCode, String loginid, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        GdProgramToLogin response = querySingle(GdProgramToLogin.class, conditions);
        return response;
    }
}
