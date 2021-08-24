// LINT_TAG F6B97301EC897C886E597F6D1F4171EE0B085FE59436AC097ADD4F222400C4A9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "FmeProcessReportDAO")
@Transactional
public class FmeProcessReportDAO extends BaseDAO{
    
    public List<FmeProcessReport> getFmeProcessReportTypeRecordsList(List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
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
