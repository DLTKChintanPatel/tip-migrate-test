// LINT_TAG 8DC4B1357F9D839D9EAD144C1E7AE862286BCD7DB75AE88D7C833CAE6088B6BF
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Repository(value = "CmProcessReportDAO")
@Transactional
public class CmProcessReportDAO extends BaseDAO{
    
    public List<CmProcessReport> getCmProcessReportTypeRecordsList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmProcessReport.class, conditions);
    }

    public CmProcessReport getCmProcessReportRecordData(String cmRptType, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmRptType", cmRptType));
        return querySingle(CmProcessReport.class, conditions);
    }

    public List<CmProcessReport> getCmProcessReportListByReportTypes(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "cmRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmProcessReport.class, conditions);
    }
}
