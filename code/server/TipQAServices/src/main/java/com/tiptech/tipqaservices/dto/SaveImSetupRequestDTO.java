// LINT_TAG B8E33E22256BD4B0ECEC7D9FB8D0EAC8E26223B8A566A4A1977F5DDE3A10B479
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveImSetupRequestDTO extends BaseRequestDTO{
    private ImSetup imSetup;
    private String commentText;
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
}
