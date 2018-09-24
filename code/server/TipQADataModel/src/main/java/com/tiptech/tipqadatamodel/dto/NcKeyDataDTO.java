// LINT_TAG 4B141CC4041940F604FF71596D7EAA692BED0183CDED5ACBD35E144DC4D2A51F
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

    public boolean isRiTransact() {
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
