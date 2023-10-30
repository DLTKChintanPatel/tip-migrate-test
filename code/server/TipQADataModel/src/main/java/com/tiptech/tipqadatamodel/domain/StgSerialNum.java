// LINT_TAG 570AEFFE4A417A5803865CBC7EA570CA6BEBE2808CFA9072CC3A2B205D880BED

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgSerialNum extends StgMasterBase {
    private long serialNumId;
    private String receiverNum;
    private String serialNumber;
    private String dateCode;
    private BigDecimal quantity;
    private String lotCode;
    private String heatCode;
    private String systemLot;
    private String manufacturer;
    private Date shelfLifeExpire;
    private String action;
    private String hostOrderNumber;
    private String traceCode;
    private Long hostSerialLotSubKey;
    private String custom1;
    private String custom2;
    private String custom3;

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public long getSerialNumId() {
        return serialNumId;
    }

    public void setSerialNumId(long serialNumId) {
        this.serialNumId = serialNumId;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getSystemLot() {
        return systemLot;
    }

    public void setSystemLot(String systemLot) {
        this.systemLot = systemLot;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Long getHostSerialLotSubKey() {
        return hostSerialLotSubKey;
    }

    public void setHostSerialLotSubKey(Long hostSerialLotSubKey) {
        this.hostSerialLotSubKey = hostSerialLotSubKey;
    }

    public String getCustom1() {
        return custom1;
    }

    public void setCustom1(String custom1) {
        this.custom1 = custom1;
    }

    public String getCustom2() {
        return custom2;
    }

    public void setCustom2(String custom2) {
        this.custom2 = custom2;
    }

    public String getCustom3() {
        return custom3;
    }

    public void setCustom3(String custom3) {
        this.custom3 = custom3;
    }

    @Override
    public String toString() {
        return "StgSerialNum{" +
                "serialNumId=" + serialNumId +
                ", receiverNum='" + receiverNum + '\'' +
                ", serialNumber='" + serialNumber + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", quantity=" + quantity +
                ", lotCode='" + lotCode + '\'' +
                ", heatCode='" + heatCode + '\'' +
                ", systemLot='" + systemLot + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", shelfLifeExpire=" + shelfLifeExpire +
                ", action='" + action + '\'' +
                ", hostOrderNumber='" + hostOrderNumber + '\'' +
                ", traceCode='" + traceCode + '\'' +
                ", hostSerialLotSubKey=" + hostSerialLotSubKey +
                ", custom1='" + custom1 + '\'' +
                ", custom2='" + custom2 + '\'' +
                ", custom3='" + custom3 + '\'' +
                '}';
    }
}
