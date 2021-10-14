// LINT_TAG 495419DE0F42DF0A76938A6BBE4D2946AE3C364A5552B5DE826FA0FD88252A54
package com.tiptech.tipqadatamodel.dto;

public class CmVoidRequestDTO extends CmVoidDTO {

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
