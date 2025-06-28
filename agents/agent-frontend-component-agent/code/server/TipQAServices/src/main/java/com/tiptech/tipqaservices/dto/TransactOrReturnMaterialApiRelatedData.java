package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class TransactOrReturnMaterialApiRelatedData {
    TransactOrReturnMaterialRequestDTO requestDTO;
    GBusinessUnit businessUnit;
    TcmInventory tcmInventory;
    GLotTransactions gLotTransactions;
    GSnTransactions gSnTransactions;
    GWorkOrders workOrders;
    List<LowerLevelResponseDTO> lowerLevelConfigurations;
    List<LowerLevelResponseDTO> matchingLowerLevels;
    BigDecimal totalIssuedQuantity;
    boolean sendTransactionEmailNotification;
    TCMAllocationStatus allocationStatusObj;
    SnUpperLevel upperLevel;

    public TransactOrReturnMaterialRequestDTO getRequestDTO() {
        return requestDTO;
    }

    public void setRequestDTO(TransactOrReturnMaterialRequestDTO requestDTO) {
        this.requestDTO = requestDTO;
    }

    public GBusinessUnit getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(GBusinessUnit businessUnit) {
        this.businessUnit = businessUnit;
    }

    public TcmInventory getTcmInventory() {
        return tcmInventory;
    }

    public void setTcmInventory(TcmInventory tcmInventory) {
        this.tcmInventory = tcmInventory;
    }

    public GLotTransactions getgLotTransactions() {
        return gLotTransactions;
    }

    public void setgLotTransactions(GLotTransactions gLotTransactions) {
        this.gLotTransactions = gLotTransactions;
    }

    public GSnTransactions getgSnTransactions() {
        return gSnTransactions;
    }

    public void setgSnTransactions(GSnTransactions gSnTransactions) {
        this.gSnTransactions = gSnTransactions;
    }

    public GWorkOrders getWorkOrders() {
        return workOrders;
    }

    public void setWorkOrders(GWorkOrders workOrders) {
        this.workOrders = workOrders;
    }

    public List<LowerLevelResponseDTO> getLowerLevelConfigurations() {
        return lowerLevelConfigurations;
    }

    public void setLowerLevelConfigurations(List<LowerLevelResponseDTO> lowerLevelConfigurations) {
        this.lowerLevelConfigurations = lowerLevelConfigurations;
    }

    public List<LowerLevelResponseDTO> getMatchingLowerLevels() {
        return matchingLowerLevels;
    }

    public void setMatchingLowerLevels(List<LowerLevelResponseDTO> matchingLowerLevels) {
        this.matchingLowerLevels = matchingLowerLevels;
    }

    public BigDecimal getTotalIssuedQuantity() {
        return totalIssuedQuantity;
    }

    public void setTotalIssuedQuantity(BigDecimal totalIssuedQuantity) {
        this.totalIssuedQuantity = totalIssuedQuantity;
    }

    public boolean transactRecordFound() {
        return gLotTransactions != null || gSnTransactions != null;
    }

    public String getTransactLotCode() {
        return gLotTransactions != null ? gLotTransactions.getLotNumber() : gSnTransactions != null ? gSnTransactions.getLotNumber() : null;
    }

    public String getTransactSerialNumber() {
        return gSnTransactions != null ? gSnTransactions.getSerialnum() : null;
    }

    public BigDecimal getTransactQty() {
        return gLotTransactions != null ? gLotTransactions.getTransactionQuantity() : gSnTransactions != null ?
                gSnTransactions.getTransactionQuantity() : null;
    }

    public Date getTransactExpirationDate() {
        return gLotTransactions != null ? gLotTransactions.getExpirationDate() : null;
    }

    public String getTransactPartRevision() {
        return gLotTransactions != null ? gLotTransactions.getPartRevision() : gSnTransactions != null ? gSnTransactions.getPartRevision() : null;
    }

    public String getTransactLocatorId() {
        return gLotTransactions != null ? gLotTransactions.getLocatorId() : gSnTransactions != null ? gSnTransactions.getLocatorId() : null;
    }

    public String getTransactHostMrpType() {
        return gLotTransactions != null ? gLotTransactions.getHostMrpType() : gSnTransactions != null ? gSnTransactions.getHostMrpType() : null;
    }

    public boolean isSendTransactionEmailNotification() {
        return sendTransactionEmailNotification;
    }

    public void setSendTransactionEmailNotification(boolean sendTransactionEmailNotification) {
        this.sendTransactionEmailNotification = sendTransactionEmailNotification;
    }

    public TCMAllocationStatus getAllocationStatusObj() {
        return allocationStatusObj;
    }

    public void setAllocationStatusObj(TCMAllocationStatus allocationStatusObj) {
        this.allocationStatusObj = allocationStatusObj;
    }

    public SnUpperLevel getUpperLevel() {
        return upperLevel;
    }

    public void setUpperLevel(SnUpperLevel upperLevel) {
        this.upperLevel = upperLevel;
    }
}
