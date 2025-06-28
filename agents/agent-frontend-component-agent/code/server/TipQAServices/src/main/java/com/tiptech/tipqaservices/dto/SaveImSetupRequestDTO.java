// LINT_TAG E8922779B31671BF4EA01BC6FCA12F780AFABD46CAACA87434FB5F874D329DA2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class SaveImSetupRequestDTO extends BaseRequestDTO{
    private ImSetup imSetup;
    private String commentText;
    private boolean commentsChanged;
    private List<String> locateCodeList;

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

    public List<String> getLocateCodeList() {
        return locateCodeList;
    }

    public void setLocateCodeList(List<String> locateCodeList) {
        this.locateCodeList = locateCodeList;
    }
}
