// LINT_TAG 349EB8C5A00FBC5E76FF599DA5AD45CC0FF3F0F7409F9DCA69E73B5B3A96F464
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
