// LINT_TAG 84CF716E766817850F5ACADCC7C1113BDC8397F8CDE6921BDDEC06104F11CF60
package com.tiptech.tipqadatamodel.dto;

public class CaTypeCorrectCdRelDTO {

    private long caTypeCaCdRelPk;
    private String caType;
    private String correctCode;
    private String correctLongDesc;
    private String businessUnit;
    private String origBusinessUnit;
   
    public long getCaTypeCaCdRelPk() {
        return this.caTypeCaCdRelPk;
    }
    
    public void setCaTypeCaCdRelPk(long caTypeCaCdRelPk) {
        this.caTypeCaCdRelPk = caTypeCaCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getCorrectCode() {
        return this.correctCode;
    }
    
    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }

    public String getCorrectLongDesc() {
        return correctLongDesc;
    }

    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getOrigBusinessUnit() {
        return this.origBusinessUnit;
    }
    
    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public String toString() {
        return "CaTypeCorrectCdRelDTO{" + "caTypeCaCdRelPk=" + caTypeCaCdRelPk + ", caType=" + caType + ", correctCode=" + correctCode + ", correctLongDesc=" + correctLongDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

    



}


