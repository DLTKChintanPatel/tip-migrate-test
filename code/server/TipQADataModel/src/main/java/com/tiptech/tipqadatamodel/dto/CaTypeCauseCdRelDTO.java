// LINT_TAG 1A4808A26D22B2B6AEF7740945A8B70EF8F6BFDC9079418A915560F8EE7E57A3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.*;


public class CaTypeCauseCdRelDTO  extends DomainBase {

    private long caTypeCcCdRelPk;
    private String caType;
    private String causeCode;
    private String causeLongDesc;
    private String businessUnit;
    private String origBusinessUnit;
   
    public long getCaTypeCcCdRelPk() {
        return this.caTypeCcCdRelPk;
    }
    
    public void setCaTypeCcCdRelPk(long caTypeCcCdRelPk) {
        this.caTypeCcCdRelPk = caTypeCcCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getCauseCode() {
        return this.causeCode;
    }
    
    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseLongDesc() {
        return causeLongDesc;
    }

    public void setCauseLongDesc(String causeLongDesc) {
        this.causeLongDesc = causeLongDesc;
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
        return "CaTypeCauseCdRelDTO{" + "caTypeCcCdRelPk=" + caTypeCcCdRelPk + ", caType=" + caType + ", causeCode=" + causeCode + ", causeLongDesc=" + causeLongDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

    


}


