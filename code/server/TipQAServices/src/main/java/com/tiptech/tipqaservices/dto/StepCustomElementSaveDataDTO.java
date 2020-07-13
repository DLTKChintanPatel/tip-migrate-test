// LINT_TAG A6ACBACB6080DFF9014493E37D39A38CB1D6759A7C557098C40B861E74E32905
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnCustomData;

import java.util.List;

public class StepCustomElementSaveDataDTO {
    private long stepSn;
    private List<SnCustomData> customElementData;


    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public List<SnCustomData> getCustomElementData() {
        return customElementData;
    }

    public void setCustomElementData(List<SnCustomData> customElementData) {
        this.customElementData = customElementData;
    }

}
