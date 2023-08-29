// LINT_TAG AB7D98BA66262BA421820E9099C8A2B2769F436E35C74B2414762D2E3EC96D8E
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class StgNcSerial extends StgBase {
    private long detailSnId;
    private long detailId;
    private String serialNumber;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;
    private Long modLinkTransactSn;
    private BigDecimal quantity;

    public long getDetailSnId() {
        return detailSnId;
    }

    public void setDetailSnId(long detailSnId) {
        this.detailSnId = detailSnId;
    }

    public long getDetailId() {
        return detailId;
    }

    public void setDetailId(long detailId) {
        this.detailId = detailId;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(Long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    @Override
    public String toString() {
        return "StgNcSerial{" +
                "detailSnId=" + detailSnId +
                ", detailId=" + detailId +
                ", serialNumber='" + serialNumber + '\'' +
                ", heatCode='" + heatCode + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", traceCode='" + traceCode + '\'' +
                ", modLinkTransactSn=" + modLinkTransactSn +
                ", quantity=" + quantity +
                '}';
    }
}
