// LINT_TAG CC2E98B8556FD217AE724DC10315B1B87A874380F5D38CB7F8A4FEB388F8BB67
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeDetectionControl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class DetectionControlListResponseDTO extends BaseDTO{
    private List<FmeDetectionControl> detectionControlList;

    public List<FmeDetectionControl> getDetectionControlList() {
        return detectionControlList;
    }

    public void setDetectionControlList(List<FmeDetectionControl> detectionControlList) {
        this.detectionControlList = detectionControlList;
    }
}
