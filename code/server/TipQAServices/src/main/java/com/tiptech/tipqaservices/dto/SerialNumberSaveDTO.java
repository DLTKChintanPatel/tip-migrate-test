// LINT_TAG EE40A95ECEAA79A12D25D84DEA146A1C70CABC7743EF25ED700A36058F4D8A10
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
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
    private BigDecimal quantity;
    private long ipTransactPk;
    private Long childNcsn;

    public SerialNumberSaveDTO(String serialNum, String mrpStatus, long ipTransactSn) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.ipTransactSn = ipTransactSn;
        this.quantity = BigDecimal.ONE;
    }

    public SerialNumberSaveDTO(String serialNum, String mrpStatus, long ipTransactSn, String lotCode, String heatCode, String dateCode, long ipTransactPk) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.ipTransactSn = ipTransactSn;
        this.quantity = BigDecimal.ONE;
        this.lotCode = lotCode;
        this.heatCode = heatCode;
        this.dateCode = dateCode;
        this.ipTransactPk = ipTransactPk;
    }

    public SerialNumberSaveDTO(String serialNum, String mrpStatus) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.quantity = BigDecimal.ONE;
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

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public long getIpTransactPk() {
        return ipTransactPk;
    }

    public void setIpTransactPk(long ipTransactPk) {
        this.ipTransactPk = ipTransactPk;
    }

    public Long getChildNcsn() {
        return childNcsn;
    }

    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }
}
