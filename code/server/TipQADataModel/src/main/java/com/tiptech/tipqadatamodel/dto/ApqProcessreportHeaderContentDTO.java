// LINT_TAG 6BBDE2202008646CBCC39A1D9C760D0FCC3437DBF266AFA6D7E9AE5EB3093F03
package com.tiptech.tipqadatamodel.dto;


public class ApqProcessreportHeaderContentDTO {
    private String apqNumber;
    private String revision;
    private String apqStatus;
    private String businessUnit;
    private String assignedTo;
    private String createdBy;

    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public String getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(String apqStatus) {
        this.apqStatus = apqStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }
}
