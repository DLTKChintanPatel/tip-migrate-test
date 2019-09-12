// LINT_TAG 1990C7E51BF7642150577CFF3AF2DC398686DE1FB970F7A0CE64706CB68B668E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveIpCommonCriteriaRequestDTO extends BaseDTO {

    private IpCommCritWithText critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private List<String> userAcceptedWarnings;
    private List<IpCritRequiredTools> requiredToolsList;
    private CustomElementCreateRequestDTO customElement;

    public IpCommCritWithText getCritRecord () {
        return critRecord;
    }

    public void setCritRecord ( IpCommCritWithText critRecord ) {
        this.critRecord = critRecord;
    }

    public boolean isIsCreating () {
        return isCreating;
    }

    public void setIsCreating ( boolean isCreating ) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating () {
        return isUpdating;
    }

    public void setIsUpdating ( boolean isUpdating ) {
        this.isUpdating = isUpdating;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public List<String> getUserAcceptedWarnings () {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings ( List<String> userAcceptedWarnings ) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public List<IpCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setRequiredToolsList(List<IpCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }
    
       public void setCustomElement(CustomElementCreateRequestDTO customElement) {
        this.customElement = customElement;
    }

    public CustomElementCreateRequestDTO getCustomElement() {
        return customElement;
    }

}
