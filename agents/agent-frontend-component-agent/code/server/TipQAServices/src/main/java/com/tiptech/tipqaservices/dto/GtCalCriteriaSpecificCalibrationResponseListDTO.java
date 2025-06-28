/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5596
 */
public class GtCalCriteriaSpecificCalibrationResponseListDTO extends BaseDTO{
    private List <GtCalCriteriaSpecificCalibrationResponseDTO> gtSpecificCalibration;

    public List<GtCalCriteriaSpecificCalibrationResponseDTO> getGtSpecificCalibration() {
        return gtSpecificCalibration;
    }

    public void setGtSpecificCalibration(List<GtCalCriteriaSpecificCalibrationResponseDTO> gtSpecificCalibration) {
        this.gtSpecificCalibration = gtSpecificCalibration;
    }

   
    
    
    
    
}
