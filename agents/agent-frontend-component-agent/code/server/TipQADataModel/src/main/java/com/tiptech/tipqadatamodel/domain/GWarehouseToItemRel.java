// LINT_TAG B3E504336301ECE1777305D17C2B65222964695F9B511E6598024FDBD7C65C39

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GWarehouseToItemRel extends DomainBase {
    private GWarehouseToItemRelId gWarehouseToItemRelId;
    private String partNumber;
    private String businessUnit;
    private String warehouse;
    private String itemType;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByTraceCode;
    private String traceByHeatCode;
    private String traceByShelfLife;
    private Long shelfLife;
    private String rStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String hostOrganization;
    
    public GWarehouseToItemRel() {
        this.gWarehouseToItemRelId = new GWarehouseToItemRelId();
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gWarehouseToItemRelId.setBusinessUnit(businessUnit);
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
        this.gWarehouseToItemRelId.setPartNumber(partNumber);
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
        this.gWarehouseToItemRelId.setWarehouse(warehouse);
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public Long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(Long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    public GWarehouseToItemRelId getgWarehouseToItemRelId() {
        return gWarehouseToItemRelId;
    }

    public void setgWarehouseToItemRelId(GWarehouseToItemRelId gWarehouseToItemRelId) {
        this.gWarehouseToItemRelId = gWarehouseToItemRelId;
        this.partNumber = this.gWarehouseToItemRelId.getPartNumber();
        this.businessUnit = this.gWarehouseToItemRelId.getBusinessUnit();
        this.warehouse = this.gWarehouseToItemRelId.getWarehouse();
    }
}
