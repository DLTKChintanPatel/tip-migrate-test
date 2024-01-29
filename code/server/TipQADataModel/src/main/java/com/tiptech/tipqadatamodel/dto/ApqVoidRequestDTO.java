// LINT_TAG AF5C73F1131C62A9F373EA26CA2566A8706FBD2AE57E2A9E28FC20E19C240F3B
package com.tiptech.tipqadatamodel.dto;

public class ApqVoidRequestDTO extends ApqVoidDTO {

    private String voidComment;
    private long voidAttachmentGrp;

    public String getVoidComment() {
        return voidComment;
    }

    public void setVoidComment(String voidComment) {
        this.voidComment = voidComment;
    }

    public long getVoidAttachmentGrp() {
        return voidAttachmentGrp;
    }

    public void setVoidAttachmentGrp(long voidAttachmentGrp) {
        this.voidAttachmentGrp = voidAttachmentGrp;
    }
}
