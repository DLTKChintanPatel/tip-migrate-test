// LINT_TAG 2425D3696BE0DCC059B382A14B7A045360D36CE379E7BD32F9D79B80217F3606
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.Date;

public class TipqaHostSerialNumberDTO {
    private String serialNumber;
    private String lotNum;
    private String hostOrderNumber;
    private Date hostlastImportDate;
    private String receiptNum;
    private String vendorLotNum;

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getLotNum() {
        return lotNum;
    }

    public void setLotNum(String lotNum) {
        this.lotNum = lotNum;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public Date getHostlastImportDate() {
        return hostlastImportDate;
    }

    public void setHostlastImportDate(Date hostlastImportDate) {
        this.hostlastImportDate = hostlastImportDate;
    }

    public String getReceiptNum() {
        return receiptNum;
    }

    public void setReceiptNum(String receiptNum) {
        this.receiptNum = receiptNum;
    }

    public String getVendorLotNum() {
        return vendorLotNum;
    }

    public void setVendorLotNum(String vendorLotNum) {
        this.vendorLotNum = vendorLotNum;
    }

    public boolean isValidTransactInfo(){
        return !(StringHelper.isNullorEmpty(this.serialNumber) && StringHelper.isNullorEmpty(this.lotNum));
    }
}
