// LINT_TAG B97B6F3475DFF723C924CB4DAF3EB196D7CDE496A466E6C1A0856E421A6263EF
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
