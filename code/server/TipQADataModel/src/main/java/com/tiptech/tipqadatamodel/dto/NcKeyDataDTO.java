// LINT_TAG 8BFE1E83926816E1ABD799548A395852E5B410547D937D8D98C48FC926370C68
package com.tiptech.tipqadatamodel.dto;

public class NcKeyDataDTO {
    private boolean fromHost;
    private long ncsn;
    private String serialNum;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;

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
}
