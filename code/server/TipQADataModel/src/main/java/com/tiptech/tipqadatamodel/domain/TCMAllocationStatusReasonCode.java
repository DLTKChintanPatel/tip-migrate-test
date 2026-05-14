package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "TCM_ALLOC_STAT_REASON_CODE")
public class TCMAllocationStatusReasonCode extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_ALLOC_STAT_REASON_CODE_PK")
    private long tcmAllocStatReasonCodePk;
    @Column(name = "REASON_CODE", nullable = false, length = 100)
    private String reasonCode;
    @Column(name = "ALLOCATION_STATUS", nullable = false, length = 20)
    private String allocationStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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