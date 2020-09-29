// LINT_TAG 806118D735FD078B1D244E8A3DEE0AD8DD0450A78612ACAABE2008AE7E65FA64
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DMVoidDocumentRequestDTO extends BaseRequestDTO {

    private DmDocument dmDocument;
    private String commentText;
    private Long attachmentGrp;

    public DMVoidDocumentRequestDTO() {
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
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
