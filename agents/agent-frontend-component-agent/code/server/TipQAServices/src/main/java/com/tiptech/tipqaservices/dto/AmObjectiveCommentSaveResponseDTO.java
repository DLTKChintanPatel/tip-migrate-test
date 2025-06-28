// LINT_TAG 7D5CF8BBF16143EB99C3191219C91015800E2C390524B9E04EDD23C5DA496A9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class AmObjectiveCommentSaveResponseDTO extends BaseDTO {

    private boolean success;
    private AmObjComments objectiveComment;

    public AmObjectiveCommentSaveResponseDTO() {
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public AmObjComments getObjectiveComment() {
        return objectiveComment;
    }

    public void setObjectiveComment(AmObjComments objectiveComment) {
        this.objectiveComment = objectiveComment;
    }

}
