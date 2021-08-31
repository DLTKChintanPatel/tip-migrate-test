// LINT_TAG F6115B11FBABE53D35B5466A3E939AC956D240FE1CCD15F1E931F5BE7658728C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "RskProcessReportDAO")
@Transactional
public class RskProcessReportDAO extends BaseDAO{
    
    public List<RskProcessReport> getRskProcessReportTypeRecordsList(List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(RskProcessReport.class, conditions);
    }

    public RskProcessReport getRskProcessReportRecordData(String rskRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rskRptType", rskRptType));
        return querySingle(RskProcessReport.class, conditions);
    }

    public List<RskProcessReport> getRskProcessReportList(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "rskRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskProcessReport.class, conditions);
    }
}
