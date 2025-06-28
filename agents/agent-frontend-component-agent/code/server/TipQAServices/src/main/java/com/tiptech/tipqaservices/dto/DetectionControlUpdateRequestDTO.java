// LINT_TAG CF69086DDCBADE42DC11FC0A717415E59BD2153DF0475F1D23579ABFD7F10858
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeDetectionControl;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class DetectionControlUpdateRequestDTO extends BaseRequestDTO{
    private FmeDetectionControl detectionControl;
    private Boolean isNew;
    private boolean reactivate;

    public FmeDetectionControl getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(FmeDetectionControl detectionControl) {
        this.detectionControl = detectionControl;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
