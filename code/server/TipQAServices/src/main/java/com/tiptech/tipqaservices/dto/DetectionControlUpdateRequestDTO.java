// LINT_TAG CBA02DFC37D293F3C65B904E1ECD563B9373B8D0BDD319CBA6AFCFCCFE45CE0B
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

}
