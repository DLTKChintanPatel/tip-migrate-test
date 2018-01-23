package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

/**
 *
 * @author Anand
 */
public class CAApprovalCommentsRequestDTO {
    
    private long casn;
    private String businessUnit;
    private String approvalDescription;
    private Long approvalMtsn;
    private Correct caRecord;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getApprovalDescription() {
        return approvalDescription;
    }

    public void setApprovalDescription(String approvalDescription) {
        this.approvalDescription = approvalDescription;
    }

    public Long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(Long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }

    public Correct getCaRecord() {
        return caRecord;
    }

    public void setCaRecord(Correct caRecord) {
        this.caRecord = caRecord;
    }
    
}
