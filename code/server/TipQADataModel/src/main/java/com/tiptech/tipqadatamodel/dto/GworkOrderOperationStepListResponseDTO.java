// LINT_TAG B58BE5155D213F080803843CED5514500E38ADB211DABAF70B0E5FBEC94FAACA
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;

import java.util.List;

public class GworkOrderOperationStepListResponseDTO extends BaseDTO {
    List<GWorkOrderOperationSteps> woOpStepList;

    public List<GWorkOrderOperationSteps> getWoOpStepList() {
        return woOpStepList;
    }

    public void setWoOpStepList(List<GWorkOrderOperationSteps> woOpStepList) {
        this.woOpStepList = woOpStepList;
    }
}