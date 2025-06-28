// LINT_TAG FD6544EB24746A6D2D07FAACB3CF10FE6CE0F72BAC8D0E37FF1DB857D1607D0
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class ApprovalGroupSuppRelDTO {
    private Long gApprGrpSuppRelPk;
    private String supplierNumber;
    private String supplierName;
    private String siteCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String recordStatus;

    public ApprovalGroupSuppRelDTO() {
    }

    public ApprovalGroupSuppRelDTO(Object[] approvalGroupSupplierSingleResult) {
        int indx = 0;
        this.gApprGrpSuppRelPk = ((BigDecimal) approvalGroupSupplierSingleResult[indx++]).longValue();
        this.supplierNumber = (String) approvalGroupSupplierSingleResult[indx++];
        this.supplierName = (String) approvalGroupSupplierSingleResult[indx++];
        this.siteCode = (String) approvalGroupSupplierSingleResult[indx++];
        this.whoModified = (String) approvalGroupSupplierSingleResult[indx++];
        this.dateModified = (Date) approvalGroupSupplierSingleResult[indx++];
        if (approvalGroupSupplierSingleResult.length > 6) {
            this.recordStatus = (String) approvalGroupSupplierSingleResult[indx++];
        }
    }

    public Long getgApprGrpSuppRelPk() {
        return gApprGrpSuppRelPk;
    }

    public void setgApprGrpSuppRelPk(Long gApprGrpSuppRelPk) {
        this.gApprGrpSuppRelPk = gApprGrpSuppRelPk;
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
