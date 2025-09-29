// LINT_TAG C8AB214F22A755EE06513BB0C5600617D17A3FCBE71F7DE3F6214150B5671046
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rjw
 */
public class DeviceApprovalRequestDTO extends BaseDTO {
    private String loginId;
    private String businessUnit;
    private String masterBusinessUnit;
    private String orderNum;
    private String partNumber;    
    private String serialNumber;
    private String dateCode;
    private String heatCode;
    private String lotCode;
    private String traceCode;
    private Boolean checkException;
    private Boolean useDeviceHistoryRecordsOnly;
    private Boolean isSerialised;
    private Boolean printPartDesc;
//    private Boolean isCheckOpenNC;
//    private Boolean isCheckClosedNonAcceptedDispoNC;
    private String inventoryItemNumber;
    private long ulsn;
    private List<String> acceptedWorkOrderCombinations;

    public DeviceApprovalRequestDTO() {
        this.checkException = false;
        this.useDeviceHistoryRecordsOnly = false;
        this.isSerialised = false;
        this.masterBusinessUnit = "";
        this.acceptedWorkOrderCombinations = new ArrayList<>();
//        this.isCheckOpenNC = true;
//        this.isCheckClosedNonAcceptedDispoNC = true;
    }
    
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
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

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Boolean getCheckException() {
        return checkException;
    }

    public void setCheckException(Boolean checkException) {
        this.checkException = checkException;
    }

    public Boolean getUseDeviceHistoryRecordsOnly() {
        return useDeviceHistoryRecordsOnly;
    }

    public void setUseDeviceHistoryRecordsOnly(Boolean useDeviceHistoryRecordsOnly) {
        this.useDeviceHistoryRecordsOnly = useDeviceHistoryRecordsOnly;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public Boolean getIsSerialised() {
        return isSerialised;
    }

    public void setIsSerialised(Boolean isSerialised) {
        this.isSerialised = isSerialised;
    }

    public Boolean getPrintPartDesc() {
        return printPartDesc;
    }

    public void setPrintPartDesc(Boolean printPartDesc) {
        this.printPartDesc = printPartDesc;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public List<String> getAcceptedWorkOrderCombinations() {
        return acceptedWorkOrderCombinations;
    }

    public void setAcceptedWorkOrderCombinations(List<String> acceptedWorkOrderCombinations) {
        this.acceptedWorkOrderCombinations = acceptedWorkOrderCombinations;
    }

    @Override
    public String toString() {
        StringBuffer strBuff = new StringBuffer(200)
                .append(this.getClass().getSimpleName().toUpperCase())
                .append("\n")
                .append("MESSAGE : ")
                .append((message != null) ? message : "")
                .append("\n")
                .append("MESSAGE TYPE : ")
                .append(getMessageType().toString())
                .append("\n")
                .append("loginId : ")
                .append((loginId != null) ? loginId : "")
                .append("\n")
                .append("businessUnit : ")
                .append((businessUnit != null) ? businessUnit : "")
                .append("\n")
                .append("masterBusinessUnit : ")
                .append((masterBusinessUnit != null) ? masterBusinessUnit : "")
                .append("\n")
                .append("orderNum : ")
                .append((orderNum != null) ? orderNum : "")
                .append("\n")
                .append("partNumber : ")
                .append((partNumber != null) ? partNumber : "")
                .append("\n")
                .append("serialNumber : ")
                .append((serialNumber != null) ? serialNumber : "")
                .append("\n")
                .append("dateCode : ")
                .append((dateCode != null) ? dateCode : "")
                .append("\n")
                .append("heatCode : ")
                .append((heatCode != null) ? heatCode : "")
                .append("\n")
                .append("lotCode : ")
                .append((lotCode != null) ? lotCode : "")
                .append("\n")
                .append("traceCode : ")
                .append((traceCode != null) ? traceCode : "")
                .append("\n")
                .append("inventoryItemNumber : ")
                .append((inventoryItemNumber != null) ? inventoryItemNumber : "")
                .append("\n")
                .append("checkException : ")
                .append((checkException != null) ? checkException : "FALSE")
                .append("\n")
                .append("useDeviceHistoryRecordsOnly : ")
                .append((useDeviceHistoryRecordsOnly != null) ? useDeviceHistoryRecordsOnly : "FALSE")
                .append("\n");

        return strBuff.toString();
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Device Approval request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

//    public Boolean getIsCheckOpenNC() {
//        return isCheckOpenNC;
//    }
//
//    public void setIsCheckOpenNC(Boolean isCheckOpenNC) {
//        this.isCheckOpenNC = isCheckOpenNC;
//    }
//
//    public Boolean getIsCheckClosedNonAcceptedDispoNC() {
//        return isCheckClosedNonAcceptedDispoNC;
//    }
//
//    public void setIsCheckClosedNonAcceptedDispoNC(Boolean isCheckClosedNonAcceptedDispoNC) {
//        this.isCheckClosedNonAcceptedDispoNC = isCheckClosedNonAcceptedDispoNC;
//    }
    
    
    
    
}
