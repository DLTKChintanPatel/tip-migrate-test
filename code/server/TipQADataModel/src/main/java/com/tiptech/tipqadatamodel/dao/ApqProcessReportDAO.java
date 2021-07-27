// LINT_TAG 14A47F25D9E437E8E93EF8EB25B1ECEC22BEA9E1521E0AB0600B2513B5AF6CE8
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

    public List<ApqProcessReport> getApqProcessReportListByReportTypes(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "apqRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqProcessReport.class, conditions);
    }
}
