// LINT_TAG 44A9C2C4270C25A2158E2EFCCCB7C33BE9E506383A3E33C4F1A1FF3ABDB4D1AB
package com.tiptech.tipqadatamodel.dto;

public class NcKeyDataDTO {
    private boolean fromHost;
    private long ncsn;
    private String serialNum;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;
    private String businessUnit;
    private String ncType;

    public boolean isFromHost() {
        return fromHost;
    }

    public void setFromHost(boolean fromHost) {
        this.fromHost = fromHost;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }
}
