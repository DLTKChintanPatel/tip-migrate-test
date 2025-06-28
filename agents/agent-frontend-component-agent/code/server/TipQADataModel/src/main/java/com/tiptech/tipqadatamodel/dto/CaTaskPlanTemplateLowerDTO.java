// LINT_TAG DF879C441DEBC5EA72DCBCE32FF173343B10B5B1CEB7AC8B7616AED9FEFE3AA8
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
public class CaTaskPlanTemplateLowerDTO {
    private long caTaskPlanTemplateLowPk;
    private long templateLlsn;
    private String businessUnit;
    private long templateUlsn;
    private String correctCode;
    private String correctLongDesc;
    private Long taskPlanMtsn;
    private long attachGrpTaskPlan;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private Long taskSequence;
    private String assignTo;
    private String origBusinessUnit;
    
    //CA Memo Text
    private long caMemoTextPk;
    private long mtsn;
    private String RStatus;
    private String memoText;
    private Boolean textEdited;
    private boolean codeEdited;

    public long getCaTaskPlanTemplateLowPk() {
        return caTaskPlanTemplateLowPk;
    }

    public void setCaTaskPlanTemplateLowPk(long caTaskPlanTemplateLowPk) {
        this.caTaskPlanTemplateLowPk = caTaskPlanTemplateLowPk;
    }

    public long getTemplateLlsn() {
        return templateLlsn;
    }

    public void setTemplateLlsn(long templateLlsn) {
        this.templateLlsn = templateLlsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }

    public String getCorrectCode() {
        return correctCode;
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

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public long getCaMemoTextPk() {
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

    public Boolean getTextEdited() {
        return textEdited;
    }

    public void setTextEdited(Boolean textEdited) {
        this.textEdited = textEdited;
    }

    public boolean isCodeEdited() {
        return codeEdited;
    }

    public void setCodeEdited(boolean codeEdited) {
        this.codeEdited = codeEdited;
    }  

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public String toString() {
        return "CaTaskPlanTemplateLowerDTO{" + "caTaskPlanTemplateLowPk=" + caTaskPlanTemplateLowPk + ", templateLlsn=" + templateLlsn + ", businessUnit=" + businessUnit + ", templateUlsn=" + templateUlsn + ", correctCode=" + correctCode + ", correctLongDesc=" + correctLongDesc + ", taskPlanMtsn=" + taskPlanMtsn + ", attachGrpTaskPlan=" + attachGrpTaskPlan + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", taskSequence=" + taskSequence + ", assignTo=" + assignTo + ", caMemoTextPk=" + caMemoTextPk + ", mtsn=" + mtsn + ", RStatus=" + RStatus + ", memoText=" + memoText + '}';
    }
    
    
    
}
