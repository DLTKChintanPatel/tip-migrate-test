// LINT_TAG CB2A79F05C0E3D6D6C026168286297ADE227F0EC41E342808D0702D5BC4DD89E
package com.tiptech.tipqadatamodel.dto;

public class ApqApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private Long commentsMtsn;
    private Long attachGrp;
    private String commentsText;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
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
