// LINT_TAG FBB298CCF2A5BE58F1F6E16A5E18637D7619916BFDF804E3E6E270A05906CAC9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author sanjatul
 */
public class GtAssetHistoryDTO {
    private Date dateCreatedFrom;
    private Date dateCreatedTo;
    private String toolNum;
    private String location;
    private String workOrder;
    private String checkedInBy;
    private String checkedOutBy;
    private String shipperNumber;
    private Date dateShipperFrom;
    private Date dateShipperTo;
    private String factoryCode;
    private String workCenter;
    private String supplier;
    private String siteCode;
    private String locationCode;
    private String gtype;
    private String stockRoom;
    private Boolean groupBy;
    private String transaction;
    private String project;
    private String businessUnit;
    private String description;
    private Boolean showSqlQuery;
    private Date toAddedDate;
    private boolean isReportTypePDF;


    public Date getToAddedDate() {
        return toAddedDate;
    }

    public void setToAddedDate(Date toAddedDate) {
        this.toAddedDate = toAddedDate;
    }

    public String getProject() {
        return project;
    }

    public Date getDateShipperFrom() {
        return dateShipperFrom;
    }

    public void setDateShipperFrom(Date dateShipperFrom) {
        this.dateShipperFrom = dateShipperFrom;
    }

    public Date getDateShipperTo() {
        return dateShipperTo;
    }

    public void setDateShipperTo(Date dateShipperTo) {
        this.dateShipperTo = dateShipperTo;
    }
    
    public void setProject(String project) {
        this.project = project;
    }

    public Date getDateCreatedFrom() {
        return dateCreatedFrom;
    }

    public void setDateCreatedFrom(Date dateCreatedFrom) {
        this.dateCreatedFrom = dateCreatedFrom;
    }

    public Date getDateCreatedTo() {
        return dateCreatedTo;
    }

    public void setDateCreatedTo(Date dateCreatedTo) {
        this.dateCreatedTo = dateCreatedTo;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getCheckedInBy() {
        return checkedInBy;
    }

    public void setCheckedInBy(String checkedInBy) {
        this.checkedInBy = checkedInBy;
    }

    public String getCheckedOutBy() {
        return checkedOutBy;
    }

    public void setCheckedOutBy(String checkedOutBy) {
        this.checkedOutBy = checkedOutBy;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }
    
    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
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

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public Boolean getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(Boolean groupBy) {
        this.groupBy = groupBy;
    }

    public String getTransaction() {
        return transaction;
    }

    public void setTransaction(String transaction) {
        this.transaction = transaction;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }   

    public Boolean getShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(Boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean isIsReportTypePDF() { return isReportTypePDF; }

    public void setReportTypePDF(boolean reportTypePDF) { isReportTypePDF = reportTypePDF; }
    
}
