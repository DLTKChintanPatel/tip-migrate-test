// LINT_TAG 6A1F4BC8DD42836345BA820AFB9965A4A8CAB9344B488719A0C32C051EF88A87
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import java.util.List;

public class GetInventoryRecordForTransactionOutResponseDTO extends BaseRequestDTO {

    private List<IMInventoryTransactionRecordDTO> inventoryList;
    private List<Long> transactionSnList;
    private List<Long> transactionPkList;
    private boolean takeConfirmation;
    private String inventoryStatus;
    private String allocationStatus;
    private String workOrder;
    private String locationCode;
    private String toolNum;
    private String containerTransacCB;
    private String loginId;
    private String transactionType;
    
    //Extra fields for each validation warning of inventory records during Transaction In/Out
    private IMInventoryTransactionRecordDTO inventoryRecord;
    private boolean dependsOnNextWarning;

    public GetInventoryRecordForTransactionOutResponseDTO() {
    }

    public GetInventoryRecordForTransactionOutResponseDTO(boolean takeConfirmation, IMInventoryTransactionRecordDTO inventoryRecord, String message) {
        this.takeConfirmation = takeConfirmation;
        this.inventoryRecord = inventoryRecord;
        this.setMessage(message);
    }

    public List<IMInventoryTransactionRecordDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<IMInventoryTransactionRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public boolean isTakeConfirmation() {
        return takeConfirmation;
    }

    public void setTakeConfirmation(boolean takeConfirmation) {
        this.takeConfirmation = takeConfirmation;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public List<Long> getTransactionSnList() {
        return transactionSnList;
    }

    public void setTransactionSnList(List<Long> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }

    public String getContainerTransacCB() {
        return containerTransacCB;
    }

    public void setContainerTransacCB(String containerTransacCB) {
        this.containerTransacCB = containerTransacCB;
    }

    public List<Long> getTransactionPkList() {
        return transactionPkList;
    }

    public void setTransactionPkList(List<Long> transactionPkList) {
        this.transactionPkList = transactionPkList;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public IMInventoryTransactionRecordDTO getInventoryRecord() {
        return inventoryRecord;
    }

    public void setInventoryRecord(IMInventoryTransactionRecordDTO inventoryRecord) {
        this.inventoryRecord = inventoryRecord;
    }

    public boolean isDependsOnNextWarning() {
        return dependsOnNextWarning;
    }

    public void setDependsOnNextWarning(boolean dependsOnNextWarning) {
        this.dependsOnNextWarning = dependsOnNextWarning;
    }
}
