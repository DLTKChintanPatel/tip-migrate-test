// LINT_TAG FBECE1DB8C4D2BCBDA58A1F0B6A66B19D46F6D277847FA9C7BDE5F3ABF693697
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;
import java.util.Set;

/**
 *
 * @author Dhaivat
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class SaveDeleteRiSpecCritRequestDTO extends BaseRequestDTO{
    private RiCriteria critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean isReactivating;
    private List<String> userAcceptedWarnings;
    private List<RiCritRequiredTools> requiredToolsList;
    private CustomElementCreateRequestDTO customElement;
    private boolean isFromQIF;
    private boolean isFromApi;
    @JsonIgnore
    private Set<String> critRecordPresentFields;

    public RiCriteria getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(RiCriteria critRecord) {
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

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public boolean isFromQIF() { return isFromQIF; }

    public void setFromQIF(boolean fromQIF) { isFromQIF = fromQIF; }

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