// LINT_TAG B8B2F2BEF1722837B3D1ED54771E998E8832BD07935A8960E068E19BAB120B85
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
    private GDllCodes previousDefaultGDllCodeRecord;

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

    public GDllCodes getPreviousDefaultGDllCodeRecord() {
        return previousDefaultGDllCodeRecord;
    }

    public void setPreviousDefaultGDllCodeRecord(GDllCodes previousDefaultGDllCodeRecord) {
        this.previousDefaultGDllCodeRecord = previousDefaultGDllCodeRecord;
    }

    public void setAllowNestedCodes(String allowNestedCodes) {
        this.allowNestedCodes = allowNestedCodes;
    }    
}
