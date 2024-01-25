// LINT_TAG 95955C593C7FE2B6D8A92CB360963F163551ED24C6CEBA5897901A416B8F2138
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import org.springframework.beans.BeanUtils;

public class CaTypeDefectLocRelDTO {

    private long caTypeDefectLocRelPk;
    private String caType;
    private String defectLocation;
    private String defectLocDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CaTypeDefectLocRelDTO() {}

    public CaTypeDefectLocRelDTO(CaTypeDefectLocationRel caTypeDefectLocationRel, String defectLocDesc) {
        BeanUtils.copyProperties(caTypeDefectLocationRel, this);
        this.defectLocDesc = defectLocDesc;
    }
   
    public long getCaTypeDefectLocRelPk() {
        return this.caTypeDefectLocRelPk;
    }
    
    public void setCaTypeDefectLocRelPk(long caTypeDefectLocRelPk) {
        this.caTypeDefectLocRelPk = caTypeDefectLocRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getDefectLocation() {
        return this.defectLocation;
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
        return "CaTypeDefectLocRelDTO{" + "caTypeDefectLocRelPk=" + caTypeDefectLocRelPk + ", caType=" + caType + ", defectLocation=" + defectLocation + ", defectLocDesc=" + defectLocDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }


  

}


