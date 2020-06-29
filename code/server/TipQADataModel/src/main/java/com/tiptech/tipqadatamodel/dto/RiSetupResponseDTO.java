// LINT_TAG 8A89CA502FE371DB5A28D9F4BDBBC83F8CD4343343DF6D3D5F1C3A807F513924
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
