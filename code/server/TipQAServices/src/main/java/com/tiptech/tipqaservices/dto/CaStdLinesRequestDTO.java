// LINT_TAG B5894F706313E4E578D93991514E68FFC182765D88CAE5177CED60F40DF1C5F0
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
    private String messagenum;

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

    public String getMessagenum() {
        return messagenum;
    }

    public void setMessagenum(String messagenum) {
        this.messagenum = messagenum;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Standard Lines request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CaStdLinesRequestDTO{" + "businessUnit=" + businessUnit + ", caType=" + caType + ", useCaToStdText=" + useCaToStdText + ", messagenum=" + messagenum + '}';
    }
    
    

}
