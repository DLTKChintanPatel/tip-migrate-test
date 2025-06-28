// LINT_TAG E9D5CA918F6D7217B16CD2E6303EC9434809CC6D9DE04BDB089D39915ED7CDD5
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
