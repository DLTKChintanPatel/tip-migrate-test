// LINT_TAG A7E44ACA304DC8F4EFF74CD04D9ACE85443B20570118CA213281A72CB15CC98C
package com.tiptech.tipqadatamodel.dto;

public class NcWorkflowHoldSerialsDTO {
    private String serialNumber;
    private String ncNumber;
    private String ncStatus;
    private String ncType;
    private String businessUnit;
    private Long ncTypeRev;
    private Long foundStepOrder;
    private Long foundStepOrderSub;
    private Long holdStepOrder;
    private Long holdStepOrderSub;
    private Long reworkStepOrder;
    private Long reworkStepOrderSub;
    private boolean hold;
    private boolean holdFailed;
    private boolean reworkFailed;

    public NcWorkflowHoldSerialsDTO() {}

    public NcWorkflowHoldSerialsDTO(Object[] item) {
        int id = 0;
        this.serialNumber = (String) item[id++];
        this.ncNumber = (String) item[id++];
        this.ncStatus = (String) item[id++];
        this.ncType = (String) item[id++];
        this.businessUnit = (String) item[id++];
        this.ncTypeRev = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.foundStepOrder = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.foundStepOrderSub = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.holdStepOrder = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.holdStepOrderSub = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.reworkStepOrder = item[id] != null ? ((Number) item[id]).longValue() : 0;
        id++;
        this.reworkStepOrderSub = item[id] != null ? ((Number) item[id]).longValue() : 0;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public Long getFoundStepOrder() {
        return foundStepOrder;
    }

    public void setFoundStepOrder(Long foundStepOrder) {
        this.foundStepOrder = foundStepOrder;
    }

    public Long getFoundStepOrderSub() {
        return foundStepOrderSub;
    }

    public void setFoundStepOrderSub(Long foundStepOrderSub) {
        this.foundStepOrderSub = foundStepOrderSub;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }

    public Long getReworkStepOrder() {
        return reworkStepOrder;
    }

    public void setReworkStepOrder(Long reworkStepOrder) {
        this.reworkStepOrder = reworkStepOrder;
    }

    public Long getReworkStepOrderSub() {
        return reworkStepOrderSub;
    }

    public void setReworkStepOrderSub(Long reworkStepOrderSub) {
        this.reworkStepOrderSub = reworkStepOrderSub;
    }

    public boolean isHold() {
        return hold;
    }

    public void setHold(boolean hold) {
        this.hold = hold;
    }

    public boolean isHoldFailed() {
        return holdFailed;
    }

    public void setHoldFailed(boolean holdFailed) {
        this.holdFailed = holdFailed;
    }

    public boolean isReworkFailed() {
        return reworkFailed;
    }

    public void setReworkFailed(boolean reworkFailed) {
        this.reworkFailed = reworkFailed;
    }
}
