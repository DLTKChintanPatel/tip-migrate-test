// LINT_TAG F978245F2A4001DDE8EFD37A53B473CBD4A057D4424DCA9CB8E589343F4A4A9C

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GPlanApprTypeApprGrpDAO")
@Transactional
public class GPlanApprTypeApprGrpDAO extends BaseDAO{

    public List<GPlanApprTypeApprGrp> getGPlanApprTypeApprGrpListByPlanningApprType(String planningApprovalType, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planningApprovalType", planningApprovalType));
        List<GPlanApprTypeApprGrp> response = queryList(GPlanApprTypeApprGrp.class, conditions);
        return response;
    }

    public GPlanApprTypeApprGrp getGPlanApprTypeApprGrp(String planningApprovalType, String approvalGroup, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planningApprovalType", planningApprovalType));
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        GPlanApprTypeApprGrp response = querySingle(GPlanApprTypeApprGrp.class, conditions);
        return response;
    }
}
