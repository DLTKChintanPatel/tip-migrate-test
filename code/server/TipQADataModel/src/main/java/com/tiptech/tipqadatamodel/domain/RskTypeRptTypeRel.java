// LINT_TAG EF45607F9200C1791426192A582E0EFCCE43F1F98342A3906AD733F8476E9994
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "RSK_TYPE_RPT_TYPE_REL")
public class RskTypeRptTypeRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)

    @Column(name = "RSK_TYPE_RPT_TYPE_REL_PK")
    private long rskTypeRptTypeRelPk;
    @Column(name = "RSK_TYPE", nullable = false, length = 2)
    private String rskType;
    @Column(name = "REPORT_SETUP_TYPE", nullable = false, length = 20)
    private String reportSetupType;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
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