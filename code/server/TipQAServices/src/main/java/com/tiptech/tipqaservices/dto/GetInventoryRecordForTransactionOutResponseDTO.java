// LINT_TAG 37D147D3107D1389CA3CB898668658ED7939E2D399F5F74BA71F472DAF8010F7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import java.util.List;

public class GetInventoryRecordForTransactionOutResponseDTO extends BaseRequestDTO {

    private List<IMInventoryTransactionRecordDTO> inventoryList;
    private List<Long> transactionSnList;
    private String errorValue;
    private boolean takeConfirmation;
    private String inventoryStatus;
    private String allocationStatus;
    private String workOrder;
    private String locationCode;
    private String toolNum;
    private String containerTransacCB;
    private List<MaterialExpirSupOverride> materialExpirSupOverrides;

    public GetInventoryRecordForTransactionOutResponseDTO() {
    }

    public List<IMInventoryTransactionRecordDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<IMInventoryTransactionRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public String getErrorValue() {
        return errorValue;
    }

    public void setErrorValue(String errorValue) {
        this.errorValue = errorValue;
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

    public List<MaterialExpirSupOverride> getMaterialExpirSupOverrides() {
        return materialExpirSupOverrides;
    }

    public void setMaterialExpirSupOverrides(List<MaterialExpirSupOverride> materialExpirSupOverrides) {
        this.materialExpirSupOverrides = materialExpirSupOverrides;
    }
    
}
