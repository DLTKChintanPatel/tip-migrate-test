// LINT_TAG 9FE595A894EC5C185874032A5CB19EA31696B082FF1D63D5CA0BDBA68AD44952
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
