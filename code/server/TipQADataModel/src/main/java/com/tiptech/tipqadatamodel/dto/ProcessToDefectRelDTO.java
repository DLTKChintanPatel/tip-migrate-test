// LINT_TAG F11058BF4F7A68B7CE8351947C09F6B448CD203A61FA4F6F30CFED590EB47507

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ProcessToDefectRelDTO {
    private long GProcessToDefectRelPk;
    private String processCode;
    private String defectCode;
    private String defLongDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGProcessToDefectRelPk() {
        return GProcessToDefectRelPk;
    }

    public void setGProcessToDefectRelPk(long GProcessToDefectRelPk) {
        this.GProcessToDefectRelPk = GProcessToDefectRelPk;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

}
