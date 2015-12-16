package com.tiptech.tipqadatamodel.dto;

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
}
