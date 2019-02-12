// LINT_TAG A5EF0C18F00B68FD5D06623B371AD85619AED2B38D9855230E7E04189AF25CF9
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
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * author: mwi
 */
public class PurchasingDetailListRequestDTO {

    private String poNumber;
    private Long poLine;
    private String partNumber;
    private String altPartNumber;
    private String mfgPartNumber;
    private String supplierPartNumber;
    private List<String> supplier;
    private String siteCode;
    private String partFamily;
    private String partCriticalityCode;
    private String commodityCode;
    private String partGroup;
    private String routeCode;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateScheduled;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateOriginallyPromised;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateProcessed;
    private String poLineStatus;
    private String inspRequired;
    private String planningStatus;
    private String purchaseType;
    private String contractHeader;
    private Long contractLineItem;
    private String priorityRating;
    private String transactionStatus;
    private String rStatus;
    private String businessUnit;
    private String masterBusinessUnit;
    private String loginId;
    private Long releaseNumber;
    private Long shipmentNumber;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateMrpNeeded;
    private boolean internalUser;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean manageSupplierBySiteCode;
    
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getAltPartNumber() {
        return altPartNumber;
    }

    public void setAltPartNumber(String altPartNumber) {
        this.altPartNumber = altPartNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public List<String> getSupplier() {
        return supplier;
    }

    public void setSupplier(List<String> supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Date getDateScheduled() {
        return dateScheduled;
    }

    public void setDateScheduled(Date dateScheduled) {
        this.dateScheduled = dateScheduled;
    }

    public Date getDateOriginallyPromised() {
        return dateOriginallyPromised;
    }

    public void setDateOriginallyPromised(Date dateOrginallyPromised) {
        this.dateOriginallyPromised = dateOrginallyPromised;
    }

    public Date getDateProcessed() {
        return dateProcessed;
    }

    public void setDateProcessed(Date dateProcessed) {
        this.dateProcessed = dateProcessed;
    }

    public String getPoLineStatus() {
        return poLineStatus;
    }

    public void setPoLineStatus(String poLineStatus) {
        this.poLineStatus = poLineStatus;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getPlanningStatus() {
        return planningStatus;
    }

    public void setPlanningStatus(String planningStatus) {
        this.planningStatus = planningStatus;
    }

    public String getPurchaseType() {
        return purchaseType;
    }

    public void setPurchaseType(String purchaseType) {
        this.purchaseType = purchaseType;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public Long getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(Long contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getTransactionStatus() {
        return transactionStatus;
    }

    public void setTransactionStatus(String transactionStatus) {
        this.transactionStatus = transactionStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getReleaseNumber() {
        return releaseNumber;
    }

    public void setReleaseNumber(Long releaseNumber) {
        this.releaseNumber = releaseNumber;
    }

    public Long getShipmentNumber() {
        return shipmentNumber;
    }

    public void setShipmentNumber(Long shipmentNumber) {
        this.shipmentNumber = shipmentNumber;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public boolean isInternalUser() {
        return internalUser;
    }

    public void setInternalUser(boolean internalUser) {
        this.internalUser = internalUser;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public boolean isManageSupplierBySiteCode() {
        return manageSupplierBySiteCode;
    }

    public void setManageSupplierBySiteCode(boolean manageSupplierBySiteCode) {
        this.manageSupplierBySiteCode = manageSupplierBySiteCode;
    }
     
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Purchasing Detail List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "PurchasingDetailListRequestDTO{" + "poNumber=" + poNumber + ", poLine=" + poLine + ", partNumber=" + partNumber + ", altPartNumber=" + altPartNumber + ", mfgPartNumber=" + mfgPartNumber + ", supplierPartNumber=" + supplierPartNumber + ", supplier=" + supplier + ", siteCode=" + siteCode + ", partFamily=" + partFamily + ", partCriticalityCode=" + partCriticalityCode + ", commodityCode=" + commodityCode + ", partGroup=" + partGroup + ", routeCode=" + routeCode + ", dateScheduled=" + dateScheduled + ", dateOriginallyPromised=" + dateOriginallyPromised + ", dateProcessed=" + dateProcessed + ", poLineStatus=" + poLineStatus + ", inspRequired=" + inspRequired + ", planningStatus=" + planningStatus + ", purchaseType=" + purchaseType + ", contractHeader=" + contractHeader + ", contractLineItem=" + contractLineItem + ", priorityRating=" + priorityRating + ", transactionStatus=" + transactionStatus + ", rStatus=" + rStatus + ", businessUnit=" + businessUnit + ", masterBusinessUnit=" + masterBusinessUnit + ", loginId=" + loginId + ", releaseNumber=" + releaseNumber + ", shipmentNumber=" + shipmentNumber + ", dateMrpNeeded=" + dateMrpNeeded + ", internalUser=" + internalUser + ", supplierSiteCodeMap=" + supplierSiteCodeMap + ", manageSupplierBySiteCode=" + manageSupplierBySiteCode + '}';
    }
    
    
}
