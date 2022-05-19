// LINT_TAG 96D6D6FC1D9C1F0C6263FE4C92013EB426156F4A056787A08F1A85D134A44C85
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

/**
 *
 * @author rs
 */
public class GtPmScheduleDTO extends BaseRequestDTO {
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    private String toolNum;
    private String toolNumDesc;
    private String category;
    private String location;
    private String gtStatusCode;
    private String commRefNum;
    private String workCenter;
    private String locationCode;
    private String gtype;
    private String stockRoom;
    private Boolean useToolFilter;
    private Boolean filterArticle;
    private Boolean filterWeekly;
    private Boolean filterMonthly;
    private Boolean filterQuarterly;
    private Boolean filterSemiAnnual;
    private Boolean filterAnnual;
    private Boolean filterUses;
    private Boolean filterInterval;
    private String reportSelection;
    private String reportOption;
    private String orderBy;
    private boolean isReportTypePDF;

    public GtPmScheduleDTO(Date dateCreatedFrom, Date dateCreatedTo, String toolNum, String toolNumDesc, String category, String location, String gtStatusCode, String commRefNum, String workCenter, String locationCode, String gtype, String stockRoom, Boolean useToolFilter, Boolean filterArticle, Boolean filterWeekly, Boolean filterMonthly, Boolean filterSemiAnnual, Boolean filterAnnual, Boolean filterUses, Boolean filterInterval, String reportSelection, String reportOption, String orderBy) {
        this.dateCreatedFrom = dateCreatedFrom;
        this.dateCreatedTo = dateCreatedTo;
        this.toolNum = toolNum;
        this.toolNumDesc = toolNumDesc;
        this.category = category;
        this.location = location;
        this.gtStatusCode = gtStatusCode;
        this.commRefNum = commRefNum;
        this.workCenter = workCenter;
        this.locationCode = locationCode;
        this.gtype = gtype;
        this.stockRoom = stockRoom;
        this.useToolFilter = useToolFilter;
        this.filterArticle = filterArticle;
        this.filterWeekly = filterWeekly;
        this.filterMonthly = filterMonthly;
        this.filterSemiAnnual = filterSemiAnnual;
        this.filterAnnual = filterAnnual;
        this.filterUses = filterUses;
        this.filterInterval = filterInterval;
        this.reportSelection = reportSelection;
        this.reportOption = reportOption;
        this.orderBy = orderBy;
    }

    public GtPmScheduleDTO() {
    }

    public Boolean getFilterQuarterly() {
        return filterQuarterly;
    }

    public void setFilterQuarterly(Boolean filterQuarterly) {
        this.filterQuarterly = filterQuarterly;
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

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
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

    public Boolean getUseToolFilter() {
        return useToolFilter;
    }

    public void setUseToolFilter(Boolean useToolFilter) {
        this.useToolFilter = useToolFilter;
    }

    public Boolean getFilterArticle() {
        return filterArticle;
    }

    public void setFilterArticle(Boolean filterArticle) {
        this.filterArticle = filterArticle;
    }

    public Boolean getFilterWeekly() {
        return filterWeekly;
    }

    public void setFilterWeekly(Boolean filterWeekly) {
        this.filterWeekly = filterWeekly;
    }

    public Boolean getFilterMonthly() {
        return filterMonthly;
    }

    public void setFilterMonthly(Boolean filterMonthly) {
        this.filterMonthly = filterMonthly;
    }

    public Boolean getFilterSemiAnnual() {
        return filterSemiAnnual;
    }

    public void setFilterSemiAnnual(Boolean filterSemiAnnual) {
        this.filterSemiAnnual = filterSemiAnnual;
    }

    public Boolean getFilterAnnual() {
        return filterAnnual;
    }

    public void setFilterAnnual(Boolean filterAnnual) {
        this.filterAnnual = filterAnnual;
    }

    public Boolean getFilterUses() {
        return filterUses;
    }

    public void setFilterUses(Boolean filterUses) {
        this.filterUses = filterUses;
    }

    public Boolean getFilterInterval() {
        return filterInterval;
    }

    public void setFilterInterval(Boolean filterInterval) {
        this.filterInterval = filterInterval;
    }

    public String getReportSelection() {
        return reportSelection;
    }

    public void setReportSelection(String reportSelection) {
        this.reportSelection = reportSelection;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getOrderBy() {
        return orderBy;
    }

    public void setOrderBy(String orderBy) {
        this.orderBy = orderBy;
    }
    public boolean isIsReportTypePDF() { return isReportTypePDF; }
    public void setIsReportTypePDF(boolean isReportTypePDF) { this.isReportTypePDF = isReportTypePDF;}
}
