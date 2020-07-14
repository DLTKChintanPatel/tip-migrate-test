// LINT_TAG 9272FEB39909470D0ED4B0D4395CFEE39F8D5B4FE250F585E160803400D5565D
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class SerialNumberSaveDTO {

    private String serialNum;
    private String mrpStatus;
    private long ipTransactSn;
    private String heatCode;
    private String lotCode;
    private String dateCode;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    private String uidConfirmed;
    private String whoConfirmed;
    private Date dateConfirmed;

    public SerialNumberSaveDTO(String serialNum, String mrpStatus, long ipTransactSn) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.ipTransactSn = ipTransactSn;
    }

    public SerialNumberSaveDTO(String serialNum, String mrpStatus) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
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

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }
}
