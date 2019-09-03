// LINT_TAG CA18BF0888900C56E0B19A37CED2F9B230B0AFF4E88F15D5E40E93A34DDBC0A4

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
     
}
