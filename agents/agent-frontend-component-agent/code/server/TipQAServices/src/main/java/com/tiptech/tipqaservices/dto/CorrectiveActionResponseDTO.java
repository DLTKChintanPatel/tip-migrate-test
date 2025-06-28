// LINT_TAG 916DA6D16ED9F8298102485C0B655470A1AB9DC750C4A8C50B8BD6E049CE4E8D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaHumanFactorCategory;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CorrectiveActionResponseDTO extends BaseDTO {
    private Correct caResults;
    private boolean recordAlreadyLocked;
    private CaTypeHist caTypes;
    private List<CaLinkedDocuments> caDocuments;
    private List<CaCategory> CaCategories;
    private List<GCategory> GCategories;

    public List<GCategory> getGCategories() {
        return GCategories;
    }

    public void setGCategories(List<GCategory> GCategories) {
        this.GCategories = GCategories;
    }

    private List<GProcessCodes> caProcessCodes;
    private List<GDefectLocation> caDefectLocation;
    private List<GCaCode> caCode;
    private List<GCauseCodes> caCauseCodes;
    private List<GRiskAssessmentLevel> riskAssessmentLevels;
    private List<CalineD> calineD;
    private List<CalineCaCo> calineCaCo;
    private List<CaTaskPlan> caTaskPlan;
    private List<CalineCls> CaClosure;
    private List<String> subtierSuppliers;
    private List<String> factoryCodes;
    private CaPwadmin caPwadmin;
    private List<GFracasIdentifier> gFracasIdentifierList;
    private List<GPartCriticality> gPartCriticalityList;
    private List<CaHumanFactorCategory> caHumanFactorCategoryList;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caDateReq;

    public List<String> getFactoryCodes() {
        return factoryCodes;
    }

    public void setFactoryCodes(List<String> factoryCodes) {
        this.factoryCodes = factoryCodes;
    }

    public List<String> getSubtierSuppliers() {
        return subtierSuppliers;
    }

    public void setSubtierSuppliers(List<String> subtierSuppliers) {
        this.subtierSuppliers = subtierSuppliers;
    }

    public Correct getCaResults() {
        return caResults;
    }

    public void setCaResults(Correct caResults) {
        this.caResults = caResults;
    }

    public CaTypeHist getCaTypes() {
        return caTypes;
    }

    public void setCaTypes(CaTypeHist caTypes) {
        this.caTypes = caTypes;
    }

    public List<CalineCls> getCaClosure() {
        return CaClosure;
    }

    public void setCaClosure(List<CalineCls> CaClosure) {
        this.CaClosure = CaClosure;
    }

    public List<CaTaskPlan> getCaTaskPlan() {
        return caTaskPlan;
    }

    public void setCaTaskPlan(List<CaTaskPlan> caTaskPlan) {
        this.caTaskPlan = caTaskPlan;
    }

    public List<CalineCaCo> getCalineCaCo() {
        return calineCaCo;
    }

    public void setCalineCaCo(List<CalineCaCo> calineCaCo) {
        this.calineCaCo = calineCaCo;
    }

    public List<CalineD> getCalineD() {
        return calineD;
    }

    public void setCalineD(List<CalineD> calineD) {
        this.calineD = calineD;
    }

    public List<GCauseCodes> getCaCauseCodes() {
        return caCauseCodes;
    }

    public void setCaCauseCodes(List<GCauseCodes> caCauseCodes) {
        this.caCauseCodes = caCauseCodes;
    }

    public List<GCaCode> getCaCode() {
        return caCode;
    }

    public void setCaCode(List<GCaCode> caCode) {
        this.caCode = caCode;
    }

    public List<GDefectLocation> getCaDefectLocation() {
        return caDefectLocation;
    }

    public void setCaDefectLocation(List<GDefectLocation> caDefectLocation) {
        this.caDefectLocation = caDefectLocation;
    }

    public List<GProcessCodes> getCaProcessCodes() {
        return caProcessCodes;
    }

    public void setCaProcessCodes(List<GProcessCodes> caProcessCodes) {
        this.caProcessCodes = caProcessCodes;
    }

    public List<CaCategory> getCaCategories() {
        return CaCategories;
    }

    public void setCaCategories(List<CaCategory> CaCategories) {
        this.CaCategories = CaCategories;
    }

    public List<CaLinkedDocuments> getCaDocuments() {
        return caDocuments;
    }

    public void setCaDocuments(List<CaLinkedDocuments> caDocuments) {
        this.caDocuments = caDocuments;
    }

    public List<GRiskAssessmentLevel> getRiskAssessmentLevels() {
        return riskAssessmentLevels;
    }

    public void setRiskAssessmentLevels(List<GRiskAssessmentLevel> riskAssessmentLevels) {
        this.riskAssessmentLevels = riskAssessmentLevels;
    }

    public boolean isRecordAlreadyLocked() {
        return recordAlreadyLocked;
    }

    public void setRecordAlreadyLocked(boolean recordAlreadyLocked) {
        this.recordAlreadyLocked = recordAlreadyLocked;
    }

    public CaPwadmin getCaPwadmin() {
        return caPwadmin;
    }

    public void setCaPwadmin(CaPwadmin caPwadmin) {
        this.caPwadmin = caPwadmin;
    }

    public List<GFracasIdentifier> getGFracasIdentifierList() {
        return gFracasIdentifierList;
    }

    public void setGFracasIdentifierList(List<GFracasIdentifier> gFracasIdentifierList) {
        this.gFracasIdentifierList = gFracasIdentifierList;
    }

    public List<GPartCriticality> getGPartCriticalityList() {
        return gPartCriticalityList;
    }

    public void setGPartCriticalityList(List<GPartCriticality> gPartCriticalityList) {
        this.gPartCriticalityList = gPartCriticalityList;
    }

    public List<CaHumanFactorCategory> getCaHumanFactorCategoryList() {
        return caHumanFactorCategoryList;
    }

    public void setCaHumanFactorCategoryList(List <CaHumanFactorCategory> caHumanFactorCategoryList) {
        this.caHumanFactorCategoryList = caHumanFactorCategoryList;
    }

    public Date getCaDateReq() {
        return caDateReq;
    }

    public void setCaDateReq(Date caDateReq) {
        this.caDateReq = caDateReq;
    }
    
    

    @Override
    public String toString() {
        return "CorrectiveActionResponseDTO{" + "caResults=" + caResults + ", recordAlreadyLocked=" + recordAlreadyLocked + ", caTypes=" + caTypes + ", caDocuments=" + caDocuments + ", CaCategories=" + CaCategories + ", caProcessCodes=" + caProcessCodes + ", caDefectLocation=" + caDefectLocation + ", caCode=" + caCode + ", caCauseCodes=" + caCauseCodes + ", riskAssessmentLevels=" + riskAssessmentLevels + ", calineD=" + calineD + ", calineCaCo=" + calineCaCo + ", caTaskPlan=" + caTaskPlan + ", CaClosure=" + CaClosure + ", subtierSuppliers=" + subtierSuppliers + ", factoryCodes=" + factoryCodes + ", caPwadmin=" + caPwadmin + ", gFracasIdentifierList=" + gFracasIdentifierList + ", gPartCriticalityList=" + gPartCriticalityList + ", caHumanFactorCategoryList=" + caHumanFactorCategoryList + '}';
    }
    
    
}
