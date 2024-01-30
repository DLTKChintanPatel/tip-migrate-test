// LINT_TAG E503559E7361EAA5B9B16FEF7F39043BADA731CE2694724E3D396657D901BC0
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;


public class GetSummeryChagesForPlanResponseDTO extends BaseDTO{
    private List<GManufacturingChangeRecord> summeryChanges;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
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
