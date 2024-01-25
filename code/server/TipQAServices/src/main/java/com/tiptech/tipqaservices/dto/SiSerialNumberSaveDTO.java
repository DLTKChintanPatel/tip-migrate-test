package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class SiSerialNumberSaveDTO {
    private String serialNum;
    private String mrpStatus;
    private long riTransactSn;

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public long getRiTransactSn() {
        return riTransactSn;
    }

    public void setRiTransactSn(long riTransactSn) {
        this.riTransactSn = riTransactSn;
    }
    
    
}
