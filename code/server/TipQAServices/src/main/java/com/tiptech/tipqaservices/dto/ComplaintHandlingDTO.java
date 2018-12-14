// LINT_TAG 618CA6C1BECE7DD181204EE8D7CF09BD812406E5C7912AE532ABE0E029D23421
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ComplaintHandlingDTO extends BaseDTO {
    
    private ChIdentification chIdentification;
    private List<ChProduct> chProducts;
    private List<ChComplaint> chComplaints;
    private List<ChEvaluation> chEvaluations;
    private List<ChCca> chCca;
    private List<ChAppr> chApprovals;
    private List<ChClosure> chClosures;
    private List<ChSerialMaster> serialMaster;
    private ChType chTypeObj;
    private ChPwadmin chPwadmin;
    private List<ChCustomerType> customerTypes;
    private List<ChSource> sourceCodes;
    private List<GComplaintCode> complaintCodes;
    private List<ChProductGroup> productGroups;
    private List<ChProductSubgroup> productSubGroups;
    private List<ChEnvironment> environmentCodes;
    private List<ChCostWorkType> chCostWorkType;    
    private List<GFracasIdentifier> gFracasIdentifierList;
    private boolean validateOnly;
    private boolean userAcceptedAllWarnings;
    private boolean recordAlreadyLocked;
    private boolean doNotLockRecord;
    private boolean serialized;

    public ChIdentification getChIdentification() {
        return chIdentification;
    }

    public void setChIdentification(ChIdentification chIdentification) {
        this.chIdentification = chIdentification;
    }

    public List<ChProduct> getChProducts() {
        return chProducts;
    }

    public void setChProducts(List<ChProduct> chProducts) {
        this.chProducts = chProducts;
    }

    public List<ChComplaint> getChComplaints() {
        return chComplaints;
    }

    public void setChComplaints(List<ChComplaint> chComplaints) {
        this.chComplaints = chComplaints;
    }

    public List<ChEvaluation> getChEvaluations() {
        return chEvaluations;
    }

    public void setChEvaluations(List<ChEvaluation> chEvaluations) {
        this.chEvaluations = chEvaluations;
    }

    public List<ChCca> getChCca() {
        return chCca;
    }

    public void setChCca(List<ChCca> chCca) {
        this.chCca = chCca;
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

    public ChType getChTypeObj() {
        return chTypeObj;
    }

    public void setChTypeObj(ChType chTypeObj) {
        this.chTypeObj = chTypeObj;
    }

    public boolean isSerialized() {
        return serialized;
    }

    public void setSerialized(boolean serialized) {
        this.serialized = serialized;
    }

}
