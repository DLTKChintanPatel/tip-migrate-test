// LINT_TAG F257703EB0EE73F7D9B20216601B778281858D5CCC5B445075E5D5B7B69B0521
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "ApqProcessReportDAO")
@Transactional
public class ApqProcessReportDAO extends BaseDAO{
    
    public List<ApqProcessReport> getApqProcessReportTypeRecordsList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqProcessReport.class, conditions);
    }

    public ApqProcessReport getApqProcessReportRecordData(String apqRptType, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqRptType", apqRptType));
        return querySingle(ApqProcessReport.class, conditions);
    }

    public List<ApqProcessReport> getApqProcessReportListByReportTypes(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "apqRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqProcessReport.class, conditions);
    }
}
