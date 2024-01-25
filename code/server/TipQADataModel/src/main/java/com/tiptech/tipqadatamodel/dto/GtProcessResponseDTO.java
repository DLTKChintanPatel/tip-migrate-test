// LINT_TAG 5553778FF5A6C73DE19657078BCB740830B4BF7DE70BA56DE7C6BEE90301B6C3

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtProcessResponseDTO extends BaseDTO{
     
    private List<gtToolCriteriaDTO> toolCriteria;
    private List<GtCritRequiredTools> requiredTools;
    private List<GtResultToolUsage> gtToolUsage;
    private GtCalRecord gtCalRecord;
    private List<GOperationStatus> operationStatusList;
    private List<String> warning;

    public List<GtResultToolUsage> getGtToolUsage() {
        return gtToolUsage;
    }

    public void setGtToolUsage(List<GtResultToolUsage> gtToolUsage) {
        this.gtToolUsage = gtToolUsage;
    }
    
    public List<gtToolCriteriaDTO> getToolCriteria() {
        return toolCriteria;
    }

    public void setToolCriteria(List<gtToolCriteriaDTO> toolCriteria) {
        this.toolCriteria = toolCriteria;
    }

    public List<GtCritRequiredTools> getRequiredTools() {
        return requiredTools;
    }

    public void setRequiredTools(List<GtCritRequiredTools> requiredTools) {
        this.requiredTools = requiredTools;
    }

    public GtCalRecord getGtCalRecord() {
        return gtCalRecord;
    }

    public void setGtCalRecord(GtCalRecord gtCalRecord) {
        this.gtCalRecord = gtCalRecord;
    }

    public List<GOperationStatus> getOperationStatusList() {
        return operationStatusList;
    }

    public void setOperationStatusList(List<GOperationStatus> operationStatusList) {
        this.operationStatusList = operationStatusList;
    }

    public List<String> getWarning() {
        return warning;
    }

    public void setWarning(List<String> warning) {
        this.warning = warning;
    }
}
