// LINT_TAG C704B89CE04EDD8492AF165455ED4984BECF9A8D9EECDF820BBA05009C4E28F3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import com.tiptech.tipqadatamodel.domain.AmAuditToPgrp;
import com.tiptech.tipqadatamodel.domain.AmAuditToPn;
import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateAuditRequestDTO extends BaseDTO{
    private AmRecord amRecord;
    private boolean isAuditUpdating;
    private boolean isAuditCreating;
    private AuditIdentificationResponseDTO auditIdentificationData;
    private List<AmAuditToComm> amAuditToCommList;
    private List<AmAuditToPn> amAuditToPnList;
    private List<AmAuditToPgrp> amAuditToPartGrp;
    private List<AmAuditToProc> amAuditToProcessCode;
    private boolean userAcceptedAllWarnings;
    private boolean isCreatingScheduleAudit;
    
    // For Preview response
    private List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO;

    public AmRecord getAmRecord() {
        return amRecord;
    }

    public void setAmRecord(AmRecord amRecord) {
        this.amRecord = amRecord;
    }

    public boolean isIsAuditUpdating() {
        return isAuditUpdating;
    }

    public void setIsAuditUpdating(boolean isAuditUpdating) {
        this.isAuditUpdating = isAuditUpdating;
    }

    public boolean isIsAuditCreating() {
        return isAuditCreating;
    }

    public void setIsAuditCreating(boolean isAuditCreating) {
        this.isAuditCreating = isAuditCreating;
    }

    public AuditIdentificationResponseDTO getAuditIdentificationData() {
        return auditIdentificationData;
    }

    public void setAuditIdentificationData(AuditIdentificationResponseDTO auditIdentificationData) {
        this.auditIdentificationData = auditIdentificationData;
    }

    public List<AmAuditToComm> getAmAuditToCommList() {
        return amAuditToCommList;
    }

    public void setAmAuditToCommList(List<AmAuditToComm> amAuditToCommList) {
        this.amAuditToCommList = amAuditToCommList;
    }

    public List<AmAuditToPn> getAmAuditToPnList() {
        return amAuditToPnList;
    }

    public void setAmAuditToPnList(List<AmAuditToPn> amAuditToPnList) {
        this.amAuditToPnList = amAuditToPnList;
    }

    public List<AmAuditToPgrp> getAmAuditToPartGrp() {
        return amAuditToPartGrp;
    }

    public void setAmAuditToPartGrp(List<AmAuditToPgrp> amAuditToPartGrp) {
        this.amAuditToPartGrp = amAuditToPartGrp;
    }

    public List<AmAuditToProc> getAmAuditToProcessCode() {
        return amAuditToProcessCode;
    }

    public void setAmAuditToProcessCode(List<AmAuditToProc> amAuditToProcessCode) {
        this.amAuditToProcessCode = amAuditToProcessCode;
    }

    public List<CriteriaDetailsResponseDTO> getCriteriaDetailsResponseListDTO() {
        return criteriaDetailsResponseListDTO;
    }

    public void setCriteriaDetailsResponseListDTO(List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO) {
        this.criteriaDetailsResponseListDTO = criteriaDetailsResponseListDTO;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public boolean isIsCreatingScheduleAudit() {
        return isCreatingScheduleAudit;
    }

    public void setCreatingScheduleAudit(boolean creatingScheduleAudit) {
        isCreatingScheduleAudit = creatingScheduleAudit;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getAmAuditToProcessCode() == null) {
//            String message = "Create or Update Audit request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getAmAuditToProcessCode();
//            throw new IllegalArgumentException(message);
//        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CreateOrUpdateAuditRequestDTO{" + "amRecord=" + amRecord + ", isAuditUpdating=" + isAuditUpdating + ", isAuditCreating=" + isAuditCreating + ", auditIdentificationData=" + auditIdentificationData + ", amAuditToCommList=" + amAuditToCommList + ", amAuditToPnList=" + amAuditToPnList + ", amAuditToPartGrp=" + amAuditToPartGrp + ", amAuditToProcessCode=" + amAuditToProcessCode + '}';
    }
     
    
}
