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
import java.math.BigDecimal;


/**
 *
 * @author rs
 */
public class CaTaskPlanTemplateLowerDTO {
    private BigDecimal templateLLSN;
    private String businessUnit;
    private BigDecimal templateULSN;
    private String correctCode;
    private String correctLongDesc;
    private BigDecimal taskPlanMTSN;
    private long attachGRPTaskPlan;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private BigDecimal taskSequence;
    private String assignedTo;
    

    public BigDecimal getTemplateLLSN() {
        return templateLLSN;
    }

    public void setTemplateLLSN(BigDecimal templateLLSN) {
        this.templateLLSN = templateLLSN;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit (String businessUnit){
        this.businessUnit = businessUnit;
    }
    
    public BigDecimal getTemplateULSN() {
        return templateULSN;
    }
    
    public void setTemplateULSN(BigDecimal templateULSN){
        this.templateULSN = templateULSN;
    }
    
    public String getCorrectCode(){
        return correctCode;
    }
    
    public void setCorrectCode(String correctCode){
        this.correctCode = correctCode;
    }
    
    public String getCorrectLongDesc(){
        return correctLongDesc;
    }
    
    public void setCorrectLongDesc(String correctLongDesc){
        this.correctLongDesc = correctLongDesc;
    }
    
    public BigDecimal getTaskPlanMTSN(){
        return taskPlanMTSN;
    }
    
    public void setTaskPlanMTSN(BigDecimal taskPlanMTSN){
        this.taskPlanMTSN = taskPlanMTSN;
    }
    
    public long getAttachGRPTaskPlan(){
        return attachGRPTaskPlan;
    }
    
    public void setAttachGRPTaskPlan(long attachGRPTaskPlan){
        this.attachGRPTaskPlan = attachGRPTaskPlan;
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
    
    public BigDecimal getTaskSequence(){
        return taskSequence;
    }
    
    public void setTaskSequence(BigDecimal taskSequence){
        this.taskSequence = taskSequence;
    }
    
    public String getAssignedTo(){
        return assignedTo;
    }
    
    public void setAssignedTo(String assignedTo){
        this.assignedTo = assignedTo;
    }
    
    
}
