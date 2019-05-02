// LINT_TAG 4938A93B03C02A90D6FB205C71C22F032CD6B19345481428BDF7D72EE02E492A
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
