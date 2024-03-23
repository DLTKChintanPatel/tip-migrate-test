// LINT_TAG 286894EE9C6B68BCC1964E6C32DCFB56A28FD1E0C564CF35E59EFC01375FAC32
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class InspectionPlanRequestDTO extends BaseRequestDTO {
    private String partNumber;
    private String partRev;
    private String poNumber;
    private Long poLine;
    private String supplier;
    private String siteCode;
    private String commodity;
    private String partGroup;
    private String manufacturer;
    private String customer;
    private String warehouse;
    
    private String firstarticle;
    private String lotByLot;
    private String periodicInsp;
    private String engineering;
    private String sourceInsp;
    private String appliesToCertify;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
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

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }

    public String getLotByLot() {
        return lotByLot;
    }

    public void setLotByLot(String lotByLot) {
        this.lotByLot = lotByLot;
    }

    public String getPeriodicInsp() {
        return periodicInsp;
    }

    public void setPeriodicInsp(String periodicInsp) {
        this.periodicInsp = periodicInsp;
    }

    public String getEngineering() {
        return engineering;
    }

    public void setEngineering(String engineering) {
        this.engineering = engineering;
    }

    public String getSourceInsp() {
        return sourceInsp;
    }

    public void setSourceInsp(String sourceInsp) {
        this.sourceInsp = sourceInsp;
    }

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    @Override
    public String toString() {
        return "InspectionPlanRequestDTO{" +
                "partNumber='" + partNumber + '\'' +
                ", partRev='" + partRev + '\'' +
                ", poNumber='" + poNumber + '\'' +
                ", poLine=" + poLine +
                ", supplier='" + supplier + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", commodity='" + commodity + '\'' +
                ", partGroup='" + partGroup + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", customer='" + customer + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", firstarticle='" + firstarticle + '\'' +
                ", lotByLot='" + lotByLot + '\'' +
                ", periodicInsp='" + periodicInsp + '\'' +
                ", engineering='" + engineering + '\'' +
                ", sourceInsp='" + sourceInsp + '\'' +
                ", appliesToCertify='" + appliesToCertify + '\'' +
                '}';
    }
}
