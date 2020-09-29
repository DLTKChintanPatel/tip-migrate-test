// LINT_TAG 98C1CFE4D74CFE13D165ECB155C86BACF3152649A9361BD5D99A4871640A2B17
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "ApqProcessReportDAO")
@Transactional
public class ApqProcessReportDAO extends BaseDAO{
    
    public List<ApqProcessReport> getApqProcessReportTypeRecordsList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(ApqProcessReport.class, conditions);
    }

    public ApqProcessReport getApqProcessReportRecordData(String apqRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqRptType", apqRptType));
        return querySingle(ApqProcessReport.class, conditions);
    }
}
