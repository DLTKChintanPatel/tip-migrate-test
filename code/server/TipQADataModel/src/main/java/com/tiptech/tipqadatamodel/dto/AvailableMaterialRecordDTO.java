// LINT_TAG 2AEAB3528D67869986E947A0E3EC5F84C8F9DB554234438530C2738B41DB8369
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class AvailableMaterialRecordDTO {
    Long gSnTransactionPk;
    Long gProjectTaskPk;
    Long gWorkOrdersPk;
    String wareHouse;
    String partNumber;
    String partDesc;
    String stockRoom;
    String row;
    String rack;
    String bin;
    String lotNumber;
    String serialNumber;
    String planningGroup;
    Long transactionQty;
    String task;
    String project;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    Date expiration;
    
    public AvailableMaterialRecordDTO() {}
    
    public AvailableMaterialRecordDTO(Object[] item) {
        int i = 0;
        this.gSnTransactionPk = ((Number) item[i++]).longValue();
        this.wareHouse = (String) item[i++];
        this.partNumber = (String) item[i++];
        this.partDesc = (String) item[i++];
        this.stockRoom = (String) item[i++];
        this.row = (String) item[i++];
        this.rack = (String) item[i++];
        this.bin = (String) item[i++];
        this.lotNumber = (String) item[i++];
        this.serialNumber = (String) item[i++];
        this.planningGroup = (String) item[i++];
        this.transactionQty = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.expiration = item[i] == null ? null :(Date) item[i];
        ++i;
        this.task = (String) item[i++];
        this.project = (String) item[i++];
        this.gProjectTaskPk = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.gWorkOrdersPk = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
    }

    public Long getgSnTransactionPk() {
        return gSnTransactionPk;
    }

    public void setgSnTransactionPk(Long gSnTransactionPk) {
        this.gSnTransactionPk = gSnTransactionPk;
    }

    public Long getgProjectTaskPk() {
        return gProjectTaskPk;
    }

    public void setgProjectTaskPk(Long gProjectTaskPk) {
        this.gProjectTaskPk = gProjectTaskPk;
    }

    public Long getgWorkOrdersPk() {
        return gWorkOrdersPk;
    }

    public void setgWorkOrdersPk(Long gWorkOrdersPk) {
        this.gWorkOrdersPk = gWorkOrdersPk;
    }

    public String getWareHouse() {
        return wareHouse;
    }

    public void setWareHouse(String wareHouse) {
        this.wareHouse = wareHouse;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getRow() {
        return row;
    }

    public void setRow(String row) {
        this.row = row;
    }

    public String getRack() {
        return rack;
    }

    public void setRack(String rack) {
        this.rack = rack;
    }

    public String getBin() {
        return bin;
    }

    public void setBin(String bin) {
        this.bin = bin;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public Long getTransactionQty() {
        return transactionQty;
    }

    public void setTransactionQty(Long transactionQty) {
        this.transactionQty = transactionQty;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Date getExpiration() {
        return expiration;
    }

    public void setExpiration(Date expiration) {
        this.expiration = expiration;
    }
}