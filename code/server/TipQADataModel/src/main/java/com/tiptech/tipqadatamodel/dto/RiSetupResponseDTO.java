// LINT_TAG 3B4356FB87E40728C3BA903A53D58A64FAFE81A0EA747E46A23F7DEFCB64B237
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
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
    private List<GOperationStatus> operationStati;
    private List<GAutoLevel> autoInspectionList;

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

    public List<GOperationStatus> getOperationStati() {
        return operationStati;
    }

    public void setOperationStati(List<GOperationStatus> operationStati) {
        this.operationStati = operationStati;
    }

    public List<GAutoLevel> getAutoInspectionList() {
        return autoInspectionList;
    }

    public void setAutoInspectionList(List<GAutoLevel> autoInspectionList) {
        this.autoInspectionList = autoInspectionList;
    }
}
