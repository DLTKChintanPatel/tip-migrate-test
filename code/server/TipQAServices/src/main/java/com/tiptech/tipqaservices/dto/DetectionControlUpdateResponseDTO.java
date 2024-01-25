// LINT_TAG 763D07074F80EC319152F980E416D4AFA1CBBA970CAE80DAC381E9B5AE11531A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeDetectionControl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class DetectionControlUpdateResponseDTO extends BaseDTO{
    private FmeDetectionControl detectionControl;

    public FmeDetectionControl getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(FmeDetectionControl detectionControl) {
        this.detectionControl = detectionControl;
    }
}
