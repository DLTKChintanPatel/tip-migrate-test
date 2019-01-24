// LINT_TAG 5D773015F343729EEC7A908C259CF5912C83E7BE8C8F6467E26E2607F9526D49
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class VoidChIdentificationStatusRequestDTO extends BaseRequestDTO{

    private long chsn;
    private String commentText;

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
    
}
