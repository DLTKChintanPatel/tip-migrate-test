// LINT_TAG CB2A79F05C0E3D6D6C026168286297ADE227F0EC41E342808D0702D5BC4DD89E
package com.tiptech.tipqadatamodel.dto;

public class RskApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private Long commentsMtsn;
    private Long attachGrp;

    private String commentsText;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long apqsn) {
        this.rsksn = apqsn;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public Long getAttachGrp() {
        return attachGrp;
    }

    public void setAttachGrp(Long attachGrp) {
        this.attachGrp = attachGrp;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }
}
