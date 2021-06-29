// LINT_TAG DB675FD41E422842CB784128A131250525689A889E173E6FC6FF9FB55694BCFC
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class RskTypeRptTypeRel extends DomainBase {
    private long rskTypeRptTypeRelPk;
    private String rskType;
    private String reportSetupType;
    private String businessUnit;
    private String revisedBy;
    private Date dateRevised;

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
}