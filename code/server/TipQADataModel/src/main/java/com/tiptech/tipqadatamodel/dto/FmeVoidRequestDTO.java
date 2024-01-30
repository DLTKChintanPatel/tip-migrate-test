// LINT_TAG 6B2F281D75F601C2F2B50A3928CA13044A25EDD4BC56CA53701553D91646AD4
package com.tiptech.tipqadatamodel.dto;

public class FmeVoidRequestDTO extends FmeVoidDTO {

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
