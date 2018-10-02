// LINT_TAG 5D9AB2943D919DD238EB037FB30C5B0710901F940F6FCCCBC3C9FEF2434F8C95

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcGeneralDefectDataDTO {
    private String defectCode;
    private String defLongDesc;
    private String businessUnit;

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
