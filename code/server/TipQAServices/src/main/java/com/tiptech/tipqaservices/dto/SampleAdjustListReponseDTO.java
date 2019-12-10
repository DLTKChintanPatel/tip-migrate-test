// LINT_TAG 7E0CE0FE4D4BD2C625CA2342051CB631AD42D4738517E5D9040F69D0781031D8
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GAutoLevelDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SampleAdjustListReponseDTO extends BaseDTO {

    private List<GAutoLevelDTO> autoLevelList;

    public SampleAdjustListReponseDTO() {
    }

    public List<GAutoLevelDTO> getAutoLevelList() {
        return autoLevelList;
    }

    public void setAutoLevelList(List<GAutoLevelDTO> autoLevelList) {
        this.autoLevelList = autoLevelList;
    }

}
