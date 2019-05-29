// LINT_TAG ADB6DD886982000D8D2D81D02496C17638B4C82A5947E67C267408B604C914C8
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
