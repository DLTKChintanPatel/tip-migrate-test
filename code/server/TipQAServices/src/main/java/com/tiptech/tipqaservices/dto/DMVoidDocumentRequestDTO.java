// LINT_TAG 55CEF600B750596BC6350CECE179D0D118F486D880A34273CE055490117ECFD1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DMVoidDocumentRequestDTO extends BaseRequestDTO {

    private DmDocument dmDocument;
    private String commentText;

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

}
