// LINT_TAG D81693507315F361F61DC30721182178CF648E064F450FF0B67142F9313A6C2F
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
