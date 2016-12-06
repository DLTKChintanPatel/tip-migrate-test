/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class PartReplacementSnParameterResponseDTO extends BaseDTO{

    private String uniqSnParameter;

    public String getUniqSnParameter() {
        return uniqSnParameter;
    }

    public void setUniqSnParameter(String uniqSnParameter) {
        this.uniqSnParameter = uniqSnParameter;
    }     
}
