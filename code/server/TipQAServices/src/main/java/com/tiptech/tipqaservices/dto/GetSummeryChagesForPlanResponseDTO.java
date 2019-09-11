// LINT_TAG 2A1B9AC899CD3845D768DDBD20AFC79063C797F45FD743B5C1AB9433EA4F4FE9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;
import java.util.List;


public class GetSummeryChagesForPlanResponseDTO extends BaseDTO{
    private List<GManufacturingChangeRecord> summeryChanges;
    private Date dateModified;
    private String revisedBy;
    private Long auditRevision;

    public void setSummeryChanges(List<GManufacturingChangeRecord> summeryChanges) {
        this.summeryChanges = summeryChanges;
    }

    public List<GManufacturingChangeRecord> getSummeryChanges() {
        return summeryChanges;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public Long getAuditRevision() {
        return auditRevision;
    }

    public void setAuditRevision(Long auditRevision) {
        this.auditRevision = auditRevision;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
}
