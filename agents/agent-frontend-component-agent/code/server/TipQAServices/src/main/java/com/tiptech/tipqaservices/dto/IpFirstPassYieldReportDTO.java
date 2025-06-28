// LINT_TAG EEC99088210C04F54C1C9FF40B31C20891DEDB71DE1AE2181AAC912F01977DF5
package com.tiptech.tipqaservices.dto;


import java.math.BigDecimal;
import java.util.Date;

public class IpFirstPassYieldReportDTO {

    private String groupByValue;
    private BigDecimal inspQty;
    private BigDecimal ncQty;
    private BigDecimal firstPassAccept;
    private BigDecimal firstPassYield;
    private Date summaryYieldGrouping;

    public IpFirstPassYieldReportDTO() {
    }

    public IpFirstPassYieldReportDTO(String groupByValue, BigDecimal inspQty, BigDecimal ncQty, BigDecimal firstPassAccept, BigDecimal firstPassYield, Date summaryYieldGrouping) {
        this.groupByValue = groupByValue;
        this.inspQty = inspQty;
        this.ncQty = ncQty;
        this.firstPassAccept = firstPassAccept;
        this.firstPassYield = firstPassYield;
        this.summaryYieldGrouping = summaryYieldGrouping;
    }

    public String getGroupByValue() {
        return groupByValue;
    }

    public void setGroupByValue(String groupByValue) {
        this.groupByValue = groupByValue;
    }

    public BigDecimal getInspQty() {
        return inspQty;
    }

    public void setInspQty(BigDecimal inspQty) {
        this.inspQty = inspQty;
    }

    public BigDecimal getNcQty() {
        return ncQty;
    }

    public void setNcQty(BigDecimal ncQty) {
        this.ncQty = ncQty;
    }

    public BigDecimal getFirstPassAccept() {
        return firstPassAccept;
    }

    public void setFirstPassAccept(BigDecimal firstPassAccept) {
        this.firstPassAccept = firstPassAccept;
    }

    public BigDecimal getFirstPassYield() {
        return firstPassYield;
    }

    public void setFirstPassYield(BigDecimal firstPassYield) {
        this.firstPassYield = firstPassYield;
    }

    public Date getSummaryYieldGrouping() {
        return summaryYieldGrouping;
    }

    public void setSummaryYieldGrouping(Date summaryYieldGrouping) {
        this.summaryYieldGrouping = summaryYieldGrouping;
    }
}
