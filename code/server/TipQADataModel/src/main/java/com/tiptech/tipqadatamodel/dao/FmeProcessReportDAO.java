// LINT_TAG 72FFED05A610F4E4354B7AF99A357342A29D38FABB6CC3F3B745AFE497E9283C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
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
        return getFmeProcessReportRecordData(fmeRptType, Collections.singletonList(businessUnit));
    }

    public FmeProcessReport getFmeProcessReportRecordData(String fmeRptType, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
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
