// LINT_TAG FB983F1FD1D2447BE66B21611C96DAB726B6E910599FF25F24EE55D5BCBA246C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcMassCompleteRequestDTO extends BaseRequestDTO {
    private List<SnUpperLevel> upperLevelListToComplete;

    public List<SnUpperLevel> getUpperLevelListToComplete() {
        return upperLevelListToComplete;
    }

    public void setUpperLevelListToComplete(List<SnUpperLevel> upperLevelListToComplete) {
        this.upperLevelListToComplete = upperLevelListToComplete;
    }
}
