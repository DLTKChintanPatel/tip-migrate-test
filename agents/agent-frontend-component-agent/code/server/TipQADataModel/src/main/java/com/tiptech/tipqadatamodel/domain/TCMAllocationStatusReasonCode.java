package com.tiptech.tipqadatamodel.domain;

public class TCMAllocationStatusReasonCode extends DomainBase {

    private long tcmAllocStatReasonCodePk;
    private String reasonCode;
    private String allocationStatus;
    private String businessUnit;

    public long getTcmAllocStatReasonCodePk() {
        return tcmAllocStatReasonCodePk;
    }

    public void setTcmAllocStatReasonCodePk(long tcmAllocStatReasonCodePk) {
        this.tcmAllocStatReasonCodePk = tcmAllocStatReasonCodePk;
    }

    public String getReasonCode() {
        return reasonCode;
    }

    public void setReasonCode(String reasonCode) {
        this.reasonCode = reasonCode;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
