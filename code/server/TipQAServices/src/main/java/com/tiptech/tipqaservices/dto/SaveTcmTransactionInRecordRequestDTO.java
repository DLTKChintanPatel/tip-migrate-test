// LINT_TAG 473749837E3EB8D0A271F082D230F81A14B7AC9430CE643855F59364EE458C8D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import java.util.List;

public class SaveTcmTransactionInRecordRequestDTO extends BaseRequestDTO {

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
    private String transactionType;
    private String storageType;
    private List<MaterialExpirSupOverride> materialExpirSupOverrides;
    private String loginId;
    private boolean validateAssetNumber;
    private String stockRoomLocation;
    private boolean fromAPI;
    private GetInventoryRecordForTransactionOutResponseDTO transactionOutDTO;
    private Boolean isCreatingInventory;

    public SaveTcmTransactionInRecordRequestDTO() {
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

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getStorageType() {
        return storageType;
    }

    public void setStorageType(String storageType) {
        this.storageType = storageType;
    }

    public List<MaterialExpirSupOverride> getMaterialExpirSupOverrides() {
        return materialExpirSupOverrides;
    }

    public void setMaterialExpirSupOverrides(List<MaterialExpirSupOverride> materialExpirSupOverrides) {
        this.materialExpirSupOverrides = materialExpirSupOverrides;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isValidateAssetNumber() {
        return validateAssetNumber;
    }

    public void setValidateAssetNumber(boolean validateAssetNumber) {
        this.validateAssetNumber = validateAssetNumber;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public boolean isFromAPI() {
        return fromAPI;
    }

    public void setFromAPI(boolean fromAPI) {
        this.fromAPI = fromAPI;
    }

    public GetInventoryRecordForTransactionOutResponseDTO getTransactionOutDTO() {
        return transactionOutDTO;
    }

    public void setTransactionOutDTO(GetInventoryRecordForTransactionOutResponseDTO transactionOutDTO) {
        this.transactionOutDTO = transactionOutDTO;
    }
    public Boolean getCreatingInventory() { return isCreatingInventory; }

    public void setCreatingInventory(Boolean creatingInventory) { isCreatingInventory = creatingInventory; }
}
