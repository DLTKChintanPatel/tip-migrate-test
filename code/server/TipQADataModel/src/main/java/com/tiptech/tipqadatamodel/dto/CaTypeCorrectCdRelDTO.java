// LINT_TAG 86CFAF2DEA9943E44857AA288A0E039C422B6D9156B8A4E760F1319CD140D103
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import org.springframework.beans.BeanUtils;

public class CaTypeCorrectCdRelDTO {

    private long caTypeCaCdRelPk;
    private String caType;
    private String correctCode;
    private String correctLongDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CaTypeCorrectCdRelDTO() {}

    public CaTypeCorrectCdRelDTO(CaTypeCaCdRel caTypeCaCdRel, String correctLongDesc) {
        BeanUtils.copyProperties(caTypeCaCdRel, this);
        this.correctLongDesc = correctLongDesc;
    }
   
    public long getCaTypeCaCdRelPk() {
        return this.caTypeCaCdRelPk;
    }
    
    public void setCaTypeCaCdRelPk(long caTypeCaCdRelPk) {
        this.caTypeCaCdRelPk = caTypeCaCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getCorrectCode() {
        return this.correctCode;
    }
    
    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }

    public String getCorrectLongDesc() {
        return correctLongDesc;
    }

    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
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
        return "CaTypeCorrectCdRelDTO{" + "caTypeCaCdRelPk=" + caTypeCaCdRelPk + ", caType=" + caType + ", correctCode=" + correctCode + ", correctLongDesc=" + correctLongDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

    



}


