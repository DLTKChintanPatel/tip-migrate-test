// LINT_TAG 4762D9753D480775BA903BBC9C14E9073CB4D15F0B6BAA1AEA42BCCD08A7B3D1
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
    private BigDecimal templateLlsn;
    private String businessUnit;
    private BigDecimal templateUlsn;
    private String correctCode;
    private String correctLongDesc;
    private BigDecimal taskPlanMTSN;
    private long attachGrpTaskPlan;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private BigDecimal taskSequence;
    private String assignedTo;
    
    //CA Memo Text
    private long caMemoTextPk;
    private long mtsn;
    private String RStatus;
    private String memoText;

    public BigDecimal getTemplateLlsn() {
        return templateLlsn;
    }

    public void setTemplateLlsn(BigDecimal templateLlsn) {
        this.templateLlsn = templateLlsn;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit (String businessUnit){
        this.businessUnit = businessUnit;
    }
    
    public BigDecimal getTemplateUlsn() {
        return templateUlsn;
    }
    
    public void setTemplateUlsn(BigDecimal templateUlsn){
        this.templateUlsn = templateUlsn;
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
        return attachGrpTaskPlan;
    }
    
    public void setAttachGRPTaskPlan(long attachGrpTaskPlan){
        this.attachGrpTaskPlan = attachGrpTaskPlan;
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

    public long geCaMemoTextPk() {
        return caMemoTextPk;
    }

    public void setCaMemoTextPk(long caMemoTextPk) {
        this.caMemoTextPk = caMemoTextPk;
    }

    public long getMtsn() {
        return mtsn;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
    
    
}
