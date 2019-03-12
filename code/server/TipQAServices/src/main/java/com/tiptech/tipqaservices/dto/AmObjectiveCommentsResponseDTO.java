// LINT_TAG 7062411933DADEA15A82D07D5BA58D32F1196BB4197B240912B2FA72B8AB4714
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmObjectiveCommentsResponseDTO extends BaseDTO {

    private List<AmObjComments> objectiveComments;
    private boolean maxExceeded;

    public AmObjectiveCommentsResponseDTO() {
    }

    public List<AmObjComments> getObjectiveComments() {
        return objectiveComments;
    }

    public void setObjectiveComments(List<AmObjComments> objectiveComments) {
        this.objectiveComments = objectiveComments;
    }

    public boolean isMaxExceeded() {
        return maxExceeded;
    }

    public void setMaxExceeded(boolean maxExceeded) {
        this.maxExceeded = maxExceeded;
    }
}
