// LINT_TAG 1D9F0736B4CFF0351EBD462C302BBD15CEF0A26060C109716C1F8EFF92935E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

public class ChangeClassificationUpdateRequestDTO extends BaseRequestDTO{
    private CmChangeClassification changeClassificationRecord;
    private boolean isNew;

    public CmChangeClassification getChangeClassificationRecord() {
        return changeClassificationRecord;
    }

    public void setChangeClassificationRecord(CmChangeClassification changeClassificationRecord) {
        this.changeClassificationRecord = changeClassificationRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
