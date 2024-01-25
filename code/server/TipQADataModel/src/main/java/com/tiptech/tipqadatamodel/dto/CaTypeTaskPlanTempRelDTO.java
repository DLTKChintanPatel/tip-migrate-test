// LINT_TAG EEA837A0C62626629A547A3105B60B825AEA365E3EFDA2034A49167C3239955E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author rs
 */
public class CaTypeTaskPlanTempRelDTO {
    
    private long caTypeTaskPlanTemplatePk;
    private String caType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CaTypeTaskPlanTempRelDTO() {}

    public CaTypeTaskPlanTempRelDTO(CaTypeTaskPlanTemplate caTypeTaskPlanTemplate, String templateDesc) {
        BeanUtils.copyProperties(caTypeTaskPlanTemplate, this);
        this.templateDesc = templateDesc;
    }

    public long getCaTypeTaskPlanTemplatePk() {
        return caTypeTaskPlanTemplatePk;
    }

    public void setCaTypeTaskPlanTemplatePk(long caTypeTaskPlanTemplatePk) {
        this.caTypeTaskPlanTemplatePk = caTypeTaskPlanTemplatePk;
    }
    
    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }
    
    public String getTemplateName(){
        return templateName;
    }
    
    public void setTemplateName(String templateName){
        this.templateName = templateName;
    }

    public String getTemplateDesc() {
        return templateDesc;
    }

    public void setTemplateDesc(String templateDesc) {
        this.templateDesc = templateDesc;
    }
    
    public String getBusinessUnit(){
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit){
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public String toString() {
        return "CaTypeTaskPlanTempRelDTO{" + "caTypeTaskPlanTemplatePk=" + caTypeTaskPlanTemplatePk + ", caType=" + caType + ", templateName=" + templateName + ", templateDesc=" + templateDesc + ", businessUnit=" + businessUnit + '}';
    }
    
    
    
}
