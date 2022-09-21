// LINT_TAG 5F54E5F66327BA43FD0CFA40EBD65BEC91C7D1C146582F5FDA7BE3F342FDEE8
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class ApprovalGroupSuppRelDTO {
    private Long gApprGroupSuppRelPk;
    private String supplierNumber;
    private String supplierName;
    private String siteCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String recordStatus;

    public ApprovalGroupSuppRelDTO(Object[] approvalGroupSupplierSingleResult) {
        int indx = 0;
        this.gApprGroupSuppRelPk = ((BigDecimal) approvalGroupSupplierSingleResult[indx++]).longValue();
        this.supplierNumber = (String) approvalGroupSupplierSingleResult[indx++];
        this.supplierName = (String) approvalGroupSupplierSingleResult[indx++];
        this.siteCode = (String) approvalGroupSupplierSingleResult[indx++];
        this.whoModified = (String) approvalGroupSupplierSingleResult[indx++];
        this.dateModified = (Date) approvalGroupSupplierSingleResult[indx++];
        if (approvalGroupSupplierSingleResult.length > 6) {
            this.recordStatus = (String) approvalGroupSupplierSingleResult[indx++];
        }
    }

    public Long getgApprGroupSuppRelPk() {
        return gApprGroupSuppRelPk;
    }

    public void setgApprGroupSuppRelPk(Long gApprGroupSuppRelPk) {
        this.gApprGroupSuppRelPk = gApprGroupSuppRelPk;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }
}
