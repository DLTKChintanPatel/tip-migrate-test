
package com.tiptech.tipqaservices.dto;


public class DefectCodeSubsetDTO {
    private String businessUnit;
    private String defectCode;
    private String defLongDesc;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDefectCode() {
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
}
