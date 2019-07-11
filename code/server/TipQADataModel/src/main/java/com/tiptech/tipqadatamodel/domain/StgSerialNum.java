// LINT_TAG 15E4CBD07C36CA7B7ABF7B9BEB1E4F695E66CF56EF45991C2F5B16AA1A2F4B4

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
}
