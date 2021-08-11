// LINT_TAG F165795B40EF3BCEA63FF9A801BC05B1DF68FEB2610FF7633AE11A4F81658ADB
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;

import java.util.List;

public class UpperLevelConfigListResponseDTO extends BaseDTO {
    private List<SnUpperLevel> snUpperLevelList;

    public List<SnUpperLevel> getSnUpperLevelList() {
        return snUpperLevelList;
    }

    public void setSnUpperLevelList(List<SnUpperLevel> snUpperLevelList) {
        this.snUpperLevelList = snUpperLevelList;
    }
}
