// LINT_TAG B27A4DF9E9F567574F3286E3DAC492D9AF71707FB8E2C0CAF04635C71FF4D0C0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RiSetupResponseDTO extends BaseDTO {

    private RiSetup riSetup;
    private List<RiSetupHistDTO> historyList;

    private List<GSampleLevels> inspectionLevelList;
    private List<GSamplePlans> methodList;

    public RiSetupResponseDTO() {
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

    public List<RiSetupHistDTO> getHistoryList() {
        if(historyList != null) {
            return historyList;
        }
        return new ArrayList<>();
    }

    public void setHistoryList(List<RiSetupHistDTO> historyList) {
        this.historyList = historyList;
    }

    public List<GSampleLevels> getInspectionLevelList() {
        if(inspectionLevelList != null) {
            return inspectionLevelList;
        }
        return new ArrayList<>();
    }

    public void setInspectionLevelList(List<GSampleLevels> inspectionLevelList) {
        this.inspectionLevelList = inspectionLevelList;
    }

    public List<GSamplePlans> getMethodList() {
        if(methodList != null) {
            return methodList;
        }
        return new ArrayList<>();
    }

    public void setMethodList(List<GSamplePlans> methodList) {
        this.methodList = methodList;
    }

}
