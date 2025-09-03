// RECONCILIATION: Selection validation request DTO for GT Process selection reconciliation
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
import java.util.List;

/**
 * Request DTO for validating GT Process selections against current query criteria
 */
public class GtProcessSelectionValidationRequestDTO extends BaseRequestDTO implements Serializable {
    
    private List<String> toolNums;
    private String radioChoice; // Process choice (C/P)
    private String status; // Cal or PM status
    private List<String> strList; // PM types for P choice
    private Boolean scheduledAssetsOnly;
    private String stockRoom;
    private String toolType;
    
    // Getters and Setters
    public List<String> getToolNums() {
        return toolNums;
    }
    
    public void setToolNums(List<String> toolNums) {
        this.toolNums = toolNums;
    }
    
    public String getRadioChoice() {
        return radioChoice;
    }
    
    public void setRadioChoice(String radioChoice) {
        this.radioChoice = radioChoice;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public List<String> getStrList() {
        return strList;
    }
    
    public void setStrList(List<String> strList) {
        this.strList = strList;
    }
    
    public Boolean getScheduledAssetsOnly() {
        return scheduledAssetsOnly;
    }
    
    public void setScheduledAssetsOnly(Boolean scheduledAssetsOnly) {
        this.scheduledAssetsOnly = scheduledAssetsOnly;
    }
    
    public String getStockRoom() {
        return stockRoom;
    }
    
    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }
    
    public String getToolType() {
        return toolType;
    }
    
    public void setToolType(String toolType) {
        this.toolType = toolType;
    }
}