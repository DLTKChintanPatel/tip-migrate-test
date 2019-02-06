// LINT_TAG 9418CCFA75C111689D9A9C2A988FAAD0A7A6F0AAE45EA8D0B9F83EB8276D9BA6
package com.tiptech.tipqadatamodel.dto;

public class CaTypeDefectLocRelDTO {

    private long caTypeDefectLocRelPk;
    private String caType;
    private String defectLocation;
    private String defectLocDesc;
    private String businessUnit;
    private String origBusinessUnit;
   
    public long getCaTypeDefectLocRelPk() {
        return this.caTypeDefectLocRelPk;
    }
    
    public void setCaTypeDefectLocRelPk(long caTypeDefectLocRelPk) {
        this.caTypeDefectLocRelPk = caTypeDefectLocRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getDefectLocation() {
        return this.defectLocation;
    }
    
    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getDefectLocDesc() {
        return defectLocDesc;
    }

    public void setDefectLocDesc(String defectLocDesc) {
        this.defectLocDesc = defectLocDesc;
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
        return "CaTypeDefectLocRelDTO{" + "caTypeDefectLocRelPk=" + caTypeDefectLocRelPk + ", caType=" + caType + ", defectLocation=" + defectLocation + ", defectLocDesc=" + defectLocDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }


  

}


