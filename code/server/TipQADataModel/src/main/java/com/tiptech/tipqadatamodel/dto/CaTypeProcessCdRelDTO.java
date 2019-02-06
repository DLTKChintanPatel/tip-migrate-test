// LINT_TAG 1D611BD85D2874BCCF43E00DE7A7E5118C5E5C700D4A61C96934FA45DF8F143A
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


