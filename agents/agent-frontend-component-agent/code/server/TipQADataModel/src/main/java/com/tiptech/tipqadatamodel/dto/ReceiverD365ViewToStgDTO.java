package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.domain.StgReceiver;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

public class ReceiverD365ViewToStgDTO {
    Date lastRan;
    Date hostLastImportDate;
    List<StgReceiver> originalStgReceiverList;
    HashMap<String, StgReceiver> wipReceiverList; // Original Hashmap to Build Stg table.
    HashMap<String, List<JsonNode>> traceabilityInfo; // For traceable. TT product receipt transaction entity. Key Receiver
    HashMap<String, JsonNode> vendorReceipts; // Key receiver Num
    HashMap<String, JsonNode> vendorReceiptsLine; // Key Receiver Num
    HashMap<String, JsonNode> purchaseOrderLineV2; // Key PURCHASEORDERNUMBER
    HashMap<String, JsonNode> purchaseOrderHeaderV2; // Key PURCHASEORDERNUMBER
    HashMap<String, JsonNode> qualityAssociationEntity; // Key Itemid
    HashMap<String, String> purchIdToReceiverKey;
    HashMap<String, String> itemNumberToPurchId;

    public ReceiverD365ViewToStgDTO() {
        traceabilityInfo = new HashMap<>();
        wipReceiverList = new HashMap<>();
        originalStgReceiverList = new ArrayList<>();
        vendorReceipts = new HashMap<>();
        vendorReceiptsLine = new HashMap<>();
        purchaseOrderLineV2 = new HashMap<>();
        purchaseOrderHeaderV2 = new HashMap<>();
        qualityAssociationEntity = new HashMap<>();
        purchIdToReceiverKey = new HashMap<>();
        itemNumberToPurchId= new HashMap<>();
    }

    public HashMap<String, JsonNode> getVendorReceipts() {
        return vendorReceipts;
    }

    public void setVendorReceipts(HashMap<String, JsonNode> vendorReceipts) {
        this.vendorReceipts = vendorReceipts;
    }

    public HashMap<String, JsonNode> getVendorReceiptsLine() {
        return vendorReceiptsLine;
    }

    public void setVendorReceiptsLine(HashMap<String, JsonNode> vendorReceiptsLine) {
        this.vendorReceiptsLine = vendorReceiptsLine;
    }

    public HashMap<String, JsonNode> getPurchaseOrderLineV2() {
        return purchaseOrderLineV2;
    }

    public void setPurchaseOrderLineV2(HashMap<String, JsonNode> purchaseOrderLineV2) {
        this.purchaseOrderLineV2 = purchaseOrderLineV2;
    }

    public HashMap<String, JsonNode> getGetPurchaseOrderHeaderV2() {
        return purchaseOrderHeaderV2;
    }

    public void setGetPurchaseOrderHeaderV2(HashMap<String, JsonNode> getPurchaseOrderHeaderV2) {
        this.purchaseOrderHeaderV2 = getPurchaseOrderHeaderV2;
    }

    public HashMap<String, JsonNode> getQualityAssociationEntity() {
        return qualityAssociationEntity;
    }

    public void setQualityAssociationEntity(HashMap<String, JsonNode> qualityAssociationEntity) {
        this.qualityAssociationEntity = qualityAssociationEntity;
    }

    public HashMap<String, String> getPurchIdToReceiverKey() {
        return purchIdToReceiverKey;
    }

    public void setPurchIdToReceiverKey(HashMap<String, String> purchIdToReceiverKey) {
        this.purchIdToReceiverKey = purchIdToReceiverKey;
    }

    public HashMap<String, String> getItemNumberToPurchId() {
        return itemNumberToPurchId;
    }

    public void setItemNumberToPurchId(HashMap<String, String> itemNumberToPurchId) {
        this.itemNumberToPurchId = itemNumberToPurchId;
    }

    public Date getLastRan() {
        return lastRan;
    }

    public void setLastRan(Date lastRan) {
        this.lastRan = lastRan;
    }

    public HashMap<String, List<JsonNode>> getTraceabilityInfo() {
        return traceabilityInfo;
    }

    public void setTraceabilityInfo(HashMap<String, List<JsonNode>> traceabilityInfo) {
        this.traceabilityInfo = traceabilityInfo;
    }

    public HashMap<String, StgReceiver> getWipReceiverList() {
        return wipReceiverList;
    }

    public void setWipReceiverList(HashMap<String, StgReceiver> wipReceiverList) {
        this.wipReceiverList = wipReceiverList;
    }

    public List<StgReceiver> getOriginalStgReceiverList() {
        return originalStgReceiverList;
    }

    public void setOriginalStgReceiverList(List<StgReceiver> originalStgReceiverList) {
        this.originalStgReceiverList = originalStgReceiverList;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public HashMap<String, JsonNode> getPurchaseOrderHeaderV2() {
        return purchaseOrderHeaderV2;
    }

    public void setPurchaseOrderHeaderV2(HashMap<String, JsonNode> purchaseOrderHeaderV2) {
        this.purchaseOrderHeaderV2 = purchaseOrderHeaderV2;
    }
}
