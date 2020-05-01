// LINT_TAG 1DF5E52EB002BC0E717A05DEEF09111C1B32540077B252916B1F7F5D23711594
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.SubassyComponentPartInfoDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.List;
import java.util.Date;


public class NcDispositionReportDTO {
    private String letter;
    private BigDecimal quantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private String dispositionCode;
    private String causeCode;
    private String revisedBy;
    private String routeCode;
    private String detailTaskPlan;
    private String subTierSupplier;
    private long revision;
    private BigDecimal costOfQuality;
    private String investigation;
    private String investigationAttachment;
    private String dispInst;
    private String attachment;
    private String traceableItemsAlloc;
    private String dispositionDesc;
    private String causeCodeDesc;
    private List<SubassyComponentPartInfoDTO> ncSubAssayList;
    private List<DataSegmentForReportDTO> dataSegmentList;

    public List<SubassyComponentPartInfoDTO> getNcSubAssayList() {
        return ncSubAssayList;
    }

    public void setNcSubAssayList(List<SubassyComponentPartInfoDTO> ncSubAssayList) {
        this.ncSubAssayList = ncSubAssayList;
    }

    
    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public Date getDateRev() {
        return dateRev;
    }

    public void setDateRev(Date dateRev) {
        this.dateRev = dateRev;
    }

    public String getDispositionCode() {
        return dispositionCode;
    }

    public void setDispositionCode(String dispositionCode) {
        this.dispositionCode = dispositionCode;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getDetailTaskPlan() {
        return detailTaskPlan;
    }

    public void setDetailTaskPlan(String detailTaskPlan) {
        this.detailTaskPlan = detailTaskPlan;
    }

    public String getSubTierSupplier() {
        return subTierSupplier;
    }

    public void setSubTierSupplier(String subTierSupplier) {
        this.subTierSupplier = subTierSupplier;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }
    public String getDispInst() {
        return dispInst;
    }

    public void setDispInst(String dispInst) {
        this.dispInst = dispInst;
    }

    public String getAttachment() {
        return attachment;
    }

    public void setAttachment(String attachment) {
        this.attachment = attachment;
    }

    public String getTraceableItemsAlloc() {
        return traceableItemsAlloc;
    }

    public void setTraceableItemsAlloc(String traceableItemsAlloc) {
        this.traceableItemsAlloc = traceableItemsAlloc;
    }
     public String getInvestigation() {
        return investigation;
    }

    public void setInvestigation(String investigation) {
        this.investigation = investigation;
    }

    public String getInvestigationAttachment() {
        return investigationAttachment;
    }

    public void setInvestigationAttachment(String investigationAttachment) {
        this.investigationAttachment = investigationAttachment;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public String getDispositionDesc() {
        return dispositionDesc;
    }

    public void setDispositionDesc(String dispositionDesc) {
        this.dispositionDesc = dispositionDesc;
    }

    public String getCauseCodeDesc() {
        return causeCodeDesc;
    }

    public void setCauseCodeDesc(String causeCodeDesc) {
        this.causeCodeDesc = causeCodeDesc;
    }
}
