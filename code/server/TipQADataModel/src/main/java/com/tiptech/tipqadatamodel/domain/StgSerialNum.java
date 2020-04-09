// LINT_TAG B77EC8A65705DCA74A4D5FA7C8296270BAF6B5AC87DA8A661BC558DD523F1192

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
}
