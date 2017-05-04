/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditIdentificationResponseDTO extends BaseDTO{
    
     private AmRecordAndDescriptionDTO amIdentificationList;
     private Boolean partGroupTabVisible;
     private Boolean commCodeTabVisible;
     private Boolean procCodeTabVisible;
     private Boolean partNumTabVisible;
     private String objCommentText;
     private List< AmAuditToPgrpTabDTO > amAuditToPgrpTabDTO;
     private List< AmAuditToCommCodeTabDTO > amAuditToCommCodeTabDTO;
     private List< AmAuditToProcTabDTO > amAuditToProcTabDTO;
     private List< AmAuditToPartNumTabDTO> amAuditToPartNumTabDTO;

    public AmRecordAndDescriptionDTO getAmIdentificationList() {
        return amIdentificationList;
    }

    public void setAmIdentificationList(AmRecordAndDescriptionDTO amIdentificationList) {
        this.amIdentificationList = amIdentificationList;
    }

    public Boolean getPartGroupTabVisible() {
        return partGroupTabVisible;
    }

    public void setPartGroupTabVisible(Boolean partGroupTabVisible) {
        this.partGroupTabVisible = partGroupTabVisible;
    }

    public Boolean getCommCodeTabVisible() {
        return commCodeTabVisible;
    }

    public void setCommCodeTabVisible(Boolean commCodeTabVisible) {
        this.commCodeTabVisible = commCodeTabVisible;
    }

    public Boolean getProcCodeTabVisible() {
        return procCodeTabVisible;
    }

    public void setProcCodeTabVisible(Boolean procCodeTabVisible) {
        this.procCodeTabVisible = procCodeTabVisible;
    }

    public Boolean getPartNumTabVisible() {
        return partNumTabVisible;
    }

    public void setPartNumTabVisible(Boolean partNumTabVisible) {
        this.partNumTabVisible = partNumTabVisible;
    }

    public String getObjCommentText() {
        return objCommentText;
    }

    public void setObjCommentText(String objCommentText) {
        this.objCommentText = objCommentText;
    }

    public List<AmAuditToPgrpTabDTO> getAmAuditToPgrpTabDTO() {
        return amAuditToPgrpTabDTO;
    }

    public void setAmAuditToPgrpTabDTO(List<AmAuditToPgrpTabDTO> amAuditToPgrpTabDTO) {
        this.amAuditToPgrpTabDTO = amAuditToPgrpTabDTO;
    }

    public List<AmAuditToCommCodeTabDTO> getAmAuditToCommCodeTabDTO() {
        return amAuditToCommCodeTabDTO;
    }

    public void setAmAuditToCommCodeTabDTO(List<AmAuditToCommCodeTabDTO> amAuditToCommCodeTabDTO) {
        this.amAuditToCommCodeTabDTO = amAuditToCommCodeTabDTO;
    }

    public List<AmAuditToProcTabDTO> getAmAuditToProcTabDTO() {
        return amAuditToProcTabDTO;
    }

    public void setAmAuditToProcTabDTO(List<AmAuditToProcTabDTO> amAuditToProcTabDTO) {
        this.amAuditToProcTabDTO = amAuditToProcTabDTO;
    }

    public List<AmAuditToPartNumTabDTO> getAmAuditToPartNumTabDTO() {
        return amAuditToPartNumTabDTO;
    }

    public void setAmAuditToPartNumTabDTO(List<AmAuditToPartNumTabDTO> amAuditToPartNumTabDTO) {
        this.amAuditToPartNumTabDTO = amAuditToPartNumTabDTO;
    }

    
}
