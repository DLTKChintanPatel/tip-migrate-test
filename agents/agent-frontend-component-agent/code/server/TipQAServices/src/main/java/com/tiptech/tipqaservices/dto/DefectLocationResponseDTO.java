/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
/**
 *
 * @author lgh
 */
public class DefectLocationResponseDTO extends BaseDTO  {
    private String defectLocation;
    private String defLocDesc;

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getDefLocDesc() {
        return defLocDesc;
    }

    public void setDefLocDesc(String defLocDesc) {
        this.defLocDesc = defLocDesc;
    }

}
