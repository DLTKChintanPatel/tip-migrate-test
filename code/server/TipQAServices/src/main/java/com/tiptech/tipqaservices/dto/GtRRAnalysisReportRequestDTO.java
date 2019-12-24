// LINT_TAG 192EFDA21255ABD7F50E4536F1727BD347665C62E809492610EE4FA3F8E107A5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GtRRAnalysisReportRequestDTO extends BaseRequestDTO{
    private long gtrrsn;
    private String businessUnit;
    private boolean showSqlQueryOnReport;

    public long getGtrrsn() {
        return gtrrsn;
    }

    public void setGtrrsn(long gtrrsn) {
        this.gtrrsn = gtrrsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }
    
}
