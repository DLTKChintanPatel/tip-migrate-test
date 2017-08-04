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
public class CaTypeTaskPlanTemplateDTO {
    
    private String caType;
    private String templateName;
    private String businessUnit;
    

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
    
    public String getBusinessUnit(){
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit){
        this.businessUnit = businessUnit;
    }
    
}
