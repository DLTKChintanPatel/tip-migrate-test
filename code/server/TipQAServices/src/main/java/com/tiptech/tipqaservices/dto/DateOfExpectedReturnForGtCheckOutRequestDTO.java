// LINT_TAG 8E759BC90D75AA5008EBEFF41FBBC3AB3C46642CC29596DB79A54429B0FA79C3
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
