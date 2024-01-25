// LINT_TAG 697736086D0421D90439E5C30D9D18F7E27812BC46ECCA9FFD726C92FBA0D0C5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationStepBatchDTO;

import java.util.List;

public class ApplyCustomElementChangesToAllBatchInAGroupRequestDTO extends BaseRequestDTO {
    private List<SnCustomElementDataDTO> customElementsData;
    private String loginId;
    private String operationCode;
    private String businessUnit;
    private String screenName;
    private boolean customDataEdited;
    private boolean workOrderSerializable;
    private List<OperationStepBatchDTO> groupRecordDtos;
    private long operationTimeLapseDataPk;
    private String opCollectionBatchNumber;
    private long gOperationPk;
    private long workCenter;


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

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public boolean isCustomDataEdited() {
        return customDataEdited;
    }

    public void setCustomDataEdited(boolean customDataEdited) {
        this.customDataEdited = customDataEdited;
    }

    public boolean isWorkOrderSerializable() {
        return workOrderSerializable;
    }

    public void setWorkOrderSerializable(boolean workOrderSerializable) {
        this.workOrderSerializable = workOrderSerializable;
    }

    public List<OperationStepBatchDTO> getGroupRecordDtos() {
        return groupRecordDtos;
    }

    public void setGroupRecordDtos(List<OperationStepBatchDTO> groupRecordDtos) {
        this.groupRecordDtos = groupRecordDtos;
    }

    public long getOperationTimeLapseDataPk() {
        return operationTimeLapseDataPk;
    }

    public void setOperationTimeLapseDataPk(long operationTimeLapseDataPk) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
    }

    public String getOpCollectionBatchNumber() {
        return opCollectionBatchNumber;
    }

    public void setOpCollectionBatchNumber(String opCollectionBatchNumber) {
        this.opCollectionBatchNumber = opCollectionBatchNumber;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(long workCenter) {
        this.workCenter = workCenter;
    }
}
