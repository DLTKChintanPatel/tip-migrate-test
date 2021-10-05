// LINT_TAG CF8C51FDA5D30E52FE983EA7E5C2DAD2643ABF4BDB0606642F9D75204543D2DE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcMassCompleteRequestDTO extends BaseRequestDTO {
    private List<SnUpperLevel> upperLevelListToComplete;
    private List<Long> customElementIds;
    private Long snSetupSn;

    public List<SnUpperLevel> getUpperLevelListToComplete() {
        return upperLevelListToComplete;
    }

    public void setUpperLevelListToComplete(List<SnUpperLevel> upperLevelListToComplete) {
        this.upperLevelListToComplete = upperLevelListToComplete;
    }

    public List<Long> getCustomElementIds() {
        return customElementIds;
    }

    public void setCustomElementIds(List<Long> customElementIds) {
        this.customElementIds = customElementIds;
    }

    public Long getSnSetupSn() {
        return snSetupSn;
    }

    public void setSnSetupSn(Long snSetupSn) {
        this.snSetupSn = snSetupSn;
    }
}
