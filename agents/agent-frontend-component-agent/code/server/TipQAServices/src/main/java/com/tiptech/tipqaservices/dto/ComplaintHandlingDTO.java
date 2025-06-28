// LINT_TAG D6F13E97C00F2F42A9FB9B6107741308EC4A21F5765D592F5B50909B87FC8D66
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChSerialEvaluation;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;


public class ComplaintHandlingDTO extends BaseDTO {
    
    private ChIdentification chRecord;
    private List<ChProductComplaintDTO> chProductComplaint;
    private List<ChEvaluationDTO> chEvaluation;
    private List<ChCca> causeCorrectiveActions;
    private List<ChAppr> chApprovals;
    private List<ChClosure> chClosures;
    private List<ChSerialMaster> serialMaster;
    private ChType chTypeObject;
    private ChPwadmin chPwadmin;
    private List<ChCustomerType> customerTypes;
    private List<ChSource> sourceCodes;
    private List<GComplaintCode> complaintCodes;
    private List<ChProductGroup> productGroups;
    private List<ChProductSubgroup> productSubGroups;
    private List<ChEnvironment> environmentCodes;
    private List<ChCostWorkType> chCostWorkType;    
    private List<ChEventLocation> eventLocations;
    private List<GFracasIdentifier> gFracasIdentifierList;
    private List<GCaCode> correctiveActionCodes;
    private List<GCauseCodes> causeCodes;
    private List<ChSerialEvaluation> serialEvaluations;
    private List<ChSerialProduct> serialProduct;
    private boolean validateOnly;
    private boolean userAcceptedAllWarnings;
    private boolean recordAlreadyLocked;
    private boolean doNotLockRecord;
    private boolean serialized;

    public ChIdentification getChRecord() {
        return chRecord;
    }

    public void setChRecord(ChIdentification chRecord) {
        this.chRecord = chRecord;
    }

    public List<ChProductComplaintDTO> getChProductComplaint() {
        return chProductComplaint;
    }

    public void setChProductComplaint(List<ChProductComplaintDTO> chProductComplaint) {
        this.chProductComplaint = chProductComplaint;
    }

    public List<ChEvaluationDTO> getChEvaluation() {
        return chEvaluation;
    }

    public void setChEvaluation(List<ChEvaluationDTO> chEvaluation) {
        this.chEvaluation = chEvaluation;
    }

    public List<ChCca> getCauseCorrectiveActions() {
        return causeCorrectiveActions;
    }

    public void setCauseCorrectiveActions(List<ChCca> causeCorrectiveActions) {
        this.causeCorrectiveActions = causeCorrectiveActions;
    }

    public List<ChAppr> getChApprovals() {
        return chApprovals;
    }

    public void setChApprovals(List<ChAppr> chApprovals) {
        this.chApprovals = chApprovals;
    }

    public List<ChClosure> getChClosures() {
        return chClosures;
    }

    public void setChClosures(List<ChClosure> chClosures) {
        this.chClosures = chClosures;
    }

    public List<ChSerialMaster> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<ChSerialMaster> serialMaster) {
        this.serialMaster = serialMaster;
    }

    public ChPwadmin getChPwadmin() {
        return chPwadmin;
    }

    public void setChPwadmin(ChPwadmin chPwadmin) {
        this.chPwadmin = chPwadmin;
    }

    public List<ChCustomerType> getCustomerTypes() {
        return customerTypes;
    }

    public void setCustomerTypes(List<ChCustomerType> customerTypes) {
        this.customerTypes = customerTypes;
    }

    public List<ChSource> getSourceCodes() {
        return sourceCodes;
    }

    public void setSourceCodes(List<ChSource> sourceCodes) {
        this.sourceCodes = sourceCodes;
    }

    public List<GComplaintCode> getComplaintCodes() {
        return complaintCodes;
    }

    public void setComplaintCodes(List<GComplaintCode> complaintCodes) {
        this.complaintCodes = complaintCodes;
    }

    public List<ChProductGroup> getProductGroups() {
        return productGroups;
    }

    public void setProductGroups(List<ChProductGroup> productGroups) {
        this.productGroups = productGroups;
    }

    public List<ChProductSubgroup> getProductSubGroups() {
        return productSubGroups;
    }

    public void setProductSubGroups(List<ChProductSubgroup> productSubGroups) {
        this.productSubGroups = productSubGroups;
    }

    public List<ChEnvironment> getEnvironmentCodes() {
        return environmentCodes;
    }

    public void setEnvironmentCodes(List<ChEnvironment> environmentCodes) {
        this.environmentCodes = environmentCodes;
    }

    public List<ChCostWorkType> getChCostWorkType() {
        return chCostWorkType;
    }

    public void setChCostWorkType(List<ChCostWorkType> chCostWorkType) {
        this.chCostWorkType = chCostWorkType;
    }

    public List<GFracasIdentifier> getgFracasIdentifierList() {
        return gFracasIdentifierList;
    }

    public void setgFracasIdentifierList(List<GFracasIdentifier> gFracasIdentifierList) {
        this.gFracasIdentifierList = gFracasIdentifierList;
    }

    public boolean isValidateOnly() {
        return validateOnly;
    }

    public void setValidateOnly(boolean validateOnly) {
        this.validateOnly = validateOnly;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public boolean isRecordAlreadyLocked() {
        return recordAlreadyLocked;
    }

    public void setRecordAlreadyLocked(boolean recordAlreadyLocked) {
        this.recordAlreadyLocked = recordAlreadyLocked;
    }

    public boolean isDoNotLockRecord() {
        return doNotLockRecord;
    }

    public void setDoNotLockRecord(boolean doNotLockRecord) {
        this.doNotLockRecord = doNotLockRecord;
    }

    public ChType getChTypeObject() {
        return chTypeObject;
    }

    public void setChTypeObject(ChType chTypeObject) {
        this.chTypeObject = chTypeObject;
    }

    public boolean isSerialized() {
        return serialized;
    }

    public void setSerialized(boolean serialized) {
        this.serialized = serialized;
    }

    public List<ChEventLocation> getEventLocations() {
        return eventLocations;
    }

    public void setEventLocations(List<ChEventLocation> eventLocations) {
        this.eventLocations = eventLocations;
    }

    public List<GCaCode> getCorrectiveActionCodes() {
        return correctiveActionCodes;
    }

    public void setCorrectiveActionCodes(List<GCaCode> correctiveActionCodes) {
        this.correctiveActionCodes = correctiveActionCodes;
    }

    public List<GCauseCodes> getCauseCodes() {
        return causeCodes;
    }

    public void setCauseCodes(List<GCauseCodes> causeCodes) {
        this.causeCodes = causeCodes;
    }

    public List<ChSerialEvaluation> getSerialEvaluations() {
        return serialEvaluations;
    }

    public void setSerialEvaluations(List<ChSerialEvaluation> serialEvaluations) {
        this.serialEvaluations = serialEvaluations;
    }

    public List<ChSerialProduct> getSerialProduct() {
        return serialProduct;
    }

    public void setSerialProduct(List<ChSerialProduct> serialProduct) {
        this.serialProduct = serialProduct;
    }
}
