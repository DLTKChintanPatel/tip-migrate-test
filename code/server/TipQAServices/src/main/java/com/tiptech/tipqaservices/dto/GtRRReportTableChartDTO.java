// LINT_TAG 7059818AEEA2BC5F535B259CEA697DCC25D19517BC87AF88AD203CD674B33667
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;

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
    private JRBeanCollectionDataSource tableDataSource;
    private JRBeanCollectionDataSource averageDataSource;
    private JRBeanCollectionDataSource rangeDataSource;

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
        setTableDataSource(new JRBeanCollectionDataSource(tableData));
    }

    public List<GtRRReportXYChartDTO> getAverageData() {
        return averageData;
    }

    public void setAverageData(List<GtRRReportXYChartDTO> averageData) {
        this.averageData = averageData;
        setAverageDataSource(new JRBeanCollectionDataSource(averageData));
    }

    public List<GtRRReportXYChartDTO> getRangeData() {
        return rangeData;
    }

    public void setRangeData(List<GtRRReportXYChartDTO> rangeData) {
        this.rangeData = rangeData;
        setRangeDataSource(new JRBeanCollectionDataSource(rangeData));
    }

    public JRBeanCollectionDataSource getTableDataSource() {
        return tableDataSource;
    }

    public void setTableDataSource(JRBeanCollectionDataSource tableDataSource) {
        this.tableDataSource = tableDataSource;
    }

    public JRBeanCollectionDataSource getAverageDataSource() {
        return averageDataSource;
    }

    public void setAverageDataSource(JRBeanCollectionDataSource averageDataSource) {
        this.averageDataSource = averageDataSource;
    }

    public JRBeanCollectionDataSource getRangeDataSource() {
        return rangeDataSource;
    }

    public void setRangeDataSource(JRBeanCollectionDataSource rangeDataSource) {
        this.rangeDataSource = rangeDataSource;
    }
    
}
