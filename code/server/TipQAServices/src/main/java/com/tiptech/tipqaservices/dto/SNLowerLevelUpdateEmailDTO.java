// LINT_TAG 1C757860939AE134F9D93E45EB91E64601B176539C510A84C6E93C7C12D6D685
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import java.util.List;

public class SNLowerLevelUpdateEmailDTO {
    private SnUpperLevel currentSnUpperLevel;
    private List<LowerLevelResponseDTO> deletedLowerLevelConfigurations;
    private List<LowerConfigurationDTO> addedLowerLevelConfigurations;
    private TEmailOptions emailOptions;
    private List<String> businessUnits;

    public SnUpperLevel getCurrentSnUpperLevel() {
        return currentSnUpperLevel;
    }

    public void setCurrentSnUpperLevel(SnUpperLevel currentSnUpperLevel) {
        this.currentSnUpperLevel = currentSnUpperLevel;
    }

    public List<LowerLevelResponseDTO> getDeletedLowerLevelConfigurations() {
        return deletedLowerLevelConfigurations;
    }

    public void setDeletedLowerLevelConfigurations(List<LowerLevelResponseDTO> deletedLowerLevelConfigurations) {
        this.deletedLowerLevelConfigurations = deletedLowerLevelConfigurations;
    }

    public List<LowerConfigurationDTO> getAddedLowerLevelConfigurations() {
        return addedLowerLevelConfigurations;
    }

    public void setAddedLowerLevelConfigurations(List<LowerConfigurationDTO> addedLowerLevelConfigurations) {
        this.addedLowerLevelConfigurations = addedLowerLevelConfigurations;
    }

    public TEmailOptions getEmailOptions() {
        return emailOptions;
    }

    public void setEmailOptions(TEmailOptions emailOptions) {
        this.emailOptions = emailOptions;
    }

    public List<String> getBusinessUnits() {
        return businessUnits;
    }

    public void setBusinessUnits(List<String> businessUnits) {
        this.businessUnits = businessUnits;
    }
    
    public SNLowerLevelUpdateEmailDTO(){}
    
    public SNLowerLevelUpdateEmailDTO(SnUpperLevel currentSnUpperLevel, List<LowerLevelResponseDTO> deletedLowerLevelConfigurations,
            List<LowerConfigurationDTO> addedLowerLevelConfigurations, TEmailOptions emailOptions, List<String> businessUnits){
        this.currentSnUpperLevel = currentSnUpperLevel;
        this.deletedLowerLevelConfigurations = deletedLowerLevelConfigurations;
        this.addedLowerLevelConfigurations = addedLowerLevelConfigurations;
        this.emailOptions = emailOptions;
        this.businessUnits = businessUnits;
    }
}
