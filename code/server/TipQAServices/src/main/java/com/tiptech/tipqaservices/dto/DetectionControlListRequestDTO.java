// LINT_TAG 793B8B270D99E6C70DB1BCE147EDB770F0C145715BDED623A02DA6F144BAF3C8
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
    private String detectionControlDesc;

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }

    public String getDetectionControlDesc() {
        return detectionControlDesc;
    }

    public void setDetectionControlDesc(String detectionControlDesc) {
        this.detectionControlDesc = detectionControlDesc;
    }
}
