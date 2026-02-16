// LINT_TAG 8ABDE8FA3FCFFB2C18024E61D68C12BF537D1C7DF42F3005FAE8766FC363EA6E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SfeBatchRecordsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class CustomElementSaveRequestDto extends BaseDTO {
    
    private List<SnCustomElementDataDTO> customElementsData;
    private String loginId;
    private long moduleSn;
    private String workOrder;
    private String workCenter;
    private String operationCode;
    private long stepOrder;
    private String operationStatus;
    private String partNumber;
    private String moduleType;
    private String businessUnit;
    private long moduleFk;
    private long moduleRev;
    private String screenName;
    private SfeBatchRecordsDTO batchRecordDTO;
    private boolean customDataEdited;
    private boolean workOrderSerializable;
    private SfeWorkOrderGroups groupRecord;
    private String batchNumber;

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public boolean isWorkOrderSerializable() {
        return workOrderSerializable;
    }

    public void setWorkOrderSerializable(boolean workOrderSerializable) {
        this.workOrderSerializable = workOrderSerializable;
    }


    public SfeBatchRecordsDTO getBatchRecordDTO() {
        return batchRecordDTO;
    }

    public void setBatchRecordDTO(SfeBatchRecordsDTO batchRecordDTO) {
        this.batchRecordDTO = batchRecordDTO;
    }

    public boolean isCustomDataEdited() {
        return customDataEdited;
    }

    public void setCustomDataEdited(boolean customDataEdited) {
        this.customDataEdited = customDataEdited;
    }
    
    public List<SnCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SnCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }
    
    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getModuleFk() {
        return moduleFk;
    }

    public void setModuleFk(long moduleFk) {
        this.moduleFk = moduleFk;
    }

    public long getModuleRev() {
        return moduleRev;
    }

    public void setModuleRev(long moduleRev) {
        this.moduleRev = moduleRev;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }


    public SfeWorkOrderGroups getGroupRecord() {
        return groupRecord;
    }

    public void setGroupRecord(SfeWorkOrderGroups groupRecord) {
        this.groupRecord = groupRecord;
    }


    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleSn()== 0 && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Custom Element save data request expects a value for the following : \nReceived the values :"
                    +"\nmoduleSn : " + this.getModuleSn()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }
    
}
