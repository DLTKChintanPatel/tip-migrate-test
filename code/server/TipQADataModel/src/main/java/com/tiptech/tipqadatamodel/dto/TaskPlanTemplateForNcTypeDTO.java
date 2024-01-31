// LINT_TAG EF45C519E4A649134D678AB0529B0A16D920F3E14671CD138078A40FA76550DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import org.springframework.beans.BeanUtils;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author tab
 */
public class TaskPlanTemplateForNcTypeDTO {
    private String ncType;
    private String disposition;
    private String templateName;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String businessUnit;
    private BigDecimal ncTypeTaskPlanTemplatePk;
    private String isDelete;
    private String isNew;
    private String isEdited;
    private String origBusinessUnit;
    
    public TaskPlanTemplateForNcTypeDTO() {}
    
    public TaskPlanTemplateForNcTypeDTO(NcTypeTaskPlanTemplate ncTypeTaskPlanTemplate) {
        BeanUtils.copyProperties(ncTypeTaskPlanTemplate, this);
        this.ncTypeTaskPlanTemplatePk = new BigDecimal(ncTypeTaskPlanTemplate.getNcTypeTaskPlanTemplatePk());
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getNcTypeTaskPlanTemplatePk() {
        return ncTypeTaskPlanTemplatePk;
    }

    public void setNcTypeTaskPlanTemplatePk(BigDecimal ncTypeTaskPlanTemplatePk) {
        this.ncTypeTaskPlanTemplatePk = ncTypeTaskPlanTemplatePk;
    }

    public String getIsDelete() {
        return isDelete;
    }

    public void setIsDelete(String isDelete) {
        this.isDelete = isDelete;
    }

    public String getIsNew() {
        return isNew;
    }

    public void setIsNew(String isNew) {
        this.isNew = isNew;
    }

    public String getIsEdited() {
        return isEdited;
    }

    public void setIsEdited(String isEdited) {
        this.isEdited = isEdited;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
