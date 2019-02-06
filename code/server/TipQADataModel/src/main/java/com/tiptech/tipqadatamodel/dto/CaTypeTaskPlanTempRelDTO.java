// LINT_TAG 58493E9D9535A20807C6589E0FA157162DCD6D547D48CF63A4B70AFDE83ABADF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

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

    @Override
    public String toString() {
        return "CaTypeTaskPlanTempRelDTO{" + "caTypeTaskPlanTemplatePk=" + caTypeTaskPlanTemplatePk + ", caType=" + caType + ", templateName=" + templateName + ", templateDesc=" + templateDesc + ", businessUnit=" + businessUnit + '}';
    }
    
    
    
}
