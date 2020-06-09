// LINT_TAG 8F04EE497FD356CB0102B96990C5871128BCE8224938713A7CAEEECA96953C42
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
    private long gtsn;
    private boolean toolValidWarningAccepted;
    private String recordType;
    private boolean requireSupplierValidation;
    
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

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public boolean isToolValidWarningAccepted() {
        return toolValidWarningAccepted;
    }

    public void setToolValidWarningAccepted(boolean toolValidWarningAccepted) {
        this.toolValidWarningAccepted = toolValidWarningAccepted;
    }

    public String getRecordType() {
        return recordType;
    }

    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }

    public boolean isRequireSupplierValidation() {
        return requireSupplierValidation;
    }

    public void setRequireSupplierValidation(boolean requireSupplierValidation) {
        this.requireSupplierValidation = requireSupplierValidation;
    }
}
