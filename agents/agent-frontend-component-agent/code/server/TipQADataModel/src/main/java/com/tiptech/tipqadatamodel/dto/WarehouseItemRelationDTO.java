// LINT_TAG 2A14EC76759F2E3E0213930C692CC0DA133CE9BB45F2D740E483EFAE629DF96F
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class WarehouseItemRelationDTO {
    private String partNumber;
    private String description;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByShelfLife;
    private long shelfLife;
    private String traceByHeatCode;
    private String traceByTraceCode;
    private String traceByDateCode;
    private String itemType;
    private String whoModified;
    private Date dateModified;
    private String RStatus;
    private String businessUnit;
    private String warehouse;

    public WarehouseItemRelationDTO() {
    }

    public WarehouseItemRelationDTO(Object[] element) {
        partNumber = (String) element[0];
        description = (String) element[1];
        traceBySerialNumber = (String) element[2];
        traceByLotCode = (String) element[3];
        traceByShelfLife = (String) element[4];
        Number shelfLifeNum = ((Number) element[5]);
        shelfLife = ((shelfLifeNum != null) ? shelfLifeNum.longValue() : 0L);
        traceByHeatCode = (String) element[6];
        traceByTraceCode = (String) element[7];
        traceByDateCode = (String) element[8];
        itemType = (String) element[9];
        whoModified = (String) element[10];
        dateModified = (Date) element[11];
        RStatus = (String) element[12];
        businessUnit = (String) element[13];
        warehouse = (String) element[14];
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }
    
}
