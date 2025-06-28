// LINT_TAG 3F06804920AE41C90C9905C5A6B2DD73E34E277175FA09AEE120325F75CA0D0E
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
