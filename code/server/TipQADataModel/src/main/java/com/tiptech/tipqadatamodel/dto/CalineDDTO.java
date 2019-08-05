// LINT_TAG 90FA1C5FDF39E2317EBF72E99B5083F6724DD766B61D04C373819F7333B639BC
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;

/**
 *
 * @author Paul
 */
public class CalineDDTO extends CalineD {

    private Long discrepSourceMtsn;
    private String discrepSourceModule;
    private String discrepSourceBU;
    private String closureComments;
    private Boolean closureCommentsEdited;
    private long clsAttachmentGrp; 

    public CalineDDTO() {
    }

    public long getClsAttachmentGrp() {
        return clsAttachmentGrp;
    }

    public void setClsAttachmentGrp(long clsAttachmentGrp) {
        this.clsAttachmentGrp = clsAttachmentGrp;
    }

    public String getClosureComments() {
        return closureComments;
    }

    public void setClosureComments(String closureComments) {
        this.closureComments = closureComments;
    }

    public Boolean getClosureCommentsEdited() {
        return closureCommentsEdited;
    }

    public void setClosureCommentsEdited(Boolean closureCommentsEdited) {
        this.closureCommentsEdited = closureCommentsEdited;
    }

    public Long getDiscrepSourceMtsn() {
        return discrepSourceMtsn;
    }

    public void setDiscrepSourceMtsn(Long discrepSourceMtsn) {
        this.discrepSourceMtsn = discrepSourceMtsn;
    }

    public String getDiscrepSourceModule() {
        return discrepSourceModule;
    }

    public void setDiscrepSourceModule(String discrepSourceModule) {
        this.discrepSourceModule = discrepSourceModule;
    }

    public String getDiscrepSourceBU() {
        return discrepSourceBU;
    }

    public void setDiscrepSourceBU(String discrepSourceBU) {
        this.discrepSourceBU = discrepSourceBU;
    }

}
