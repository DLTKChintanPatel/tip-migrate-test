// LINT_TAG AA5B8B443A6486D8F6EAFE001451DA73FCA820231661CAA57CCA00CB4D7A3BE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class GtUpdateCaliResultsRequestDTO extends BaseRequestDTO{
    private GtUpdateCaliResultsRequestObj gtCalRecordDTO;
    private boolean isCompleting;
    private boolean isUpdating;
    private boolean userAcceptedAllWarnings;
    private String gtType;
    
    public boolean isIsCompleting() {
        return isCompleting;
    }

    public void setIsCompleting(boolean isCompleting) {
        this.isCompleting = isCompleting;
    }

    public GtUpdateCaliResultsRequestObj getGtCalRecordDTO() {
        return gtCalRecordDTO;
    }

    public void setGtCalRecordDTO(GtUpdateCaliResultsRequestObj gtCalRecordDTO) {
        this.gtCalRecordDTO = gtCalRecordDTO;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }
    
    
    
}
