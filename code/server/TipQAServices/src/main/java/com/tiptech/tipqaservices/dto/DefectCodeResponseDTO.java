/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
/**
 *
 * @author lgh
 */
public class DefectCodeResponseDTO extends BaseDTO  {
    @JsonProperty("defectCode")
    private String defectCode;
    private String defLongDesc;

    public String getDefectCodes() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }

    @Override
    public String toString() {
        return "DefectCodeResponseDTO{" + "defectCode=" + defectCode + ", defLongDesc=" + defLongDesc + '}';
    }
    
}
