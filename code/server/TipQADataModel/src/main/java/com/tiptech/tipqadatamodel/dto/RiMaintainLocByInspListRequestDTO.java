// LINT_TAG BB5D69C5119B182C1F12A70BD0BBD99F9E86BD92BF99E96E99B6CC66F1A46A23
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class RiMaintainLocByInspListRequestDTO extends BaseRequestDTO {
    String receiverNum;
    String partNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateRecFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateRecTo;
    String supplier;
    String siteCode;
    String poNumber;
    String location;
    String warehouse;
    String factoryCode;
    Long risn;

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getDateRecFrom() {
        return dateRecFrom;
    }

    public void setDateRecFrom(Date dateRecFrom) {
        this.dateRecFrom = dateRecFrom;
    }

    public Date getDateRecTo() {
        return dateRecTo;
    }

    public void setDateRecTo(Date dateRecTo) {
        this.dateRecTo = dateRecTo;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    @Override
    public String toString() {
        return "RiMaintainLocByInspListRequestDTO{" + "receiverNum=" + receiverNum + ", partNumber=" + partNumber + ", dateRecFrom=" + dateRecFrom + ", dateRecTo=" + dateRecTo + ", supplier=" + supplier + ", siteCode=" + siteCode + ", poNumber=" + poNumber + ", location=" + location + ", warehouse=" + warehouse + ", factoryCode=" + factoryCode + ", risn=" + risn + '}';
    }
    
}
