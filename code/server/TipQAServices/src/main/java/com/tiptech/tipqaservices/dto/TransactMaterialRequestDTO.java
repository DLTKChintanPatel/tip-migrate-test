package com.tiptech.tipqaservices.dto;// LINT_TAG 91A8CF8AF21FE48AF58D179288A2263CB6A1FF7A1D93FD18EA193027EA32A40B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author selva
 */
public class TransactMaterialRequestDTO extends BaseRequestDTO {

    private TCMInventorySaveOrUpdateRequestDTO inventorySaveUpdate;
    private UpdateLotTransactionRecordRequestDTO updateLotTransaction;
    private TraceableConfigurationUpdateLowerLevelRequestDTO updateLowerLevel;
    private OutboundRecordCreationNonTcmReqDTO outboundRecord;
    private UpdateGWorkOrdersPickListRequestDTO updateGWorkOrdersPickList;

    public TransactMaterialRequestDTO(){

    }
    public TransactMaterialRequestDTO(TCMInventorySaveOrUpdateRequestDTO inventorySaveUpdate, TraceableConfigurationUpdateLowerLevelRequestDTO updateLowerLevel, UpdateGWorkOrdersPickListRequestDTO updateGWorkOrdersPickList, UpdateLotTransactionRecordRequestDTO updateLotTransaction, OutboundRecordCreationNonTcmReqDTO outboundRecord) {
        this.inventorySaveUpdate = inventorySaveUpdate;
        this.updateLotTransaction = updateLotTransaction;
        this.updateGWorkOrdersPickList = updateGWorkOrdersPickList;
        this.updateLowerLevel = updateLowerLevel;
        this.outboundRecord = outboundRecord;
    }

    public TCMInventorySaveOrUpdateRequestDTO getInventorySaveUpdate() {
        return inventorySaveUpdate;
    }
    public UpdateLotTransactionRecordRequestDTO getUpdateLotTransaction() {
        return updateLotTransaction;
    }
    public TraceableConfigurationUpdateLowerLevelRequestDTO getUpdateLowerLevel() {
        return updateLowerLevel;
    }

    public UpdateGWorkOrdersPickListRequestDTO getUpdateGWorkOrdersPickList() {
        return updateGWorkOrdersPickList;
    }

    public OutboundRecordCreationNonTcmReqDTO getOutboundRecord() {
        return outboundRecord;
    }

    public void setInventorySaveUpdate(TCMInventorySaveOrUpdateRequestDTO inventorySaveUpdate) {
        this.inventorySaveUpdate = inventorySaveUpdate;
    }
    public void setUpdateLotTransaction(UpdateLotTransactionRecordRequestDTO updateLotTransaction) {
        this.updateLotTransaction = updateLotTransaction;
    }

    public void setUpdateGWorkOrdersPickList(UpdateGWorkOrdersPickListRequestDTO updateGWorkOrdersPickList) {
        this.updateGWorkOrdersPickList = updateGWorkOrdersPickList;
    }

    public void setUpdateLowerLevel(TraceableConfigurationUpdateLowerLevelRequestDTO updateLowerLevel) {
        this.updateLowerLevel = updateLowerLevel;
    }

    public void setOutboundRecord(OutboundRecordCreationNonTcmReqDTO outboundRecord) {
        this.outboundRecord = outboundRecord;
    }
}
