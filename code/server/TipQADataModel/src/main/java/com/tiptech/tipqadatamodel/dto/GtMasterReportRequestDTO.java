// LINT_TAG E03069C91E87793B26566ECE622800653EA92C79FD8F2A855A4DDE4D193D3B0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GtMasterReportRequestDTO extends BaseRequestDTO{
    private String toolNum;
    private String reportOption;
    private boolean showSqlQueryOnReport;
    private List<String> toolNumList;

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public List<String> getToolNumList() {
        return toolNumList;
    }

    public void setToolNumList(List<String> toolNumList) {
        this.toolNumList = toolNumList;
    }
    
}
