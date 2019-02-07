// LINT_TAG 1DA66673EADCBE8475B6F3FCD4FE0C15EF45D1436043204D918CBE14ADEF54A4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
public class NCApprovalCommentsRequestDTO {
    private long ncsn;
    private String businessUnit;
    private String approvalDescription;
    private Long approvalMtsn;
    private Nonconform ncRecord;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcsn() == 0 || isNull(this.getNcsn())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNcsn : " + getNcsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "NCApprovalCommentsRequestDTO{" + "ncsn=" + ncsn + ", businessUnit=" + businessUnit + ", approvalDescription=" + approvalDescription + ", approvalMtsn=" + approvalMtsn + ", ncRecord=" + ncRecord + '}';
    }
    
}
