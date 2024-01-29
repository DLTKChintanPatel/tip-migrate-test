package com.tiptech.tipqaservices.dto;

public class SerialNumberSaveDTO {

    private String serialNum;
    private String mrpStatus;
    private long ipTransactSn;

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

    @Override
    public String toString() {
        return "SerialNumberSaveDTO{" +
                "serialNum='" + serialNum + '\'' +
                ", mrpStatus='" + mrpStatus + '\'' +
                ", ipTransactSn=" + ipTransactSn +
                '}';
    }
}
