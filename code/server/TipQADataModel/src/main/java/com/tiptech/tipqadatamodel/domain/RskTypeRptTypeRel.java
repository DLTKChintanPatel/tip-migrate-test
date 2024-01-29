// LINT_TAG EF45607F9200C1791426192A582E0EFCCE43F1F98342A3906AD733F8476E9994
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class RskTypeRptTypeRel extends DomainBase {
    private long rskTypeRptTypeRelPk;
    private String rskType;
    private String reportSetupType;
    private String businessUnit;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String origBusinessUnit;


    public RskTypeRptTypeRel() {
    }

    public RskTypeRptTypeRel(long rskTypeRptTypeRelPk, String rskType, String reportSetupType, String businessUnit,String revisedBy, Date dateRevised) {
        this.rskTypeRptTypeRelPk = rskTypeRptTypeRelPk;
        this.rskType = rskType;
        this.reportSetupType = reportSetupType;
        this.businessUnit = businessUnit;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
    }

    public long getRskTypeRptTypeRelPk() {
        return rskTypeRptTypeRelPk;
    }

    public void setRskTypeRptTypeRelPk(long rskTypeRptTypeRelPk) {
        this.rskTypeRptTypeRelPk = rskTypeRptTypeRelPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getReportSetupType() {
        return reportSetupType;
    }

    public void setReportSetupType(String reportSetupType) {
        this.reportSetupType = reportSetupType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return rskType + '-' + businessUnit;
    }
}