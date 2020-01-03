// LINT_TAG 305A7EB0E5C8AACB6D80EAD579B94FB5153BCDAEA3B15940DACF0273716684F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GtRRAnalysisReportRequestDTO extends BaseRequestDTO{
    private long gtrrsn;
    private boolean showSqlQueryOnReport;

    public long getGtrrsn() {
        return gtrrsn;
    }

    public void setGtrrsn(long gtrrsn) {
        this.gtrrsn = gtrrsn;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }
    
}
