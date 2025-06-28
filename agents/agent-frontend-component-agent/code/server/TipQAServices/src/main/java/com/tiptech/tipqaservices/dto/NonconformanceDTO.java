// LINT_TAG 117FB3ED4DD188BC8BA672CA1FF6A8EB5EB70E185DBD074D4EA96D776724AC5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.NcMultipleReceivers;
import com.tiptech.tipqadatamodel.domain.NcMultipleWorkOrders;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NcLineDDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceDTO extends BaseNonconformanceDTO {

    private List<TraceableElementDTO> serialMaster;
    private List<NcLineDTO> ncline;
    private List<NcSerialCreateDTO> serialCreate;
    private NcTypeExtDTO ncTypeObject;
    private NcPwadmin ncPwadminObject;
    private Nonconform ncRecord;
    private NcHoldRel ncHoldRel;
    private List<GProcessCodes> processCodes;
    private List<GDefectLocation> ncDefectLocation;
    private List<GDefectCodes> ncDefectCodes;
    private List<GCauseCodes> ncCauseCodes;
    private List<GDispCodes> ncPreDispCodes;
    private List<Ncline> nclines;
    private List<NclineD> nclinesD;
    private List<NcLineDDTO> viewLetterList;
    private List<NclineC> nclinesCaCo;
    private List<NcTaskPlan> ncTaskPlan;
    private List<NclineCls> nclinesCls;
    private List<String> subtierSuppliers;
    private List<GCaCode> ncCaCodes;
    private List<NcTaskCode> ncTaskCodeList;
    private boolean recordAlreadyLocked;
    private List<GFracasIdentifier> gFracasIdentifierList;
    private List<GPartCriticality> gPartCriticalityList;
    private boolean validateOnly;
    private boolean userAcceptedAllWarnings;
    private boolean doNotLockRecord;
    private List<NcMultipleWorkOrders> workOrderList;
    private List<NcMultipleReceivers> receiverList;
    private boolean updateWoOperationStep;
    private BigDecimal stepQty;
    private List<GProcessCodes> allNcProcessCodes;
    private List<GDefectCodes> allNcDefectCodes;
    private List<GCauseCodes> allNcCauseCodes;
    private List<GDispCodes> allNcDispCodes;
    private List<GCaCode> allNcCaCodes;
    private List<GPartCriticality> allPartCriticalities;

    private boolean fromNCCopyModal;

    public NonconformanceDTO() {
    }

    public List<TraceableElementDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<TraceableElementDTO> serialMaster) {
        this.serialMaster = serialMaster;
    }

    public List<NcLineDTO> getNcline() {
        return ncline;
    }

    public void setNcline(List<NcLineDTO> ncline) {
        this.ncline = ncline;
    }

    public List<NcSerialCreateDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcSerialCreateDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }

    public NcTypeExtDTO getNcTypeObject() {
        return ncTypeObject;
    }

    public void setNcTypeObject(NcTypeExtDTO ncTypeObject) {
        this.ncTypeObject = ncTypeObject;
    }

    public NcPwadmin getNcPwadminObject() {
        return ncPwadminObject;
    }

    public void setNcPwadminObject(NcPwadmin ncPwadminObject) {
        this.ncPwadminObject = ncPwadminObject;
    }

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    public NcHoldRel getNcHoldRel() {
        return ncHoldRel;
    }

    public void setNcHoldRel(NcHoldRel ncHoldRel) {
        this.ncHoldRel = ncHoldRel;
    }

    public List<GProcessCodes> getProcessCodes() {
        return processCodes;
    }

    public void setProcessCodes(List<GProcessCodes> processCodes) {
        this.processCodes = processCodes;
    }

    public List<GCauseCodes> getNcCauseCodes() {
        return ncCauseCodes;
    }

    public void setNcCauseCodes(List<GCauseCodes> ncCauseCodes) {
        this.ncCauseCodes = ncCauseCodes;
    }

    public List<NclineC> getNclinesCaCo() {
        return nclinesCaCo;
    }

    public void setNclinesCaCo(List<NclineC> nclinesCaCo) {
        this.nclinesCaCo = nclinesCaCo;
    }

    public List<NcTaskPlan> getNcTaskPlan() {
        return ncTaskPlan;
    }

    public void setNcTaskPlan(List<NcTaskPlan> ncTaskPlan) {
        this.ncTaskPlan = ncTaskPlan;
    }

    public List<NclineCls> getNclinesCls() {
        return nclinesCls;
    }

    public void setNclinesCls(List<NclineCls> nclinesCls) {
        this.nclinesCls = nclinesCls;
    }

    public List<GDefectLocation> getNcDefectLocation() {
        return ncDefectLocation;
    }

    public void setNcDefectLocation(List<GDefectLocation> ncDefectLocation) {
        this.ncDefectLocation = ncDefectLocation;
    }

    public List<GDefectCodes> getNcDefectCodes() {
        return ncDefectCodes;
    }

    public void setNcDefectCodes(List<GDefectCodes> ncDefectCodes) {
        this.ncDefectCodes = ncDefectCodes;
    }

    public List<GDispCodes> getNcPreDispCodes() {
        return ncPreDispCodes;
    }

    public List<Ncline> getNclines() {
        return nclines;
    }

    public void setNclines(List<Ncline> nclines) {
        this.nclines = nclines;
    }

    public void setNcPreDispCodes(List<GDispCodes> ncPreDispCodes) {
        this.ncPreDispCodes = ncPreDispCodes;
    }

    public List<String> getSubtierSuppliers() {
        return subtierSuppliers;
    }

    public void setSubtierSuppliers(List<String> subtierSuppliers) {
        this.subtierSuppliers = subtierSuppliers;
    }

    public List<GCaCode> getNcCaCodes() {
        return ncCaCodes;
    }

    public void setNcCaCodes(List<GCaCode> ncCaCodes) {
        this.ncCaCodes = ncCaCodes;
    }

    public List<NcTaskCode> getNcTaskCodeList() {
        return ncTaskCodeList;
    }

    public void setNcTaskCodeList(List<NcTaskCode> ncTaskCodeList) {
        this.ncTaskCodeList = ncTaskCodeList;
    }

    public boolean isRecordAlreadyLocked() {
        return recordAlreadyLocked;
    }

    public void setRecordAlreadyLocked(boolean recordAlreadyLocked) {
        this.recordAlreadyLocked = recordAlreadyLocked;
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

    public boolean isDoNotLockRecord() {
        return doNotLockRecord;
    }

    public void setDoNotLockRecord(boolean doNotLockRecord) {
        this.doNotLockRecord = doNotLockRecord;
    }

    public List<NclineD> getNclinesD() {
        return nclinesD;
    }

    public void setNclinesD(List<NclineD> nclinesD) {
        this.nclinesD = nclinesD;
    }

    public List<NcLineDDTO> getViewLetterList() {
        return viewLetterList;
    }

    public void setViewLetterList(List<NcLineDDTO> viewLetterList) {
        this.viewLetterList = viewLetterList;
    }

    public List<NcMultipleWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<NcMultipleWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public List<NcMultipleReceivers> getReceiverList() {
        return receiverList;
    }

    public void setReceiverList(List<NcMultipleReceivers> receiverList) {
        this.receiverList = receiverList;
    }

    public boolean isUpdateWoOperationStep() {
        return updateWoOperationStep;
    }

    public void setUpdateWoOperationStep(boolean updateWoOperationStep) {
        this.updateWoOperationStep = updateWoOperationStep;
    }

    public BigDecimal getStepQty() {
        return stepQty;
    }

    public void setStepQty(BigDecimal stepQty) {
        this.stepQty = stepQty;
    }

    public List<GProcessCodes> getAllNcProcessCodes() {
        return allNcProcessCodes;
    }

    public void setAllNcProcessCodes(List<GProcessCodes> allNcProcessCodes) {
        this.allNcProcessCodes = allNcProcessCodes;
    }

    public List<GDefectCodes> getAllNcDefectCodes() {
        return allNcDefectCodes;
    }

    public void setAllNcDefectCodes(List<GDefectCodes> allNcDefectCodes) {
        this.allNcDefectCodes = allNcDefectCodes;
    }

    public List<GCauseCodes> getAllNcCauseCodes() {
        return allNcCauseCodes;
    }

    public void setAllNcCauseCodes(List<GCauseCodes> allNcCauseCodes) {
        this.allNcCauseCodes = allNcCauseCodes;
    }

    public List<GDispCodes> getAllNcDispCodes() {
        return allNcDispCodes;
    }

    public void setAllNcDispCodes(List<GDispCodes> allNcDispCodes) {
        this.allNcDispCodes = allNcDispCodes;
    }

    public List<GCaCode> getAllNcCaCodes() {
        return allNcCaCodes;
    }

    public void setAllNcCaCodes(List<GCaCode> allNcCaCodes) {
        this.allNcCaCodes = allNcCaCodes;
    }

    public List<GPartCriticality> getAllPartCriticalities() {
        return allPartCriticalities;
    }

    public void setAllPartCriticalities(List<GPartCriticality> allPartCriticalities) {
        this.allPartCriticalities = allPartCriticalities;
    }

    public boolean isFromNCCopyModal() {
        return fromNCCopyModal;
    }

    public void setFromNCCopyModal(boolean fromNCCopyModal) {
        this.fromNCCopyModal = fromNCCopyModal;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if(this.getBusinessUnit() == null) {
            String message = "Nonconformance request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return super.toString(); //To change body of generated methods, choose Tools | Templates.
    }

}
