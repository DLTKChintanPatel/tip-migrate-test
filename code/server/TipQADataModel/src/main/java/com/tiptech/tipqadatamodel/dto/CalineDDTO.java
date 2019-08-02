// LINT_TAG D501DAD6DBFE6DD391A43C66B784B21E4282553A532BD7C2F2A8AA6D5CBA796D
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
