// LINT_TAG C4E8B54B27017280188D577D7F6DF33726D63ED9CEAA2AC3B041CF39D9189F47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDllCodes;

/**
 *
 * @author mwi
 */
public class PopupSetupDataSaveRequestDTO {
    private GDllCodes gDllCodeRecord;
    private Boolean isDeleting;
    private Boolean isNewRecord;
    private Boolean isReactivation;
    private String allowNestedCodes;

    public GDllCodes getgDllCodeRecord() {
        return gDllCodeRecord;
    }

    public void setgDllCodeRecord(GDllCodes gDllCodeRecord) {
        this.gDllCodeRecord = gDllCodeRecord;
    }

    public Boolean getIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(Boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public Boolean getIsNewRecord() {
        return isNewRecord;
    }

    public void setIsNewRecord(Boolean isNewRecord) {
        this.isNewRecord = isNewRecord;
    }

    public Boolean getIsReactivation() {
        return isReactivation;
    }

    public void setIsReactivation(Boolean isReactivation) {
        this.isReactivation = isReactivation;
    }

    public String getAllowNestedCodes() {
        return allowNestedCodes;
    }

    public void setAllowNestedCodes(String allowNestedCodes) {
        this.allowNestedCodes = allowNestedCodes;
    }    
}
