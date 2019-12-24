// LINT_TAG F3A7C67BF438455D7294517261F4F39784AD3BCA6D35796F5546269F76E421EE
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

public class GtRRReportTableChartDTO {
    private String loginid;
    private String partNumber;
    private String appraiser;
    private String appraiserLower;
    private BigDecimal xbar;
    private BigDecimal rbar;
    private List<GtRRReportTableDTO> tableData;
    private List<GtRRReportXYChartDTO> averageData;
    private List<GtRRReportXYChartDTO> rangeData;

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getAppraiser() {
        return appraiser;
    }

    public void setAppraiser(String appraiser) {
        if(appraiser == null) {
            appraiser = "";
        }
        this.appraiser = appraiser;
        this.appraiserLower = appraiser.toLowerCase();
    }

    public String getAppraiserLower() {
        return appraiserLower;
    }

    public void setAppraiserLower(String appraiserLower) {
        this.appraiserLower = appraiserLower;
    }

    public BigDecimal getXbar() {
        return xbar;
    }

    public void setXbar(BigDecimal xbar) {
        this.xbar = xbar;
    }

    public BigDecimal getRbar() {
        return rbar;
    }

    public void setRbar(BigDecimal rbar) {
        this.rbar = rbar;
    }

    public List<GtRRReportTableDTO> getTableData() {
        return tableData;
    }

    public void setTableData(List<GtRRReportTableDTO> tableData) {
        this.tableData = tableData;
    }

    public List<GtRRReportXYChartDTO> getAverageData() {
        return averageData;
    }

    public void setAverageData(List<GtRRReportXYChartDTO> averageData) {
        this.averageData = averageData;
    }

    public List<GtRRReportXYChartDTO> getRangeData() {
        return rangeData;
    }

    public void setRangeData(List<GtRRReportXYChartDTO> rangeData) {
        this.rangeData = rangeData;
    }
    
}
