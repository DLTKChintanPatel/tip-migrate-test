// LINT_TAG 2A488DFE09F0EF81E177D93076F9B833EB97D0CF71F260D78C91F143AF1F34DC
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class RiMaintainLocByInspDTO  extends DomainBase {

    private String receiverNum;
    private String poNumber;
    private String location;
    private String partNumber;
    private String supplier;
    private String supplierName;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    private String siteCode;
    private long risn;
    private String businessUnit;
    private String wdsProject;
    private String warehouse;
    private String factoryCode;

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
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

    @Override
    public String toString() {
        return "RiMaintainLocByInspDTO{" + "receiverNum=" + receiverNum + ", poNumber=" + poNumber + ", location=" + location + ", partNumber=" + partNumber + ", supplier=" + supplier + ", supplierName=" + supplierName + ", dateRec=" + dateRec + ", siteCode=" + siteCode + ", risn=" + risn + ", businessUnit=" + businessUnit + ", wdsProject=" + wdsProject + ", warehouse=" + warehouse + ", factoryCode=" + factoryCode + '}';
    }
    
}


