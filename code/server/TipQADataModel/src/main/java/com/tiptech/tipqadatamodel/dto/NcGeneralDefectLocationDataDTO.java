// LINT_TAG B3B7FB27D944D363A8CA248CDB0460C18897C2D1B2D4BCE6C19AB57063E943C7

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcGeneralDefectLocationDataDTO {
    private String defectLocation;
    private String defectLocDesc;
    private String businessUnit;

    public String getDefectLocation() {
        return defectLocation;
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
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
