// LINT_TAG F109A337B49E382B1CC34383327BE8A7F741B7F33DD6AFD9AA9DA9CB8830D5F4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "FmeProcessReportDAO")
@Transactional
public class FmeProcessReportDAO extends BaseDAO{
    
    public List<FmeProcessReport> getFmeProcessReportTypeRecordsList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(FmeProcessReport.class, conditions);
    }

    public FmeProcessReport getFmeProcessReportRecordData(String fmeRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeRptType", fmeRptType));
        return querySingle(FmeProcessReport.class, conditions);
    }
}
