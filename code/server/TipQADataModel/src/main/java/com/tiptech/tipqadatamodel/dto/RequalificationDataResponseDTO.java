// LINT_TAG 3969C5F9F3500D0960C8B91F4951CB8B71279AE05351DCE4BE58FC8EE086F4F3
package com.tiptech.tipqadatamodel.dto;

public class RequalificationDataResponseDTO extends BaseDTO {
    private Long attachmentGrp;
    private long commentMtsn;

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }
}
