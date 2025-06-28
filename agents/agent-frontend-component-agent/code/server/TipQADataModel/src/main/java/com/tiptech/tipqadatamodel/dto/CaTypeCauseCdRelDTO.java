// LINT_TAG 6532E9E7A74848D1D99CAFD9128DD5EE381AB8FC721141CCEE20EC1CD58EA5F5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.DomainBase;
import org.springframework.beans.BeanUtils;


public class CaTypeCauseCdRelDTO  extends DomainBase {

    private long caTypeCcCdRelPk;
    private String caType;
    private String causeCode;
    private String causeLongDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CaTypeCauseCdRelDTO() {}

    public CaTypeCauseCdRelDTO(CaTypeCcCdRel caTypeCcCdRel, String causeLongDesc) {
        BeanUtils.copyProperties(caTypeCcCdRel, this);
        this.causeLongDesc = causeLongDesc;
    }
   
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


