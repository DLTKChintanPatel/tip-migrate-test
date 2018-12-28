/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5596
 */
public class GtCalCriteriaSpecificCalibrationResponseDTO extends BaseDTO{

    private GtCalCriteria gtCalCriteria;

    public GtCalCriteria getGtCalCriteria() {
        return gtCalCriteria;
    }

    public void setGtCalCriteria(GtCalCriteria gtCalCriteria) {
        this.gtCalCriteria = gtCalCriteria;
    }
    

}