// LINT_TAG 34EE7B8DD2E1E4DF14A048156C4AD8ADB54453B0E13A44A1F14A084F95AEB25D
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

}
