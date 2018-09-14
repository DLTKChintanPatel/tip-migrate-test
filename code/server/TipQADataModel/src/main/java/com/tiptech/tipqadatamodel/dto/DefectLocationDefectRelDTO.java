// LINT_TAG 1FFD7D92DF6532F2740FEA53AB2C01A6D2CCB71B4AA2A5702E3FF090DFDE9C34
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DefectLocationDefectRelDTO extends BaseRequestDTO{

    private long GDefectLocRelPk;
    private String defectLocation;
    private String businessUnit;
    private String defectCode;
    private String defLongDesc;
    private String origBusinessUnit;

    public long getGDefectLocRelPk() {
        return GDefectLocRelPk;
    }

    public void setGDefectLocRelPk(long GDefectLocRelPk) {
        this.GDefectLocRelPk = GDefectLocRelPk;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
    
    
}
