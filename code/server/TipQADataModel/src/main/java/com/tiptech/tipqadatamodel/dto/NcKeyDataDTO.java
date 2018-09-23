// LINT_TAG 5BD866B136A25E50B920265E7DFCE083B120B5C4149ECA92F2C12A97F47A02E
package com.tiptech.tipqadatamodel.dto;

public class NcKeyDataDTO {
    private boolean ipTransact;
    private boolean riTransact;
    private long ncsn;
    private String serialNum;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;

    public boolean isIpTransact() {
        return ipTransact;
    }

    public void setIpTransact(boolean ipTransact) {
        this.ipTransact = ipTransact;
    }

    public boolean isRiransact() {
        return riTransact;
    }

    public void setRiTransact(boolean riTransact) {
        this.riTransact = riTransact;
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
}
