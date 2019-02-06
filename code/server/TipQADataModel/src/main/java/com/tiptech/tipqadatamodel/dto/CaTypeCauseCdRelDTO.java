// LINT_TAG B48994F504D573A9642DC6F15694234B01F9EA9FC47506E37AE53547B8477122
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DomainBase;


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


