// LINT_TAG 6BB51A194FDE26CE93AB58E7E4CFE6B4EB0591A4EA6FB3C64C4E6045EAA0D6D9

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DefectFactoryRelDTO {
    private long GFctryDfctRelPk;
    private String factoryCode;
    private String factoryDesc;
    private String defectCode;
    private String defLongDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGFctryDfctRelPk() {
        return GFctryDfctRelPk;
    }

    public void setGFctryDfctRelPk(long GFctryDfctRelPk) {
        this.GFctryDfctRelPk = GFctryDfctRelPk;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getFactoryDesc() {
        return factoryDesc;
    }

    public void setFactoryDesc(String factoryDesc) {
        this.factoryDesc = factoryDesc;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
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
