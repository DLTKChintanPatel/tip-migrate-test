// LINT_TAG D50956319214F8372E606EE4609FED09091CC033CFFD793708DE4E6D9E6F8478
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private Long commentsMtsn;
    private Long attachGrp;
    private String commentsText;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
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
