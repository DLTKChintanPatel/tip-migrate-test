// LINT_TAG 598EBFB725D5FA6203A38A0D9952930784CC1C5FB033C257CC6E97A1C263102D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtInventoryRequestDTO extends BaseDTO{
     private long gtInventoryPk;
     private String itemNumber;
     private String stockRoom;
     private String gtype;
     private String location;
     private Long reorder;
     private Long qtyOnHand;
     private Date lastActivity;
     private Long reorderQty;
     private String RStatus;
     private String unitOfMeasure;
     private Long commentsMtsn;
     private String businessUnit;
     private Date dateModified;
     private String whoModified;
     private long attachmentGrp;
     private BigDecimal cost;
     private BigDecimal extendedCost;
     private String toolOptions;
     private String outEmployee;
     private String supplier;
     private String siteCode;
     private String stockRoomLocation;
     @JsonSerialize(using=UTCDateSerializer.class)
     @JsonDeserialize(using=UTCDateDeserializer.class)
     private Date dateOfInventory;
     @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateOfInventoryTo;
     private boolean isNew;
     private List<String> itemNumbers;

    public GtInventoryRequestDTO() {
    }

    public GtInventoryRequestDTO(String toolOptions, List<String> itemNumbers) {
        this.toolOptions = toolOptions;
        this.itemNumbers = itemNumbers;
    }

    public Date getDateOfInventoryTo() {
        return dateOfInventoryTo;
    }

    public void setDateOfInventoryTo(Date dateOfInventoryTo) {
        this.dateOfInventoryTo = dateOfInventoryTo;
    }

    public List<String> getItemNumbers() {
        return itemNumbers;
    }

    public void setItemNumbers(List<String> itemNumbers) {
        this.itemNumbers = itemNumbers;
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

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public Date getDateOfInventory() {
        return dateOfInventory;
    }

    public void setDateOfInventory(Date dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public String getToolOptions() {
        return toolOptions;
    }

    public void setToolOptions(String toolOptions) {
        this.toolOptions = toolOptions;
    }
    /**
     * @return the gtInventoryPk
     */
    public long getGtInventoryPk() {
        return gtInventoryPk;
    }

    /**
     * @param gtInventoryPk the gtInventoryPk to set
     */
    public void setGtInventoryPk(long gtInventoryPk) {
        this.gtInventoryPk = gtInventoryPk;
    }

    /**
     * @return the itemNumber
     */
    public String getItemNumber() {
        return itemNumber;
    }

    /**
     * @param itemNumber the itemNumber to set
     */
    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
    }

    /**
     * @return the stockRoom
     */
    public String getStockRoom() {
        return stockRoom;
    }

    /**
     * @param stockRoom the stockRoom to set
     */
    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    /**
     * @return the gtype
     */
    public String getGtype() {
        return gtype;
    }

    /**
     * @param gtype the gtype to set
     */
    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    /**
     * @return the location
     */
    public String getLocation() {
        return location;
    }

    /**
     * @param location the location to set
     */
    public void setLocation(String location) {
        this.location = location;
    }

    /**
     * @return the reorder
     */
    public Long getReorder() {
        return reorder;
    }

    /**
     * @param reorder the reorder to set
     */
    public void setReorder(Long reorder) {
        this.reorder = reorder;
    }

    /**
     * @return the qtyOnHand
     */
    public Long getQtyOnHand() {
        return qtyOnHand;
    }

    /**
     * @param qtyOnHand the qtyOnHand to set
     */
    public void setQtyOnHand(Long qtyOnHand) {
        this.qtyOnHand = qtyOnHand;
    }

    /**
     * @return the lastActivity
     */
    public Date getLastActivity() {
        return lastActivity;
    }

    /**
     * @param lastActivity the lastActivity to set
     */
    public void setLastActivity(Date lastActivity) {
        this.lastActivity = lastActivity;
    }

    /**
     * @return the reorderQty
     */
    public Long getReorderQty() {
        return reorderQty;
    }

    /**
     * @param reorderQty the reorderQty to set
     */
    public void setReorderQty(Long reorderQty) {
        this.reorderQty = reorderQty;
    }

    /**
     * @return the RStatus
     */
    public String getRStatus() {
        return RStatus;
    }

    /**
     * @param RStatus the RStatus to set
     */
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    /**
     * @return the unitOfMeasure
     */
    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    /**
     * @param unitOfMeasure the unitOfMeasure to set
     */
    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    /**
     * @return the commentsMtsn
     */
    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    /**
     * @param commentsMtsn the commentsMtsn to set
     */
    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the dateModified
     */
    public Date getDateModified() {
        return dateModified;
    }

    /**
     * @param dateModified the dateModified to set
     */
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    /**
     * @return the whoModified
     */
    public String getWhoModified() {
        return whoModified;
    }

    /**
     * @param whoModified the whoModified to set
     */
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    /**
     * @return the attachmentGrp
     */
    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    /**
     * @param attachmentGrp the attachmentGrp to set
     */
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    /**
     * @return the cost
     */
    public BigDecimal getCost() {
        return cost;
    }

    /**
     * @param cost the cost to set
     */
    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    /**
     * @return the extendedCost
     */
    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    /**
     * @param extendedCost the extendedCost to set
     */
    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    
}
