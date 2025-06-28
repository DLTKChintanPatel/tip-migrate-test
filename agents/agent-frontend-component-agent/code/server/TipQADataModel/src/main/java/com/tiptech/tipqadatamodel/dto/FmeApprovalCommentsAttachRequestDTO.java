// LINT_TAG 530E6750D1359A0BD15B91E5E9A83D3A1AC8A0576D80DB2F56904A9F87F91A93
package com.tiptech.tipqadatamodel.dto;

public class FmeApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private Long commentsMtsn;
    private Long attachGrp;
    private String commentsText;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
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
