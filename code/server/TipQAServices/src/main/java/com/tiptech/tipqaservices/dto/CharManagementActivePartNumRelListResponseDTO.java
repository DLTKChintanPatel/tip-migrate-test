// LINT_TAG ACA2AF3F1127A402FA2637B9AAF9BC142108F7601300849D4CDCF194C5E4D112
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CharManagementActivePartNumRelListResponseDTO extends BaseDTO {
    List<GCharMngmntPartNumRel> activePartNumRelList;

    public List<GCharMngmntPartNumRel> getActivePartNumRelList() {
        return activePartNumRelList;
    }

    public void setActivePartNumRelList(List<GCharMngmntPartNumRel> activePartNumRelList) {
        this.activePartNumRelList = activePartNumRelList;
    }
}
