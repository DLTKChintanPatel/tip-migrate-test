// LINT_TAG 26E32385C7546D0367E9CB25C3AE7A4D6FF04109CBDBC4A99031C393AF967964
package com.tiptech.tipqadatamodel.dto;

public class NcKeyDataUpdateDTO {
    private boolean ipTransact;
    private boolean riTransact;
    private long ncsn;
    private String oldSerialNum;
    private String newSerialNum;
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

    public String getOldSerialNum() {
        return oldSerialNum;
    }

    public void setOldSerialNum(String oldSerialNum) {
        this.oldSerialNum = oldSerialNum;
    }

    public String getNewSerialNum() {
        return newSerialNum;
    }

    public void setNewSerialNum(String newSerialNum) {
        this.newSerialNum = newSerialNum;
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
