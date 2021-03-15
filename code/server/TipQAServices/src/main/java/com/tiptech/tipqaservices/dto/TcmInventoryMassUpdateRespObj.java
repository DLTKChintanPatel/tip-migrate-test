// LINT_TAG 7602421EF3A31D9A4B5A0D8C990546A31190EB2E4EFD6898CE48ABC51242558E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class TcmInventoryMassUpdateRespObj {
    private String inventoryItemNumber;
    private String inventoryStatus;
    private Long commentMtsn;
    private Long attachmentGrp;
    private String revisedBy;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    private Date dateRevised;
    private long revision;
    private long tcmInventoryPk;
    

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public Long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(Long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }
    
    
    
}
