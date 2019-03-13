// LINT_TAG C96CD97DEB6DC5D8FE57B3157BF596D8F590C8EAB44E19E802C6403F1D97F9AA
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
