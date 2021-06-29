// LINT_TAG 98C1CFE4D74CFE13D165ECB155C86BACF3152649A9361BD5D99A4871640A2B17
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "RskProcessReportDAO")
@Transactional
public class RskProcessReportDAO extends BaseDAO{
    
    public List<RskProcessReport> getRskProcessReportTypeRecordsList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(RskProcessReport.class, conditions);
    }

    public RskProcessReport getRskProcessReportRecordData(String rskRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rskRptType", rskRptType));
        return querySingle(RskProcessReport.class, conditions);
    }
}
