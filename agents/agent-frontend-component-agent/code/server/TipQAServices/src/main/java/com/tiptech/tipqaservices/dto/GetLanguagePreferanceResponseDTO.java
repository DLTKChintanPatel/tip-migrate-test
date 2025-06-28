/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class GetLanguagePreferanceResponseDTO extends BaseDTO{
    
    private String lData;

    public String getLData() {
        return lData;
    }

    public void setLData(String lData) {
        this.lData = lData;
    }
    
}
