// LINT_TAG B23BA0379F78308EE01AF2B7C4D8BF672678E62F38E6CEC41DEE81269513F18E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class VoidChIdentificationStatusRequestDTO extends BaseRequestDTO{

    private long chsn;
    private String commentText;
    private Long attachmentGrp;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }


}
