// LINT_TAG 95ACBF0BCCDE5BAD224E75D6B4DDC39FAC25096DAE3BB621D26B9FFE62D64383
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class DateOfExpectedReturnForGtCheckOutRequestDTO extends BaseRequestDTO{
    private String gtType;
    

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }
    
}
