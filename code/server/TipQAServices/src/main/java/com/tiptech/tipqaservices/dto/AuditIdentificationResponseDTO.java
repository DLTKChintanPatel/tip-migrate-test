// LINT_TAG C003C04E3241EB198164DC6B98318D448CFF35C920576359D9BFD0B3B42B4E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditIdentificationResponseDTO extends BaseDTO{
    
     private AmRecordAndDescriptionDTO amRecord;
     private Boolean partGroupTabVisible;
     private Boolean commCodeTabVisible;
     private Boolean procCodeTabVisible;
     private Boolean partNumTabVisible;
     private String objCommentText;
     private List< AmAuditToPgrpTabDTO > amAuditToPgrpTabDTO;
     private List< AmAuditToCommCodeTabDTO > amAuditToCommCodeTabDTO;
     private List< AmAuditToProcTabDTO > amAuditToProcTabDTO;
     private List< AmAuditToPartNumTabDTO> amAuditToPartNumTabDTO;
     private AmType amType;
     private List<String> locationCodesList;
     private List<String> factoryCodesList;
     private List<String> fracasIdentifierList;

    public AmRecordAndDescriptionDTO getAmRecord() {
        return amRecord;
    }

    public void setAmRecord(AmRecordAndDescriptionDTO amRecord) {
        this.amRecord = amRecord;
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

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }

    public List<String> getLocationCodesList() {
        return locationCodesList;
    }

    public void setLocationCodesList(List<String> locationCodesList) {
        this.locationCodesList = locationCodesList;
    }

    public List<String> getFactoryCodesList() {
        return factoryCodesList;
    }

    public void setFactoryCodesList(List<String> factoryCodesList) {
        this.factoryCodesList = factoryCodesList;
    }

    public List<String> getFracasIdentifierList() {
        return fracasIdentifierList;
    }

    public void setFracasIdentifierList(List<String> fracasIdentifierList) {
        this.fracasIdentifierList = fracasIdentifierList;
    }

    @Override
    public String toString() {
        return "AuditIdentificationResponseDTO{" + "amRecord=" + amRecord + ", partGroupTabVisible=" + partGroupTabVisible + ", commCodeTabVisible=" + commCodeTabVisible + ", procCodeTabVisible=" + procCodeTabVisible + ", partNumTabVisible=" + partNumTabVisible + ", objCommentText=" + objCommentText + ", amAuditToPgrpTabDTO=" + amAuditToPgrpTabDTO + ", amAuditToCommCodeTabDTO=" + amAuditToCommCodeTabDTO + ", amAuditToProcTabDTO=" + amAuditToProcTabDTO + ", amAuditToPartNumTabDTO=" + amAuditToPartNumTabDTO + ", amType=" + amType + ", locationCodesList=" + locationCodesList + ", factoryCodesList=" + factoryCodesList + ", fracasIdentifierList=" + fracasIdentifierList + '}';
    }

    

}
