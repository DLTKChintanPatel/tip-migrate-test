// LINT_TAG 7E9374F69AFF7C22F7DB9E188E1FB05C34E4F5EA8D80EA0C20AA87124B92AF7C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class RskTypeProcessReportRel extends DomainBase {
    private long rskTypeProcessReportRelPk;
    private String rskType;
    private String reportSetupType;
    private String businessUnit;
    private String revisedBy;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRevised;

    public long getRskTypeProcessReportRelPk() {
        return rskTypeProcessReportRelPk;
    }

    public void setRskTypeProcessReportRelPk(long rskTypeProcessReportRelPk) {
        this.rskTypeProcessReportRelPk = rskTypeProcessReportRelPk;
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
}