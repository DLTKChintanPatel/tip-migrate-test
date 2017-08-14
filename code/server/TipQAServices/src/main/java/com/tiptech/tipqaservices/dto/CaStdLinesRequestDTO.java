/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CaStdLinesRequestDTO {
    
    private String businessUnit;
    private String caType;
    private String useCaToStdText;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getUseCaToStdText() {
        return useCaToStdText;
    }

    public void setUseCaToStdText(String useCaToStdText) {
        this.useCaToStdText = useCaToStdText;
    }
    
    
}
