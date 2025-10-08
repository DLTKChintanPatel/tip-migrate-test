package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rjw
 */
public class DeviceApprovalResponseDTO extends BaseDTO {
    private Boolean deviceHistoryExists;
    private Boolean deviceApproved;
    private Boolean isConfigComplete;
    private Boolean canApprove;
    private SnUpperLevelDTO snUpperLevel;
    private List<String> results;
    private List<WorkOrderValidationDTO> workOrderValidations;

    public DeviceApprovalResponseDTO() {
        results = new ArrayList<>();
        workOrderValidations = new ArrayList<>();
    }
    
    public Boolean getDeviceHistoryExists() {
        return deviceHistoryExists;
    }

    public void setDeviceHistoryExists(Boolean deviceHistoryExists) {
        this.deviceHistoryExists = deviceHistoryExists;
    }

    public Boolean getDeviceApproved() {
        return deviceApproved;
    }

    public void setDeviceApproved(Boolean deviceApproved) {
        this.deviceApproved = deviceApproved;
    }

    public Boolean getIsConfigComplete() {
        return isConfigComplete;
    }

    public void setIsConfigComplete(Boolean isConfigComplete) {
        this.isConfigComplete = isConfigComplete;
    }

    public Boolean getCanApprove() {
        return canApprove;
    }

    public void setCanApprove(Boolean canApprove) {
        this.canApprove = canApprove;
    }
    
    public List<String> getResults() {
        return results;
    }

    public void setResults(List<String> results) {
        this.results = results;
    }

    public SnUpperLevelDTO getSnUpperLevel() {
        return snUpperLevel;
    }

    public void setSnUpperLevel(SnUpperLevelDTO snUpperLevel) {
        this.snUpperLevel = snUpperLevel;
    }

    public List<WorkOrderValidationDTO> getWorkOrderValidations() {
        return workOrderValidations;
    }

    public void setWorkOrderValidations(List<WorkOrderValidationDTO> workOrderValidations) {
        this.workOrderValidations = workOrderValidations;
    }
}
