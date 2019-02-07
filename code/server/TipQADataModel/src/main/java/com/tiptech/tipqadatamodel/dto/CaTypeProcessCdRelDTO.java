// LINT_TAG 34BC22793E7ABF62BE0AF40AB8768672ADFB660C6004DBAE4C386F4A3F5C64FD
package com.tiptech.tipqadatamodel.dto;

public class CaTypeProcessCdRelDTO {

    private long caTypeProcessCdRelPk;
    private String caType;
    private String processCode;
    private String processDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getCaTypeProcessCdRelPk() {
        return this.caTypeProcessCdRelPk;
    }
    
    public void setCaTypeProcessCdRelPk(long caTypeProcessCdRelPk) {
        this.caTypeProcessCdRelPk = caTypeProcessCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getProcessCode() {
        return this.processCode;
    }
    
    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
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
        return "CaTypeProcessCdRelDTO{" + "caTypeProcessCdRelPk=" + caTypeProcessCdRelPk + ", caType=" + caType + ", processCode=" + processCode + ", processDesc=" + processDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

 


}


