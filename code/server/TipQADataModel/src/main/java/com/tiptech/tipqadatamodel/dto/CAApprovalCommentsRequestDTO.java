// LINT_TAG C66C5C91E7C5C63F31C4035838485EA8BB65DC8B9511E8F49EBAFAC40B5D7E9E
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

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Get AM Commodity Code to Common Criteria List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CAApprovalCommentsRequestDTO{" + "casn=" + casn + ", businessUnit=" + businessUnit + ", approvalDescription=" + approvalDescription + ", approvalMtsn=" + approvalMtsn + ", caRecord=" + caRecord + '}';
    }
    
}
