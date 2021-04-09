// LINT_TAG BA926508D3F030D429200B0423B7635A1E867D48C3F29813AC7BE607FFD15C78
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DataSegmentOverrideRequestDTO extends BaseRequestDTO {

      long  batchPk;
      long  overrideAttachmentGrp;
      String whoApproved;
      String overriddenFor;
      String comments;
      long elementId;
      long elementRevision;

    public long getBatchPk() {
        return batchPk;
    }

    public void setBatchPk(long batchPk) {
        this.batchPk = batchPk;
    }

    public long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public String getOverriddenFor() {
        return overriddenFor;
    }

    public void setOverriddenFor(String overriddenFor) {
        this.overriddenFor = overriddenFor;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public long getElementRevision() {
        return elementRevision;
    }

    public void setElementRevision(long elementRevision) {
        this.elementRevision = elementRevision;
    }
}
