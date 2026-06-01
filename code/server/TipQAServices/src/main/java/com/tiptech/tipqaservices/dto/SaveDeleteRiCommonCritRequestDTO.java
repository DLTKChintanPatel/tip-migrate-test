// LINT_TAG 86E23375A2AD926C6B56845139FD83D0C1A9C27E9911D0A116425FFCF8D6C817
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;
import java.util.Set;

/**
 *
 * @author Dhaivat
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class SaveDeleteRiCommonCritRequestDTO extends BaseRequestDTO  {
    private RiCommCrit critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean isReactivating;
    private Boolean useHistory;
    private List<String> userAcceptedWarnings;
    private List<RiCritRequiredTools> requiredToolsList;
    private CustomElementCreateRequestDTO customElement;
    @JsonIgnore
    private Set<String> critRecordPresentFields;

    public RiCommCrit getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(RiCommCrit critRecord) {
        this.critRecord = critRecord;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public Boolean getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }

    private boolean isFromApi;

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCritRecord() == null ) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public List<RiCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setRequiredToolsList(List<RiCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }

     public void setCustomElement(CustomElementCreateRequestDTO customElement) {
        this.customElement = customElement;
    }

    public CustomElementCreateRequestDTO getCustomElement() {
        return customElement;
    }

    public boolean getIsFromApi() {
        return isFromApi;
    }

    public void setIsFromApi(boolean isFromApi) {
        this.isFromApi = isFromApi;
    }

    public Set<String> getCritRecordPresentFields() {
        return critRecordPresentFields;
    }

    public void setCritRecordPresentFields(Set<String> critRecordPresentFields) {
        this.critRecordPresentFields = critRecordPresentFields;
    }
}
