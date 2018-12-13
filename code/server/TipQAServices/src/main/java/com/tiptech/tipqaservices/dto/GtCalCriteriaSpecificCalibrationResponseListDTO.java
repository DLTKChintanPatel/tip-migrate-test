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
    private List <GtCalCriteriaSpecificCalibrationResponseDTO> getSpecificCalibration;

    /**
     * @return the getSpecificCalibration
     */
    public List <GtCalCriteriaSpecificCalibrationResponseDTO> getGetSpecificCalibration() {
        return getSpecificCalibration;
    }

    /**
     * @param getSpecificCalibration the getSpecificCalibration to set
     */
    public void setGetSpecificCalibration(List <GtCalCriteriaSpecificCalibrationResponseDTO> getSpecificCalibration) {
        this.getSpecificCalibration = getSpecificCalibration;
    }
    
    
    
}
