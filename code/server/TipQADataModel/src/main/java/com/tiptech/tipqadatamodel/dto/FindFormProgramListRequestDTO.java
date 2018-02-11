/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormProgramListRequestDTO extends BaseRequestDTO{
    private String description;
    private String programCode;
    private String appliesToFracas;

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }    
    
    
}
