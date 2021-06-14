// LINT_TAG CEDA27FA4FBDE82AD474C46C4D8931D62402DCDD550E57E7B8E19624F2151669
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaCreateOrUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private Correct caRecord;
    private List<CaCategory> CaCategories;
    private List<GProcessCodes> caProcessCodes;
    private List<GDefectLocation> caDefectLocation;
    private List<GCaCode> caCode;
    private List<GCauseCodes> caCauseCodes;
    private List<GRiskAssessmentLevel> riskAssessmentLevels;
    private List<String> subtierSuppliers;
    private List<CaLinkedDocuments> caLinkedDocuments;
    private String attachedDocumentInvalidMessage;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public Correct getCaRecord() {
        return caRecord;
    }

    public void setCaRecord(Correct caRecord) {
        this.caRecord = caRecord;
    }

    public List<CaCategory> getCaCategories() {
        return CaCategories;
    }

    public void setCaCategories(List<CaCategory> CaCategories) {
        this.CaCategories = CaCategories;
    }

    public List<GProcessCodes> getCaProcessCodes() {
        return caProcessCodes;
    }

    public void setCaProcessCodes(List<GProcessCodes> caProcessCodes) {
        this.caProcessCodes = caProcessCodes;
    }

    public List<GDefectLocation> getCaDefectLocation() {
        return caDefectLocation;
    }

    public void setCaDefectLocation(List<GDefectLocation> caDefectLocation) {
        this.caDefectLocation = caDefectLocation;
    }

    public List<GCaCode> getCaCode() {
        return caCode;
    }

    public void setCaCode(List<GCaCode> caCode) {
        this.caCode = caCode;
    }

    public List<GCauseCodes> getCaCauseCodes() {
        return caCauseCodes;
    }

    public void setCaCauseCodes(List<GCauseCodes> caCauseCodes) {
        this.caCauseCodes = caCauseCodes;
    }

    public List<GRiskAssessmentLevel> getRiskAssessmentLevels() {
        return riskAssessmentLevels;
    }

    public void setRiskAssessmentLevels(List<GRiskAssessmentLevel> riskAssessmentLevels) {
        this.riskAssessmentLevels = riskAssessmentLevels;
    }

    public List<String> getSubtierSuppliers() {
        return subtierSuppliers;
    }

    public void setSubtierSuppliers(List<String> subtierSuppliers) {
        this.subtierSuppliers = subtierSuppliers;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<CaLinkedDocuments> getCaLinkedDocuments() {
        return caLinkedDocuments;
    }

    public void setCaLinkedDocuments(List<CaLinkedDocuments> caLinkedDocuments) {
        this.caLinkedDocuments = caLinkedDocuments;
    }

    @Override
    public String toString() {
        return "CaCreateOrUpdateResponseDTO{" + "isSuccess=" + isSuccess + ", caRecord=" + caRecord + ", CaCategories=" + CaCategories + ", caProcessCodes=" + caProcessCodes + ", caDefectLocation=" + caDefectLocation + ", caCode=" + caCode + ", caCauseCodes=" + caCauseCodes + ", riskAssessmentLevels=" + riskAssessmentLevels + ", subtierSuppliers=" + subtierSuppliers + '}';
    }

    public String getAttachedDocumentInvalidMessage() {
        return attachedDocumentInvalidMessage;
    }

    public void setAttachedDocumentInvalidMessage(String attachedDocumentInvalidMessage) {
        this.attachedDocumentInvalidMessage = attachedDocumentInvalidMessage;
    }
}
