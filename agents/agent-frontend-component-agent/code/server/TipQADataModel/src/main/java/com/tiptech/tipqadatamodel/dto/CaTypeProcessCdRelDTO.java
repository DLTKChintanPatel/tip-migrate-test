// LINT_TAG A2BC2FFF4CE8E68E481400C5FBEA51F2AC846CA11E650DEA5ACD23174B467BC5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import org.springframework.beans.BeanUtils;

public class CaTypeProcessCdRelDTO {

    private long caTypeProcessCdRelPk;
    private String caType;
    private String processCode;
    private String processDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CaTypeProcessCdRelDTO() {}

    public CaTypeProcessCdRelDTO(CaTypeProcessCdRel caTypeProcessCdRel, String processDesc) {
        BeanUtils.copyProperties(caTypeProcessCdRel, this);
        this.processDesc = processDesc;
    }

    public long getCaTypeProcessCdRelPk() {
        return this.caTypeProcessCdRelPk;
    }
    
    public void setCaTypeProcessCdRelPk(long caTypeProcessCdRelPk) {
        this.caTypeProcessCdRelPk = caTypeProcessCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getProcessCode() {
        return this.processCode;
    }
    
    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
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
        return "CaTypeProcessCdRelDTO{" + "caTypeProcessCdRelPk=" + caTypeProcessCdRelPk + ", caType=" + caType + ", processCode=" + processCode + ", processDesc=" + processDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

 


}


