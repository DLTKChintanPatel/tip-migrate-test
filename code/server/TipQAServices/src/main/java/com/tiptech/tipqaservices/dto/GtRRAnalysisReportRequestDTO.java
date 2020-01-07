// LINT_TAG A9EC04CE01BABDDB4E8C7B0A1BB537C88102998CA4FB58EF42670C14E8414BBD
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
