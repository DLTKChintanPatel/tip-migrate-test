// LINT_TAG 323A0282E670A6B3AA922C9DF8A4B22773FD34D9757B52249B28773F54D781D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class DetectionControlListRequestDTO extends BaseRequestDTO{
    private String detectionControl;

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }
}
