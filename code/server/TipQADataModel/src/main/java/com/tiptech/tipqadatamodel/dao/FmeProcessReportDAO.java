// LINT_TAG D2B26886A2F461AE932FC4E66E6414D1D901A2722E5BBFB9CC3122EBF0A5A8D3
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

    public List<FmeProcessReport> getFmeProcessReportList(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "fmeRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeProcessReport.class, conditions);
    }
}
