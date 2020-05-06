// LINT_TAG D12BDE0F76399E2AE04AA8F0A91EF1D03353536966D9C1814BC167EE1026C0A5
package com.tiptech.tipqaservices.dto;

public class SerialNumberSaveDTO {

    private String serialNum;
    private String mrpStatus;
    private long ipTransactSn;
    private String heatCode;
    private String lotCode;
    private String dateCode;

    public SerialNumberSaveDTO(String serialNum, String mrpStatus, long ipTransactSn) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.ipTransactSn = ipTransactSn;
    }

    public SerialNumberSaveDTO() {
    }
    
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

    public long getIpTransactSn() {
        return ipTransactSn;
    }

    public void setIpTransactSn(long ipTransactSn) {
        this.ipTransactSn = ipTransactSn;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }
}
