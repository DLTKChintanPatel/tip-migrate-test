// LINT_TAG 772A1F5A42C17167FEF4713130C5D09F7C5826C5130CB6BB9A8524DD0361A53A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveImSetupRequestDTO extends BaseRequestDTO{
    private ImSetup imSetup;
    private String commentText;
    private boolean commentsChanged;
    public SaveImSetupRequestDTO() {
    }

    public ImSetup getImSetup() {
        return imSetup;
    }

    public void setImSetup(ImSetup imSetup) {
        this.imSetup = imSetup;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public boolean isCommentsChanged() {
        return commentsChanged;
    }

    public void setCommentsChanged(boolean commentsChanged) {
        this.commentsChanged = commentsChanged;
    }
}
