/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;

/**
 *
 * @author lgh
 */
public class BaseNonconformanceDTO extends BaseDTO {
    protected long ncsn;
    protected String ncnumber;
    protected String businessUnit;
    private String whoModified;
    protected String ncType;
    protected long ncTypeRev;
    protected String ncStatus;
    protected String modLinkFrom;
    protected long modLinkSn;
    protected long revision;
    protected String partNumber;
    protected String partRev;
    protected String orderNum;
    protected String operationCode;
    protected String stepOrder;
    protected String stepOrderSub;
    protected String drawingRev;
    protected String drawingNumber;
    protected long lotQty;
    protected long qtyInsp;
    protected long qtyNc;
    protected boolean seralized;
    protected String factoryCode;
    protected String location;
    protected String programCode;
    protected String partCriticalityCode;
    protected String supplierPart;
    protected String buyer;
    protected String summary;
    protected String customerNum;
    protected String commodity;
    protected String contract;
    protected String project;
    protected String priority;
    protected BigDecimal partCost;
    protected String factory;
    protected String workCenter;
    protected boolean lotControlled;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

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

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(String stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public long getLotQty() {
        return lotQty;
    }

    public void setLotQty(long lotQty) {
        this.lotQty = lotQty;
    }

    public long getQtyInsp() {
        return qtyInsp;
    }

    public void setQtyInsp(long qtyInsp) {
        this.qtyInsp = qtyInsp;
    }

    public long getQtyNc() {
        return qtyNc;
    }

    public void setQtyNc(long qtyNc) {
        this.qtyNc = qtyNc;
    }

    public boolean isSeralized() {
        return seralized;
    }

    public void setSeralized(boolean seralized) {
        this.seralized = seralized;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getSupplierPart() {
        return supplierPart;
    }

    public void setSupplierPart(String supplierPart) {
        this.supplierPart = supplierPart;
    }

    public String getBuyer() {
        return buyer;
    }

    public void setBuyer(String buyer) {
        this.buyer = buyer;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getCustomerNum() {
        return customerNum;
    }

    public void setCustomerNum(String customerNum) {
        this.customerNum = customerNum;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public BigDecimal getPartCost() {
        return partCost;
    }

    public void setPartCost(BigDecimal partCost) {
        this.partCost = partCost;
    }

    public String getFactory() {
        return factory;
    }

    public void setFactory(String factory) {
        this.factory = factory;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public boolean isLotControlled() {
        return lotControlled;
    }

    public void setLotControlled(boolean lotControlled) {
        this.lotControlled = lotControlled;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
}
