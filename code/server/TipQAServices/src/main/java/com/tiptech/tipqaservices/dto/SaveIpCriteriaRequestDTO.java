// LINT_TAG A47E1B5B82BCC1AC75FA9D5F51603BB6475BA0E8B7B15FEA051610F6AD91EE35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveIpCriteriaRequestDTO extends BaseDTO {

    private IpCriteria critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private List<String> userAcceptedWarnings;
    private CustomElementCreateRequestDTO customElement;
    private boolean isFromQIF;

    public IpCriteria getCritRecord () {
        return critRecord;
    }

    public void setCritRecord ( IpCriteria critRecord ) {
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

    public CustomElementCreateRequestDTO getCustomElement() {
        return customElement;
    }

    public void setCustomElement(CustomElementCreateRequestDTO customElement) {
        this.customElement = customElement;
    }

    public boolean isFromQIF() { return isFromQIF; }

    public void setFromQIF(boolean fromQIF) { isFromQIF = fromQIF; }
}
