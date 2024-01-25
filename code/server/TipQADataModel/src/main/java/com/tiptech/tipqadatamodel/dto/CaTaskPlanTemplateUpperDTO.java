// LINT_TAG F68A11D0E7BA1E74134556BD144A208BC3DC80E9539E3134DD60FDC2F2883760
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author rs
 */
public class CaTaskPlanTemplateUpperDTO {
    
    private long templateUlsn;
    private String templateName;
    private String templateDesc;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
      

    public long getTemplateUlsn(){
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }
    
    public String getTemplateName(){
        return templateName;
    }
    
    public void setTemplateName(String templateName){
        this.templateName = templateName;
    }
    
    public String getTemplateDesc(){
        return templateDesc;
    }
    
    public void setTemplateDesc(String templateDesc){
        this.templateDesc = templateDesc;
    }
    
    public String getBusinessUnit(){
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit){
        this.businessUnit = businessUnit;
    }
    
    public String getWhoModified(){
        return whoModified;
    }
    
    public void setWhoModified(String whoModified){
        this.whoModified = whoModified;
    }
    
    public Date getDateModified(){
        return dateModified;
    }
    
    public void setDateModified(Date dateModified){
        this.dateModified = dateModified;
    }

    @Override
    public String toString() {
        return "CaTaskPlanTemplateUpperDTO{" + "templateUlsn=" + templateUlsn + ", templateName=" + templateName + ", templateDesc=" + templateDesc + ", businessUnit=" + businessUnit + ", whoModified=" + whoModified + ", dateModified=" + dateModified + '}';
    }
    
    
    
}
