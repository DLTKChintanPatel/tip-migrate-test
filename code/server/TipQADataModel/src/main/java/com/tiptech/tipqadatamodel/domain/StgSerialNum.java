// LINT_TAG C4159A316F5852CA34E43AB06652B5918672A1AF73AD9FC0D23DD13A5463076C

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
