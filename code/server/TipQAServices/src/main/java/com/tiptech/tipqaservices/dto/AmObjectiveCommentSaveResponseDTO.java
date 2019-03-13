// LINT_TAG F72615FBD5054EF46413A6170917058E18B06FB3C23FF6D5B44C143F25E08751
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
